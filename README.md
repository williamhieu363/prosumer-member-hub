# Prosumer Member Hub (MVP rút gọn)

Cổng làm việc của Nhà phân phối Prosumer tại https://kinhdoanhbenvung.vn: đăng nhập Google,
chỉ email trong danh sách cho phép mới vào được, hiện đường dẫn tới các công cụ theo vai trò
và checklist khởi đầu cho NPP mới.

Phương án đã duyệt ngày 18/12/2026: chạy trên máy chủ prosumer-prod-01 qua Cloudflare Tunnel,
dùng chung project Supabase với Học viện (hocvien-prosumer-production), dữ liệu riêng trong schema `pmh`.

## Thành phần

| Phần | Vị trí |
|---|---|
| Trang đăng nhập Google | `app/page.js`, `app/auth/callback/page.js` |
| Trang làm việc (công cụ + checklist) | `app/hub/page.js` |
| Quản lý thành viên (Chủ hệ thống, Quản trị viên) | `app/hub/admin/page.js` |
| Kiểm tra sống | `app/api/health/route.js` |
| Cơ sở dữ liệu | `supabase/migrations/2026121812*_pmh_*.sql` |

## 6 vai trò

`owner` Chủ hệ thống · `admin` Quản trị viên · `leader` Leader · `mentor` Mentor · `npp` Nhà phân phối · `npp_new` NPP mới.
NPP mới không thấy Care CRM và Sponsor CRM cho tới khi được chuyển sang vai trò NPP.

## Bảo mật

- Bảng trong schema `pmh` bật RLS và không có policy: không ai đọc/ghi trực tiếp.
- Trình duyệt chỉ gọi 6 hàm `public.pmh_*`; hàm tự kiểm tra email đã xác minh có trong danh sách cho phép.
- Chỉ dùng publishable key. Không đặt service-role key vào app hay repo.
- Không sửa bảng, hàm hay trigger nào của Học viện.

## Lưu ý khi dùng chung đăng nhập với Học viện

Trigger `on_auth_user_created_create_profile` của Học viện tạo hồ sơ học viên (student, active)
cho mọi tài khoản đăng nhập lần đầu. Vì vậy NPP vào Hub lần đầu cũng sẽ có hồ sơ học viên trong Học viện.

## Chạy thử trên máy

```bash
cp .env.local.example .env.local   # điền publishable key
npm ci
npm test            # kiểm tra tĩnh + kiểm tra quyền SQL trên Postgres giả lập (PGlite)
npm run build && npm start   # 127.0.0.1:3400
```

Triển khai: xem `DEPLOY.md`.
