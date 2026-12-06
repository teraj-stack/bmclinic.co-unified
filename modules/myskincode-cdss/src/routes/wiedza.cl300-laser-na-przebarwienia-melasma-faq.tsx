import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { CL300_MELASMA_FAQ } from "@/lib/hub-faq-cl300";

export const Route = createFileRoute("/wiedza/cl300-laser-na-przebarwienia-melasma-faq")({
  head: () => buildHubFaqHead(CL300_MELASMA_FAQ),
  component: Cl300MelasmaFaqPage,
});

function Cl300MelasmaFaqPage() {
  return <HubFaqPageLayout config={CL300_MELASMA_FAQ} />;
}