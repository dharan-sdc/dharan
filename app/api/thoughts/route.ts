import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET thoughts
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const blogId = Number(searchParams.get("blogId"));

    if (!blogId) {
      return NextResponse.json([]);
    }

    const thoughts = await prisma.$queryRaw<
      Array<{
        id: number;
        name: string;
        text: string;
        likes: number;
        blogId: number;
        createdAt: Date;
      }>
    >`SELECT id, name, text, likes, "blogId", "createdAt"
      FROM "Thought"
      WHERE "blogId" = ${blogId}
      ORDER BY "createdAt" DESC`;

    return NextResponse.json(thoughts);
  } catch (error) {
    console.error("GET /api/thoughts error:", error);
    return NextResponse.json(
      { error: "Failed to fetch thoughts" },
      { status: 500 }
    );
  }
}

// POST thought
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.name?.trim() || !body.text?.trim() || !body.blogId) {
      return NextResponse.json(
        { error: "Name, text, and blogId are required" },
        { status: 400 }
      );
    }

    const thought = await prisma.$queryRaw<
      Array<{
        id: number;
        name: string;
        text: string;
        likes: number;
        blogId: number;
        createdAt: Date;
      }>
    >`INSERT INTO "Thought" (name, text, "blogId")
      VALUES (${body.name.trim()}, ${body.text.trim()}, ${body.blogId})
      RETURNING id, name, text, likes, "blogId", "createdAt"`;

    return NextResponse.json(thought[0]);
  } catch (error) {
    console.error("POST /api/thoughts error:", error);
    return NextResponse.json(
      { error: "Failed to create thought" },
      { status: 500 }
    );
  }
}

// blogs are get to showup


