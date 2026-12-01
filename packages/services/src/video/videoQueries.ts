import { db, awarenessVideos, and, eq } from "@dpms/db";

export const listPublicVideos = (doctorId: string) =>
  db
    .select()
    .from(awarenessVideos)
    .where(
      and(
        eq(awarenessVideos.doctorId, doctorId),
        eq(awarenessVideos.status, "public"),
      ),
    );
