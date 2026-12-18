'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { isManager } from '../../lib/roles';
import { APP_META, APP_PLACEHOLDERS, APP_ORDER, AUD, RESOURCES } from '../../lib/catalog';

const Ctx = createContext(null);

export function useHub() {
  return useContext(Ctx);
}

const FAV_KEY = 'pmh-favorites';
const VIEW_KEY = 'pmh-view-as';

// Ghép ứng dụng thật (pmh.links, đã lọc theo vai trò ở máy chủ) với thông tin hiển thị.
export function buildApps(links) {
  const out = links.map((l) => {
    const m = APP_META[l.slug] || { type: 'app', icon: 'apps', cats: [], aud: 'all' };
    return { ...m, id: l.slug, title: l.title || m.title, summary: l.description || m.summary || '', url: l.url || null, fromDb: true };
  });
  for (const p of APP_PLACEHOLDERS) {
    if (!out.some((x) => x.id === p.slug)) out.push({ ...APP_META[p.slug], id: p.slug, title: p.title, url: null });
  }
  const rank = (id) => {
    const i = APP_ORDER.indexOf(id);
    return i < 0 ? 99 : i;
  };
  return out.sort((a, b) => rank(a.id) - rank(b.id));
}

export function HubProvider({ member, signOut, children }) {
  const [links, setLinks] = useState([]);
  const [items, setItems] = useState([]);
  const [err, setErr] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [viewAs, setViewAsState] = useState('');
  const [detailId, setDetailId] = useState(null);
  const [moreOpen, setMoreOpen] = useState(false);

  const manager = isManager(member.role);

  useEffect(() => {
    supabase.rpc('pmh_my_links').then(({ data, error }) => {
      if (error) setErr('Chưa tải được danh sách ứng dụng.');
      else setLinks(data || []);
    });
    supabase.rpc('pmh_my_checklist').then(({ data }) => setItems(data || []));
    try {
      setFavorites(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
      if (manager) setViewAsState(localStorage.getItem(VIEW_KEY) || '');
    } catch {
      setFavorites([]);
    }
  }, [manager]);

  // Vai trò dùng để hiển thị. Chủ hệ thống và Quản trị viên có thể "xem như" một vai trò khác;
  // việc này chỉ đổi giao diện, không đổi quyền thật ở máy chủ.
  const role = manager && viewAs ? viewAs : member.role;
  const seesAll = isManager(role);

  const setViewAs = useCallback((r) => {
    setViewAsState(r);
    try {
      if (r) localStorage.setItem(VIEW_KEY, r);
      else localStorage.removeItem(VIEW_KEY);
    } catch {}
  }, []);

  const catalog = useMemo(() => [...buildApps(links), ...RESOURCES], [links]);
  const canSee = useCallback((r) => seesAll || !r.aud || (AUD[r.aud] || []).includes(role), [seesAll, role]);
  const visible = useMemo(() => catalog.filter(canSee), [catalog, canSee]);
  const byId = useCallback((id) => visible.find((r) => r.id === id) || null, [visible]);
  const pick = useCallback((ids) => ids.map(byId).filter(Boolean), [byId]);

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

  const closeDetail = useCallback(() => setDetailId(null), []);

  const value = {
    member, signOut, manager, role, viewAs, setViewAs,
    items, err, toggleItem, favorites, toggleFavorite,
    catalog, visible, byId, pick,
    detailId, openDetail: setDetailId, closeDetail, moreOpen, setMoreOpen,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
