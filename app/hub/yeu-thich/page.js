'use client';
import { useHub } from '../HubContext';
import { Cards, PageHead } from '../parts';

export default function Page() {
  const { pick, favorites } = useHub();
  const list = pick(favorites);
  const hidden = favorites.length - list.length;
  return (
    <>
      <PageHead title="Yêu thích" intro="Lưu trên trình duyệt này. Bấm ngôi sao trên thẻ tài nguyên để thêm hoặc bỏ." icon="heart" />
      {hidden > 0 && <p className="note ok">{hidden} mục yêu thích đang ẩn vì không còn phù hợp với vai trò hiện tại.</p>}
      <Cards list={list} empty="Chưa có mục yêu thích. Bấm ngôi sao trên thẻ tài nguyên để thêm." />
    </>
  );
}
