'use client';
import { PageHero, GoldIcon, ResourceRow } from '../ui';
import { PILLARS } from '../../../lib/content';
import { withPillarNames } from '../../../lib/resources';

export default function ThreeS() {
  const all = withPillarNames();
  return (
    <>
      <PageHero eyebrow="3S" title="Ba trụ cột của Prosumer">
        Selling, Sponsoring và Servicing: Bán hàng, Bảo trợ và Chăm sóc.
      </PageHero>
      {PILLARS.map((p) => {
        const list = all.filter((r) => r.pillars.includes(p.code));
        return (
          <section key={p.code} id={p.code} className="sec">
            <div className="pillar-head">
              <GoldIcon name={p.icon} size="lg" />
              <div>
                <h2 className="pillar-h">{p.name} <span>· {p.vi}</span></h2>
                <p className="muted" style={{ margin: 0 }}>{p.desc}</p>
              </div>
            </div>
            <div className="res-list">
              {list.map((r) => <ResourceRow key={r.id} r={r} />)}
              {list.length === 0 && <p className="muted">Chưa có tài nguyên cho trụ cột này.</p>}
            </div>
          </section>
        );
      })}
    </>
  );
}
