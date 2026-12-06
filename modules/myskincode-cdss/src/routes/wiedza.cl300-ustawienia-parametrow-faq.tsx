import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { CL300_USTAWIENIA_FAQ } from "@/lib/hub-faq-cl300";

export const Route = createFileRoute("/wiedza/cl300-ustawienia-parametrow-faq")({
  head: () => buildHubFaqHead(CL300_USTAWIENIA_FAQ),
  component: Cl300UstawieniaFaqPage,
});

function Cl300UstawieniaFaqPage() {
  return <HubFaqPageLayout config={CL300_USTAWIENIA_FAQ} />;
}