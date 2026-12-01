import { db, appointments, hospitals, patients, and, asc, eq, gte, lt } from "@dpms/db";
import type { AuthClaims } from "../auth/jwt";
import { checkHospitalAccess } from "../hospital/checkHospitalAccess";

const SELECT = {
  id: appointments.id, patientId: appointments.patientId, patientName: patients.name,
  recordNumber: patients.recordNumber, mobile: patients.mobile, hospitalId: appointments.hospitalId,
  hospitalName: hospitals.name, queueNo: appointments.queueNo, startsAt: appointments.startsAt,
  status: appointments.status, isExtra: appointments.isExtra,
};

export async function listAppointments(claims: AuthClaims, hospitalId?: string, dateIso?: string) {
  if (hospitalId) await checkHospitalAccess(claims, hospitalId);
  const cond = [eq(appointments.doctorId, claims.doctorId!)];
  if (hospitalId) cond.push(eq(appointments.hospitalId, hospitalId));
  if (dateIso) {
    const start = new Date(dateIso);
    start.setUTCHours(0, 0, 0, 0);
    cond.push(gte(appointments.startsAt, start), lt(appointments.startsAt, new Date(start.getTime() + 86400000)));
  }
  return db.select(SELECT).from(appointments).leftJoin(patients, eq(appointments.patientId, patients.id)).leftJoin(hospitals, eq(appointments.hospitalId, hospitals.id)).where(and(...cond)).orderBy(asc(appointments.queueNo));
}
