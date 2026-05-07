import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Params = {
  params: { id: string } | Promise<{ id: string }>;
};

export async function PATCH(req: Request, { params }: Params) {
  try {
    const { id } = await Promise.resolve(params);
    const thoughtId = Number(id);

    if (!thoughtId) {
      return NextResponse.json({ error: "Invalid thought id" }, { status: 400 });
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
        name: string;
        text: string;
        likes: number;
        blogId: number;
        createdAt: Date;
      }>
    >`UPDATE "Thought"
      SET likes = GREATEST(COALESCE(likes, 0) + ${delta}, 0)
      WHERE id = ${thoughtId}
      RETURNING id, name, text, likes, "blogId", "createdAt"`;

    const updatedThought = updatedRows[0];

    if (!updatedThought) {
      return NextResponse.json({ error: "Thought not found" }, { status: 404 });
    }

    return NextResponse.json(updatedThought);
  } catch (error) {
    console.error("PATCH /api/thoughts/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update thought likes" },
      { status: 500 }
    );
  }
}
