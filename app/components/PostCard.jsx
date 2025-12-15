import Link from "next/link";
import LikeButton from "./LikeButton";

export default function PostCard({ post }) {
  return (
    <div className="card">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div>
          <Link href={`/posts/${post.id}`}>
            <h3 style={{ margin: 0 }}>{post.title}</h3>
          </Link>
          <p className="muted" style={{ margin: "6px 0 0" }}>
            {post.content}
          </p>
        </div>
        <LikeButton initialLikes={post.likes} />
      </div>
    </div>
  );
}

