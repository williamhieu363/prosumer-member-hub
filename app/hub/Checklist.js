'use client';
import { useState } from 'react';
import Icon from './Icon';
import { useHub } from './HubContext';
import { CHECKLIST_ICONS } from '../../lib/content';

export default function Checklist() {
  const { items, toggleItem } = useHub();
  const [openId, setOpenId] = useState(null);
  if (items.length === 0) return null;
  const done = items.filter((x) => x.done).length;
  const pct = Math.round((done / items.length) * 100);
  const noted = items.filter((x) => x.description);

  return (
    <>
      <div className="progress-card">
        <div className="progress-row">
          <span>Tiến độ của tôi</span>
          <strong>
            {done}/{items.length} · {pct}%
          </strong>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="task-list">
        {items.map((it, i) => {
          const isOpen = openId === it.item_id;
          return (
            <div key={it.item_id} className={`task ${it.done ? 'is-done' : ''}`}>
              <button
                className="task-main"
                onClick={() => setOpenId(isOpen ? null : it.item_id)}
                aria-expanded={isOpen}
              >
                <span className="task-num">{i + 1}</span>
                <Icon name={CHECKLIST_ICONS[i] || 'flag'} className="task-icon" />
                <span className="task-title">{it.title}</span>
                <Icon name="chevron" className={`task-chev ${isOpen ? 'is-open' : ''}`} />
              </button>
              <label className="task-check">
                <input type="checkbox" checked={it.done} onChange={() => toggleItem(it)} />
                <span>{it.done ? 'Đã hoàn thành' : 'Chưa hoàn thành'}</span>
              </label>
              {isOpen && (
                <div className="task-detail">
                  {it.description || 'Trao đổi với tuyến trên để được hướng dẫn chi tiết cho việc này.'}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {noted.length > 0 && (
        <div className="note-box">
          <strong>Mục tiêu 600 PV.</strong> {noted[noted.length - 1].description}
        </div>
      )}
    </>
  );
}
