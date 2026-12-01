import { NextRequest, NextResponse } from "next/server";
import { adminUpdateRoleSchema } from "@dpms/schemas";
import { adminUpdateUserRole } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "admin") throw new Error("Forbidden");
    const { id } = await params;
    const body = adminUpdateRoleSchema.parse(await req.json());
    return NextResponse.json(await adminUpdateUserRole(id, body));
  } catch (err) {
    return jsonError(err);
  }
}
