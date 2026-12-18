'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useHub } from './HubContext';
import { Ico } from './Sprite';
import { Cover, Thumb } from './Art';
import { roleLabel } from '../../lib/roles';
import {
  AUD, AUD_LABEL, CATS, CAT_SHORT, CAT_ICON, COVER_LABEL, MEMBER_ROLES, NEEDS, ONBOARDING, PILLARS,
  TYPE_ICON, TYPE_LABEL, norm,
} from '../../lib/catalog';

export const iconFor = (r) => r.icon || TYPE_ICON[r.type] || 'doc';
export const audText = (r) => AUD_LABEL[r.aud] || 'Mọi NPP';
const ext = { target: '_blank', rel: 'noopener noreferrer' };

export function PageHead({ title, intro, icon }) {
  return (
    <>
      <h1>{icon && <Ico name={icon} />} {title}</h1>
      {intro && <p>{intro}</p>}
    </>
  );
}

export function Sec({ title, icon, more, cls, children }) {
  return (
    <section className={'sec' + (cls ? ' ' + cls : '')}>
      <div className="sec-h">
        <h2>{icon && <Ico name={icon} />}{title}</h2>
        {more && <Link className="btn sm" href={more.href}>{more.label}</Link>}
      </div>
      {children}
    </section>
  );
}

export function Hero({ tag, title, lead, cmp, children }) {
  return (
    <div className={'hero' + (cmp ? ' cmp' : '')}>
      <span className="tag">{tag}</span>
      <h1>{title}</h1>
      <p>{lead}</p>
      {children && <div className="hero-acts">{children}</div>}
    </div>
  );
}

export function Empty({ children }) {
  return <div className="empty"><p>{children}</p></div>;
}

export function StateBadge({ r }) {
  return r.url ? <span className="badge ok">Sẵn sàng</span> : <span className="badge soon">Sắp có</span>;
}

export function FavBtn({ r, label }) {
  const { favorites, toggleFavorite } = useHub();
  const on = favorites.includes(r.id);
  return (
    <button className="btn fav" type="button" aria-pressed={on} onClick={() => toggleFavorite(r.id)}
      aria-label={(on ? 'Bỏ yêu thích ' : 'Thêm yêu thích ') + r.title}>
      <Ico name={on ? 'star-f' : 'star'} />{label && (on ? ' Bỏ yêu thích' : ' Thêm yêu thích')}
    </button>
  );
}

const catBadges = (r) => (r.cats || []).map((c) => <span key={c} className="badge">{CAT_SHORT[c]}</span>);

export function Card({ r }) {
  const { openDetail } = useHub();
  const top = (
    <div className="card-top">
      <span className="badge info">{TYPE_LABEL[r.type]}</span>
      <StateBadge r={r} />
    </div>
  );
  const act = (
    <div className="card-actions">
      <button className="btn" type="button" onClick={() => openDetail(r.id)}>Xem chi tiết</button>
      <FavBtn r={r} />
    </div>
  );
  if (r.type === 'landing') {
    return (
      <article className="card">
        <Thumb r={r} />
        {top}
        <h3>{r.title}</h3>
        <p className="meta"><strong>Mục đích:</strong> {r.purpose}</p>
        <div className="card-top">{catBadges(r)}</div>
        <p className="meta">Đối tượng: {audText(r)}</p>
        {act}
      </article>
    );
  }
  if (r.type === 'app' || !r.cover) {
    return (
      <article className="card h">
        <div className="cv"><span className="ibox lg"><Ico name={iconFor(r)} /></span></div>
        <div className="cb">{top}<h3>{r.title}</h3><p>{r.summary}</p><p className="meta">Đối tượng: {audText(r)}</p>{act}</div>
      </article>
    );
  }
  return (
    <article className="card h">
      <div className="cv"><Cover r={r} /></div>
      <div className="cb">
        {top}<h3>{r.title}</h3><p>{r.summary}</p>
        <div className="card-top"><span className="badge">{COVER_LABEL[r.cover]}</span>{catBadges(r)}</div>
        {act}
      </div>
    </article>
  );
}

export function Cards({ list, empty }) {
  if (!list.length) return <Empty>{empty || 'Chưa có tài nguyên phù hợp với vai trò của bạn.'}</Empty>;
  return <div className="grid">{list.map((r) => <Card key={r.id} r={r} />)}</div>;
}

export function AppTile({ r }) {
  const { openDetail } = useHub();
  const inner = (
    <>
      <span className="ibox"><Ico name={iconFor(r)} /></span>
      <span className="al">{r.title}</span>
    </>
  );
  if (r.url) return <a className="app" href={r.url} {...ext} title={'Mở ' + r.title}>{inner}</a>;
  return (
    <button className="app" type="button" onClick={() => openDetail(r.id)}>
      {inner}<span className="badge soon">Sắp có</span>
    </button>
  );
}

