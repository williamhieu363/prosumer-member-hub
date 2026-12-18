'use client';
import { useHub } from './HubContext';
import { GoldIcon } from './ui';
import { APP_ICONS } from '../../lib/content';

export default function AppTiles({ big = false }) {
  const { links } = useHub();
  if (links.length === 0) return <p className="muted">Chưa có ứng dụng nào cho vai trò này.</p>;
  if (big) {
    return (
      <div className="app-grid">
        {links.map((l) => (
          <a key={l.slug} className="app-card" href={l.url} target="_blank" rel="noopener noreferrer">
            <GoldIcon name={APP_ICONS[l.slug] || 'grid'} size="lg" />
            <span>
              <span className="app-card-title">{l.title}</span>
              <span className="app-card-desc">{l.description}</span>
            </span>
          </a>
        ))}
      </div>
    );
  }
  return (
    <div className="app-tiles">
      {links.map((l) => (
        <a key={l.slug} className="app-tile" href={l.url} target="_blank" rel="noopener noreferrer">
          <GoldIcon name={APP_ICONS[l.slug] || 'grid'} size="xl" />
          <span>{l.title}</span>
        </a>
      ))}
    </div>
  );
}
