import Link from 'next/link';

export default function LegalPage({ title, updated, children }) {
  return (
    <>
      <div className="topbar">
        <div className="inner">
          <Link href="/" className="brand" style={{ color: '#fff', textDecoration: 'none' }}>
            PROSUMER <span>MEMBER HUB</span>
          </Link>
        </div>
      </div>
      <div className="container legal">
        <h1>{title}</h1>
        <p className="muted">Cập nhật lần cuối: {updated}</p>
        <div className="card">{children}</div>
        <p className="center muted legal-links">
          <Link href="/privacy">Chính sách bảo mật</Link> · <Link href="/terms">Điều khoản sử dụng</Link> · <Link href="/">Về trang đăng nhập</Link>
        </p>
      </div>
    </>
  );
}