export function AppGrid({ list, empty }) {
  if (!list.length) return <Empty>{empty || 'Chưa có ứng dụng cho vai trò của bạn.'}</Empty>;
  return <div className="appgrid">{list.map((r) => <AppTile key={r.id} r={r} />)}</div>;
}

export function MyApps() {
  const { visible } = useHub();
  return <AppGrid list={visible.filter((r) => r.type === 'app' || r.type === 'library')} />;
}

export function MRows({ list, empty }) {
  const { openDetail } = useHub();
  if (!list.length) return <Empty>{empty || 'Chưa có tài nguyên phù hợp với vai trò của bạn.'}</Empty>;
  return (
    <ul className="list">
      {list.map((r) => (
        <li key={r.id} className="mrow">
          <button className="mr-main" type="button" onClick={() => openDetail(r.id)}>
            <span className="ibox"><Ico name={iconFor(r)} /></span>
            <span className="mr-t">
              <strong>{r.title}</strong>
              <span className="sub">
                {TYPE_LABEL[r.type]} · {(r.cats || []).map((c) => CAT_SHORT[c]).join(', ')}{r.url ? '' : ' · Sắp có'}
              </span>
            </span>
            <Ico name="chev" className="ch" />
          </button>
          <FavBtn r={r} />
        </li>
      ))}
    </ul>
  );
}

export function count3s(visible, c) {
  return visible.filter((r) => (r.cats || []).includes(c)).length;
}

export function Tiles3S({ compact }) {
  const { visible } = useHub();
  return (
    <div className={'t3' + (compact ? ' c' : '')}>
      {PILLARS.map((c) => {
        const [en, vi] = CATS[c].split(' — ');
        const n = count3s(visible, c);
        return (
          <Link key={c} className="tile" href={'/hub/3s?c=' + c}>
            <span className="ibox"><Ico name={CAT_ICON[c]} /></span>
            <strong>{en}</strong>
            <span className="vi">{vi}</span>
            <span className="cnt" aria-label={n + ' tài nguyên'}>{n}</span>
            <span className="sub">tài nguyên</span>
          </Link>
        );
      })}
    </div>
  );
}

export function QuickGrid() {
  const { visible, pick, favorites } = useHub();
  const nl = visible.filter((r) => r.type === 'landing').length;
  const nn = NEEDS.filter((n) => pick(n.ids).length).length;
  const nf = pick(favorites).length;
  const Q = ({ href, icon, t, s }) => (
    <Link className="tile" href={href}>
      <span className="ibox"><Ico name={icon} /></span>
      <span className="tx"><strong>{t}</strong><span className="sub">{s}</span></span>
    </Link>
  );
  return (
    <div className="qg">
      <Q href="/hub/landing" icon="landing" t="Kho Landing Page" s={nl + ' mẫu'} />
      <Q href="/hub/toi-dang-can" icon="need" t="Tôi đang cần…" s={nn + ' bộ sưu tập'} />
      <Q href="/hub/yeu-thich" icon="heart" t="Yêu thích" s={nf + ' mục'} />
      <Q href="/hub/thu-vien" icon="book" t="Thư viện học tập" s="Bài học và tài liệu" />
    </div>
  );
}

/* ---------- Danh mục: tìm kiếm, bộ lọc thu gọn, kết quả ngay bên dưới ---------- */
const EMPTY_F = { q: '', cat: 'all', type: 'all', role: 'all' };

export function searchList(list, f, types, fixedCat) {
  const q = norm(f.q).split(/\s+/).filter(Boolean);
  return list.filter((r) => {
    if (types && !types.includes(r.type)) return false;
    const cat = fixedCat || f.cat;
    if (cat !== 'all' && !(r.cats || []).includes(cat)) return false;
    if (f.type !== 'all' && r.type !== f.type) return false;
    if (f.role !== 'all' && r.aud && !(AUD[r.aud] || []).includes(f.role)) return false;
    if (!q.length) return true;
    const hay = norm([r.title, r.summary, r.purpose, r.tags, (r.cats || []).map((c) => CATS[c]).join(' '), TYPE_LABEL[r.type]].join(' '));
    return q.every((w) => hay.includes(w));
  });
}

function Chip({ on, onClick, children }) {
  return <button className="chip" type="button" aria-pressed={on} onClick={onClick}>{children}</button>;
}

