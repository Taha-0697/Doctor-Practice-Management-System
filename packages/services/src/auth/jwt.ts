import { SignJWT, jwtVerify } from "jose";
import type { Role } from "@dpms/config";

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "dpms-dev-jwt-secret-change-in-prod"
);

export type AuthClaims = {
  userId: string;
  role: Role;
  doctorId?: string;
  assistantId?: string;
};

export async function signAccessToken(claims: AuthClaims): Promise<string> {
  return new SignJWT(claims)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2h")
    .sign(SECRET);
}

export async function verifyAccessToken(token: string): Promise<AuthClaims> {
  const { payload } = await jwtVerify(token, SECRET);
  return payload as unknown as AuthClaims;
}

