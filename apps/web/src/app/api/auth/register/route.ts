import { NextRequest, NextResponse } from "next/server";
import { registerSchema } from "@dpms/schemas";
import { registerDoctor } from "@dpms/services";
import { jsonError } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = registerSchema.parse(await req.json());
    const result = await registerDoctor(body);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

