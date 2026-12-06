import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { fetchGscStatusFn, type GscStatus } from "@/lib/gsc.functions";

/**
 * Mały, niepowiadamiający banner dla administratora.
 * Pobiera status GSC raz na 15 minut i pokazuje pasek tylko wtedy,
 * gdy wykryto problemy (weryfikacja, sitemap, indeksowanie).
 */
export function GscAlertBanner() {
  const { isAdmin, isAuthenticated } = useAuth();
  const fetchStatus = useServerFn(fetchGscStatusFn);

  const enabled = isAuthenticated && isAdmin;
  const query = useQuery({
    queryKey: ["gsc-status"],
    queryFn: () => fetchStatus(),
    enabled,
    staleTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: false,
  });

  if (!enabled) return null;
  const data = query.data && !("error" in query.data) ? (query.data as GscStatus) : null;
  if (!data || data.problems.length === 0) return null;

  return (
    <div className="border-b border-amber-500/40 bg-amber-500/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
        <p>
          <span className="font-medium">Google Search Console:</span>{" "}
          {data.problems[0]}
          {data.problems.length > 1 && (
            <span className="text-muted-foreground"> (+{data.problems.length - 1} więcej)</span>
          )}
        </p>
        <Link to="/admin/seo" className="font-medium text-amber-200 underline-offset-4 hover:underline">
          Otwórz monitor →
        </Link>
      </div>
    </div>
  );
}
