export function maskNic(nic: string): string {
  const clean = nic.trim();
  if (clean.length <= 4) return "****";
  return `${"*".repeat(clean.length - 4)}${clean.slice(-4)}`;
}

