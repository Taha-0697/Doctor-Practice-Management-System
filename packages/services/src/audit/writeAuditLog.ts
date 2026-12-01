import { db, auditLogs } from "@dpms/db";

export async function writeAuditLog(params: {
  userId: string;
  action: string;
  entity: string;
  entityId: string;
  ip?: string;
}) {
  await db.insert(auditLogs).values({
    userId: params.userId,
    action: params.action,
    entity: params.entity,
    entityId: params.entityId,
    ip: params.ip ?? "0.0.0.0",
  });
}

