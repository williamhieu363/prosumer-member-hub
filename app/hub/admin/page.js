'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabase';
import { ROLES, roleLabel, isManager } from '../../../lib/roles';
import { useMember } from '../useMember';
import Shell, { Gate } from '../Shell';

const EMPTY = { email: '', full_name: '', role: 'npp_new', status: 'active' };

const MESSAGES = {
  owner_only: 'Chỉ Chủ hệ thống mới cấp hoặc sửa vai trò Chủ hệ thống và Quản trị viên.',
  cannot_change_self: 'Không tự đổi vai trò hay tự khoá tài khoản của chính mình.',
  invalid_email: 'Email chưa đúng định dạng.',
  not_allowed: 'Anh/chị không có quyền quản trị.',
};

export default function Admin() {
  const { state, member, email, signOut } = useMember();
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
    if (state === 'ready' && isManager(member.role)) load();
  }, [state, member, load]);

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

  if (state !== 'ready') return <Gate state={state} email={email} onSignOut={signOut} />;
  if (!isManager(member.role)) {
    return (
      <Shell member={member} onSignOut={signOut}>
        <p className="error">{MESSAGES.not_allowed}</p>
      </Shell>
    );
  }

  const roleChoices = member.role === 'owner' ? ROLES : ROLES.filter((r) => r.code !== 'owner' && r.code !== 'admin');

  return (
    <Shell member={member} onSignOut={signOut}>
      <h1>Quản lý thành viên</h1>
      <p className="muted">Thêm email Google để cấp quyền vào Hub. Sửa lại cùng email để đổi vai trò hoặc khoá.</p>

      <div className="card" style={{ marginTop: 16 }}>
        <form onSubmit={save} className="form-row">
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
          <button className="btn" disabled={busy}>{busy ? 'Đang lưu…' : 'Lưu'}</button>
        </form>
        {msg && <p style={{ color: 'var(--green)', marginBottom: 0 }}>{msg}</p>}
        {err && <p className="error" style={{ marginBottom: 0 }}>{err}</p>}
      </div>

      <h2>Danh sách ({rows.length})</h2>
      <div className="card" style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr><th>Email</th><th>Họ tên</th><th>Vai trò</th><th>Trạng thái</th><th>Đã đăng nhập</th><th></th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.email}>
                <td>{r.email}</td>
                <td>{r.full_name}</td>
                <td>{roleLabel(r.role)}</td>
                <td>{r.status === 'active' ? 'Hoạt động' : 'Khoá'}</td>
                <td>{r.last_login_at ? new Date(r.last_login_at).toLocaleString('vi-VN') : (r.linked ? 'Có' : 'Chưa')}</td>
                <td>
                  <button type="button" className="btn" style={{ padding: '4px 10px', fontSize: '.85rem' }}
                    onClick={() => setForm({ email: r.email, full_name: r.full_name, role: r.role, status: r.status })}>
                    Sửa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}
