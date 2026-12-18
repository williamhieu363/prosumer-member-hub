// 6 vai trò đề xuất (anh William duyệt ngày 18/12/2026). Mã vai trò khớp với
// ràng buộc trong supabase/migrations/*_pmh_001_schema.sql.
export const ROLES = [
  { code: 'owner', label: 'Chủ hệ thống' },
  { code: 'admin', label: 'Quản trị viên' },
  { code: 'leader', label: 'Leader' },
  { code: 'mentor', label: 'Mentor' },
  { code: 'npp', label: 'Nhà phân phối' },
  { code: 'npp_new', label: 'NPP mới' },
];

export function roleLabel(code) {
  return ROLES.find((r) => r.code === code)?.label || code;
}

export function isManager(code) {
  return code === 'owner' || code === 'admin';
}
