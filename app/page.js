'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '../lib/supabase';

export default function Home() {
  const router = useRouter();
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.replace('/hub');
    });
  }, [router]);

  async function signIn() {
    setErr('');
    setBusy(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        queryParams: { prompt: 'select_account' },
      },
    });
    if (error) {
      setErr('Chưa mở được trang đăng nhập Google. Anh/chị thử lại sau ít phút.');
      setBusy(false);
    }
  }

  return (
    <>
      <div className="topbar"><div className="inner"><div className="brand">PROSUMER <span>MEMBER HUB</span></div></div></div>
      <div className="container narrow" style={{ paddingTop: 48 }}>
        <div className="center" style={{ marginBottom: 20 }}>
          <h1>Cổng làm việc Prosumer</h1>
          <p className="muted">Một nơi để vào mọi công cụ của Nhà phân phối</p>
        </div>
        <div className="card">
          {err && <p className="error">{err}</p>}
          <button className="btn btn-full" onClick={signIn} disabled={busy}>
            {busy ? 'Đang chuyển sang Google…' : 'Đăng nhập bằng Google'}
          </button>
          <p className="center muted" style={{ marginTop: 12, fontSize: '.9rem' }}>
            Chỉ tài khoản đã được Ban quản trị cấp quyền mới vào được.
          </p>
        </div>
        <p className="center site-footer">
          <Link href="/privacy">Chính sách bảo mật</Link> · <Link href="/terms">Điều khoản sử dụng</Link>
        </p>
      </div>
    </>
  );
}
