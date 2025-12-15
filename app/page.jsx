import Link from "next/link";
import Header from "./components/Header";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="container">
        <h1>연습 목표</h1>
        <p className="muted">
          API(Route Handler) + 검색 + 다이나믹 라우팅 + Client Component 까지 연습
        </p>
        <div className="card">
          <h3>바로 시작</h3>
          <Link href="/posts">→ 게시글 목록 보러가기</Link>
        </div>
      </main>
    </>
  );
}
