import { db, awarenessVideos, and, eq } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";

type VidIn = {
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  tags: string[];
  status: string;
  sharePlatforms: string[];
};

export async function createVideo(claims: AuthClaims, input: VidIn) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  const shareDrafts = Object.fromEntries(
    input.sharePlatforms.map((p) => [p, false]),
  );
  const [v] = await db
    .insert(awarenessVideos)
    .values({ ...input, doctorId: claims.doctorId!, shareDrafts })
    .returning();
  return v;
}

export async function approveVideoPublish(
  claims: AuthClaims,
  videoId: string,
  platforms: string[],
) {
  if (claims.role !== "doctor") throw new Error("Forbidden");
  const shareDrafts = Object.fromEntries(platforms.map((p) => [p, true]));
  const cond = and(
    eq(awarenessVideos.id, videoId),
    eq(awarenessVideos.doctorId, claims.doctorId!),
  );
  const [row] = await db
    .update(awarenessVideos)
    .set({ status: "public", shareDrafts })
    .where(cond)
    .returning();
  return row;
}
