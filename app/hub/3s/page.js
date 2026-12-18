'use client';
import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useHub } from '../HubContext';
import { Ico } from '../Sprite';
import { Catalog, PageHead, Tiles3S, count3s } from '../parts';
import { CATS, CAT_ICON, CAT_SHORT, EXTRA_CATS } from '../../../lib/catalog';

function View() {
  const { visible } = useHub();
  const cur = useSearchParams().get('c');
  const head = <PageHead title="3S — Ba trụ cột kinh doanh" intro="Chọn một trụ cột để xem tài nguyên liên quan." icon="3s" />;
  if (!cur || !CATS[cur]) {
    return (
      <>
        {head}
        <Tiles3S />
        <div className="lbl">Danh mục bổ sung (không phải định nghĩa 3S)</div>
        <div className="qg">
          {EXTRA_CATS.map((c) => (
            <Link key={c} className="tile" href={'/hub/3s?c=' + c}>
              <span className="ibox"><Ico name={CAT_ICON[c]} /></span>
              <span className="tx"><strong>{CATS[c]}</strong><span className="sub">{count3s(visible, c)} tài nguyên · bộ lọc bổ sung</span></span>
            </Link>
          ))}
        </div>
      </>
    );
  }
  return (
    <>
      {head}
      <Link className="btn sm mb8" href="/hub/3s"><Ico name="back" />Quay lại</Link>
      <div className="chips">
        <Link className="chip" href="/hub/3s">Tổng quan 3S</Link>
        {Object.keys(CATS).map((c) => (
          <Link key={c} className="chip" href={'/hub/3s?c=' + c} aria-current={cur === c ? "page" : undefined}>{CAT_SHORT[c]}</Link>
        ))}
      </div>
      <h2>{CATS[cur]}</h2>
      {EXTRA_CATS.includes(cur) && <p className="note info">Đây là danh mục bổ sung, không phải một phần định nghĩa 3S.</p>}
      <Catalog k={'3s-' + cur} fixedCat={cur} />
    </>
  );
}

export default function Page() {
  return <Suspense fallback={null}><View /></Suspense>;
}
