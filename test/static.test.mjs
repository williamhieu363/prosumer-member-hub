import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? (e.name === 'node_modules' || e.name === '.next' ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]);

test('không có service-role key trong mã nguồn', () => {
  for (const f of [...walk('app'), ...walk('lib')]) {
    assert.doesNotMatch(read(f), /service_role|SUPABASE_SERVICE/i, f);
  }
});

test('mọi hàm public.pmh_* đều security definer, search_path rỗng và không cấp cho anon', () => {
  const sql = read('supabase/migrations/20261218120100_pmh_002_functions.sql');
  const fns = [...sql.matchAll(/create or replace function (public\.pmh_\w+)/g)].map((m) => m[1]);
  assert.ok(fns.length >= 6);
  for (const fn of fns) {
    assert.match(sql, new RegExp(`revoke all on function ${fn.replace('.', '\\.')}\\([^)]*\\) from public, anon;`), fn);
  }
  const blocks = sql.split('create or replace function').slice(1);
  for (const b of blocks) {
    assert.match(b, /security definer/);
    assert.match(b, /set search_path to ''/);
  }
  assert.doesNotMatch(sql, /grant [^;]* to anon/);
});

test('migration không đụng tới bảng hay trigger của Học viện', () => {
  for (const f of fs.readdirSync(path.join(root, 'supabase/migrations'))) {
    const sql = read(`supabase/migrations/${f}`).toLowerCase();
    assert.doesNotMatch(sql, /public\.profiles|on_auth_user_created|handle_new_auth_user|drop /, f);
  }
});

test('có trang Chính sách bảo mật và Điều khoản sử dụng công khai, không cần đăng nhập', () => {
  for (const f of ['app/privacy/page.js', 'app/terms/page.js']) {
    const src = read(f);
    assert.doesNotMatch(src, /supabase|use client/, f);
  }
  assert.match(read('app/privacy/page.js'), /Limited Use/);
  assert.match(read('app/page.js'), /href="\/privacy"/);
  assert.match(read('app/page.js'), /href="\/terms"/);
});

test('mọi mục điều hướng đều có trang tương ứng', async () => {
  const { NAV, ADMIN_NAV } = await import('../lib/catalog.js');
  for (const n of [...NAV, ADMIN_NAV, { href: '/hub/tim-kiem' }]) {
    const dir = n.href === '/hub' ? 'app/hub' : `app${n.href}`;
    assert.ok(fs.existsSync(path.join(root, dir, 'page.js')), n.href);
  }
});

test('danh mục Hub: mọi mục được tham chiếu đều tồn tại, không bịa liên kết', async () => {
  const c = await import('../lib/catalog.js');
  const ids = new Set([...c.RESOURCES.map((r) => r.id), ...Object.keys(c.APP_META)]);
  for (const n of c.NEEDS) for (const id of n.ids) assert.ok(ids.has(id), `${n.id} → ${id}`);
  assert.equal(c.ONBOARDING.length, 7);
  for (const t of c.ONBOARDING) for (const [, id] of t.resources) if (id) assert.ok(ids.has(id), id);
  for (const r of c.RESOURCES) {
    assert.equal(r.url, null, r.id);
    assert.ok(c.AUD[r.aud], r.id);
    for (const k of r.cats) assert.ok(c.CATS[k], r.id);
  }
  for (const p of c.APP_PLACEHOLDERS) assert.ok(c.APP_META[p.slug], p.slug);
});

test('trang Hub tham chiếu id có thật trong danh mục', async () => {
  const c = await import('../lib/catalog.js');
  const ids = new Set([...c.RESOURCES.map((r) => r.id), ...Object.keys(c.APP_META)]);
  const src = read('app/hub/page.js');
  for (const m of src.matchAll(/(?:R\(\[|openDetail\()([^\])]+)/g)) {
    for (const id of m[1].match(/'([a-z0-9-]+)'/g) || []) assert.ok(ids.has(id.slice(1, -1)), id);
  }
});

test('điểm danh: nhãn ngày theo lịch Việt Nam, không lệch múi giờ', async () => {
  const { dayLabel, longDate, actionGroupLabel } = await import('../lib/diemdanh.js');
  assert.equal(dayLabel('2026-12-19'), 'T7');
  assert.equal(dayLabel('2026-12-21'), 'T2');
  assert.equal(dayLabel('2026-12-20'), 'CN');
  assert.equal(longDate('2026-12-19'), 'Thứ Bảy, 19/12');
  assert.equal(actionGroupLabel('learning'), 'Học');
});

test('điểm danh: migration giữ mốc 35/59/81, 7 mã, chỉ đọc Học viện', () => {
  const sql = read('supabase/migrations/20261219100000_pmh_005_diem_danh.sql');
  for (const n of ['35', '59', '81']) assert.ok(sql.includes(`v_target := ${n}`), n);
  for (const c of ['B1', 'B2', 'S1', 'S2', 'C1', 'C2', 'H1']) assert.ok(sql.includes(`('${c}'`), c);
  const hv = /(insert|update|delete|alter|drop|truncate)[^;]*public\.(lesson_progress|enrollments|lessons|profiles)/i;
  assert.ok(!hv.test(sql), 'không ghi vào bảng Học viện');
});
