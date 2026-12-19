-- Màn hình "Điểm danh hành động" (bản thiết kế anh William duyệt ngày 19/12/2026).
-- 7 nút = 7 chỉ số của "Bảng điểm hành động tuần Prosumer" (B1, B2, S1, S2, C1, C2, H1).
-- Mỗi lần bấm là +1 lần; điểm của mỗi lần = hệ số trong pmh.action_types.points.
-- Mốc tuần 35 / 59 / 81 giữ nguyên. PV không có nút và không tính điểm.
-- H1 "Học bài BTC" tự ghi từ Học viện: CHỈ ĐỌC public.enrollments và public.lesson_progress,
-- không sửa bảng nào của Học viện.
-- Ngày tính theo giờ Việt Nam (Asia/Ho_Chi_Minh); tuần bắt đầu Thứ Hai.

-- 1. Danh mục hành động
create table pmh.action_types (
  code        text primary key check (code ~ '^[A-Z][0-9]$'),
  grp         text not null check (grp in ('sponsoring','selling','servicing','learning')),
  name        text not null check (char_length(name) between 1 and 60),
  hint        text not null default '' check (char_length(hint) <= 240),
  points      int  not null default 1 check (points between 0 and 20),
  source      text not null default 'manual' check (source in ('manual','hocvien')),
  daily_cap   int  not null default 20 check (daily_cap between 1 and 100),
  sort_order  int  not null default 100,
  is_active   boolean not null default true
);

-- Hệ số điểm: B1, C1, H1 = 1 (đọc từ Sheet ngày 19/12).
-- B2, S1, S2, C2 tạm để 1: cần anh xác nhận theo tab Thiết lập của Sheet rồi sửa ở đây.
insert into pmh.action_types (code, grp, name, hint, points, source, daily_cap, sort_order) values
  ('B1','sponsoring','Kết nối mới',        'Trò chuyện hai chiều với một người chưa từng trao đổi về Prosumer. Không tính tin gửi hàng loạt.', 1, 'manual', 20, 10),
  ('B2','sponsoring','Chia sẻ cơ hội',     'Xong một buổi chia sẻ cơ hội hoặc Open Mind với ít nhất một người, trực tiếp hay online.',          1, 'manual', 20, 20),
  ('S1','selling',   'Tư vấn sản phẩm',    'Tư vấn một khách theo nhu cầu của chính họ, không phải gửi bảng giá chung.',                        1, 'manual', 20, 30),
  ('S2','selling',   'Khách yêu thích mới','Một khách đăng ký làm khách hàng yêu thích.',                                                       1, 'manual', 20, 40),
  ('C1','servicing', 'Chăm sóc khách',     'Hỏi thăm hoặc hướng dẫn dùng sản phẩm cho một khách đã mua.',                                       1, 'manual', 20, 50),
  ('C2','servicing', 'Kèm tuyến dưới',     'Một buổi kèm 1-1 hoặc nhóm nhỏ với NPP tuyến dưới, có hẹn việc tiếp theo.',                        1, 'manual', 20, 60),
  ('H1','learning',  'Học bài BTC',        'Xem xong video và qua quiz bài của ngày trên Học viện. Tự ghi, tối đa 1 lần mỗi ngày.',            1, 'hocvien', 1, 70);

-- 2. Mỗi lần bấm là một dòng
create table pmh.action_logs (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  code        text not null references pmh.action_types (code),
  log_date    date not null,
  created_at  timestamptz not null default now()
);
create index action_logs_user_date_idx on pmh.action_logs (user_id, log_date);

