import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { LASER_NA_PRZEBARWIENIA_FAQ } from "@/lib/hub-faq-cl300";

export const Route = createFileRoute("/wiedza/laser-na-przebarwienia-faq")({
  head: () => buildHubFaqHead(LASER_NA_PRZEBARWIENIA_FAQ),
  component: LaserNaPrzebarwieniaFaqPage,
});

function LaserNaPrzebarwieniaFaqPage() {
  return <HubFaqPageLayout config={LASER_NA_PRZEBARWIENIA_FAQ} />;
}