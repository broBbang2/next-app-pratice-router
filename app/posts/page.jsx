import Header from "../components/Header";
import PostsClient from "./postClient";

export default function PostsPage() {
  return (
    <>
      <Header />
      <main className="container">
        <h1>게시글 목록</h1>
        <p className="muted">검색 및 좋아요 연습</p>
        <PostsClient />
      </main>
    </>
  );
}