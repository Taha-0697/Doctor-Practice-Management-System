import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { approveVideoPublish } from "@dpms/services";
import { jsonError, requireAuth } from "@/lib/auth";

const schema = z.object({ platforms: z.array(z.string()).default(["youtube", "facebook", "instagram"]) });

export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const claims = await requireAuth(req);
    const { id } = await ctx.params;
    const body = schema.parse(await req.json());
    return NextResponse.json(await approveVideoPublish(claims, id, body.platforms));
  } catch (err) {
    return jsonError(err);
  }
}

