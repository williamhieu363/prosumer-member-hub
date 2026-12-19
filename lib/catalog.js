// Danh mục nội dung của Hub, chuyển từ bản mô phỏng UX V2.3.1 của anh William.
// url: null nghĩa là tài nguyên đang biên soạn: Hub ghi "Sắp có" và không mở liên kết.
// Ứng dụng (Care CRM, Sponsor CRM, Học viện, Thư viện, Ebook...) lấy từ bảng pmh.links trong Supabase;
// APP_META dưới đây chỉ bổ sung mô tả, danh mục và biểu tượng theo slug.

export const NAV = [
  { key: 'home', href: '/hub', label: 'Trang chủ', icon: 'home' },
  { key: 'diem-danh', href: '/hub/diem-danh', label: 'Điểm danh hành động', icon: 'check' },
  { key: '3s', href: '/hub/3s', label: '3S', icon: '3s' },
  { key: 'apps', href: '/hub/ung-dung', label: 'Ứng dụng nghiệp vụ', icon: 'apps' },
  { key: 'learning', href: '/hub/thu-vien', label: 'Thư viện học tập', icon: 'book' },
  { key: 'landing', href: '/hub/landing', label: 'Kho Landing Page', icon: 'landing' },
  { key: 'need', href: '/hub/toi-dang-can', label: 'Tôi đang cần…', icon: 'need' },
  { key: 'favs', href: '/hub/yeu-thich', label: 'Yêu thích', icon: 'heart' },
  { key: 'profile', href: '/hub/ca-nhan', label: 'Cá nhân', icon: 'user' },
];
export const ADMIN_NAV = { key: 'admin', href: '/hub/admin', label: 'Quản trị', icon: 'admin' };
export const BOTTOM = ['home', 'diem-danh', '3s', 'need'];
export const BOTTOM_LABEL = { 'diem-danh': 'Điểm danh', apps: 'Ứng dụng', need: 'Tôi cần…' };

export const CATS = {
  selling: 'Selling — Bán hàng',
  sponsoring: 'Sponsoring — Bảo trợ',
  servicing: 'Servicing — Chăm sóc',
  marketing: 'Marketing',
  team: 'Đội nhóm',
};
export const CAT_SHORT = { selling: 'Bán hàng', sponsoring: 'Bảo trợ', servicing: 'Chăm sóc', marketing: 'Marketing', team: 'Đội nhóm' };
export const CAT_ICON = { selling: 'sell', sponsoring: 'sponsor', servicing: 'service', marketing: 'market', team: 'team' };
export const PILLARS = ['selling', 'sponsoring', 'servicing'];
export const EXTRA_CATS = ['marketing', 'team'];

export const TYPE_LABEL = { landing: 'Landing Page', doc: 'Tài liệu / công cụ', learning: 'Học tập', library: 'Thư viện', app: 'Ứng dụng' };
export const TYPE_ICON = { landing: 'landing', doc: 'doc', learning: 'book', library: 'library', app: 'apps' };
export const COVER_LABEL = { mindset: 'Tư duy Prosumer', s3: 'Kỹ năng 3S', intro: 'Tài liệu nhập môn', books: 'Thư viện sách', tools: 'Công cụ thực hành' };

// Đối tượng của tài nguyên tĩnh, quy đổi sang 6 vai trò của Hub.
// Chủ hệ thống và Quản trị viên luôn xem được mọi tài nguyên.
export const AUD = {
  all: ['npp_new', 'npp', 'mentor', 'leader'],
  newb: ['npp_new'],
  act: ['npp', 'mentor', 'leader'],
  lead: ['mentor', 'leader'],
};
export const AUD_LABEL = { all: 'Mọi NPP', newb: 'NPP mới', act: 'Nhà phân phối, Mentor và Leader', lead: 'Mentor và Leader' };
export const MEMBER_ROLES = ['npp_new', 'npp', 'mentor', 'leader'];

