import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const blogs = await prisma.$queryRaw<
      Array<{
        id: number;
        title: string;
        subtitle: string;
        content: string;
        image: string;
        author: string;
        avatar: string;
        tag: string;
        excerpt: string;
        likes: number | null;
        createdAt: Date;
      }>
    >`SELECT id, title, subtitle, content, image, author, avatar, tag, excerpt, likes, "createdAt"
      FROM "Blog"
      ORDER BY "createdAt" DESC`;

    return NextResponse.json(
      blogs.map((blog) => ({
        ...blog,
        likes: Number(blog.likes ?? 0),
        date: blog.createdAt.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        liked: false,
        bookmarked: false,
      }))
    );
  } catch (error) {
    console.error("GET /api/blogs error:", error);
    return NextResponse.json(
      { error: "Failed to fetch blogs" },
      { status: 500 }
    );
  }
}