import { NextResponse } from "next/server";
import { getPosts } from "@/app/lib/posts.service";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";

  const posts = getPosts({ q });
  return NextResponse.json({ result: "success", data: posts });
}
