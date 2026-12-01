import { NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@dpms/schemas";
import { loginUser } from "@dpms/services";
import { jsonError } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = loginSchema.parse(await req.json());
    const result = await loginUser(body);
    const res = NextResponse.json(result);
    res.cookies.set("dpms_token", result.token, { httpOnly: true, sameSite: "lax", path: "/" });
    return res;
  } catch (err) {
    return jsonError(err, 401);
  }
}

