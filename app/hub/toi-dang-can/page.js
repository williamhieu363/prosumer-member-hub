'use client';
import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useHub } from '../HubContext';
import { Ico } from '../Sprite';
import { Cards, Empty, PageHead } from '../parts';
import { NEEDS } from '../../../lib/catalog';

function View() {
  const { pick } = useHub();
  const id = useSearchParams().get('n');
  const head = <PageHead title="Tôi đang cần…" intro="Bộ sưu tập soạn sẵn theo nhu cầu thường gặp." icon="need" />;
  const n = NEEDS.find((x) => x.id === id);
  if (n) {
    const list = pick(n.ids);
    return (
      <>
        {head}
        <Link className="btn sm mb8" href="/hub/toi-dang-can"><Ico name="back" />Quay lại</Link>
        <div className="card-top mb8"><span className="ibox"><Ico name={n.icon} /></span><h2>{n.title}</h2></div>
        <p>{n.desc}</p>
        <Cards list={list} empty="Bộ sưu tập này chưa có mục phù hợp với vai trò của bạn." />
      </>
    );
  }
  const shown = NEEDS.map((x) => ({ ...x, k: pick(x.ids).length })).filter((x) => x.k);
  return (
    <>
      {head}
      {shown.length ? (
        <div className="grid">
          {shown.map((x) => (
            <Link key={x.id} className="tile big" href={'/hub/toi-dang-can?n=' + x.id}>
              <span className="ibox lg"><Ico name={x.icon} /></span>
              <span className="tx"><strong>{x.title}</strong><span className="meta">{x.desc}</span></span>
              <span className="cnt" aria-label={x.k + ' tài nguyên'}>{x.k}</span>
            </Link>
          ))}
        </div>
      ) : (
        <Empty>Chưa có bộ sưu tập nào phù hợp với vai trò của bạn.</Empty>
      )}
    </>
  );
}

export default function Page() {
  return <Suspense fallback={null}><View /></Suspense>;
}
