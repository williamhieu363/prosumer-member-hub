// Nhãn hiển thị cho màn hình Điểm danh hành động.
export const ACTION_GROUP = { sponsoring: 'Bảo trợ', selling: 'Bán hàng', servicing: 'Chăm sóc', learning: 'Học' };
export const actionGroupLabel = (g) => ACTION_GROUP[g] || g;

export const BADGE_GROUPS = {
  sponsoring: 'Bảo trợ',
  selling: 'Bán hàng',
  servicing: 'Chăm sóc',
  micro: 'Việc nhỏ online',
};

export const MICRO_KIND = { video: 'Video', 'bai-viet': 'Bài viết', 'tai-lieu': 'Tài liệu', 'cau-chuyen': 'Câu chuyện' };

const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const DOW_LONG = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

// Ngày dạng 'YYYY-MM-DD' (giờ Việt Nam, do máy chủ tính). Đọc theo UTC để không lệch múi giờ trình duyệt.
function parts(iso) {
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  return { y, m, d, dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}
export const dayLabel = (iso) => DOW[parts(iso).dow];
export function longDate(iso) {
  const p = parts(iso);
  return `${DOW_LONG[p.dow]}, ${String(p.d).padStart(2, '0')}/${String(p.m).padStart(2, '0')}`;
}
