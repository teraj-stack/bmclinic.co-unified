import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { ND_YAG_TECHNOLOGIA_FAQ } from "@/lib/hub-faq-ndyag";

export const Route = createFileRoute("/wiedza/nd-yag-technologia-faq")({
  head: () => buildHubFaqHead(ND_YAG_TECHNOLOGIA_FAQ),
  component: NdYagTechnologiaFaqPage,
});

function NdYagTechnologiaFaqPage() {
  return <HubFaqPageLayout config={ND_YAG_TECHNOLOGIA_FAQ} />;
}