'use client';
import Link from 'next/link';
import Icon from './Icon';
import { useHub } from './HubContext';

export function SectionTitle({ icon, children, action }) {
  return (
    <div className="sec-head">
      <h2 className="sec-title">
        <Icon name={icon} size={22} />
        <span>{children}</span>
      </h2>
      {action}
    </div>
  );
}

export function GoldIcon({ name, size = 'md' }) {
  return (
    <span className={`gold-icon gold-${size}`}>
      <Icon name={name} size={size === 'lg' ? 30 : 22} />
    </span>
  );
}

export function OutlineLink({ href, children }) {
  return (
    <Link href={href} className="pill-btn">
      {children}
    </Link>
  );
}

export function ResourceRow({ r }) {
  const { favorites, toggleFavorite } = useHub();
  const fav = favorites.includes(r.id);
  const tags = r.pillarNames.join(', ');
  const body = (
    <>
      <GoldIcon name={r.icon} />
      <span className="res-text">
        <span className="res-title">{r.title}</span>
        <span className="res-meta">
          {r.kind} · {tags}
          {!r.url && <span className="soon">Sắp có</span>}
        </span>
      </span>
      {r.url && <Icon name="chevron" className="res-chev" />}
    </>
  );
  return (
    <div className="res-row">
      {r.url ? (
        <a className="res-card" href={r.url} target="_blank" rel="noopener noreferrer">
          {body}
        </a>
      ) : (
        <div className="res-card is-soon">{body}</div>
      )}
      <button
        className={`star-btn ${fav ? 'is-on' : ''}`}
        onClick={() => toggleFavorite(r.id)}
        aria-label={fav ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
        aria-pressed={fav}
      >
        <Icon name="star" size={22} filled={fav} />
      </button>
    </div>
  );
}

export function EmptyState({ icon, title, children }) {
  return (
    <div className="empty">
      <GoldIcon name={icon} size="lg" />
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

export function PageHero({ eyebrow, title, children }) {
  return (
    <div className="hero">
      {eyebrow && <div className="hero-eyebrow">{eyebrow}</div>}
      <h1 className="hero-title">{title}</h1>
      {children && <p className="hero-sub">{children}</p>}
    </div>
  );
}
