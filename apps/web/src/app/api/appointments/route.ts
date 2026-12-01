import { NextRequest, NextResponse } from "next/server";
import { bookAppointmentSchema } from "@dpms/schemas";
import { bookAppointment, listAppointments } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const rawH =
      req.nextUrl.searchParams.get("hospitalId") ||
      req.headers.get("x-hospital-id") ||
      undefined;
    const hospitalId = rawH === "all" ? undefined : rawH;
    const date = req.nextUrl.searchParams.get("date") ?? undefined;
    const rows = await listAppointments(claims, hospitalId, date);
    return NextResponse.json(rows);
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const body = bookAppointmentSchema.parse(await req.json());
    const res = await bookAppointment(claims, body);
    return NextResponse.json(res, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
