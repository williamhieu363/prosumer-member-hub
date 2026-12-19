import { PGlite } from '@electric-sql/pglite';
import fs from 'node:fs';
const dir = new URL('../supabase/migrations', import.meta.url).pathname;
const db = new PGlite();
await db.exec(`
create role anon; create role authenticated;
create schema auth;
create table auth.users (id uuid primary key, email text, email_confirmed_at timestamptz);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true),'')::uuid $$;
grant usage on schema auth to authenticated, anon;
grant execute on function auth.uid() to authenticated, anon;
-- Bản rút gọn 2 bảng Học viện mà Hub chỉ đọc
create table public.enrollments (id uuid primary key, student_id uuid not null, started_at timestamptz not null default now());
create table public.lesson_progress (id uuid primary key, enrollment_id uuid not null, curriculum_item_id uuid not null, completed_at timestamptz);
`);
for (const f of fs.readdirSync(dir).sort()) await db.exec(fs.readFileSync(`${dir}/${f}`, 'utf8'));
const U = { owner:'11111111-1111-1111-1111-111111111111', newbie:'22222222-2222-2222-2222-222222222222', stranger:'33333333-3333-3333-3333-333333333333', admin:'44444444-4444-4444-4444-444444444444' };
await db.exec(`insert into auth.users values
 ('${U.owner}','Owner@Example.com',now()),('${U.newbie}','new@example.com',now()),
 ('${U.stranger}','x@example.com',now()),('${U.admin}','ad@example.com',now());
 insert into pmh.members(email,full_name,role) values('owner@example.com','Owner','owner');`);
let fails = 0;
async function as(uid, sql, params) {
  await db.exec(`reset role; select set_config('test.uid','${uid}',false); set role authenticated;`);
  try { return { rows: (await db.query(sql, params)).rows }; } catch (e) { return { err: e.message }; }
  finally { await db.exec('reset role'); }
}
function check(name, cond, got) { if (!cond) { fails++; console.log('FAIL', name, JSON.stringify(got)); } else console.log('ok  ', name); }
let r;
r = await as(U.stranger, 'select * from public.pmh_me()'); check('stranger gets no profile', r.rows?.length === 0, r);
r = await as(U.stranger, 'select * from public.pmh_my_links()'); check('stranger no links', r.rows?.length === 0, r);
r = await as(U.stranger, 'select * from pmh.members'); check('direct table read blocked', !!r.err, r);
r = await as(U.owner, 'select * from public.pmh_me()'); check('owner profile (case-insensitive email)', r.rows?.[0]?.role === 'owner', r);
r = await as(U.owner, 'select slug from public.pmh_my_links()'); check('owner sees 5 active links', r.rows?.length === 5, r);
r = await as(U.owner, `select public.pmh_admin_upsert_member('NEW@example.com','Bạn mới','npp_new','active')`); check('owner adds npp_new', !r.err, r);
r = await as(U.owner, `select public.pmh_admin_upsert_member('ad@example.com','Admin','admin','active')`); check('owner adds admin', !r.err, r);
r = await as(U.newbie, 'select slug from public.pmh_my_links()'); check('npp_new sees 3 active links (no CRMs)', r.rows?.length === 3 && !r.rows.some(x=>x.slug.includes('crm')), r);
r = await as(U.newbie, 'select * from public.pmh_my_checklist()'); check('npp_new has 7 checklist items', r.rows?.length === 7, r);
const item = r.rows?.[0]?.item_id;
r = await as(U.newbie, 'select public.pmh_set_checklist($1,true)', [item]); check('tick item', !r.err, r);
r = await as(U.newbie, 'select count(*)::int n from public.pmh_my_checklist() where done'); check('1 done', r.rows?.[0]?.n === 1, r);
r = await as(U.newbie, 'select * from public.pmh_admin_list_members()'); check('npp_new cannot admin', !!r.err, r);
r = await as(U.admin, 'select * from public.pmh_admin_list_members()'); check('admin lists 3 members', r.rows?.length === 3, r);
r = await as(U.admin, `select public.pmh_admin_upsert_member('z@example.com','Z','admin','active')`); check('admin cannot grant admin', /owner_only/.test(r.err||''), r);
r = await as(U.admin, `select public.pmh_admin_upsert_member('owner@example.com','Owner','npp','active')`); check('admin cannot demote owner', /owner_only/.test(r.err||''), r);
r = await as(U.admin, `select public.pmh_admin_upsert_member('z@example.com','Z','leader','active')`); check('admin adds leader', !r.err, r);
r = await as(U.owner, `select public.pmh_admin_upsert_member('owner@example.com','Owner','npp','active')`); check('owner cannot demote self', /cannot_change_self/.test(r.err||''), r);
r = await as(U.owner, `select public.pmh_admin_upsert_member('new@example.com','Bạn mới','npp_new','disabled')`); check('owner disables npp_new', !r.err, r);
r = await as(U.newbie, 'select * from public.pmh_me()'); check('disabled user loses access', r.rows?.length === 0, r);

