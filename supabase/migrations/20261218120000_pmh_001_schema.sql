-- Prosumer Member Hub (PMH) — MVP rút gọn
-- Chạy trên project Supabase dùng chung với Học viện (hocvien-prosumer-production).
-- Nguyên tắc:
--   * Toàn bộ dữ liệu Hub nằm trong schema riêng `pmh`, KHÔNG mở qua API.
--   * Trình duyệt chỉ gọi các hàm public.pmh_* (security definer), cấp cho `authenticated`.
--   * Không sửa bất kỳ bảng, hàm hay trigger nào của Học viện.

create schema if not exists pmh;
revoke all on schema pmh from public;
revoke all on schema pmh from anon, authenticated;

-- 1. Thành viên = danh sách cho phép (allowlist) theo email Google
create table pmh.members (
  email       text primary key check (email = lower(btrim(email)) and position('@' in email) > 1),
  user_id     uuid unique references auth.users (id) on delete set null,
  full_name   text not null default '' check (char_length(full_name) <= 120),
  role        text not null check (role in ('owner','admin','leader','mentor','npp','npp_new')),
  status      text not null default 'active' check (status in ('active','disabled')),
  note        text not null default '' check (char_length(note) <= 500),
  last_login_at timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- 2. Đường dẫn tới các app, lọc theo vai trò
create table pmh.links (
  id          bigint generated always as identity primary key,
  slug        text not null unique check (slug ~ '^[a-z0-9-]{2,40}$'),
  title       text not null check (char_length(title) between 1 and 80),
  description text not null default '' check (char_length(description) <= 240),
  url         text not null check (url ~ '^https://'),
  roles       text[] not null default array['owner','admin','leader','mentor','npp','npp_new'],
  sort_order  int not null default 100,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- 3. Checklist cho NPP mới (nội dung D-23 gốc chưa tìm thấy; xem seed đề xuất)
create table pmh.checklist_items (
  id          bigint generated always as identity primary key,
  code        text not null unique check (code ~ '^[a-z0-9-]{2,40}$'),
  title       text not null check (char_length(title) between 1 and 120),
  description text not null default '' check (char_length(description) <= 500),
  roles       text[] not null default array['npp_new'],
  sort_order  int not null default 100,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now()
);

create table pmh.checklist_progress (
  user_id     uuid not null references auth.users (id) on delete cascade,
  item_id     bigint not null references pmh.checklist_items (id) on delete cascade,
  done_at     timestamptz not null default now(),
  primary key (user_id, item_id)
);

-- 4. Nhật ký thao tác
create table pmh.audit_log (
  id          bigint generated always as identity primary key,
  at          timestamptz not null default now(),
  actor       uuid,
  action      text not null,
  detail      jsonb not null default '{}'::jsonb
);
create index audit_log_at_idx on pmh.audit_log (at desc);

-- Bật RLS và không tạo policy nào: không ai đọc/ghi trực tiếp được, kể cả nếu
-- sau này schema bị mở nhầm qua API.
alter table pmh.members            enable row level security;
alter table pmh.links              enable row level security;
alter table pmh.checklist_items    enable row level security;
alter table pmh.checklist_progress enable row level security;
alter table pmh.audit_log          enable row level security;

revoke all on all tables in schema pmh from public, anon, authenticated;
revoke all on all sequences in schema pmh from public, anon, authenticated;
