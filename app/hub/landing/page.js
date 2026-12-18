'use client';
import { PageHero, EmptyState, GoldIcon } from '../ui';
import { LANDING_PAGES } from '../../../lib/content';

export default function Landing() {
  return (
    <>
      <PageHero eyebrow="LANDING PAGE" title="Kho Landing Page">
        Mẫu trang giới thiệu để anh/chị chia sẻ với khách hàng và người tiềm năng.
      </PageHero>
      {LANDING_PAGES.length === 0 ? (
        <EmptyState icon="layout" title="Kho mẫu đang được chuẩn bị">
          Ban quản trị sẽ bổ sung các mẫu landing page tại đây.
        </EmptyState>
      ) : (
        <div className="app-grid">
          {LANDING_PAGES.map((p) => (
            <a key={p.id} className="app-card" href={p.url} target="_blank" rel="noopener noreferrer">
              <GoldIcon name="layout" size="lg" />
              <span><span className="app-card-title">{p.title}</span><span className="app-card-desc">{p.description}</span></span>
            </a>
          ))}
        </div>
      )}
    </>
  );
}
