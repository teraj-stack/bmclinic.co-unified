import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { ND_YAG_PARAMETRY_FAQ } from "@/lib/hub-faq-ndyag";

export const Route = createFileRoute("/wiedza/nd-yag-parametry-faq")({
  head: () => buildHubFaqHead(ND_YAG_PARAMETRY_FAQ),
  component: NdYagParametryFaqPage,
});

function NdYagParametryFaqPage() {
  return <HubFaqPageLayout config={ND_YAG_PARAMETRY_FAQ} />;
}