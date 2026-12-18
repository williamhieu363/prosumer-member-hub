'use client';
import { Catalog, PageHead } from '../parts';

const TYPES = ['app', 'library'];

export default function Page() {
  return (
    <>
      <PageHead title="Ứng dụng nghiệp vụ" intro="Truy cập nhanh các ứng dụng theo vai trò. Bấm vào biểu tượng để mở trong thẻ mới." icon="apps" />
      <Catalog k="apps" types={TYPES} apps />
    </>
  );
}
