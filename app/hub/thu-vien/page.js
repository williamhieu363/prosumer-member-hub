'use client';
import { useState } from 'react';
import { PageHero, ResourceRow } from '../ui';
import { PILLARS } from '../../../lib/content';
import { withPillarNames } from '../../../lib/resources';

export default function Library() {
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const list = withPillarNames().filter(
    (r) =>
      (filter === 'all' || r.pillars.includes(filter)) &&
      (!q || r.title.toLowerCase().includes(q.toLowerCase()))
  );
  return (
    <>
      <PageHero eyebrow="THƯ VIỆN" title="Thư viện học tập">
        Tài liệu, bài học và công cụ cho từng trụ cột 3S.
      </PageHero>
      <div className="filter-bar">
        <input
          className="search"
          type="search"
          placeholder="Tìm tài nguyên…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="chips">
          <button className={`chip ${filter === 'all' ? 'is-on' : ''}`} onClick={() => setFilter('all')}>Tất cả</button>
          {PILLARS.map((p) => (
            <button key={p.code} className={`chip ${filter === p.code ? 'is-on' : ''}`} onClick={() => setFilter(p.code)}>
              {p.vi}
            </button>
          ))}
        </div>
      </div>
      <div className="res-list">
        {list.map((r) => <ResourceRow key={r.id} r={r} />)}
        {list.length === 0 && <p className="muted">Không có tài nguyên phù hợp.</p>}
      </div>
    </>
  );
}
