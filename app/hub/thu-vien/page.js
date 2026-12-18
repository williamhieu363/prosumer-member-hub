'use client';
import { Catalog, PageHead } from '../parts';

const TYPES = ['learning', 'library', 'doc'];

export default function Page() {
  return (
    <>
      <PageHead title="Thư viện học tập" intro="Thư viện, bài học và tài liệu thực hành." icon="book" />
      <Catalog k="learning" types={TYPES} />
    </>
  );
}
