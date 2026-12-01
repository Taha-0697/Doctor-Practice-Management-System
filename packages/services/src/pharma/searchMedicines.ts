import { db, medicines, ilike, or } from "@dpms/db";

export async function searchMedicines(query: string) {
  const q = query.trim();
  if (!q) return [];
  const pattern = `%${q}%`;
  const rows = await db
    .select()
    .from(medicines)
    .where(
      or(
        ilike(medicines.brandName, pattern),
        ilike(medicines.genericName, pattern),
        ilike(medicines.formula, pattern)
      )
    )
    .limit(30);

  const lower = q.toLowerCase();
  return rows.sort((a, b) => {
    const aExact = a.brandName.toLowerCase() === lower || a.genericName.toLowerCase() === lower ? 0 : 1;
    const bExact = b.brandName.toLowerCase() === lower || b.genericName.toLowerCase() === lower ? 0 : 1;
    if (aExact !== bExact) return aExact - bExact;
    const aPre = a.brandName.toLowerCase().startsWith(lower) ? 0 : 1;
    const bPre = b.brandName.toLowerCase().startsWith(lower) ? 0 : 1;
    return aPre - bPre;
  });
}

