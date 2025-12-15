"use client";

import { useState } from "react";

export default function LikeButton({ initialLikes = 0 }) {
  const [likes, setLikes] = useState(initialLikes);

  return (
    <button
      onClick={() => setLikes((v) => v + 1)}
      style={{
        border: "1px solid #DDD",
        borderRadius: 10,
        padding: "8px 10px",
        cursor: "pointer",
        background: "white",
      }}
    >
      👍 {likes}
    </button>
  );
}
