export type ApiToast = { id: number; tone: "ok" | "err"; msg: string };
type ApiListener = (s: { active: number; toast?: ApiToast }) => void;

let active = 0;
const listeners = new Set<ApiListener>();

export const subscribeApiState = (fn: ApiListener) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};

export const trackApi = (delta: number, toast?: ApiToast) => {
  active = Math.max(0, active + delta);
  listeners.forEach((fn) => fn({ active, toast }));
};