-- 3. "10 việc nhỏ hôm nay": danh sách nội dung do BTC quản lý
create table pmh.micro_items (
  id          bigint generated always as identity primary key,
  title       text not null check (char_length(title) between 1 and 120),
  kind        text not null default 'video' check (kind in ('video','bai-viet','tai-lieu','cau-chuyen')),
  url         text not null check (url ~ '^https://'),
  minutes     int  not null default 1 check (minutes between 1 and 30),
  task        text not null default '' check (char_length(task) <= 240),
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table pmh.micro_done (
  user_id     uuid not null references auth.users (id) on delete cascade,
  item_id     bigint not null references pmh.micro_items (id) on delete cascade,
  done_date   date not null,
  done_at     timestamptz not null default now(),
  primary key (user_id, item_id, done_date)
);

-- Số lần "Làm mới" trong ngày, để bộ 10 thẻ giữ nguyên khi tải lại trang
create table pmh.micro_refresh (
  user_id     uuid not null references auth.users (id) on delete cascade,
  day         date not null,
  n           int  not null default 0 check (n between 0 and 50),
  primary key (user_id, day)
);

alter table pmh.action_types  enable row level security;
alter table pmh.action_logs   enable row level security;
alter table pmh.micro_items   enable row level security;
alter table pmh.micro_done    enable row level security;
alter table pmh.micro_refresh enable row level security;
revoke all on all tables in schema pmh from public, anon, authenticated;
revoke all on all sequences in schema pmh from public, anon, authenticated;

-- Nội bộ: hôm nay theo giờ Việt Nam
create or replace function pmh.vn_today()
returns date
language sql
stable
set search_path to ''
as $$ select (now() at time zone 'Asia/Ho_Chi_Minh')::date $$;
revoke all on function pmh.vn_today() from public, anon, authenticated;

-- Nội bộ: những ngày (giờ Việt Nam) người dùng hoàn thành ít nhất một bài trên Học viện.
-- Chỉ đọc. Học viện tự quyết định thế nào là "hoàn thành" (completed_at).
create or replace function pmh.hocvien_days(p_user uuid, p_from date, p_to date)
returns table (day date)
language sql
stable
security definer
set search_path to ''
as $$
  select distinct (lp.completed_at at time zone 'Asia/Ho_Chi_Minh')::date
  from public.lesson_progress lp
  join public.enrollments e on e.id = lp.enrollment_id
  where e.student_id = p_user
    and lp.completed_at is not null
    and (lp.completed_at at time zone 'Asia/Ho_Chi_Minh')::date between p_from and p_to
$$;
revoke all on function pmh.hocvien_days(uuid, date, date) from public, anon, authenticated;

-- Nội bộ: số bài Học viện đã hoàn thành (dùng cho Bản đồ 90 ngày)
create or replace function pmh.hocvien_lessons_done(p_user uuid)
returns int
language sql
stable
security definer
set search_path to ''
as $$
  select count(distinct lp.curriculum_item_id)::int
  from public.lesson_progress lp
  join public.enrollments e on e.id = lp.enrollment_id
  where e.student_id = p_user and lp.completed_at is not null
$$;
revoke all on function pmh.hocvien_lessons_done(uuid) from public, anon, authenticated;

-- Bảng điểm danh của tôi: mọi số liệu màn hình cần, trong một lần gọi
create or replace function public.pmh_action_board()
returns jsonb
language plpgsql
security definer
set search_path to ''
as $$
declare
  v        pmh.members;
  v_today  date := pmh.vn_today();
  v_week   date := date_trunc('week', pmh.vn_today())::date;
  v_month  date := date_trunc('month', pmh.vn_today())::date;
  v_target int;
  v_level  int;
  v_lname  text;
  v_res    jsonb;
  v_steps  int[] := array[1,5,15,30,50,75,100,150,200,250,300];
begin
  v := pmh.current_member();
  if v.email is null then
    raise exception 'not_allowed' using errcode = '42501';
  end if;

  -- Cấp theo vai trò: NPP mới 35, NPP 59, Mentor/Leader/Quản trị 81 điểm mỗi tuần
  if v.role = 'npp_new' then
    v_level := 1; v_lname := 'NPP mới'; v_target := 35;
  elsif v.role = 'npp' then
    v_level := 2; v_lname := 'NPP đang xây dựng'; v_target := 59;
  else
    v_level := 3; v_lname := 'Leader'; v_target := 81;
  end if;

  with ck as (
    select l.log_date as day, l.code, count(*)::int as n
    from pmh.action_logs l
    join pmh.action_types t on t.code = l.code and t.is_active and t.source = 'manual'
    where l.user_id = v.user_id
    group by l.log_date, l.code
    union all
    select d.day, 'H1', 1
    from pmh.hocvien_days(v.user_id, v_today - 3650, v_today) d
    where exists (select 1 from pmh.action_types where code = 'H1' and is_active)
  )
  select jsonb_build_object(
    'today', v_today,
    'level', jsonb_build_object('n', v_level, 'name', v_lname, 'target', v_target),
    'week', jsonb_build_object('start', v_week, 'points', (
      select coalesce(sum(c.n * t.points), 0)::int
      from ck c join pmh.action_types t on t.code = c.code
      where c.day between v_week and v_week + 6)),
    'month_count', (select coalesce(sum(n), 0) from ck where day >= v_month),
    'total_count', (select coalesce(sum(n), 0) from ck),
    'days', (
      select jsonb_agg(jsonb_build_object(
               'date', g::date,
               'done', exists (select 1 from ck c where c.day = g::date))
             order by g)
      from generate_series(v_week, v_week + 6, interval '1 day') g
    ),
    'actions', (
      select jsonb_agg(jsonb_build_object(
               'code', t.code, 'grp', t.grp, 'name', t.name, 'hint', t.hint,
               'points', t.points, 'source', t.source, 'cap', t.daily_cap,
               'today', coalesce((select sum(c.n) from ck c
                                  where c.code = t.code and c.day = v_today), 0))
             order by t.sort_order)
      from pmh.action_types t where t.is_active
    ),
    'map', jsonb_build_object('done', least(pmh.hocvien_lessons_done(v.user_id), 90), 'total', 90, 'step', 7),
    'badges', (
      select jsonb_agg(jsonb_build_object(
               'grp', g.grp, 'count', g.cnt,
               'earned', (select count(*) from unnest(v_steps) s where s <= g.cnt),
               'next', (select min(s) from unnest(v_steps) s where s > g.cnt)) order by g.ord)
      from (
        select x.grp, x.ord, coalesce(sum(c.n), 0)::int cnt
        from (values ('sponsoring', 1), ('selling', 2), ('servicing', 3)) x(grp, ord)
        left join pmh.action_types t on t.grp = x.grp
        left join ck c on c.code = t.code
        group by x.grp, x.ord
        union all
        select 'micro', 4, (select count(*)::int from pmh.micro_done d where d.user_id = v.user_id)
      ) g
    ),
    'badge_steps', to_jsonb(v_steps),
    'micro_done_today', (select count(*) from pmh.micro_done d where d.user_id = v.user_id and d.done_date = v_today)
  ) into v_res;

  return v_res;
end
$$;

-- Ghi thêm (+1) hoặc bớt (-1) một lần cho hành động bấm tay, trong ngày hôm nay
create or replace function public.pmh_action_tap(p_code text, p_delta int default 1)
returns int
language plpgsql
security definer
set search_path to ''
as $$
declare
  v       pmh.members;
  v_t     pmh.action_types;
  v_today date := pmh.vn_today();
  v_n     int;
begin
  v := pmh.current_member();
  if v.email is null then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  if p_delta not in (1, -1) then
    raise exception 'invalid_delta' using errcode = '22023';
  end if;
  select * into v_t from pmh.action_types where code = p_code and is_active;
  if v_t.code is null then
    raise exception 'action_not_found' using errcode = 'P0002';
  end if;
  if v_t.source <> 'manual' then
    raise exception 'auto_only' using errcode = '22023';
  end if;

  select count(*)::int into v_n from pmh.action_logs
  where user_id = v.user_id and code = p_code and log_date = v_today;

  if p_delta = 1 then
    if v_n >= v_t.daily_cap then
      raise exception 'daily_cap' using errcode = '22023';
    end if;
    insert into pmh.action_logs (user_id, code, log_date) values (v.user_id, p_code, v_today);
    v_n := v_n + 1;
  elsif v_n > 0 then
    delete from pmh.action_logs where id = (
      select id from pmh.action_logs
      where user_id = v.user_id and code = p_code and log_date = v_today
      order by id desc limit 1);
    v_n := v_n - 1;
  end if;

  insert into pmh.audit_log (actor, action, detail)
  values (v.user_id, 'action.tap', jsonb_build_object('code', p_code, 'delta', p_delta, 'today', v_n));
  return v_n;
end
$$;

-- 10 việc nhỏ hôm nay: chọn cố định theo người dùng + ngày + số lần "Làm mới"
create or replace function public.pmh_micro_today()
returns table (id bigint, title text, kind text, url text, minutes int, task text, done boolean)
language plpgsql
security definer
set search_path to ''
as $$
declare
  v       pmh.members;
  v_today date := pmh.vn_today();
  v_n     int;
begin
  v := pmh.current_member();
  if v.email is null then
    return;
  end if;
  select coalesce(max(r.n), 0) into v_n from pmh.micro_refresh r where r.user_id = v.user_id and r.day = v_today;
  return query
    select i.id, i.title, i.kind, i.url, i.minutes, i.task,
           exists (select 1 from pmh.micro_done d
                   where d.user_id = v.user_id and d.item_id = i.id and d.done_date = v_today)
    from pmh.micro_items i
    where i.is_active
    order by md5(v.user_id::text || v_today::text || v_n::text || i.id::text)
    limit 10;
end
$$;

create or replace function public.pmh_micro_set(p_item_id bigint, p_done boolean)
returns boolean
language plpgsql
security definer
set search_path to ''
as $$
declare
  v       pmh.members;
  v_today date := pmh.vn_today();
begin
  v := pmh.current_member();
  if v.email is null then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  if not exists (select 1 from pmh.micro_items i where i.id = p_item_id and i.is_active) then
    raise exception 'item_not_found' using errcode = 'P0002';
  end if;
  if p_done then
    insert into pmh.micro_done (user_id, item_id, done_date) values (v.user_id, p_item_id, v_today)
    on conflict do nothing;
  else
    delete from pmh.micro_done where user_id = v.user_id and item_id = p_item_id and done_date = v_today;
  end if;
  return p_done;
end
$$;

create or replace function public.pmh_micro_refresh()
returns int
language plpgsql
security definer
set search_path to ''
as $$
declare
  v       pmh.members;
  v_today date := pmh.vn_today();
  v_n     int;
begin
  v := pmh.current_member();
  if v.email is null then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  insert into pmh.micro_refresh (user_id, day, n) values (v.user_id, v_today, 1)
  on conflict (user_id, day) do update set n = least(pmh.micro_refresh.n + 1, 50)
  returning n into v_n;
  return v_n;
end
$$;

-- Quản trị: danh sách nội dung "10 việc nhỏ"
create or replace function public.pmh_admin_micro_list()
returns table (id bigint, title text, kind text, url text, minutes int, task text, is_active boolean)
language plpgsql
security definer
set search_path to ''
as $$
declare
  v pmh.members;
begin
  v := pmh.current_member();
  if v.email is null or v.role not in ('owner','admin') then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  return query select i.id, i.title, i.kind, i.url, i.minutes, i.task, i.is_active
    from pmh.micro_items i order by i.created_at desc;
end
$$;

-- Quản trị: thêm (p_id null) hoặc sửa một nội dung
create or replace function public.pmh_admin_micro_upsert(
  p_id bigint, p_title text, p_kind text, p_url text, p_minutes int, p_task text, p_active boolean
)
returns bigint
language plpgsql
security definer
set search_path to ''
as $$
declare
  v    pmh.members;
  v_id bigint;
begin
  v := pmh.current_member();
  if v.email is null or v.role not in ('owner','admin') then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  if coalesce(p_url, '') !~ '^https://' then
    raise exception 'invalid_url' using errcode = '22023';
  end if;
  if p_id is null then
    insert into pmh.micro_items (title, kind, url, minutes, task, is_active)
    values (btrim(p_title), p_kind, btrim(p_url), p_minutes, btrim(coalesce(p_task, '')), coalesce(p_active, true))
    returning id into v_id;
  else
    update pmh.micro_items
       set title = btrim(p_title), kind = p_kind, url = btrim(p_url), minutes = p_minutes,
           task = btrim(coalesce(p_task, '')), is_active = coalesce(p_active, true), updated_at = now()
     where id = p_id
    returning id into v_id;
    if v_id is null then
      raise exception 'item_not_found' using errcode = 'P0002';
    end if;
  end if;
  insert into pmh.audit_log (actor, action, detail)
  values (v.user_id, 'micro.upsert', jsonb_build_object('id', v_id, 'active', p_active));
  return v_id;
end
$$;

revoke all on function public.pmh_action_board() from public, anon;
revoke all on function public.pmh_action_tap(text, int) from public, anon;
revoke all on function public.pmh_micro_today() from public, anon;
revoke all on function public.pmh_micro_set(bigint, boolean) from public, anon;
revoke all on function public.pmh_micro_refresh() from public, anon;
revoke all on function public.pmh_admin_micro_list() from public, anon;
revoke all on function public.pmh_admin_micro_upsert(bigint, text, text, text, int, text, boolean) from public, anon;

grant execute on function public.pmh_action_board() to authenticated;
grant execute on function public.pmh_action_tap(text, int) to authenticated;
grant execute on function public.pmh_micro_today() to authenticated;
grant execute on function public.pmh_micro_set(bigint, boolean) to authenticated;
grant execute on function public.pmh_micro_refresh() to authenticated;
grant execute on function public.pmh_admin_micro_list() to authenticated;
grant execute on function public.pmh_admin_micro_upsert(bigint, text, text, text, int, text, boolean) to authenticated;
