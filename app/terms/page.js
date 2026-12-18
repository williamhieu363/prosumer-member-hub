import LegalPage from '../components/LegalPage';
import { CONTACT_EMAIL, OPERATOR, SITE_URL } from '../../lib/site';

export const metadata = {
  title: 'Điều khoản sử dụng | Prosumer Member Hub',
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Điều khoản sử dụng" updated="18/12/2026">
      <p>
        Khi đăng nhập và sử dụng Prosumer Member Hub ({SITE_URL}), anh/chị đồng ý với các điều khoản dưới đây. Hub
        do {OPERATOR} vận hành.
      </p>

      <h2>1. Hub là gì</h2>
      <p>
        Hub là cổng làm việc nội bộ giúp Nhà phân phối trong Hệ thống Prosumer vào nhanh các công cụ, tài liệu và
        checklist phù hợp với vai trò của mình. Hub là công cụ riêng của Hệ thống Prosumer, không phải sản phẩm hay
        dịch vụ chính thức của Amway.
      </p>

      <h2>2. Ai được sử dụng</h2>
      <ul>
        <li>Chỉ những người có email đã được Ban quản trị cấp quyền.</li>
        <li>Mỗi tài khoản dành cho một người. Anh/chị không chia sẻ hay cho người khác dùng tài khoản của mình.</li>
        <li>Ban quản trị có thể thay đổi vai trò, tạm khóa hoặc thu hồi quyền truy cập khi cần.</li>
      </ul>

      <h2>3. Sử dụng đúng mục đích</h2>
      <ul>
        <li>Dùng Hub cho công việc kinh doanh và học tập trong Hệ thống Prosumer.</li>
        <li>
          Không sao chép, đăng lại hay chuyển tài liệu nội bộ ra bên ngoài khi chưa được Ban quản trị đồng ý.
        </li>
        <li>Không tìm cách vượt qua cơ chế phân quyền, truy cập dữ liệu của người khác hay làm gián đoạn Hub.</li>
      </ul>

      <h2>4. Nội dung và công cụ liên kết</h2>
      <p>
        Tài liệu trên Hub nhằm mục đích đào tạo và hỗ trợ công việc. Nội dung về sức khỏe và sản phẩm mang tính giáo
        dục, không thay thế ý kiến của bác sĩ. Hub không cam kết hay bảo đảm bất kỳ mức thu nhập nào; kết quả kinh
        doanh phụ thuộc vào sự nỗ lực của mỗi người. Các công cụ được liên kết từ Hub có điều khoản riêng.
      </p>

      <h2>5. Giới hạn trách nhiệm</h2>
      <p>
        Hub được cung cấp theo hiện trạng. Ban quản trị cố gắng giữ Hub hoạt động ổn định nhưng có thể tạm dừng để bảo
        trì hoặc nâng cấp, và không chịu trách nhiệm cho gián đoạn ngoài khả năng kiểm soát.
      </p>

      <h2>6. Thông tin cá nhân</h2>
      <p>
        Cách Hub thu thập và sử dụng thông tin được nêu trong <a href="/privacy">Chính sách bảo mật</a>.
      </p>

      <h2>7. Thay đổi điều khoản</h2>
      <p>
        Điều khoản có thể được cập nhật. Ngày cập nhật ở đầu trang sẽ được đổi theo, và việc tiếp tục dùng Hub nghĩa
        là anh/chị đồng ý với bản mới.
      </p>

      <h2>8. Liên hệ</h2>
      <p>
        {OPERATOR} · Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalPage>
  );
}
