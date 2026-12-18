// Nội dung hiển thị của Hub (theo bản mô phỏng UX). Sửa ở đây để đổi chữ hoặc thêm tài nguyên.
// url: null nghĩa là tài nguyên đang biên soạn, Hub sẽ ghi "Sắp có" và không mở liên kết.

export const NAV = [
  { href: '/hub', label: 'Trang chủ', icon: 'home' },
  { href: '/hub/3s', label: '3S', icon: 'layers' },
  { href: '/hub/ung-dung', label: 'Ứng dụng nghiệp vụ', icon: 'grid' },
  { href: '/hub/thu-vien', label: 'Thư viện học tập', icon: 'book' },
  { href: '/hub/landing', label: 'Kho Landing Page', icon: 'layout' },
  { href: '/hub/toi-dang-can', label: 'Tôi đang cần...', icon: 'compass' },
  { href: '/hub/yeu-thich', label: 'Yêu thích', icon: 'heart' },
  { href: '/hub/ca-nhan', label: 'Cá nhân', icon: 'user' },
];

export const PILLARS = [
  { code: 'selling', name: 'Selling', vi: 'Bán hàng', icon: 'bag', desc: 'Dùng sản phẩm, chia sẻ trải nghiệm và phục vụ khách hàng.' },
  { code: 'sponsoring', name: 'Sponsoring', vi: 'Bảo trợ', icon: 'userPlus', desc: 'Giới thiệu cơ hội và đồng hành cùng người mới khởi nghiệp.' },
  { code: 'servicing', name: 'Servicing', vi: 'Chăm sóc', icon: 'care', desc: 'Chăm sóc khách hàng và tuyến dưới để cùng phát triển lâu dài.' },
];

export const RESOURCES = [
  { id: 'tu-duy-prosumer', title: 'Làm quen tư duy Prosumer', kind: 'Học tập', icon: 'book', pillars: ['selling'], url: null },
  { id: 'thong-diep-3s', title: 'Mẫu thông điệp giới thiệu 3S', kind: 'Tài liệu / công cụ', icon: 'file', pillars: ['selling', 'sponsoring', 'servicing'], url: null },
  { id: 'checklist-7-ngay', title: 'Checklist 7 ngày đầu cho NPP mới', kind: 'Tài liệu / công cụ', icon: 'file', pillars: ['selling', 'servicing'], url: null },
  { id: 'prosumer-library', title: 'Prosumer Library', kind: 'Thư viện', icon: 'library', pillars: ['selling', 'sponsoring', 'servicing'], url: 'https://library.kinhdoanhbenvung.com/' },
  { id: 'hoc-vien', title: 'Học viện Prosumer', kind: 'Học tập', icon: 'book', pillars: ['selling', 'sponsoring', 'servicing'], url: 'https://hocvien.kinhdoanhbenvung.net/' },
  { id: 'ebook', title: 'Ebook Kiến thức Kinh doanh Bền vững', kind: 'Ebook', icon: 'notebook', pillars: ['selling', 'sponsoring'], url: 'https://kinhdoanhbenvung.com/kien-thuc' },
];

// Mẫu landing page và bộ sưu tập "Tôi đang cần..." chưa có dữ liệu thật; Ban quản trị bổ sung sau.
export const LANDING_PAGES = [];
export const COLLECTIONS = [];

// Biểu tượng cho 7 việc nhập môn, theo thứ tự hiển thị
export const CHECKLIST_ICONS = ['heart', 'book', 'play', 'file', 'users', 'calendar', 'flag'];

// Biểu tượng cho ứng dụng (theo slug trong bảng pmh.links)
export const APP_ICONS = {
  'hoc-vien': 'book',
  'care-crm': 'care',
  'sponsor-crm': 'userPlus',
  'so-tay': 'notebook',
  'thu-vien': 'library',
  ebook: 'file',
};
