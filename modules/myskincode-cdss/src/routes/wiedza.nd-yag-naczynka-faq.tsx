import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { ND_YAG_NACZYNKA_FAQ } from "@/lib/hub-faq-ndyag";

export const Route = createFileRoute("/wiedza/nd-yag-naczynka-faq")({
  head: () => buildHubFaqHead(ND_YAG_NACZYNKA_FAQ),
  component: NdYagNaczynkaFaqPage,
});

function NdYagNaczynkaFaqPage() {
  return <HubFaqPageLayout config={ND_YAG_NACZYNKA_FAQ} />;
}