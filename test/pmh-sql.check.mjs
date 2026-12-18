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
r = await as(U.newbie, 'select * from public.pmh_my_checklist()'); check('npp_new has 5 checklist items', r.rows?.length === 5, r);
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
await db.exec('reset role');
r = await db.query(`select count(*)::int n from pmh.audit_log`); check('audit rows written', r.rows[0].n >= 5, r.rows);
await db.exec(`reset role; select set_config('test.uid','',false); set role anon;`);
try { await db.query('select * from public.pmh_me()'); check('anon blocked', false, 'ran'); } catch (e) { check('anon blocked', /permission/.test(e.message), e.message); }
console.log(fails ? `${fails} FAILED` : 'ALL PASSED');
process.exit(fails ? 1 : 0);
