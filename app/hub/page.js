'use client';
import Link from 'next/link';
import { useHub } from './HubContext';
import Checklist from './Checklist';
import AppTiles from './AppTiles';
import { SectionTitle, GoldIcon, OutlineLink, ResourceRow, PageHero } from './ui';
import { PILLARS, LANDING_PAGES, COLLECTIONS } from '../../lib/content';
import { withPillarNames, countByPillar } from '../../lib/resources';
import { roleLabel } from '../../lib/roles';

export default function HubHome() {
  const { member, items, err, favorites } = useHub();
  const name = member.full_name ? `, ${member.full_name}` : '';
  const sub =
    member.role === 'npp_new'
      ? 'Bắt đầu nhẹ nhàng từ lộ trình nhập môn.'
      : `Chào mừng anh/chị${name}. Mọi công cụ làm việc đều ở đây.`;
  const resources = withPillarNames().slice(0, 4);

  return (
    <>
      <PageHero eyebrow={roleLabel(member.role).toUpperCase()} title="Chào mừng đến Prosumer Hub">
        {sub}
      </PageHero>
      {err && <p className="error">{err}</p>}

      {items.length > 0 && (
        <section className="sec">
          <SectionTitle icon="flag">{items.length} công việc nhập môn của tôi</SectionTitle>
          <Checklist />
        </section>
      )}

      <section className="sec">
        <SectionTitle icon="layers">3S — Ba trụ cột</SectionTitle>
        <div className="pillar-grid">
          {PILLARS.map((p) => (
            <Link key={p.code} href={`/hub/3s#${p.code}`} className="pillar-card">
              <GoldIcon name={p.icon} />
              <span className="pillar-name">{p.name}</span>
              <span className="pillar-vi">{p.vi}</span>
              <span className="pillar-count">{countByPillar(p.code)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec">
        <SectionTitle icon="grid" action={<OutlineLink href="/hub/ung-dung">Tất cả ứng dụng</OutlineLink>}>
          Ứng dụng của bạn
        </SectionTitle>
        <AppTiles />
      </section>

      <section className="sec">
        <SectionTitle icon="book" action={<OutlineLink href="/hub/thu-vien">Thư viện học tập</OutlineLink>}>
          Tài nguyên học tập phù hợp
        </SectionTitle>
        <div className="res-list">
          {resources.map((r) => (
            <ResourceRow key={r.id} r={r} />
          ))}
        </div>
      </section>

      <section className="sec">
        <SectionTitle icon="compass">Lối tắt</SectionTitle>
        <div className="shortcut-grid">
          <Link href="/hub/landing" className="shortcut">
            <GoldIcon name="layout" />
            <span><strong>Kho Landing Page</strong><small>{LANDING_PAGES.length} mẫu</small></span>
          </Link>
          <Link href="/hub/toi-dang-can" className="shortcut">
            <GoldIcon name="compass" />
            <span><strong>Tôi đang cần...</strong><small>{COLLECTIONS.length} bộ sưu tập</small></span>
          </Link>
          <Link href="/hub/yeu-thich" className="shortcut">
            <GoldIcon name="heart" />
            <span><strong>Yêu thích</strong><small>{favorites.length} mục</small></span>
          </Link>
        </div>
      </section>
    </>
  );
}
