'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { isManager } from '../../lib/roles';
import { useMember } from './useMember';
import Shell, { Gate } from './Shell';

export default function Hub() {
  const { state, member, email, signOut } = useMember();
  const [links, setLinks] = useState([]);
  const [items, setItems] = useState([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (state !== 'ready') return;
    supabase.rpc('pmh_my_links').then(({ data, error }) => {
      if (error) setErr('Chưa tải được danh sách công cụ.');
      else setLinks(data || []);
    });
    supabase.rpc('pmh_my_checklist').then(({ data }) => setItems(data || []));
  }, [state]);

  async function toggle(item) {
    const next = !item.done;
    setItems((xs) => xs.map((x) => (x.item_id === item.item_id ? { ...x, done: next } : x)));
    const { error } = await supabase.rpc('pmh_set_checklist', { p_item_id: item.item_id, p_done: next });
    if (error) {
      setItems((xs) => xs.map((x) => (x.item_id === item.item_id ? { ...x, done: !next } : x)));
      setErr('Chưa lưu được mục checklist, anh/chị thử lại.');
    }
  }

  if (state !== 'ready') return <Gate state={state} email={email} onSignOut={signOut} />;

  const doneCount = items.filter((x) => x.done).length;

  return (
    <Shell member={member} onSignOut={signOut}>
      <h1>Xin chào {member.full_name || ''}</h1>
      <p className="muted">Chọn công cụ để bắt đầu làm việc hôm nay.</p>
      {err && <p className="error">{err}</p>}

      <h2>Công cụ của anh/chị</h2>
      <div className="grid">
        {links.map((l) => (
          <a key={l.slug} className="card link-card" href={l.url} target="_blank" rel="noopener noreferrer">
            <h3>{l.title}</h3>
            <p>{l.description}</p>
          </a>
        ))}
        {links.length === 0 && <p className="muted">Chưa có công cụ nào cho vai trò này.</p>}
      </div>

      {items.length > 0 && (
        <>
          <h2>Checklist khởi đầu · {doneCount}/{items.length}</h2>
          <div className="card">
            {items.map((it) => (
              <label key={it.item_id} className="check" style={{ color: 'inherit', fontSize: '1rem' }}>
                <input type="checkbox" checked={it.done} onChange={() => toggle(it)} />
                <span>
                  <span className={it.done ? 'done' : ''}><strong>{it.title}</strong></span>
                  {it.description && <span className="muted" style={{ display: 'block', fontSize: '.9rem' }}>{it.description}</span>}
                </span>
              </label>
            ))}
          </div>
        </>
      )}

      {isManager(member.role) && (
        <>
          <h2>Quản trị</h2>
          <a className="btn" href="/hub/admin" style={{ textDecoration: 'none' }}>Quản lý thành viên</a>
        </>
      )}
    </Shell>
  );
}
