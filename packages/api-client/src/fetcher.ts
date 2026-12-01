import { trackApi } from "./apiEvents";
export { subscribeApiState } from "./apiEvents";

let baseUrl = "";
let authToken = "";
let activeHospitalId = "";

export function configureApiClient(opts: {
  baseUrl?: string;
  token?: string;
  hospitalId?: string;
}) {
  if (opts.baseUrl !== undefined) baseUrl = opts.baseUrl;
  if (opts.token !== undefined) authToken = opts.token;
  if (opts.hospitalId !== undefined) activeHospitalId = opts.hospitalId;
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set("Content-Type", "application/json");
  if (authToken) headers.set("Authorization", `Bearer ${authToken}`);
  if (activeHospitalId) headers.set("x-hospital-id", activeHospitalId);
  trackApi(1);
  try {
    const res = await fetch(`${baseUrl}${path}`, { ...init, headers });
    if (!res.ok)
      throw new Error(
        (await res.json().catch(() => ({ error: res.statusText }))).error ??
          "Request failed",
      );
    const data = (await res.json()) as T;
    if (init?.method && init.method !== "GET")
      trackApi(0, { id: Date.now(), tone: "ok", msg: "Transaction saved" });
    return data;
  } catch (e) {
    trackApi(0, {
      id: Date.now(),
      tone: "err",
      msg: e instanceof Error ? e.message : "Request failed",
    });
    throw e;
  } finally {
    trackApi(-1);
  }
}
