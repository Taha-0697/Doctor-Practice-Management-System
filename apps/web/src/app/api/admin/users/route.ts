import { NextRequest, NextResponse } from "next/server";
import { adminCreateUserSchema } from "@dpms/schemas";
import { adminCreateUser, adminListUsers } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "admin") throw new Error("Forbidden");
    return NextResponse.json(await adminListUsers());
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "admin") throw new Error("Forbidden");
    const body = adminCreateUserSchema.parse(await req.json());
    return NextResponse.json(await adminCreateUser(body), { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

