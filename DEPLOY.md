# Triển khai Prosumer Member Hub

Chỉ làm khi anh William đồng ý bước triển khai. Mỗi bước ghi rõ ai làm.

## 1. Supabase (project hocvien-prosumer-production)

1. Áp 3 migration trong `supabase/migrations/` theo thứ tự tên file (Claude làm qua Supabase sau khi anh đồng ý, hoặc dán vào SQL Editor).
2. Cấp quyền Chủ hệ thống đầu tiên: mở `supabase/seed/bootstrap_owner.sql.example`, thay `OWNER_EMAIL` bằng email Google của anh, chạy trong SQL Editor.
3. Authentication → Sign In / Providers → Google: phải đang bật (dùng chung với Học viện).
4. Authentication → URL Configuration → Redirect URLs: thêm `https://kinhdoanhbenvung.vn/auth/callback`.
   Không đổi Site URL của Học viện.

## 2. Google Cloud (OAuth client của Học viện)

Không cần sửa: Google chỉ chuyển về địa chỉ callback của Supabase (`https://xlkrlicueytlvdjmbyzk.supabase.co/auth/v1/callback`), địa chỉ này đã có cho Học viện.
Nếu màn hình đồng ý còn ở chế độ Testing, chỉ email trong danh sách Test users đăng nhập được; chuyển sang In production trước khi mời NPP.

## 3. Máy chủ prosumer-prod-01 (người có quyền vào máy chủ)

```bash
sudo mkdir -p /opt/prosumer-member-hub && sudo chown "$USER" /opt/prosumer-member-hub
git clone <repo> /opt/prosumer-member-hub && cd /opt/prosumer-member-hub
cp .env.local.example .env.local   # điền NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (giống Học viện)
ss -ltnp | grep ':3400 ' || echo "cổng 3400 trống"
npm ci && npm test && npm run build
```

Chạy nền bằng cùng cách Học viện đang chạy (systemd, pm2 hoặc Docker). Ví dụ systemd:

```ini
# /etc/systemd/system/prosumer-member-hub.service
[Unit]
Description=Prosumer Member Hub
After=network.target

[Service]
WorkingDirectory=/opt/prosumer-member-hub
ExecStart=/usr/bin/npm start
Restart=on-failure
User=<user chạy Học viện>
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload && sudo systemctl enable --now prosumer-member-hub
curl -s http://127.0.0.1:3400/api/health
```

## 4. Cloudflare (anh William)

Zero Trust → Networks → Tunnels → tunnel đang dùng cho Học viện → Public Hostname → Add:
- Subdomain: để trống · Domain: `kinhdoanhbenvung.vn` · Service: `http://127.0.0.1:3400`

Tunnel chỉ chọn được tên miền nằm cùng tài khoản Cloudflare với tunnel. Nếu `kinhdoanhbenvung.vn`
không hiện trong danh sách, zone .vn đang ở tài khoản Cloudflare khác, cần chuyển về cùng tài khoản trước.

## 5. Thử

1. Anh đăng nhập bằng Gmail của mình tại https://kinhdoanhbenvung.vn → thấy trang làm việc và nút Quản lý thành viên.
2. Thêm 5 NPP thử, mỗi vai trò một người, nhờ họ đăng nhập.
3. Một email không có trong danh sách phải thấy "Tài khoản chưa được cấp quyền".

## Gỡ bỏ nếu cần

- Tắt app: `sudo systemctl disable --now prosumer-member-hub`, xoá Public Hostname trong Tunnel.
- Xoá dữ liệu Hub (không ảnh hưởng Học viện):
  `drop function public.pmh_me, public.pmh_my_links, public.pmh_my_checklist, public.pmh_set_checklist, public.pmh_admin_list_members, public.pmh_admin_upsert_member; drop schema pmh cascade;`
