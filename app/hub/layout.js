'use client';
import './hub.css';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMember } from './useMember';
import { Gate } from './Shell';
import { HubProvider, useHub } from './HubContext';
import { Sprite, Ico } from './Sprite';
import { DetailDialog } from './parts';
import { ADMIN_NAV, BOTTOM, BOTTOM_LABEL, MEMBER_ROLES, NAV } from '../../lib/catalog';
import { roleLabel } from '../../lib/roles';

export default function HubLayout({ children }) {
  const { state, member, email, signOut } = useMember();
  if (state !== 'ready') return <Gate state={state} email={email} onSignOut={signOut} />;
  return (
    <HubProvider member={member} signOut={signOut}>
      <Frame>{children}</Frame>
    </HubProvider>
  );
}

function Frame({ children }) {
  const { member, signOut, manager, role, viewAs, setViewAs, err, detailId, closeDetail, moreOpen, setMoreOpen } = useHub();
  const pathname = usePathname();
  const router = useRouter();
  const [col, setCol] = useState(false);
  const [q, setQ] = useState('');

  useEffect(() => {
    setMoreOpen(false);
    closeDetail();
  }, [pathname, setMoreOpen, closeDetail]);

  const nav = manager ? [...NAV, ADMIN_NAV] : NAV;
  const isActive = (href) => (href === '/hub' ? pathname === '/hub' : pathname.startsWith(href));
  const lock = !!detailId || moreOpen;
  const name = member.full_name || member.email;

  function search(e) {
    e.preventDefault();
    const v = q.trim();
    if (v) router.push('/hub/tim-kiem?q=' + encodeURIComponent(v));
  }

  const NavBtn = ({ n }) => (
    <Link className="nav-btn" href={n.href} title={n.label} aria-current={isActive(n.href) ? 'page' : undefined}>
      <Ico name={n.icon} /><span>{n.label}</span>
    </Link>
  );

  return (
    <div className={'pmh' + (lock ? ' lock' : '')}>
      <Sprite />
      <div className={'shell' + (col ? ' col' : '')} inert={lock ? true : undefined}>
        <aside className="side" aria-label="Thanh bên">
          <div className="sidehead">
            <span>Điều hướng</span>
            <button className="iconbtn" type="button" onClick={() => setCol((c) => !c)} aria-expanded={!col}
              aria-label={col ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}>
              <Ico name="side" />
            </button>
          </div>
          <nav className="navlist" aria-label="Điều hướng chính">
            {nav.map((n) => <NavBtn key={n.key} n={n} />)}
          </nav>
          <div className="side-foot">
            <div className="user-box">
              <strong>{name}</strong>
              <span>{roleLabel(member.role)}</span>
            </div>
            <button className="btn sm" type="button" onClick={signOut} title="Đăng xuất">
              <Ico name="logout" /><span>Đăng xuất</span>
            </button>
          </div>
        </aside>
        <div className="main-col">
          <header className="top">
            <Link href="/hub" className="brand">
              <svg className="mono" aria-hidden="true"><use href="#i-mono" /></svg>
              <div>
                <span className="bname">Prosumer Hub</span>
                <span className="greet">Xin chào, {name}</span>
              </div>
            </Link>
            <Link className="iconbtn prof" href="/hub/ca-nhan" aria-label="Cá nhân"><Ico name="user" /></Link>
            <div className="tools">
              <form className="qs" role="search" onSubmit={search}>
                <Ico name="search" />
                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm nhanh…"
                  aria-label="Tìm kiếm nhanh, có dấu hoặc không dấu" autoComplete="off" spellCheck={false} />
              </form>
              {manager && (
                <div className="rolebox viewas">
                  <select value={viewAs} onChange={(e) => setViewAs(e.target.value)} aria-label="Xem giao diện như vai trò"
                    title="Chỉ đổi giao diện để xem thử, không đổi quyền thật">
                    <option value="">Vai trò thật: {roleLabel(member.role)}</option>
                    {MEMBER_ROLES.map((r) => <option key={r} value={r}>Xem như: {roleLabel(r)}</option>)}
                  </select>
                </div>
              )}
            </div>
          </header>
          <main id="main" tabIndex={-1}>
            {manager && viewAs && (
              <p className="note info">
                Đang xem giao diện như <strong>{roleLabel(role)}</strong>. Quyền thật của anh/chị không đổi.{' '}
                <button className="btn sm" type="button" onClick={() => setViewAs('')}>Về vai trò thật</button>
              </p>
            )}
            {err && <p className="note bad" role="alert">{err}</p>}
            {children}
          </main>
          <footer className="foot">
            Prosumer Hub · <Link href="/privacy">Chính sách bảo mật</Link> · <Link href="/terms">Điều khoản sử dụng</Link>
          </footer>
        </div>
      </div>
      <nav className="bottom" aria-label="Điều hướng nhanh" inert={lock ? true : undefined}>
        {BOTTOM.map((k) => {
          const n = NAV.find((x) => x.key === k);
          return (
            <Link key={k} href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}>
              <Ico name={n.icon} /><span>{BOTTOM_LABEL[k] || n.label}</span>
            </Link>
          );
        })}
        <button type="button" aria-haspopup="dialog" onClick={() => setMoreOpen(true)}>
          <Ico name="more" /><span>Thêm</span>
        </button>
      </nav>
      {moreOpen && (
        <div className="scrim" onClick={(e) => e.target === e.currentTarget && setMoreOpen(false)}>
          <div className="dlg" role="dialog" aria-modal="true" aria-labelledby="more-t">
            <div className="dlg-head">
              <h2 id="more-t">Thêm</h2>
              <button className="btn" type="button" onClick={() => setMoreOpen(false)} aria-label="Đóng"><Ico name="close" /></button>
            </div>
            <div className="navlist">
              {nav.filter((n) => !BOTTOM.includes(n.key)).map((n) => (
                <Link key={n.key} className="nav-btn" href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}>
                  <Ico name={n.icon} /><span>{n.label}</span>
                </Link>
              ))}
              <button className="nav-btn" type="button" onClick={signOut}><Ico name="logout" /><span>Đăng xuất</span></button>
            </div>
          </div>
        </div>
      )}
      <DetailDialog />
    </div>
  );
}
