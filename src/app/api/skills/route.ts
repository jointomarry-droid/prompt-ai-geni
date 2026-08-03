import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { SEED_SKILLS } from "@/lib/skills-seed";

export async function GET() {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection("skills");

    const count = await collection.countDocuments();
    if (count === 0) {
      const docs = SEED_SKILLS.map(({ _id, ...rest }) => rest);
      await collection.insertMany(docs as Parameters<typeof collection.insertMany>[0]);
    }

    const skills = await collection.find({}).sort({ createdAt: -1 }).toArray();
    return NextResponse.json({ skills });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error";

    if (message.includes("MONGODB_URI")) {
      return NextResponse.json(
        { skills: SEED_SKILLS, fallback: true },
        { status: 200 }
      );
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection("skills");
    const body = await request.json();

    const skill = {
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const result = await collection.insertOne(skill);
    return NextResponse.json({ id: result.insertedId, skill });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create skill";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { db } = await connectToDatabase();
    const collection = db.collection("skills");
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const { ObjectId } = await import("mongodb");
    await collection.deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ success: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete skill";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
