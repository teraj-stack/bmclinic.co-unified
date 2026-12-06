import { createFileRoute } from "@tanstack/react-router";
import { HubFaqPageLayout, buildHubFaqHead } from "@/components/HubFaqPageLayout";
import { LASER_KTP_PDL_FAQ } from "@/lib/hub-faq-lasery";

export const Route = createFileRoute("/wiedza/laser-ktp-pdl-naczyniowy-faq")({
  head: () => buildHubFaqHead(LASER_KTP_PDL_FAQ),
  component: LaserKtpPdlNaczyniowyFaqPage,
});

function LaserKtpPdlNaczyniowyFaqPage() {
  return <HubFaqPageLayout config={LASER_KTP_PDL_FAQ} />;
}