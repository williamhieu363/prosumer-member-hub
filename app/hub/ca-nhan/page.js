'use client';
import { useHub } from '../HubContext';
import { Ico } from '../Sprite';
import { Onboarding, PageHead, Sec } from '../parts';
import { MEMBER_ROLES } from '../../../lib/catalog';
import { roleLabel } from '../../../lib/roles';

const ROLE_DESC = {
  npp_new: 'Lộ trình nhập môn, 7 công việc đầu tiên và công cụ cơ bản.',
  npp: 'Công cụ cho công việc hằng ngày theo 3S.',
  mentor: 'Tài nguyên đồng hành và kèm cặp NPP mới.',
  leader: 'Tài nguyên dẫn dắt và phát triển đội nhóm.',
};

export default function Page() {
  const { member, manager, role, viewAs, setViewAs, signOut, items } = useHub();
  return (
    <>
      <PageHead title="Cá nhân" intro="Thông tin tài khoản và tiến độ của bạn." icon="user" />
      <div className="panel acct">
        <strong>{member.full_name || member.email}</strong>
        <span className="meta">{member.email}</span>
        <span><span className="badge info">{roleLabel(member.role)}</span></span>
        <div className="mt12">
          <button className="btn sm" type="button" onClick={signOut}><Ico name="logout" />Đăng xuất</button>
        </div>
      </div>

      {(role === 'npp_new' || (manager && !viewAs)) && items.length > 0 && <div className="mt16"><Onboarding /></div>}

      {manager && (
        <Sec title="Xem giao diện như vai trò khác" icon="admin">
          <p className="note info">
            Chọn một vai trò để xem Hub giống như thành viên đó. Việc này chỉ đổi giao diện trên máy của anh/chị,
            không đổi quyền thật. Quyền thật vẫn do mục Quản trị và máy chủ quyết định.
          </p>
          <div className="grid">
            <button className="tile rolecard" type="button" aria-pressed={!viewAs} onClick={() => setViewAs('')}>
              <strong>Vai trò thật: {roleLabel(member.role)}{!viewAs ? ' (đang chọn)' : ''}</strong>
              <span>Tổng quan và quản trị.</span>
            </button>
            {MEMBER_ROLES.map((r) => (
              <button key={r} className="tile rolecard" type="button" aria-pressed={viewAs === r} onClick={() => setViewAs(r)}>
                <strong>{roleLabel(r)}{viewAs === r ? ' (đang chọn)' : ''}</strong>
                <span>{ROLE_DESC[r]}</span>
              </button>
            ))}
          </div>
        </Sec>
      )}
    </>
  );
}
