import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { LASER_TULOWY_VS_CO2_FAQ } from "@/lib/hub-faq-lasery";

export const Route = createFileRoute("/wiedza/laser-tulowy-1927-vs-co2-faq")({
  head: () => buildHubFaqHead(LASER_TULOWY_VS_CO2_FAQ),
  component: LaserTulowy1927VsCo2FaqPage,
});

function LaserTulowy1927VsCo2FaqPage() {
  return <HubFaqPageLayout config={LASER_TULOWY_VS_CO2_FAQ} />;
}