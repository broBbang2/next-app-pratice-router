import { POSTS } from "./posts.data";

export function getPosts({ q = "" } = {}) {
  const keyword = q.trim().toLowerCase();
  const filtered = keyword
    ? POSTS.filter(
        (p) =>
          p.title.toLowerCase().includes(keyword) ||
          p.content.toLowerCase().includes(keyword)
      )
    : POSTS;

  //좋아요 많은 순 정렬
  return [...filtered].sort((a, b) => b.likes - a.likes);
}

export function getPostById(id) {
  return POSTS.find((p) => p.id === String(id)) || null;
}
