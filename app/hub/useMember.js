'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../lib/supabase';

// Trả về { state, member, email, signOut }.
// state: 'loading' | 'denied' | 'ready' | 'error'
export function useMember() {
  const router = useRouter();
  const [state, setState] = useState('loading');
  const [member, setMember] = useState(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    let alive = true;
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        router.replace('/');
        return;
      }
      if (alive) setEmail(data.session.user?.email || '');
      const { data: rows, error } = await supabase.rpc('pmh_me');
      if (!alive) return;
      if (error) setState('error');
      else if (!rows || rows.length === 0) setState('denied');
      else {
        setMember(rows[0]);
        setState('ready');
      }
    })();
    return () => {
      alive = false;
    };
  }, [router]);

  async function signOut() {
    await supabase.auth.signOut();
    router.replace('/');
  }

  return { state, member, email, signOut };
}