// Tài nguyên tĩnh (chưa có liên kết thật). Chỉ gồm các mục đã duyệt trong bản mô phỏng;
// các mục chờ duyệt, hết hạn, thu hồi hoặc trùng bản không được đưa sang.
export const RESOURCES = [
  { id: 'lp-co-hoi', type: 'landing', title: 'Trang giới thiệu cơ hội kinh doanh — Mẫu A', summary: 'Trang mẫu giới thiệu cơ hội hợp tác cho người quan tâm.', purpose: 'Giới thiệu cơ hội hợp tác', cats: ['marketing', 'sponsoring'], aud: 'act', thumb: 'hero', tags: 'gioi thieu co hoi hop tac', url: null },
  { id: 'lp-dung-thu', type: 'landing', title: 'Trang đăng ký dùng thử sản phẩm — Mẫu B', summary: 'Trang mẫu thu thập đăng ký dùng thử, dành cho bán hàng.', purpose: 'Thu thập đăng ký dùng thử', cats: ['selling', 'marketing'], aud: 'all', thumb: 'form', tags: 'dung thu dang ky', url: null },
  { id: 'lp-cam-on', type: 'landing', title: 'Trang cảm ơn khách hàng — Mẫu C', summary: 'Trang mẫu cảm ơn và hướng dẫn bước tiếp theo sau mua hàng.', purpose: 'Cảm ơn và hướng dẫn bước tiếp theo', cats: ['servicing'], aud: 'all', thumb: 'thanks', url: null },
  { id: 'checklist-7-ngay', type: 'doc', title: 'Checklist 7 ngày đầu cho NPP mới', summary: 'Danh sách việc nên làm trong 7 ngày đầu.', cats: ['selling', 'servicing'], aud: 'newb', cover: 'intro', tags: 'bat dau nhap mon', url: null },
  { id: 'ke-hoach-tuan', type: 'doc', title: 'Bảng kế hoạch hành động tuần', summary: 'Mẫu bảng lập kế hoạch hành động theo tuần.', cats: ['selling'], aud: 'act', cover: 'tools', url: null },
  { id: 'kem-cap-npp-moi', type: 'doc', title: 'Hướng dẫn kèm cặp NPP mới', summary: 'Tài liệu cho Mentor và Leader khi đồng hành NPP mới.', cats: ['sponsoring', 'team'], aud: 'lead', cover: 'tools', url: null },
  { id: 'khung-hop-doi-nhom', type: 'doc', title: 'Khung buổi họp đội nhóm', summary: 'Mẫu chương trình buổi họp đội nhóm 60 phút.', cats: ['team'], aud: 'lead', cover: 'tools', url: null },
  { id: 'kich-ban-cham-soc', type: 'doc', title: 'Mẫu kịch bản chăm sóc sau bán', summary: 'Mẫu thông điệp chăm sóc sau bán hàng.', cats: ['servicing'], aud: 'act', cover: 'tools', url: null },
  { id: 'thong-diep-3s', type: 'doc', title: 'Mẫu thông điệp giới thiệu 3S', summary: 'Giải thích ngắn gọn Selling, Sponsoring, Servicing.', cats: ['selling', 'sponsoring', 'servicing'], aud: 'all', cover: 's3', tags: '3s gioi thieu tu duy', url: null },
  { id: 'tu-duy-prosumer', type: 'learning', title: 'Làm quen tư duy Prosumer', summary: 'Bài nhập môn về tư duy người tiêu dùng kiêm người kinh doanh.', cats: ['selling'], aud: 'all', cover: 'mindset', tags: 'tu duy nhap mon prosumer', url: null },
  { id: 'bai-hoc-selling', type: 'learning', title: 'Bài học 3S: Selling — Bán hàng', summary: 'Các bước cơ bản để trao đổi và bán hàng.', cats: ['selling'], aud: 'all', cover: 's3', url: null },
  { id: 'bai-hoc-sponsoring', type: 'learning', title: 'Bài học 3S: Sponsoring — Bảo trợ', summary: 'Cách đồng hành và bảo trợ NPP mới.', cats: ['sponsoring'], aud: 'all', cover: 's3', url: null },
  { id: 'bai-hoc-servicing', type: 'learning', title: 'Bài học 3S: Servicing — Chăm sóc', summary: 'Cách chăm sóc khách hàng sau bán.', cats: ['servicing'], aud: 'all', cover: 's3', url: null },
  { id: 'ky-nang-dan-dat', type: 'learning', title: 'Kỹ năng dẫn dắt đội nhóm', summary: 'Bài học dành cho Mentor và Leader.', cats: ['team'], aud: 'lead', cover: 'mindset', url: null },
];

