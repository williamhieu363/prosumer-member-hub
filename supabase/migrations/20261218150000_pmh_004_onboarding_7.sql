-- 7 công việc nhập môn theo bản mô phỏng UX anh William gửi ngày 18/12/2026.
-- Tắt 5 mục đề xuất cũ (giữ lại dòng để không mất lịch sử), thêm 7 mục mới.
-- Hiện cho mọi vai trò: NPP mới làm theo, Leader/Mentor xem để hướng dẫn.

update pmh.checklist_items
set is_active = false
where code in ('dang-nhap-hub', 'vao-hoc-vien', 'gap-mentor', 'danh-sach-ten', 'ke-hoach-7-ngay');

insert into pmh.checklist_items (code, title, description, roles, sort_order) values
  ('nm-1-san-pham',  'Dùng sản phẩm và tâm đắc.',                                         '', array['owner','admin','leader','mentor','npp','npp_new'], 110),
  ('nm-2-elearning', 'Học kiến thức sản phẩm trên E-learning website Amway.',            '', array['owner','admin','leader','mentor','npp','npp_new'], 120),
  ('nm-3-demo',      'Học minh họa sản phẩm (demo) từ video hoặc tuyến trên.',            '', array['owner','admin','leader','mentor','npp','npp_new'], 130),
  ('nm-4-danh-sach', 'Lập danh sách, phân tích và phân loại với sự trợ giúp của tuyến trên.', '', array['owner','admin','leader','mentor','npp','npp_new'], 140),
  ('nm-5-theo-sat',  'Theo sát lãnh đạo tuyến trên thực hiện lộ trình khởi nghiệp.',      '', array['owner','admin','leader','mentor','npp','npp_new'], 150),
  ('nm-6-lop-hoc',   'Tham dự lớp học offline và lớp học online tối thứ Hai và thứ Ba.', '', array['owner','admin','leader','mentor','npp','npp_new'], 160),
  ('nm-7-muc-tieu',  'Thiết lập mục tiêu thành tích 600 PV.',
   'Đánh dấu việc 7 khi đã lập kế hoạch. Tích ô không xác nhận đã đạt 600 PV. Đây là mục tiêu tự nguyện, không phải điều kiện thành viên hay yêu cầu mua hoặc tích trữ sản phẩm.',
   array['owner','admin','leader','mentor','npp','npp_new'], 170)
on conflict (code) do update
  set title = excluded.title,
      description = excluded.description,
      roles = excluded.roles,
      sort_order = excluded.sort_order,
      is_active = true;
