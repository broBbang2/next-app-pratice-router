"use client";

import { useEffect, useState } from "react";
import SearchBar from "../../components/SearchBar";
import PostCard from "../../components/PostCard";

export default function PostsClient() {
  const [q, setQ] = useState("");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchPosts(keyword) {
    setLoading(true);
    try {
      const res = await fetch(`/api/posts?q=${encodeURIComponent(keyword)}`);
      const json = await res.json();
      setPosts(json.data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts("");
  }, []);

  useEffect(() => {
    const t = setTimeout(() => fetchPosts(q), 250); // 디바운스 느낌
    return () => clearTimeout(t);
  }, [q]);

  return (
    <>
      <SearchBar value={q} onChange={setQ} />

      {loading && <p className="muted">불러오는 중...</p>}
      {!loading && posts.length === 0 && <p className="muted">검색 결과 없음</p>}

      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </>
  );
}