// Thông tin bổ sung cho ứng dụng lấy từ pmh.links (khóa là slug).
export const APP_META = {
  'care-crm': { type: 'app', icon: 'care', summary: 'Hỗ trợ ghi nhớ và nhắc việc chăm sóc khách hàng.', cats: ['servicing'], aud: 'act', tags: 'cham soc khach hang crm' },
  'sponsor-crm': { type: 'app', icon: 'sponsor', summary: 'Hỗ trợ theo dõi quá trình bảo trợ NPP mới.', cats: ['sponsoring'], aud: 'act', tags: 'bao tro crm' },
  'so-tay': { type: 'app', icon: 'action', summary: 'Sổ tay giúp lên kế hoạch và thực hiện hành động hằng ngày.', cats: ['selling'], aud: 'all', tags: 'so tay hanh dong' },
  'so-tay-bdct': { type: 'app', icon: 'bdct', summary: 'Công cụ hỗ trợ chương trình chăm sóc sức khỏe chủ động. Không phải công cụ chẩn đoán hay điều trị bệnh.', cats: ['servicing', 'team'], aud: 'act', tags: 'so tay bdct cham soc suc khoe chu dong' },
  'hoc-vien': { type: 'app', icon: 'learn', summary: 'Học viện trực tuyến của hệ thống Prosumer: khóa học và lộ trình đào tạo.', cats: ['selling', 'sponsoring', 'servicing'], aud: 'all', tags: 'hoc vien academy khoa hoc dao tao' },
  'thu-vien': { type: 'library', icon: 'library', title: 'Prosumer Library', summary: 'Thư viện tài nguyên học tập của hệ thống Prosumer.', cats: ['selling', 'sponsoring', 'servicing'], aud: 'all', cover: 'books', tags: 'thu vien library' },
  ebook: { type: 'library', icon: 'ebook', title: 'Ebook Library', summary: 'Thư viện sách điện tử Kiến thức Kinh doanh Bền vững.', cats: ['selling', 'servicing'], aud: 'all', cover: 'books', tags: 'sach dien tu ebook' },
};
// Ứng dụng trong bản mô phỏng nhưng chưa có liên kết thật: hiện "Sắp có" nếu Supabase chưa trả về.
export const APP_PLACEHOLDERS = [
  { slug: 'so-tay', title: 'Sổ tay Hành động' },
  { slug: 'so-tay-bdct', title: 'Sổ tay BDCT' },
];
export const APP_ORDER = ['care-crm', 'sponsor-crm', 'so-tay', 'so-tay-bdct', 'thu-vien', 'ebook', 'hoc-vien'];

