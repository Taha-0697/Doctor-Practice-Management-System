import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@dpms/api-client";

export type StatsRes = {
  counts: { users: number; doctors: number; assistants: number; hospitals: number; appointments: number; reviews: number };
  onboarded: Array<{ id: string; fullName: string; licenseNo: string; assistants: string }>;
};
export type ReviewRow = { id: string; doctorName: string; authorName: string; rating: number; comment: string };

export function useAdminStats() {
  const stats = useQuery({ queryKey: ["admin-stats"], queryFn: () => apiFetch<StatsRes>("/api/admin/stats") });
  const reviews = useQuery({ queryKey: ["reviews"], queryFn: () => apiFetch<ReviewRow[]>("/api/reviews") });
  return { stats: stats.data, loadingStats: stats.isLoading, reviews: reviews.data ?? [] };
}
