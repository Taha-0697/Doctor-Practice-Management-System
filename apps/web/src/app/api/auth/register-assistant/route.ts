import { NextRequest, NextResponse } from "next/server";
import { registerAssistantSchema } from "@dpms/schemas";
import { registerAssistant } from "@dpms/services";
import { jsonError } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = registerAssistantSchema.parse(await req.json());
    const result = await registerAssistant(body);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}

