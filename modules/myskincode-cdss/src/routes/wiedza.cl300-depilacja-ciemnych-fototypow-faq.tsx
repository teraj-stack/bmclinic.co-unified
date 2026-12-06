import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { CL300_DEPILACJA_FAQ } from "@/lib/hub-faq-cl300";

export const Route = createFileRoute("/wiedza/cl300-depilacja-ciemnych-fototypow-faq")({
  head: () => buildHubFaqHead(CL300_DEPILACJA_FAQ),
  component: Cl300DepilacjaFaqPage,
});

function Cl300DepilacjaFaqPage() {
  return <HubFaqPageLayout config={CL300_DEPILACJA_FAQ} />;
}