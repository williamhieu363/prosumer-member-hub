'use client';
import Link from 'next/link';
import { useHub } from './HubContext';
import { Hero, MRows, MyApps, Onboarding, QuickGrid, Sec, Tiles3S } from './parts';
import { NEEDS } from '../../lib/catalog';
import { roleLabel } from '../../lib/roles';

const APPS_MORE = { href: '/hub/ung-dung', label: 'Tất cả ứng dụng' };
const LEARN_MORE = { href: '/hub/thu-vien', label: 'Thư viện học tập' };

export default function Home() {
  const { role, pick, favorites, openDetail, visible, items, manager, viewAs } = useHub();
  const R = (ids, empty) => <MRows list={pick(ids)} empty={empty} />;
  const need = <Link className="btn" href="/hub/toi-dang-can">Tôi đang cần…</Link>;
  const checkin = <Link className="btn pri" href="/hub/diem-danh">Điểm danh hôm nay</Link>;

  if (role === 'npp_new') {
    return (
      <>
        <Hero cmp tag="NPP mới" title="Chào mừng đến Prosumer Hub" lead="Bắt đầu nhẹ nhàng từ lộ trình nhập môn.">{checkin}</Hero>
        <Onboarding />
        <Sec title="3S — Ba trụ cột" icon="3s" cls="tight"><Tiles3S compact /></Sec>
        <Sec title="Ứng dụng của bạn" icon="apps" more={APPS_MORE} cls="tight"><MyApps /></Sec>
        <Sec title="Tài nguyên học tập phù hợp" icon="book" more={LEARN_MORE}>
          {R(['tu-duy-prosumer', 'thong-diep-3s', 'checklist-7-ngay', 'thu-vien'])}
        </Sec>
        <Sec title="Lối tắt" icon="need"><QuickGrid /></Sec>
      </>
    );
  }

  if (role === 'npp') {
    return (
      <>
        <Hero tag="Nhà phân phối" title="Công cụ cho công việc hôm nay" lead="Chọn trụ cột bạn cần: Bán hàng, Bảo trợ hoặc Chăm sóc.">
          {checkin}
          <button className="btn" type="button" onClick={() => openDetail('so-tay')}>Mở Sổ tay Hành động</button>
          {need}
        </Hero>
        <Sec title="Bán hàng · Bảo trợ · Chăm sóc" icon="3s"><Tiles3S /></Sec>
        <Sec title="Ứng dụng của bạn" icon="apps" more={APPS_MORE}><MyApps /></Sec>
        <Sec title="Công cụ kinh doanh" icon="landing" more={{ href: '/hub/landing', label: 'Kho Landing Page' }}>
          {R(['lp-co-hoi', 'lp-dung-thu', 'ke-hoach-tuan', 'kich-ban-cham-soc'])}
        </Sec>
        <Sec title="Tài nguyên yêu thích" icon="heart" more={{ href: '/hub/yeu-thich', label: 'Tất cả yêu thích' }}>
          <MRows list={pick(favorites).slice(0, 4)} empty="Chưa có yêu thích. Bấm ngôi sao trên thẻ tài nguyên để thêm." />
        </Sec>
        <Sec title="Lối tắt" icon="need"><QuickGrid /></Sec>
      </>
    );
  }

  if (role === 'mentor') {
    return (
      <>
        <Hero tag="Mentor" title="Đồng hành cùng NPP mới" lead="Tài nguyên hướng dẫn, đào tạo và hỗ trợ NPP.">
          <button className="btn pri" type="button" onClick={() => openDetail('kem-cap-npp-moi')}>Mở hướng dẫn kèm cặp</button>
          {need}
        </Hero>
        <Sec title="Tài nguyên hướng dẫn NPP" icon="doc">{R(['kem-cap-npp-moi', 'tu-duy-prosumer', 'thong-diep-3s'])}</Sec>
        <Sec title="Tài nguyên đào tạo" icon="book" more={LEARN_MORE}>
          {R(['bai-hoc-selling', 'bai-hoc-sponsoring', 'bai-hoc-servicing', 'thu-vien'])}
        </Sec>
        <Sec title="3S — Ba trụ cột" icon="3s"><Tiles3S /></Sec>
        <Sec title="Ứng dụng của bạn" icon="apps" more={APPS_MORE}><MyApps /></Sec>
        <Sec title="Công cụ hỗ trợ NPP" icon="apps">{R(['khung-hop-doi-nhom', 'sponsor-crm'])}</Sec>
        <Sec title="Lối tắt" icon="need"><QuickGrid /></Sec>
      </>
    );
  }

  if (role === 'leader') {
    return (
      <>
        <Hero tag="Leader" title="Dẫn dắt và phát triển đội nhóm" lead="Ưu tiên tài nguyên phát triển đội nhóm và đào tạo lãnh đạo.">
          <button className="btn pri" type="button" onClick={() => openDetail('ky-nang-dan-dat')}>Kỹ năng dẫn dắt</button>
          {need}
        </Hero>
        <Sec title="Phát triển đội nhóm" icon="team">{R(['khung-hop-doi-nhom', 'ky-nang-dan-dat', 'sponsor-crm'])}</Sec>
        <Sec title="Đào tạo lãnh đạo" icon="book" more={LEARN_MORE}>
          {R(['bai-hoc-selling', 'bai-hoc-sponsoring', 'bai-hoc-servicing', 'thu-vien'])}
        </Sec>
        <Sec title="3S — Ba trụ cột" icon="3s"><Tiles3S /></Sec>
        <Sec title="Ứng dụng của bạn" icon="apps" more={APPS_MORE}><MyApps /></Sec>
        <Sec title="Tài nguyên hướng dẫn NPP" icon="doc">{R(['kem-cap-npp-moi', 'tu-duy-prosumer'])}</Sec>
        <Sec title="Lối tắt" icon="need"><QuickGrid /></Sec>
      </>
    );
  }

  // Chủ hệ thống và Quản trị viên (vai trò thật, không "xem như").
  const apps = visible.filter((r) => r.type === 'app' || r.type === 'library');
  const ready = visible.filter((r) => r.url).length;
  const stats = [
    ['Ứng dụng và thư viện', apps.length],
    ['Tài nguyên đã có liên kết', ready],
    ['Tài nguyên đang biên soạn', visible.length - ready],
    ['Bộ sưu tập "Tôi đang cần…"', NEEDS.length],
  ];
  return (
    <>
      <Hero tag={roleLabel(role)} title="Tổng quan Prosumer Hub" lead="Quản lý thành viên và xem trước giao diện của từng vai trò.">
        <Link className="btn pri" href="/hub/admin">Quản trị thành viên</Link>
        <Link className="btn" href="/hub/ca-nhan">Xem như vai trò khác</Link>
      </Hero>
      <Sec title="Tổng quan nội dung" icon="admin">
        <div className="stats">
          {stats.map(([t, n]) => (
            <div key={t} className="tile stat"><span className="cnt">{n}</span><strong>{t}</strong></div>
          ))}
        </div>
      </Sec>
      {manager && !viewAs && items.length > 0 && <Onboarding />}
      <Sec title="3S — Ba trụ cột" icon="3s"><Tiles3S /></Sec>
      <Sec title="Ứng dụng" icon="apps" more={APPS_MORE}><MyApps /></Sec>
      <Sec title="Lối tắt" icon="need"><QuickGrid /></Sec>
    </>
  );
}
