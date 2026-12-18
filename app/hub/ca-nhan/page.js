'use client';
import Link from 'next/link';
import { PageHero } from '../ui';
import { useHub } from '../HubContext';
import { roleLabel, isManager } from '../../../lib/roles';

export default function Profile() {
  const { member, items, signOut } = useHub();
  const done = items.filter((x) => x.done).length;
  return (
    <>
      <PageHero eyebrow="CÁ NHÂN" title={member.full_name || 'Tài khoản của tôi'} />
      <div className="card profile">
        <dl>
          <dt>Email</dt><dd>{member.email}</dd>
          <dt>Vai trò</dt><dd><span className="badge">{roleLabel(member.role)}</span></dd>
          {items.length > 0 && (<><dt>Nhập môn</dt><dd>{done}/{items.length} việc đã hoàn thành</dd></>)}
        </dl>
        <div className="profile-actions">
          {isManager(member.role) && <Link className="btn" href="/hub/admin">Quản trị thành viên</Link>}
          <button className="btn btn-ghost" onClick={signOut}>Đăng xuất</button>
        </div>
        <p className="muted" style={{ fontSize: '.9rem', marginBottom: 0 }}>
          Cần đổi họ tên hay vai trò, anh/chị nhờ Ban quản trị cập nhật.
        </p>
      </div>
    </>
  );
}
