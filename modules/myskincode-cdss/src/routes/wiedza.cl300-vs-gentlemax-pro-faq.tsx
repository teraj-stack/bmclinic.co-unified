import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { CL300_VS_GENTLEMAX_FAQ } from "@/lib/hub-faq-cl300";

export const Route = createFileRoute("/wiedza/cl300-vs-gentlemax-pro-faq")({
  head: () => buildHubFaqHead(CL300_VS_GENTLEMAX_FAQ),
  component: Cl300VsGentleMaxFaqPage,
});

function Cl300VsGentleMaxFaqPage() {
  return <HubFaqPageLayout config={CL300_VS_GENTLEMAX_FAQ} />;
}