import { NextRequest, NextResponse } from "next/server";
import { createRoleSchema } from "@dpms/schemas";
import { createAppRole, listAppRoles } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "admin") throw new Error("Forbidden");
    return NextResponse.json(await listAppRoles());
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "admin") throw new Error("Forbidden");
    const { name } = createRoleSchema.parse(await req.json());
    return NextResponse.json(await createAppRole(name), { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

