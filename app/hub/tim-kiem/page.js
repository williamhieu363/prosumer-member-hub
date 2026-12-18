'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useHub } from '../HubContext';
import { Cards, PageHead, searchList } from '../parts';
import { TYPE_LABEL } from '../../../lib/catalog';

const TYPES = ['landing', 'doc', 'learning', 'library', 'app'];

function View() {
  const { visible } = useHub();
  const q = useSearchParams().get('q') || '';
  const [type, setType] = useState('all');
  const list = searchList(visible, { q, cat: 'all', type, role: 'all' }, null, null);
  return (
    <>
      <PageHead title="Kết quả tìm kiếm" intro="Chỉ gồm tài nguyên phù hợp với vai trò của bạn." icon="search" />
      <div className="chips">
        {['all', ...TYPES].map((t) => (
          <button key={t} className="chip" type="button" aria-pressed={type === t} onClick={() => setType(t)}>
            {t === 'all' ? 'Tất cả' : TYPE_LABEL[t]}
          </button>
        ))}
      </div>
      <p className="rm" role="status">Hiển thị {list.length} kết quả cho “{q}”</p>
      <Cards list={list} empty="Không tìm thấy tài nguyên phù hợp. Thử đổi từ khóa; có thể tìm không dấu, ví dụ “bao tro”." />
    </>
  );
}

export default function Page() {
  return <Suspense fallback={null}><View /></Suspense>;
}
