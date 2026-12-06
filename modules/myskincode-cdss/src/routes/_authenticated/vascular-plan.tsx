import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/vascular-plan")({
  component: () => <Outlet />,
});
