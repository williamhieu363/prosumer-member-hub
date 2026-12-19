'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabase';
import { ROLES, roleLabel } from '../../../lib/roles';
import { useHub } from '../HubContext';
import { PageHead, Sec } from '../parts';
import MicroAdmin from './MicroAdmin';

const EMPTY = { email: '', full_name: '', role: 'npp_new', status: 'active' };

const MESSAGES = {
  owner_only: 'Chỉ Chủ hệ thống mới cấp hoặc sửa vai trò Chủ hệ thống và Quản trị viên.',
  cannot_change_self: 'Không tự đổi vai trò hay tự khoá tài khoản của chính mình.',
  invalid_email: 'Email chưa đúng định dạng.',
  not_allowed: 'Anh/chị không có quyền quản trị.',
};

export default function Admin() {
  const { member, manager } = useHub();
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.rpc('pmh_admin_list_members');
    if (error) setErr(MESSAGES[error.message] || 'Chưa tải được danh sách thành viên.');
    else setRows(data || []);
  }, []);

  useEffect(() => {
    if (manager) load();
  }, [manager, load]);

  async function save(e) {
    e.preventDefault();
    setErr('');
    setMsg('');
    setBusy(true);
    const { error } = await supabase.rpc('pmh_admin_upsert_member', {
      p_email: form.email,
      p_full_name: form.full_name,
      p_role: form.role,
      p_status: form.status,
      p_note: '',
    });
    setBusy(false);
    if (error) {
      setErr(MESSAGES[error.message] || 'Chưa lưu được thành viên.');
      return;
    }
    setMsg(`Đã lưu ${form.email.trim().toLowerCase()}.`);
    setForm(EMPTY);
    load();
  }

  if (!manager) return <p className="note bad" role="alert">{MESSAGES.not_allowed}</p>;

  const roleChoices = member.role === 'owner' ? ROLES : ROLES.filter((r) => r.code !== 'owner' && r.code !== 'admin');

  return (
    <>
      <PageHead title="Quản trị thành viên" intro="Thêm email Google để cấp quyền vào Hub. Sửa lại cùng email để đổi vai trò hoặc khoá." icon="admin" />

      <Sec title="Cấp quyền hoặc sửa thành viên" icon="user">
        <form onSubmit={save} className="panel">
          <div className="fgrid">
            <div>
              <label htmlFor="f-email">Email Google</label>
              <input id="f-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label htmlFor="f-name">Họ tên</label>
              <input id="f-name" type="text" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            </div>
            <div>
              <label htmlFor="f-role">Vai trò</label>
              <select id="f-role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                {roleChoices.map((r) => <option key={r.code} value={r.code}>{r.label}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="f-status">Trạng thái</label>
              <select id="f-status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="active">Hoạt động</option>
                <option value="disabled">Khoá</option>
              </select>
            </div>
          </div>
          <div className="row-actions mt12">
            <button className="btn pri" disabled={busy}>{busy ? 'Đang lưu…' : 'Lưu'}</button>
            {form.email && <button className="btn" type="button" onClick={() => setForm(EMPTY)}>Làm mới</button>}
          </div>
          {msg && <p className="note ok mt12" role="status">{msg}</p>}
          {err && <p className="note bad mt12" role="alert">{err}</p>}
        </form>
      </Sec>

      <Sec title={`Danh sách thành viên (${rows.length})`} icon="team">
        <div className="panel" style={{ overflowX: 'auto', padding: 0 }}>
          <table className="tbl">
            <thead>
              <tr><th>Email</th><th>Họ tên</th><th>Vai trò</th><th>Trạng thái</th><th>Đăng nhập gần nhất</th><th></th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.email}>
                  <td>{r.email}</td>
                  <td>{r.full_name}</td>
                  <td><span className="badge info">{roleLabel(r.role)}</span></td>
                  <td>{r.status === 'active' ? <span className="badge ok">Hoạt động</span> : <span className="badge bad">Khoá</span>}</td>
                  <td>{r.last_login_at ? new Date(r.last_login_at).toLocaleString('vi-VN') : r.linked ? 'Có' : 'Chưa'}</td>
                  <td>
                    <button type="button" className="btn sm"
                      onClick={() => setForm({ email: r.email, full_name: r.full_name, role: r.role, status: r.status })}>
                      Sửa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>

      <MicroAdmin />
    </>
  );
}
