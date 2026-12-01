import { db, doctorReviews, doctors, eq, desc } from "@dpms/db";

export async function listDoctorReviews() {
  return db
    .select({
      id: doctorReviews.id,
      doctorName: doctors.fullName,
      authorName: doctorReviews.authorName,
      rating: doctorReviews.rating,
      comment: doctorReviews.comment,
      createdAt: doctorReviews.createdAt,
    })
    .from(doctorReviews)
    .innerJoin(doctors, eq(doctorReviews.doctorId, doctors.id))
    .orderBy(desc(doctorReviews.createdAt))
    .limit(50);
}

export async function createDoctorReview(input: {
  doctorId: string;
  authorName: string;
  rating: number;
  comment: string;
}) {
  const [row] = await db.insert(doctorReviews).values(input).returning();
  return row;
}
