-- Prosumer Member Hub — các hàm duy nhất mà trình duyệt được gọi.
-- Tất cả: security definer, search_path rỗng, chỉ cấp cho `authenticated`.

-- Nội bộ: thành viên đang hoạt động ứng với người đang đăng nhập.
-- Ghép theo email đã xác minh trong auth.users; lần đầu sẽ gắn user_id.
create or replace function pmh.current_member()
returns pmh.members
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_uid   uuid := auth.uid();
  v_email text;
  v_row   pmh.members;
begin
  if v_uid is null then
    return null;
  end if;

  select lower(btrim(u.email)) into v_email
  from auth.users u
  where u.id = v_uid and u.email_confirmed_at is not null;

  if v_email is null then
    return null;
  end if;

  select * into v_row from pmh.members m
  where m.email = v_email and m.status = 'active'
    and (m.user_id is null or m.user_id = v_uid);

  if v_row.email is null then
    return null;
  end if;

  if v_row.user_id is null then
    update pmh.members set user_id = v_uid, updated_at = now()
    where email = v_email
    returning * into v_row;
  end if;

  return v_row;
end
$$;
revoke all on function pmh.current_member() from public, anon, authenticated;

-- Thông tin của tôi (null = chưa được cấp quyền vào Hub)
create or replace function public.pmh_me()
returns table (email text, full_name text, role text)
language plpgsql
security definer
set search_path to ''
as $$
declare
  v pmh.members;
begin
  v := pmh.current_member();
  if v.email is null then
    return;
  end if;

  update pmh.members set last_login_at = now() where pmh.members.email = v.email
    and (last_login_at is null or last_login_at < now() - interval '10 minutes');

  return query select v.email, v.full_name, v.role;
end
$$;

-- Các đường dẫn tôi được thấy
create or replace function public.pmh_my_links()
returns table (slug text, title text, description text, url text)
language plpgsql
security definer
set search_path to ''
as $$
declare
  v pmh.members;
begin
  v := pmh.current_member();
  if v.email is null then
    return;
  end if;
  return query
    select l.slug, l.title, l.description, l.url
    from pmh.links l
    where l.is_active and v.role = any (l.roles)
    order by l.sort_order, l.id;
end
$$;

-- Checklist của tôi
create or replace function public.pmh_my_checklist()
returns table (item_id bigint, title text, description text, done boolean)
language plpgsql
security definer
set search_path to ''
as $$
declare
  v pmh.members;
begin
  v := pmh.current_member();
  if v.email is null then
    return;
  end if;
  return query
    select c.id, c.title, c.description, (p.item_id is not null)
    from pmh.checklist_items c
    left join pmh.checklist_progress p on p.item_id = c.id and p.user_id = v.user_id
    where c.is_active and v.role = any (c.roles)
    order by c.sort_order, c.id;
end
$$;

-- Đánh dấu / bỏ đánh dấu một mục checklist
create or replace function public.pmh_set_checklist(p_item_id bigint, p_done boolean)
returns boolean
language plpgsql
security definer
set search_path to ''
as $$
declare
  v pmh.members;
begin
  v := pmh.current_member();
  if v.email is null then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  if not exists (
    select 1 from pmh.checklist_items c
    where c.id = p_item_id and c.is_active and v.role = any (c.roles)
  ) then
    raise exception 'item_not_found' using errcode = 'P0002';
  end if;

  if p_done then
    insert into pmh.checklist_progress (user_id, item_id) values (v.user_id, p_item_id)
    on conflict do nothing;
  else
    delete from pmh.checklist_progress where user_id = v.user_id and item_id = p_item_id;
  end if;

  insert into pmh.audit_log (actor, action, detail)
  values (v.user_id, 'checklist.set', jsonb_build_object('item_id', p_item_id, 'done', p_done));
  return p_done;
end
$$;

-- Quản trị: danh sách thành viên (chỉ Chủ hệ thống và Quản trị viên)
create or replace function public.pmh_admin_list_members()
returns table (email text, full_name text, role text, status text, note text,
               linked boolean, last_login_at timestamptz, updated_at timestamptz)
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
  return query
    select m.email, m.full_name, m.role, m.status, m.note,
           (m.user_id is not null), m.last_login_at, m.updated_at
    from pmh.members m
    order by m.created_at;
end
$$;

-- Quản trị: thêm hoặc sửa một thành viên
-- Quy tắc: chỉ Chủ hệ thống mới cấp/sửa vai trò owner hoặc admin;
-- không ai tự khoá hay tự hạ quyền chính mình.
create or replace function public.pmh_admin_upsert_member(
  p_email text, p_full_name text, p_role text, p_status text, p_note text default ''
)
returns text
language plpgsql
security definer
set search_path to ''
as $$
declare
  v        pmh.members;
  v_email  text := lower(btrim(coalesce(p_email, '')));
  v_old    pmh.members;
begin
  v := pmh.current_member();
  if v.email is null or v.role not in ('owner','admin') then
    raise exception 'not_allowed' using errcode = '42501';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'invalid_email' using errcode = '22023';
  end if;
  if p_role not in ('owner','admin','leader','mentor','npp','npp_new') then
    raise exception 'invalid_role' using errcode = '22023';
  end if;
  if p_status not in ('active','disabled') then
    raise exception 'invalid_status' using errcode = '22023';
  end if;

  select * into v_old from pmh.members where email = v_email;

  if v.role <> 'owner' and (p_role in ('owner','admin') or v_old.role in ('owner','admin')) then
    raise exception 'owner_only' using errcode = '42501';
  end if;
  if v_email = v.email and (p_role <> v.role or p_status <> 'active') then
    raise exception 'cannot_change_self' using errcode = '42501';
  end if;

  insert into pmh.members (email, full_name, role, status, note)
  values (v_email, left(btrim(coalesce(p_full_name, '')), 120), p_role, p_status,
          left(btrim(coalesce(p_note, '')), 500))
  on conflict (email) do update
    set full_name = excluded.full_name,
        role = excluded.role,
        status = excluded.status,
        note = excluded.note,
        updated_at = now();

  insert into pmh.audit_log (actor, action, detail)
  values (v.user_id, case when v_old.email is null then 'member.add' else 'member.update' end,
          jsonb_build_object('email', v_email, 'role', p_role, 'status', p_status,
                             'old_role', v_old.role, 'old_status', v_old.status));
  return v_email;
end
$$;

-- Quyền gọi: chỉ người đã đăng nhập. Hàm tự kiểm tra allowlist bên trong.
revoke all on function public.pmh_me() from public, anon;
revoke all on function public.pmh_my_links() from public, anon;
revoke all on function public.pmh_my_checklist() from public, anon;
revoke all on function public.pmh_set_checklist(bigint, boolean) from public, anon;
revoke all on function public.pmh_admin_list_members() from public, anon;
revoke all on function public.pmh_admin_upsert_member(text, text, text, text, text) from public, anon;

grant execute on function public.pmh_me() to authenticated;
grant execute on function public.pmh_my_links() to authenticated;
grant execute on function public.pmh_my_checklist() to authenticated;
grant execute on function public.pmh_set_checklist(bigint, boolean) to authenticated;
grant execute on function public.pmh_admin_list_members() to authenticated;
grant execute on function public.pmh_admin_upsert_member(text, text, text, text, text) to authenticated;
