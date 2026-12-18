'use client';
import { PageHero } from '../ui';
import AppTiles from '../AppTiles';

export default function Apps() {
  return (
    <>
      <PageHero eyebrow="ỨNG DỤNG" title="Ứng dụng nghiệp vụ">
        Các công cụ làm việc anh/chị được dùng theo vai trò. Mỗi ứng dụng mở ở tab mới.
      </PageHero>
      <section className="sec">
        <AppTiles big />
      </section>
    </>
  );
}
