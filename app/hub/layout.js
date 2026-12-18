'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMember } from './useMember';
import { Gate } from './Shell';
import { HubProvider } from './HubContext';
import Icon from './Icon';
import { NAV } from '../../lib/content';
import { isManager, roleLabel } from '../../lib/roles';

export default function HubLayout({ children }) {
  const { state, member, email, signOut } = useMember();
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // ngăn kéo trên điện thoại
  const [collapsed, setCollapsed] = useState(false); // thu gọn trên máy tính

  if (state !== 'ready') return <Gate state={state} email={email} onSignOut={signOut} />;

  const nav = isManager(member.role)
    ? [...NAV, { href: '/hub/admin', label: 'Quản trị thành viên', icon: 'shield' }]
    : NAV;
  const isActive = (href) => (href === '/hub' ? pathname === '/hub' : pathname.startsWith(href));

  return (
    <HubProvider member={member} signOut={signOut}>
      <div className={`hub ${collapsed ? 'is-collapsed' : ''}`}>
        <header className="hub-mobilebar">
          <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Mở điều hướng">
            <Icon name="menu" />
          </button>
          <span className="hub-mark">PROSUMER <span>HUB</span></span>
        </header>

        {open && <div className="hub-scrim" onClick={() => setOpen(false)} />}

        <aside className={`hub-side ${open ? 'is-open' : ''}`}>
          <div className="hub-side-head">
            <span className="hub-side-title">ĐIỀU HƯỚNG</span>
            <button
              className="icon-btn hub-collapse"
              onClick={() => (open ? setOpen(false) : setCollapsed((c) => !c))}
              aria-label="Thu gọn điều hướng"
            >
              <Icon name={open ? 'close' : 'panel'} />
            </button>
          </div>
          <nav className="hub-nav">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`hub-nav-item ${isActive(n.href) ? 'is-active' : ''}`}
                onClick={() => setOpen(false)}
                title={n.label}
              >
                <Icon name={n.icon} size={22} />
                <span>{n.label}</span>
              </Link>
            ))}
          </nav>
          <div className="hub-side-foot">
            <div className="hub-user">
              <div className="hub-user-name">{member.full_name || member.email}</div>
              <div className="hub-user-role">{roleLabel(member.role)}</div>
            </div>
            <button className="hub-outline-btn" onClick={signOut}>
              <Icon name="logout" size={18} />
              <span>Đăng xuất</span>
            </button>
          </div>
        </aside>

        <main className="hub-main">
          <div className="hub-content">{children}</div>
          <footer className="hub-footer">
            Prosumer Hub · <Link href="/privacy">Chính sách bảo mật</Link> · <Link href="/terms">Điều khoản sử dụng</Link>
          </footer>
        </main>
      </div>
    </HubProvider>
  );
}
