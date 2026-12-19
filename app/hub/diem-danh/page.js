'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabase';
import { useHub } from '../HubContext';
import BoardView from './BoardView';

const ERR = {
  daily_cap: 'Hôm nay đã ghi đủ số lần tối đa cho hành động này.',
  auto_only: 'Học bài BTC tự ghi từ Học viện, không cần bấm.',
  not_allowed: 'Tài khoản chưa được cấp quyền vào Hub.',
};

export default function DiemDanh() {
  const { openDetail, viewAs } = useHub();
  const [board, setBoard] = useState(null);
  const [micro, setMicro] = useState([]);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState('');
  const [panel, setPanel] = useState('');

  const load = useCallback(async () => {
    const [b, m] = await Promise.all([supabase.rpc('pmh_action_board'), supabase.rpc('pmh_micro_today')]);
    if (b.error) setErr(ERR[b.error.message] || 'Chưa tải được bảng điểm danh. Anh/chị tải lại trang.');
    else setBoard(b.data);
    if (!m.error) setMicro(m.data || []);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function tap(code, delta) {
    setErr('');
    setBusy(code + delta);
    const { error } = await supabase.rpc('pmh_action_tap', { p_code: code, p_delta: delta });
    setBusy('');
    if (error) setErr(ERR[error.message] || 'Chưa ghi được, anh/chị thử lại.');
    await load();
  }

  async function setMicroDone(item) {
    const next = !item.done;
    setMicro((xs) => xs.map((x) => (x.id === item.id ? { ...x, done: next } : x)));
    const { error } = await supabase.rpc('pmh_micro_set', { p_item_id: item.id, p_done: next });
    if (error) setErr('Chưa lưu được việc nhỏ, anh/chị thử lại.');
    load();
  }

  async function refreshMicro() {
    await supabase.rpc('pmh_micro_refresh');
    load();
  }

  if (!board) {
    return err ? <p className="note bad" role="alert">{err}</p> : <p className="note" role="status">Đang tải bảng điểm danh…</p>;
  }

  return (
    <BoardView board={board} micro={micro} err={err} busy={busy} panel={panel} setPanel={setPanel}
      tap={tap} setMicroDone={setMicroDone} refreshMicro={refreshMicro}
      openJournal={() => openDetail('so-tay')} viewAs={viewAs} />
  );
}
