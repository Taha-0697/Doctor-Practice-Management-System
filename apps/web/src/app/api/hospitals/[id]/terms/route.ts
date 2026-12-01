import { NextRequest, NextResponse } from "next/server";
import { db, hospitalTerms, eq } from "@dpms/db";
import { hospitalTermsSchema } from "@dpms/schemas";
import { checkHospitalAccess } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

export async function PUT(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const claims = await requireAuth(req);
    if (claims.role !== "doctor") throw new Error("Forbidden");
    const { id } = await ctx.params;
    await checkHospitalAccess(claims, id);
    const body = hospitalTermsSchema.parse(await req.json());
    const [updated] = await db
      .update(hospitalTerms)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(hospitalTerms.hospitalId, id))
      .returning();
    return NextResponse.json(updated);
  } catch (err) {
    return jsonError(err);
  }
}

