'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../lib/supabase';

export default function AuthCallback() {
  const router = useRouter();
  const [err, setErr] = useState('');

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get('error')) {
      setErr('Đăng nhập Google chưa thành công.');
      return;
    }
    // supabase-js tự đổi mã PKCE trong URL thành phiên đăng nhập.
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) router.replace('/hub');
    });
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setErr('Đăng nhập Google chưa thành công.');
      else if (data.session) router.replace('/hub');
    });
    return () => sub.subscription.unsubscribe();
  }, [router]);

  return (
    <div className="container narrow center" style={{ paddingTop: 80 }}>
      {err ? (
        <>
          <p className="error">{err}</p>
          <a href="/">Quay lại trang đăng nhập</a>
        </>
      ) : (
        <p className="muted">Đang đăng nhập…</p>
      )}
    </div>
  );
}
