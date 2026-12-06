import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { LASER_PIKOSEKUNDOWY_FAQ } from "@/lib/hub-faq-lasery";

export const Route = createFileRoute("/wiedza/laser-pikosekundowy-el950-faq")({
  head: () => buildHubFaqHead(LASER_PIKOSEKUNDOWY_FAQ),
  component: LaserPikosekundowyEl950FaqPage,
});

function LaserPikosekundowyEl950FaqPage() {
  return <HubFaqPageLayout config={LASER_PIKOSEKUNDOWY_FAQ} />;
}