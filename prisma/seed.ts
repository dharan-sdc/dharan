import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

async function main() {
  try {
    // Optional: Uncomment to clear existing data
    // await prisma.thought.deleteMany();
    // await prisma.blog.deleteMany();
  } catch (e) {
    // Tables might not exist on first run
    console.log("Note: Tables might not exist yet");
  }

  // Create blogs (only if they don't already exist)
  const blogs = await prisma.blog.createMany({
    skipDuplicates: true,
    data: [
      {
        title: "Every Situation Reveals a New Version of Ourselves",
        subtitle: "How struggles shape us into stronger people",
        author: "Dharan",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
        tag: "Motivation",
        excerpt:
          "Every problem in life arrives with a lesson, a transformation, and an opportunity. The struggles we face are not meant to destroy us — they are meant to reveal the strongest version of ourselves.",
        content: `
Life has a strange way of shaping us. Every situation we go through — whether it is success, failure, pain, rejection, confusion, or growth — reveals a new face of ourselves that we never knew existed.

Sometimes we think problems are here to break us. But many times, problems arrive to prove something to us.

They test our patience.
They test our courage.
They test how badly we want something.

At the beginning, we usually cannot see the reason behind the struggle. We only see stress, delays, failures, and disappointments. We ask ourselves:

"Why is this happening to me?"

But later, after surviving those difficult moments, we realize something important:

Every challenge was preparing us for an opportunity that was patiently waiting for us.

The truth is, opportunities do not always come when we want them. Sometimes they arrive only after we become strong enough to handle them.

That is why life keeps pushing us through uncomfortable situations. Not to destroy us, but to transform us.

Most people quit before the breakthrough happens. They stop after a few failures because they believe nothing is waiting ahead for them.

But the people who keep trying — even when life becomes heavy — eventually discover that all those struggles were building them into a stronger version of themselves.

Success is not only about talent or luck. It is also about patience.

Sometimes we try a hundred times before life finally opens the right door for us. And when that moment arrives, we suddenly understand why everything took so long.

One important thing we must understand is this:

If we truly decide to achieve something, we should hold it tightly with belief, consistency, and patience.

The journey may be painful, but the destination becomes meaningful because of everything we survived to reach it.

Life will continue to change us through every situation. And maybe that is the beauty of life itself.

Every problem carries a lesson.
Every delay carries preparation.
Every failure carries growth.
And every difficult moment carries the possibility of becoming the turning point of our life.

So keep going.

Even if you cannot see what is waiting ahead right now.

Because sometimes, the best things in life are already searching for us — we just need enough patience to meet them.
  `,
        image:
          "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=1200"
      }
    ]
  });

  // Fetch created blogs to get their IDs
  const allBlogs = await prisma.blog.findMany();

  // Create thoughts for each blog
  for (const blog of allBlogs) {
    await prisma.thought.createMany({
      data: [
        
      ]
    });
  }
}

main()
  .then(() => {
    console.log("🌱 Seeded successfully");
    prisma.$disconnect();
  })
  .catch((e) => {
    console.error("Error seeding database:", e);
    prisma.$disconnect();
    process.exit(1);
  });