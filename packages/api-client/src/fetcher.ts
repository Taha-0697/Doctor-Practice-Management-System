let baseUrl = "";
let authToken = "";
let activeHospitalId = "";

export function configureApiClient(opts: { baseUrl?: string; token?: string; hospitalId?: string }) {
  if (opts.baseUrl !== undefined) baseUrl = opts.baseUrl;
  if (opts.token !== undefined) authToken = opts.token;
  if (opts.hospitalId !== undefined) activeHospitalId = opts.hospitalId;
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set("Content-Type", "application/json");
  if (authToken) headers.set("Authorization", `Bearer ${authToken}`);
  if (activeHospitalId) headers.set("x-hospital-id", activeHospitalId);
  const res = await fetch(`${baseUrl}${path}`, { ...init, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error ?? "Request failed");
  }
  return res.json() as Promise<T>;
}

