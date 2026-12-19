'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabase';
import { MICRO_KIND } from '../../../lib/diemdanh';
import { Sec } from '../parts';

const EMPTY = { id: null, title: '', kind: 'video', url: '', minutes: 2, task: '', is_active: true };
const MESSAGES = {
  invalid_url: 'Liên kết phải bắt đầu bằng https://',
  not_allowed: 'Anh/chị không có quyền quản trị.',
  item_not_found: 'Không tìm thấy nội dung này.',
};

// Quản trị danh sách nội dung cho "10 việc nhỏ hôm nay" (Hub tự chọn 10 mục mỗi ngày cho từng người).
export default function MicroAdmin() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.rpc('pmh_admin_micro_list');
    if (error) setErr(MESSAGES[error.message] || 'Chưa tải được danh sách việc nhỏ.');
    else setRows(data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function save(e) {
    e.preventDefault();
    setErr('');
    setMsg('');
    setBusy(true);
    const { error } = await supabase.rpc('pmh_admin_micro_upsert', {
      p_id: form.id, p_title: form.title, p_kind: form.kind, p_url: form.url,
      p_minutes: Number(form.minutes) || 1, p_task: form.task, p_active: form.is_active,
    });
    setBusy(false);
    if (error) {
      setErr(MESSAGES[error.message] || 'Chưa lưu được nội dung.');
      return;
    }
    setMsg(`Đã lưu "${form.title.trim()}".`);
    setForm(EMPTY);
    load();
  }

  return (
    <Sec title={`Nội dung "10 việc nhỏ hôm nay" (${rows.filter((r) => r.is_active).length} đang bật)`} icon="log">
      <form onSubmit={save} className="panel">
        <p className="meta">Mỗi ngày Hub tự chọn 10 mục đang bật cho từng NPP. Nên có từ 20 mục trở lên để bộ mỗi ngày khác nhau. Gợi ý việc làm bằng 2 đến 3 ý, không giao câu bình luận mẫu.</p>
        <div className="fgrid">
          <div>
            <label htmlFor="m-title">Tiêu đề</label>
            <input id="m-title" type="text" required maxLength={120} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div>
            <label htmlFor="m-url">Liên kết (https://)</label>
            <input id="m-url" type="text" inputMode="url" required value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
          </div>
          <div>
            <label htmlFor="m-kind">Loại</label>
            <select id="m-kind" value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })}>
              {Object.entries(MICRO_KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="m-min">Số phút</label>
            <input id="m-min" type="text" inputMode="numeric" value={form.minutes} onChange={(e) => setForm({ ...form, minutes: e.target.value })} />
          </div>
          <div>
            <label htmlFor="m-task">Việc cần làm</label>
            <input id="m-task" type="text" maxLength={240} value={form.task} onChange={(e) => setForm({ ...form, task: e.target.value })} />
          </div>
          <div>
            <label htmlFor="m-on">Trạng thái</label>
            <select id="m-on" value={form.is_active ? '1' : '0'} onChange={(e) => setForm({ ...form, is_active: e.target.value === '1' })}>
              <option value="1">Đang bật</option>
              <option value="0">Tắt</option>
            </select>
          </div>
        </div>
        <div className="row-actions mt12">
          <button className="btn pri" disabled={busy}>{busy ? 'Đang lưu…' : form.id ? 'Lưu thay đổi' : 'Thêm nội dung'}</button>
          {(form.id || form.title) && <button className="btn" type="button" onClick={() => setForm(EMPTY)}>Làm mới</button>}
        </div>
        {msg && <p className="note ok mt12" role="status">{msg}</p>}
        {err && <p className="note bad mt12" role="alert">{err}</p>}
      </form>
      {rows.length > 0 && (
        <div className="panel mt12" style={{ overflowX: 'auto', padding: 0 }}>
          <table className="tbl">
            <thead><tr><th>Tiêu đề</th><th>Loại</th><th>Phút</th><th>Trạng thái</th><th></th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.title}</td>
                  <td>{MICRO_KIND[r.kind]}</td>
                  <td>{r.minutes}</td>
                  <td>{r.is_active ? <span className="badge ok">Đang bật</span> : <span className="badge bad">Tắt</span>}</td>
                  <td><button type="button" className="btn sm" onClick={() => setForm({ ...r })}>Sửa</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Sec>
  );
}
