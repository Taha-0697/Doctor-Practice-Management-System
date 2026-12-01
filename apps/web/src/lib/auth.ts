import { NextRequest, NextResponse } from "next/server";
import { verifyAccessToken, type AuthClaims } from "@dpms/services";

export async function requireAuth(req: NextRequest): Promise<AuthClaims> {
  const header = req.headers.get("authorization");
  const token = header?.replace("Bearer ", "") ?? req.cookies.get("dpms_token")?.value;
  if (!token) throw new Error("Unauthorized");
  return verifyAccessToken(token);
}

export function jsonError(err: unknown, status = 400) {
  const message = err instanceof Error ? err.message : "Unknown error";
  const code = message.startsWith("Unauthorized") ? 401 : message.startsWith("Forbidden") ? 403 : status;
  return NextResponse.json({ error: message }, { status: code });
}

