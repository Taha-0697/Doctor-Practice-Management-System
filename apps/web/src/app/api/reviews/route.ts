import { NextRequest, NextResponse } from "next/server";
import { reviewSchema } from "@dpms/schemas";
import { createDoctorReview, listDoctorReviews } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET() {
  try {
    return NextResponse.json(await listDoctorReviews());
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireAuth(req);
    const body = reviewSchema.parse(await req.json());
    return NextResponse.json(await createDoctorReview(body), { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

