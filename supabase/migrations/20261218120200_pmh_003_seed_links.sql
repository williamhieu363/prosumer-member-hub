-- Dữ liệu ban đầu: đường dẫn và checklist ĐỀ XUẤT.
-- Các đường dẫn lấy từ hồ sơ Notion; chưa mở thử được từ môi trường soạn code.
-- "Sổ tay Hành động" là suy đoán (action.kinhdoanhbenvung.net) nên để tắt, bật khi anh xác nhận.

insert into pmh.links (slug, title, description, url, roles, sort_order, is_active) values
  ('hoc-vien',    'Học viện Prosumer',   'Lộ trình học và bài học của Prosumer',      'https://hocvien.kinhdoanhbenvung.net/', array['owner','admin','leader','mentor','npp','npp_new'], 10, true),
  ('care-crm',    'Care CRM',            'Chăm sóc khách hàng',                        'https://crm.kinhdoanhbenvung.net/',     array['owner','admin','leader','mentor','npp'],           20, true),
  ('sponsor-crm', 'Sponsor CRM',         'Theo dõi người tiềm năng và bảo trợ',       'https://sponsor.kinhdoanhbenvung.net/', array['owner','admin','leader','mentor','npp'],           30, true),
  ('so-tay',      'Sổ tay Hành động',    'Ghi chép hành động hằng ngày',              'https://action.kinhdoanhbenvung.net/',  array['owner','admin','leader','mentor','npp','npp_new'], 40, false),
  ('thu-vien',    'Thư viện Prosumer',   'Tài liệu và nội dung tham khảo',            'https://library.kinhdoanhbenvung.com/', array['owner','admin','leader','mentor','npp','npp_new'], 50, true),
  ('ebook',       'Ebook Kiến thức',     'Ebook kiến thức Kinh doanh Bền vững',       'https://kinhdoanhbenvung.com/kien-thuc', array['owner','admin','leader','mentor','npp','npp_new'], 60, true)
on conflict (slug) do nothing;

-- Checklist ĐỀ XUẤT cho NPP mới (thay bằng nội dung D-23 khi tìm được bản gốc)
insert into pmh.checklist_items (code, title, description, roles, sort_order) values
  ('dang-nhap-hub',   'Đăng nhập Member Hub lần đầu',          'Đăng nhập bằng tài khoản Google đã được cấp quyền.',            array['npp_new'], 10),
  ('vao-hoc-vien',    'Vào Học viện và học bài đầu tiên',      'Mở Học viện Prosumer và hoàn thành bài học đầu tiên.',         array['npp_new'], 20),
  ('gap-mentor',      'Gặp Mentor lần đầu',                     'Hẹn buổi trao đổi đầu tiên với Mentor được phân công.',        array['npp_new'], 30),
  ('danh-sach-ten',   'Lập danh sách 20 người thân quen',       'Chuẩn bị danh sách để thực hành Bán hàng và Bảo trợ.',         array['npp_new'], 40),
  ('ke-hoach-7-ngay', 'Lên kế hoạch hành động 7 ngày',          'Thống nhất với Mentor các việc cần làm trong tuần đầu.',       array['npp_new'], 50)
on conflict (code) do nothing;
