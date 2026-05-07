import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Params = {
  params: { id: string } | Promise<{ id: string }>;
};

export async function PATCH(req: Request, { params }: Params) {
  try {
    const { id } = await Promise.resolve(params);
    const blogId = Number(id);

    if (!blogId) {
      return NextResponse.json({ error: "Invalid blog id" }, { status: 400 });
    }

    const body = await req.json();
    const delta = Number(body.delta);

    if (![1, -1].includes(delta)) {
      return NextResponse.json(
        { error: "delta must be 1 or -1" },
        { status: 400 }
      );
    }

    const updatedRows = await prisma.$queryRaw<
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
    >`UPDATE "Blog"
      SET likes = GREATEST(COALESCE(likes, 0) + ${delta}, 0)
      WHERE id = ${blogId}
      RETURNING id, title, subtitle, content, image, author, avatar, tag, excerpt, likes, "createdAt"`;

    const updatedBlog = updatedRows[0];

    if (!updatedBlog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    return NextResponse.json(updatedBlog);
  } catch (error) {
    console.error("PATCH /api/blogs/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update likes" },
      { status: 500 }
    );
  }
}