// Bộ sưu tập "Tôi đang cần…" (soạn sẵn theo nhu cầu, không có gợi ý AI).
export const NEEDS = [
  { id: 'n1', icon: 'flag', title: 'Tôi mới bắt đầu kinh doanh', desc: 'Lộ trình nhập môn và công cụ đầu tiên.', ids: ['checklist-7-ngay', 'tu-duy-prosumer', 'thong-diep-3s', 'so-tay', 'bai-hoc-selling', 'hoc-vien'] },
  { id: 'n2', icon: 'find', title: 'Tôi muốn tìm khách hàng', desc: 'Trang giới thiệu và kế hoạch tuần.', ids: ['lp-co-hoi', 'lp-dung-thu', 'ke-hoach-tuan'] },
  { id: 'n3', icon: 'sell', title: 'Tôi cần học cách bán hàng', desc: 'Bài học Selling và công cụ hành động.', ids: ['bai-hoc-selling', 'ke-hoach-tuan', 'thu-vien'] },
  { id: 'n4', icon: 'sponsor', title: 'Tôi muốn bảo trợ NPP mới', desc: 'Công cụ và bài học Sponsoring.', ids: ['sponsor-crm', 'bai-hoc-sponsoring', 'lp-co-hoi'] },
  { id: 'n5', icon: 'service', title: 'Tôi cần chăm sóc khách hàng', desc: 'Công cụ và mẫu Servicing.', ids: ['care-crm', 'kich-ban-cham-soc', 'bai-hoc-servicing', 'lp-cam-on'] },
  { id: 'n6', icon: 'team', title: 'Tôi muốn phát triển đội nhóm', desc: 'Khung họp, kèm cặp và kỹ năng dẫn dắt.', ids: ['kem-cap-npp-moi', 'khung-hop-doi-nhom', 'ky-nang-dan-dat'] },
  { id: 'n7', icon: 'book', title: 'Tôi cần tài liệu học tập', desc: 'Thư viện và bài học nền tảng.', ids: ['thu-vien', 'ebook', 'hoc-vien', 'tu-duy-prosumer', 'bai-hoc-selling', 'bai-hoc-sponsoring', 'bai-hoc-servicing'] },
];

// Hướng dẫn chi tiết cho 7 việc nhập môn (theo thứ tự trong Supabase).
// resources: [tên hiển thị, id tài nguyên hoặc slug ứng dụng]; thiếu id thì hiện "Chưa kết nối".
export const ONBOARDING = [
  { icon: 'heart', guide: 'Trải nghiệm sản phẩm phù hợp với nhu cầu của bạn và ghi lại điều bạn tâm đắc.', criterion: 'Có trải nghiệm thực tế và câu chuyện chia sẻ sản phẩm của bản thân.', resources: [['Care CRM', 'care-crm'], ['Sổ tay Hành động', 'so-tay']] },
  { icon: 'book', guide: 'Hỏi người bảo trợ nên học bài nào trước và ghi lại các điểm cần ôn.', criterion: 'Hoàn thành các bài học kiến thức sản phẩm được hướng dẫn.', resources: [['E-learning Amway']] },
  { icon: 'd23-video', guide: 'Xem một bài demo hoặc nhờ tuyến trên làm mẫu rồi thực hành lại.', criterion: 'Có khả năng tự thực hiện bài demo đã học.', resources: [['Thư viện video Demo']] },
  { icon: 'doc', guide: 'Trao đổi với tuyến trên về cách phân nhóm danh sách và chọn bước tiếp theo.', criterion: 'Có danh sách được tuyến trên hỗ trợ phân tích và phân loại.', resources: [['Sponsor CRM', 'sponsor-crm'], ['Sổ tay Hành động', 'so-tay']] },
  { icon: 'team', guide: 'Thống nhất việc cần làm trong tuần và hẹn buổi rà soát cùng tuyến trên.', criterion: 'Có kế hoạch hành động và thực hành theo lộ trình khởi nghiệp cùng tuyến trên.', resources: [['Sổ tay Hành động', 'so-tay'], ['Học viện Prosumer', 'hoc-vien']] },
  { icon: 'd23-calendar', guide: 'Hỏi người bảo trợ lịch lớp offline và giờ học online. Chọn một nội dung để thực hành sau buổi học.', criterion: 'Tham dự lớp học, ghi nhận bài học và thực hành.', resources: [['Lịch đào tạo'], ['Học viện Prosumer', 'hoc-vien']] },
  { icon: 'flag', guide: 'Cùng người bảo trợ chọn thời hạn, chia mục tiêu thành các bước phù hợp với nhu cầu thực tế và hẹn ngày rà soát.', criterion: 'Thiết lập mục tiêu 600 PV, thời hạn và kế hoạch kinh doanh phù hợp.', resources: [['Công cụ lập kế hoạch PV'], ['Sổ tay Hành động', 'so-tay']] },
];

export function norm(s) {
  return String(s == null ? '' : s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}
