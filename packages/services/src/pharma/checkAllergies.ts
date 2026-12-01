export function checkAllergies(
  allergiesText: string | null | undefined,
  meds: Array<{ brandName: string; genericName: string; formula: string }>
) {
  if (!allergiesText) return [];
  const tokens = allergiesText
    .split(/[,;]/)
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) return [];

  return meds.filter((m) => {
    const hay = `${m.brandName} ${m.genericName} ${m.formula}`.toLowerCase();
    return tokens.some((t) => hay.includes(t));
  });
}

