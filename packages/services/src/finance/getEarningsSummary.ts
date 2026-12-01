import { db, appointments, assistants, assistantPayments, and, eq, gte, lte, inArray } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { computeEarningsTotals } from "./computeEarningsTotals";

export async function getEarningsSummary(
  claims: AuthClaims,
  params: { from?: string; to?: string; hospitalId?: string }
) {
  if (claims.role !== "doctor") throw new Error("Forbidden: doctor earnings only");
  const cond = [eq(appointments.doctorId, claims.doctorId!), eq(appointments.status, "completed")];
  if (params.hospitalId) cond.push(eq(appointments.hospitalId, params.hospitalId));
  if (params.from) cond.push(gte(appointments.startsAt, new Date(params.from)));
  if (params.to) cond.push(lte(appointments.startsAt, new Date(params.to)));

  const appts = await db.select().from(appointments).where(and(...cond));
  const docAssistants = await db
    .select({ id: assistants.id })
    .from(assistants)
    .where(eq(assistants.doctorId, claims.doctorId!));
  const asstIds = docAssistants.map((a) => a.id);
  const pays =
    asstIds.length > 0
      ? await db.select().from(assistantPayments).where(inArray(assistantPayments.assistantId, asstIds))
      : [];
  const payTotal = pays.reduce((sum, p) => sum + p.amount, 0);
  return computeEarningsTotals(appts, payTotal);
}

