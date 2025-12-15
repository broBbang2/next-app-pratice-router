import Header from "@/app/components/Header";
import { getPostById } from "@/app/lib/posts.service";
import LikeButton from "@/app/components/LikeButton";

export default function PostDetailPage({ params }) {
  const post = getPostById(params.id);

  if (!post) {
    return (
      <>
        <Header />
        <main className="container">
          <h1>404</h1>
          <p className="muted">해당 게시글이 없습니다.</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="container">
        <h1>{post.title}</h1>
        <p className="muted">{post.content}</p>

        <div style={{ marginTop: 12 }}>
          <LikeButton initialLikes={post.likes} />
        </div>
      </main>
    </>
  );
}