export function Catalog({ k, types, fixedCat, apps }) {
  const { visible } = useHub();
  const [f, setF] = useState(EMPTY_F);
  const [open, setOpen] = useState(false);
  useEffect(() => setF(EMPTY_F), [fixedCat]);
  const list = useMemo(() => searchList(visible, f, types, fixedCat), [visible, f, types, fixedCat]);
  const set = (p) => setF((x) => ({ ...x, ...p }));
  const n = (!fixedCat && f.cat !== 'all' ? 1 : 0) + (f.type !== 'all' ? 1 : 0) + (f.role !== 'all' ? 1 : 0);
  return (
    <>
      <div className="toolbar">
        <div className="qs">
          <Ico name="search" />
          <input type="search" value={f.q} onChange={(e) => set({ q: e.target.value })} placeholder="Tìm tên, danh mục…"
            aria-label="Tìm theo tên, danh mục, mô tả; có dấu hoặc không dấu" autoComplete="off" spellCheck={false} />
        </div>
        <button className="btn fbtn" type="button" aria-expanded={open} aria-controls={'fp-' + k} onClick={() => setOpen((o) => !o)}>
          <Ico name="filter" />Bộ lọc{n > 0 && <span className="n">{n}</span>}
        </button>
      </div>
      <div className="panel fp" id={'fp-' + k} hidden={!open}>
        {!fixedCat && (
          <>
            <div className="lbl">Danh mục</div>
            <div className="chips">
              <Chip on={f.cat === 'all'} onClick={() => set({ cat: 'all' })}>Tất cả</Chip>
              {Object.keys(CATS).map((c) => <Chip key={c} on={f.cat === c} onClick={() => set({ cat: c })}>{CAT_SHORT[c]}</Chip>)}
            </div>
          </>
        )}
        {types && types.length > 1 && (
          <>
            <div className="lbl">Loại</div>
            <div className="chips">
              <Chip on={f.type === 'all'} onClick={() => set({ type: 'all' })}>Tất cả</Chip>
              {types.map((t) => <Chip key={t} on={f.type === t} onClick={() => set({ type: t })}>{TYPE_LABEL[t]}</Chip>)}
            </div>
          </>
        )}
        <div className="lbl">Đối tượng</div>
        <div className="chips">
          <Chip on={f.role === 'all'} onClick={() => set({ role: 'all' })}>Mọi vai trò</Chip>
          {MEMBER_ROLES.map((r) => <Chip key={r} on={f.role === r} onClick={() => set({ role: r })}>{roleLabel(r)}</Chip>)}
        </div>
        <div className="mt12">
          <button className="btn sm" type="button" onClick={() => setF(EMPTY_F)}><Ico name="reset" />Đặt lại bộ lọc</button>
        </div>
      </div>
      {n > 0 && (
        <div className="chips">
          {!fixedCat && f.cat !== 'all' && <button className="chip rm" type="button" onClick={() => set({ cat: 'all' })}>Danh mục: {CAT_SHORT[f.cat]} <Ico name="close" /></button>}
          {f.type !== 'all' && <button className="chip rm" type="button" onClick={() => set({ type: 'all' })}>Loại: {TYPE_LABEL[f.type]} <Ico name="close" /></button>}
          {f.role !== 'all' && <button className="chip rm" type="button" onClick={() => set({ role: 'all' })}>Đối tượng: {roleLabel(f.role)} <Ico name="close" /></button>}
        </div>
      )}
      <p className="rm" role="status">Hiển thị {list.length} tài nguyên</p>
      {!list.length ? (
        <div className="empty">
          <h3>Không tìm thấy tài nguyên phù hợp</h3>
          <p>Thử bỏ bớt bộ lọc hoặc đổi từ khóa. Có thể tìm không dấu, ví dụ “bao tro”.</p>
          <button className="btn" type="button" onClick={() => setF(EMPTY_F)}>Xóa bộ lọc và từ khóa</button>
        </div>
      ) : apps ? <AppGrid list={list} /> : <Cards list={list} />}
    </>
  );
}

