import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { ND_YAG_MELASMA_FAQ } from "@/lib/hub-faq-ndyag";

export const Route = createFileRoute("/wiedza/nd-yag-melasma-faq")({
  head: () => buildHubFaqHead(ND_YAG_MELASMA_FAQ),
  component: NdYagMelasmaFaqPage,
});

function NdYagMelasmaFaqPage() {
  return <HubFaqPageLayout config={ND_YAG_MELASMA_FAQ} />;
}