// --- Điểm danh hành động (pmh_005) ---
await db.exec(`insert into public.enrollments values ('aaaaaaaa-0000-0000-0000-000000000001','${U.owner}',now() - interval '10 days');
 insert into public.lesson_progress values
  ('bbbbbbbb-0000-0000-0000-000000000001','aaaaaaaa-0000-0000-0000-000000000001','cccccccc-0000-0000-0000-000000000001',now()),
  ('bbbbbbbb-0000-0000-0000-000000000002','aaaaaaaa-0000-0000-0000-000000000001','cccccccc-0000-0000-0000-000000000002',now()),
  ('bbbbbbbb-0000-0000-0000-000000000003','aaaaaaaa-0000-0000-0000-000000000001','cccccccc-0000-0000-0000-000000000003',null);`);
r = await as(U.stranger, 'select public.pmh_action_board()'); check('stranger cannot read board', !!r.err, r);
r = await as(U.stranger, `select public.pmh_action_tap('B1',1)`); check('stranger cannot tap', !!r.err, r);
r = await as(U.owner, 'select public.pmh_action_board() b'); let b = r.rows?.[0]?.b;
check('board has 7 actions', b?.actions?.length === 7, r);
check('owner level 3 target 81', b?.level?.target === 81 && b?.level?.n === 3, b?.level);
check('H1 auto counted once today from Học viện', b?.actions?.find((a) => a.code === 'H1')?.today === 1, b?.actions);
check('map counts 2 finished lessons', b?.map?.done === 2, b?.map);
check('week has 7 days, today checked', b?.days?.length === 7 && b.days.some((d) => d.done), b?.days);
check('4 badge groups', b?.badges?.length === 4, b?.badges);
r = await as(U.owner, `select public.pmh_action_tap('B1',1)`); check('tap B1 → 1', r.rows?.[0]?.pmh_action_tap === 1, r);
r = await as(U.owner, `select public.pmh_action_tap('B1',1)`); check('tap B1 → 2', r.rows?.[0]?.pmh_action_tap === 2, r);
r = await as(U.owner, `select public.pmh_action_tap('B1',-1)`); check('undo B1 → 1', r.rows?.[0]?.pmh_action_tap === 1, r);
r = await as(U.owner, `select public.pmh_action_tap('H1',1)`); check('H1 cannot be tapped', /auto_only/.test(r.err||''), r);
r = await as(U.owner, `select public.pmh_action_tap('ZZ',1)`); check('unknown action rejected', !!r.err, r);
r = await as(U.owner, `select public.pmh_action_tap('B1',5)`); check('delta must be ±1', /invalid_delta/.test(r.err||''), r);
r = await as(U.owner, 'select public.pmh_action_board() b'); b = r.rows?.[0]?.b;
check('week points = B1 1 + H1 1 = 2', b?.week?.points === 2, b?.week);
check('total count = 2', Number(b?.total_count) === 2, b);
check('sponsoring badge earned 1 (count 1)', b?.badges?.[0]?.earned === 1 && b.badges[0].next === 5, b?.badges);
await db.exec(`update pmh.action_types set daily_cap = 1 where code = 'S1'`);
r = await as(U.owner, `select public.pmh_action_tap('S1',1)`); check('S1 first tap ok', !r.err, r);
r = await as(U.owner, `select public.pmh_action_tap('S1',1)`); check('daily cap enforced', /daily_cap/.test(r.err||''), r);
r = await as(U.owner, 'select count(*)::int n from public.pmh_micro_today()'); check('no micro content yet', r.rows?.[0]?.n === 0, r);
r = await as(U.admin, `select public.pmh_admin_micro_upsert(null,'Video A','video','http://x.com',2,'Xem',true)`); check('micro url must be https', /invalid_url/.test(r.err||''), r);
for (let i = 1; i <= 12; i++) await as(U.owner, `select public.pmh_admin_micro_upsert(null,'Nội dung ${i}','video','https://example.com/${i}',2,'Xem',true)`);
r = await as(U.owner, 'select * from public.pmh_micro_today()'); check('micro shows 10 of 12', r.rows?.length === 10, r.rows?.length);
const first = r.rows?.[0]?.id; const set1 = r.rows?.map((x) => x.id).join();
r = await as(U.owner, 'select * from public.pmh_micro_today()'); check('micro set stable on reload', r.rows?.map((x) => x.id).join() === set1, r);
r = await as(U.owner, 'select public.pmh_micro_set($1,true)', [first]); check('micro done', !r.err, r);
r = await as(U.owner, 'select public.pmh_action_board() b'); b = r.rows?.[0]?.b;
check('micro done counted, not in week points', Number(b?.micro_done_today) === 1 && b?.week?.points === 3 && b?.badges?.[3]?.count === 1, b);
r = await as(U.owner, 'select public.pmh_micro_refresh()'); check('refresh → 1', r.rows?.[0]?.pmh_micro_refresh === 1, r);
r = await as(U.newbie, 'select * from public.pmh_admin_micro_list()'); check('npp cannot manage micro', !!r.err, r);
r = await as(U.owner, 'select * from pmh.action_logs'); check('action_logs not readable directly', !!r.err, r);
await db.exec('reset role');
r = await db.query(`select count(*)::int n from pmh.audit_log`); check('audit rows written', r.rows[0].n >= 5, r.rows);
await db.exec(`reset role; select set_config('test.uid','',false); set role anon;`);
try { await db.query('select * from public.pmh_me()'); check('anon blocked', false, 'ran'); } catch (e) { check('anon blocked', /permission/.test(e.message), e.message); }
console.log(fails ? `${fails} FAILED` : 'ALL PASSED');
process.exit(fails ? 1 : 0);
