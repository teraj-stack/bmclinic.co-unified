import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/architektura")({
  head: () => ({
    meta: [
      { title: "Architektura systemu — MySkinCode" },
      {
        name: "description",
        content:
          "Wewnętrzna dokumentacja architektoniczna platformy MySkinCode. Dostęp po zalogowaniu.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => <Outlet />,
});
