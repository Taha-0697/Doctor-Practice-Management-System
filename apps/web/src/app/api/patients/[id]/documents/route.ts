import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { uploadPatientDocument } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

const schema = z.object({
  fileKey: z.string().min(1),
  type: z.string().min(1).default("Medical Record"),
});

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  try {
    const claims = await requireAuth(req);
    const { id } = await ctx.params;
    const body = schema.parse(await req.json());
    return NextResponse.json(await uploadPatientDocument(claims, id, body), {
      status: 201,
    });
  } catch (err) {
    return jsonError(err);
  }
}
