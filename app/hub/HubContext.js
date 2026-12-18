'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

const Ctx = createContext(null);

export function useHub() {
  return useContext(Ctx);
}

const FAV_KEY = 'pmh-favorites';

export function HubProvider({ member, signOut, children }) {
  const [links, setLinks] = useState([]);
  const [items, setItems] = useState([]);
  const [err, setErr] = useState('');
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    supabase.rpc('pmh_my_links').then(({ data, error }) => {
      if (error) setErr('Chưa tải được danh sách ứng dụng.');
      else setLinks(data || []);
    });
    supabase.rpc('pmh_my_checklist').then(({ data }) => setItems(data || []));
    try {
      setFavorites(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
    } catch {
      setFavorites([]);
    }
  }, []);

  const toggleItem = useCallback(async (item) => {
    const next = !item.done;
    setItems((xs) => xs.map((x) => (x.item_id === item.item_id ? { ...x, done: next } : x)));
    const { error } = await supabase.rpc('pmh_set_checklist', { p_item_id: item.item_id, p_done: next });
    if (error) {
      setItems((xs) => xs.map((x) => (x.item_id === item.item_id ? { ...x, done: !next } : x)));
      setErr('Chưa lưu được tiến độ, anh/chị thử lại.');
    }
  }, []);

  const toggleFavorite = useCallback((id) => {
    setFavorites((xs) => {
      const next = xs.includes(id) ? xs.filter((x) => x !== id) : [...xs, id];
      try {
        localStorage.setItem(FAV_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  return (
    <Ctx.Provider value={{ member, signOut, links, items, err, toggleItem, favorites, toggleFavorite }}>
      {children}
    </Ctx.Provider>
  );
}
