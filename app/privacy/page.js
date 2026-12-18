import LegalPage from '../components/LegalPage';
import { CONTACT_EMAIL, OPERATOR, SITE_URL } from '../../lib/site';

export const metadata = {
  title: 'Chính sách bảo mật | Prosumer Member Hub',
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Chính sách bảo mật" updated="18/12/2026">
      <p>
        Prosumer Member Hub ({SITE_URL}) là cổng làm việc nội bộ do {OPERATOR} vận hành cho các Nhà phân phối
        được Ban quản trị cấp quyền. Trang này giải thích Hub nhận thông tin gì, dùng để làm gì và anh/chị có
        những quyền gì với thông tin của mình.
      </p>

      <h2>1. Thông tin Hub nhận</h2>
      <ul>
        <li>
          <strong>Từ tài khoản Google khi anh/chị đăng nhập:</strong> họ tên, địa chỉ email và ảnh đại diện. Hub
          không bao giờ nhận hay lưu mật khẩu Google, và không đọc Gmail, Drive, danh bạ hay lịch của anh/chị.
        </li>
        <li>
          <strong>Do Ban quản trị nhập:</strong> email được cấp quyền, họ tên hiển thị, vai trò (Chủ hệ thống, Quản
          trị viên, Leader, Mentor, NPP, NPP mới), trạng thái tài khoản và ghi chú nội bộ.
        </li>
        <li>
          <strong>Do anh/chị tạo ra khi dùng Hub:</strong> tiến độ đánh dấu các mục trong checklist.
        </li>
        <li>
          <strong>Nhật ký quản trị:</strong> các thay đổi về quyền truy cập do Ban quản trị thực hiện, để kiểm tra lại
          khi cần.
        </li>
        <li>
          <strong>Dữ liệu phiên đăng nhập</strong> được lưu trong trình duyệt của anh/chị để giữ trạng thái đăng nhập.
          Hub không dùng cookie quảng cáo hay công cụ theo dõi của bên thứ ba.
        </li>
      </ul>

      <h2>2. Hub dùng thông tin để làm gì</h2>
      <ul>
        <li>Xác minh danh tính khi anh/chị đăng nhập.</li>
        <li>Kiểm tra email có nằm trong danh sách được cấp quyền hay không.</li>
        <li>Hiển thị đúng các công cụ và tài liệu theo vai trò của anh/chị.</li>
        <li>Lưu tiến độ checklist để anh/chị và người hướng dẫn theo dõi.</li>
      </ul>
      <p>Hub không dùng thông tin của anh/chị cho quảng cáo và không bán thông tin cho bất kỳ ai.</p>

      <h2>3. Nơi lưu trữ và chia sẻ</h2>
      <ul>
        <li>
          Dữ liệu được lưu trên Supabase, dùng chung hệ thống tài khoản với Học viện Prosumer. Vì vậy, lần đầu
          đăng nhập Hub cũng tạo một hồ sơ học viên cho anh/chị trong Học viện Prosumer.
        </li>
        <li>
          Các nhà cung cấp hạ tầng (Google cho đăng nhập, Supabase cho cơ sở dữ liệu, Cloudflare cho đường truyền)
          chỉ xử lý dữ liệu để Hub hoạt động.
        </li>
        <li>
          Ngoài các trường hợp trên, Hub không chia sẻ thông tin của anh/chị cho bên thứ ba, trừ khi pháp luật yêu
          cầu.
        </li>
        <li>
          Các công cụ được liên kết từ Hub (như Care CRM, Sponsor CRM, Học viện) là trang riêng và áp dụng chính sách
          của từng trang.
        </li>
      </ul>

      <h2>4. Dữ liệu từ Google</h2>
      <p>
        Việc Prosumer Member Hub sử dụng và chuyển giao thông tin nhận được từ Google API tuân thủ{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
          Chính sách dữ liệu người dùng của Dịch vụ API Google
        </a>
        , bao gồm các yêu cầu về Sử dụng giới hạn (Limited Use).
      </p>

      <h2>5. Bảo vệ thông tin</h2>
      <p>
        Chỉ tài khoản được cấp quyền mới vào được Hub. Mọi truy cập dữ liệu đều đi qua các hàm kiểm tra quyền ở máy
        chủ, và mỗi người chỉ thấy phần dữ liệu đúng với vai trò của mình. Kết nối tới Hub luôn được mã hóa (HTTPS).
      </p>

      <h2>6. Thời gian lưu giữ</h2>
      <p>
        Thông tin được giữ trong thời gian anh/chị còn được cấp quyền dùng Hub. Khi quyền bị thu hồi hoặc anh/chị yêu
        cầu xóa, Ban quản trị sẽ xóa hoặc vô hiệu hóa dữ liệu liên quan trong thời gian hợp lý, trừ phần cần giữ lại
        theo quy định pháp luật.
      </p>

      <h2>7. Quyền của anh/chị</h2>
      <p>
        Anh/chị có thể yêu cầu xem, sửa hoặc xóa thông tin của mình, hoặc ngừng dùng Hub bất cứ lúc nào, bằng cách
        gửi email tới <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Anh/chị cũng có thể gỡ quyền truy cập
        của Hub trong phần quản lý tài khoản Google.
      </p>

      <h2>8. Thay đổi chính sách</h2>
      <p>
        Khi chính sách thay đổi, ngày cập nhật ở đầu trang sẽ được đổi theo. Với thay đổi quan trọng, Ban quản trị sẽ
        thông báo cho thành viên.
      </p>

      <h2>9. Liên hệ</h2>
      <p>
        {OPERATOR} · Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalPage>
  );
}
