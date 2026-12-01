import { NextRequest, NextResponse } from "next/server";
import { db, awarenessVideos, eq } from "@dpms/db";
import { videoSchema } from "@dpms/schemas";
import { createVideo } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const rows = await db.select().from(awarenessVideos).where(eq(awarenessVideos.doctorId, claims.doctorId!));
    return NextResponse.json(rows);
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const body = videoSchema.parse(await req.json());
    const created = await createVideo(claims, body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

