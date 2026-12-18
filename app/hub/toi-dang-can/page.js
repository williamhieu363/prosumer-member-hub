'use client';
import { PageHero, EmptyState, ResourceRow } from '../ui';
import { COLLECTIONS } from '../../../lib/content';
import { withPillarNames } from '../../../lib/resources';

export default function INeed() {
  const all = withPillarNames();
  return (
    <>
      <PageHero eyebrow="TÔI ĐANG CẦN" title="Tôi đang cần...">
        Chọn tình huống anh/chị đang gặp để xem đúng tài liệu cần dùng.
      </PageHero>
      {COLLECTIONS.length === 0 ? (
        <EmptyState icon="compass" title="Bộ sưu tập đang được chuẩn bị">
          Ban quản trị sẽ gom tài liệu theo từng tình huống tại đây.
        </EmptyState>
      ) : (
        COLLECTIONS.map((c) => (
          <section key={c.id} className="sec">
            <h2 className="pillar-h">{c.title}</h2>
            <div className="res-list">
              {all.filter((r) => c.resourceIds.includes(r.id)).map((r) => <ResourceRow key={r.id} r={r} />)}
            </div>
          </section>
        ))
      )}
    </>
  );
}
