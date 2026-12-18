'use client';
import { roleLabel } from '../../lib/roles';

export default function Shell({ member, onSignOut, children }) {
  return (
    <>
      <div className="topbar">
        <div className="inner">
          <a href="/hub" className="brand" style={{ color: '#fff', textDecoration: 'none' }}>
            PROSUMER <span>MEMBER HUB</span>
          </a>
          {onSignOut && (
            <button className="btn btn-light" onClick={onSignOut}>Đăng xuất</button>
          )}
        </div>
      </div>
      <div className="container">
        {member && (
          <p className="muted" style={{ marginTop: 0 }}>
            {member.full_name || member.email} · <span className="badge">{roleLabel(member.role)}</span>
          </p>
        )}
        {children}
      </div>
    </>
  );
}

export function Gate({ state, email, onSignOut }) {
  if (state === 'loading') {
    return <div className="container center muted" style={{ paddingTop: 80 }}>Đang tải…</div>;
  }
  return (
    <Shell onSignOut={onSignOut}>
      <div className="card narrow" style={{ margin: '40px auto' }}>
        {state === 'denied' ? (
          <>
            <h1 style={{ fontSize: '1.3rem' }}>Tài khoản chưa được cấp quyền</h1>
            <p>
              Email <strong>{email}</strong> chưa có trong danh sách thành viên của Member Hub.
              Anh/chị nhờ Leader hoặc Ban quản trị cấp quyền, rồi đăng nhập lại.
            </p>
          </>
        ) : (
          <>
            <h1 style={{ fontSize: '1.3rem' }}>Chưa tải được dữ liệu</h1>
            <p className="muted">Anh/chị tải lại trang sau ít phút.</p>
          </>
        )}
      </div>
    </Shell>
  );
}
