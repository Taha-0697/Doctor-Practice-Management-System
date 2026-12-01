import { NextRequest, NextResponse } from "next/server";
import { searchDoctors } from "@dpms/services";
import { jsonError } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const q = req.nextUrl.searchParams.get("q") ?? "";
    return NextResponse.json(await searchDoctors(q));
  } catch (err) {
    return jsonError(err);
  }
}

