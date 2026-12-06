import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { LASER_IPL_FAQ } from "@/lib/hub-faq-lasery";

export const Route = createFileRoute("/wiedza/laser-ipl-fototerapia-faq")({
  head: () => buildHubFaqHead(LASER_IPL_FAQ),
  component: LaserIplFototerapiaFaqPage,
});

function LaserIplFototerapiaFaqPage() {
  return <HubFaqPageLayout config={LASER_IPL_FAQ} />;
}