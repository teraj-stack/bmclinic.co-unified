import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { ND_YAG_POROWNANIE_FAQ } from "@/lib/hub-faq-ndyag";

export const Route = createFileRoute("/wiedza/nd-yag-porownanie-faq")({
  head: () => buildHubFaqHead(ND_YAG_POROWNANIE_FAQ),
  component: NdYagPorownanieFaqPage,
});

function NdYagPorownanieFaqPage() {
  return <HubFaqPageLayout config={ND_YAG_POROWNANIE_FAQ} />;
}