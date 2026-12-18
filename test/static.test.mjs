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
  const { NAV } = await import('../lib/content.js');
  for (const n of NAV) {
    const dir = n.href === '/hub' ? 'app/hub' : `app${n.href}`;
    assert.ok(fs.existsSync(path.join(root, dir, 'page.js')), n.href);
  }
});
