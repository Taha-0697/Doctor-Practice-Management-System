import { db, awarenessVideos, and, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";

export async function createVideo(
  claims: AuthClaims,
  input: {
    title: string;
    description?: string;
    videoUrl: string;
    thumbnailUrl?: string;
    tags: string[];
    status: string;
    sharePlatforms: string[];
  }
) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  const shareDrafts = Object.fromEntries(input.sharePlatforms.map((p) => [p, false]));
  const [video] = await db
    .insert(awarenessVideos)
    .values({
      doctorId: claims.doctorId!,
      title: input.title,
      description: input.description,
      videoUrl: input.videoUrl,
      thumbnailUrl: input.thumbnailUrl,
      tags: input.tags,
      status: input.status,
      shareDrafts,
    })
    .returning();
  return video;
}

export async function listPublicVideos(doctorId: string) {
  return db
    .select()
    .from(awarenessVideos)
    .where(and(eq(awarenessVideos.doctorId, doctorId), eq(awarenessVideos.status, "public")));
}

