'use client';
import { Catalog, PageHead } from '../parts';

const TYPES = ['landing'];

export default function Page() {
  return (
    <>
      <PageHead title="Kho Landing Page" intro="Mẫu trang dùng cho bán hàng, bảo trợ và chăm sóc khách hàng." icon="landing" />
      <p className="note info">Các mẫu ghi “Sắp có” đang được biên soạn. Hub sẽ mở được khi có liên kết chính thức.</p>
      <Catalog k="landing" types={TYPES} />
    </>
  );
}
