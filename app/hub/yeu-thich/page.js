'use client';
import { PageHero, EmptyState, ResourceRow } from '../ui';
import { useHub } from '../HubContext';
import { withPillarNames } from '../../../lib/resources';

export default function Favorites() {
  const { favorites } = useHub();
  const list = withPillarNames().filter((r) => favorites.includes(r.id));
  return (
    <>
      <PageHero eyebrow="YÊU THÍCH" title="Yêu thích">
        Tài nguyên anh/chị đã đánh dấu sao, lưu trên trình duyệt này.
      </PageHero>
      {list.length === 0 ? (
        <EmptyState icon="heart" title="Chưa có mục yêu thích">
          Bấm vào ngôi sao bên cạnh một tài nguyên để lưu vào đây.
        </EmptyState>
      ) : (
        <div className="res-list">{list.map((r) => <ResourceRow key={r.id} r={r} />)}</div>
      )}
    </>
  );
}