/* ---------- Khung chi tiết ---------- */
export function DetailDialog() {
  const { detailId, byId, closeDetail } = useHub();
  const r = detailId ? byId(detailId) : null;
  useEffect(() => {
    if (!r) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeDetail();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [r, closeDetail]);
  if (!r) return null;
  const visual = r.type === 'landing' ? <Thumb r={r} /> : r.cover ? <Cover r={r} /> : <span className="ibox lg"><Ico name={iconFor(r)} /></span>;
  return (
    <div className="scrim" onClick={(e) => e.target === e.currentTarget && closeDetail()}>
      <div className="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
        <div className="dlg-head">
          <h2 id="dlg-t">{r.title}</h2>
          <button className="btn" type="button" onClick={closeDetail} aria-label="Đóng chi tiết"><Ico name="close" /></button>
        </div>
        {r.type === 'landing' && <div className="my8">{visual}</div>}
        <div className={r.type === 'landing' ? '' : 'hd'}>
          {r.type !== 'landing' && visual}
          <div>
            <div className="card-top my8"><span className="badge info">{TYPE_LABEL[r.type]}</span><StateBadge r={r} /></div>
            <p>{r.summary}</p>
          </div>
        </div>
        <dl className="kv">
          <dt>Danh mục</dt><dd>{(r.cats || []).map((c) => CATS[c]).join(', ') || '—'}</dd>
          {r.purpose && <><dt>Mục đích sử dụng</dt><dd>{r.purpose}</dd></>}
          {r.cover && r.type !== 'landing' && <><dt>Nhóm tài nguyên</dt><dd>{COVER_LABEL[r.cover]}</dd></>}
          <dt>Đối tượng</dt><dd>{audText(r)}</dd>
          <dt>Tình trạng</dt><dd>{r.url ? 'Đã có liên kết, mở trong thẻ mới.' : 'Đang biên soạn. Hub sẽ mở được khi có liên kết chính thức.'}</dd>
        </dl>
        <div className="row-actions">
          {r.url ? (
            <a className="btn pri" href={r.url} {...ext}><Ico name="external" /> Mở {r.type === 'app' ? 'ứng dụng' : 'tài nguyên'}</a>
          ) : (
            <span className="btn pri" aria-disabled="true">Sắp có</span>
          )}
          <FavBtn r={r} label />
        </div>
      </div>
    </div>
  );
}

/* ---------- 7 công việc nhập môn ---------- */
function OnbResource({ pair }) {
  const { byId, openDetail } = useHub();
  const [name, id] = pair;
  const r = id ? byId(id) : null;
  if (!r) return <li><span className="badge">{name} · Chưa kết nối</span></li>;
  if (r.url) return <li><a className="btn sm" href={r.url} {...ext}>{name}</a></li>;
  return <li><button type="button" className="btn sm" onClick={() => openDetail(r.id)}>{name} <span className="meta">(sắp có)</span></button></li>;
}

export function Onboarding() {
  const { items, toggleItem } = useHub();
  const [expanded, setExpanded] = useState({});
  if (!items.length) return null;
  const done = items.filter((x) => x.done).length;
  const total = items.length;
  const pct = Math.round((done * 100) / total);
  return (
    <section className="sec tight d23" aria-labelledby="d23-heading">
      <div className="sec-h"><h2 id="d23-heading"><Ico name="flag" />{total} công việc nhập môn của tôi</h2></div>
      <div className="d23-progress">
        <span id="d23-progress-label">Tiến độ</span>
        <strong role="status">{done}/{total} · {pct}%</strong>
        <progress aria-labelledby="d23-progress-label" max={total} value={done} />
      </div>
      <span className="vh" id="d23-done-label">Hoàn thành công việc</span>
      <ol className="d23-list" role="list">
        {items.map((it, i) => {
          const g = ONBOARDING[i];
          const n = i + 1;
          const open = !!expanded[n];
          return (
            <li key={it.item_id} className={'d23-task' + (it.done ? ' is-done' : '')}>
              <div className="d23-row">
                <h3>
                  <button className="d23-expand" type="button" aria-expanded={open} aria-controls={'d23-detail-' + n}
                    onClick={() => setExpanded((x) => ({ ...x, [n]: !x[n] }))}>
                    <span className="d23-number" aria-hidden="true">{n}</span>
                    <Ico name={g ? g.icon : 'check'} />
                    <span id={'d23-task-' + n}>{it.title}</span>
                    <Ico name="chev" className="d23-chevron" />
                  </button>
                </h3>
                <label className="d23-mark">
                  <input type="checkbox" checked={!!it.done} onChange={() => toggleItem(it)} aria-labelledby={'d23-done-label d23-task-' + n} />
                  <span className="meta" aria-hidden="true">{it.done ? 'Đã hoàn thành' : 'Chưa hoàn thành'}</span>
                </label>
              </div>
              <div className="d23-detail" id={'d23-detail-' + n} hidden={!open}>
                <p>{g ? g.guide : it.description}</p>
                {g && <p><strong>Hoàn thành khi</strong> {g.criterion}</p>}
                {g && (
                  <ul className="d23-resources" role="list" aria-label="Tài nguyên hỗ trợ">
                    {g.resources.map((p) => <OnbResource key={p[0]} pair={p} />)}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="note info d23-pv">
        <strong>Mục tiêu 600 PV.</strong> Đánh dấu việc 7 khi đã lập kế hoạch. Tích ô không xác nhận đã đạt 600 PV. Đây là mục tiêu tự nguyện,
        không phải điều kiện thành viên hay yêu cầu mua hoặc tích trữ sản phẩm.
      </p>
    </section>
  );
}
