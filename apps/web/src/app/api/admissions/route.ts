import { NextRequest, NextResponse } from "next/server";
import { admissionSchema } from "@dpms/schemas";
import { createAdmission, listAdmissions } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const hospitalId = req.headers.get("x-hospital-id") ?? req.nextUrl.searchParams.get("hospitalId") ?? "";
    const area = req.nextUrl.searchParams.get("area") ?? undefined;
    const rows = await listAdmissions(claims, hospitalId, area);
    return NextResponse.json(rows);
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const claims = await requireAuth(req);
    const hospitalId = req.headers.get("x-hospital-id") ?? "";
    const body = admissionSchema.parse(await req.json());
    const created = await createAdmission(claims, hospitalId, body);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

