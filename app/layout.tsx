import type { Metadata } from 'next';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteFooter from '@/components/layout/SiteFooter';
import SiteFooterSlot from '@/components/layout/SiteFooterSlot';
import GestureNavigationShell from '@/components/layout/GestureNavigationShell';
import AuthProvider from '@/components/auth/AuthProvider';
import { CartProvider } from '@/components/cart/CartProvider';
import KillNextPortal from '@/components/dev/KillNextPortal';
import LiveEditorToolbar from '@/components/cms/LiveEditorToolbar';
import GeminiPanelAssistant from '@/components/ai/GeminiPanelAssistant';
import GlobalParallelogramParallax from '@/components/shared/GlobalParallelogramParallax';
import GoogleAdsTagAndConsent from '@/components/analytics/GoogleAdsTagAndConsent';
import EngagementTelemetryTracker from '@/components/analytics/EngagementTelemetryTracker';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? 'https://www.bmclinic.co'),
  title: {
    default: 'BM Clinic — Klinika Chirurgiczna',
    template: '%s | BM Clinic',
  },
  description:
    'Precyzyjna proktologia, leczenie żylaków i naczynek oraz chirurgia ogólna. Rezerwacja wizyt online i sklep z zabiegami.',
  verification: {
    google: [
      'JT7XPMte0s1yBvBXYCdzz6nZXLCNFPuSxHzj09fsJdE',
      'GNcdWJsa9B2GPl46XGqWKOIw49Z0xXOneEaLMoTBuf4',
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body className="flex min-h-screen flex-col antialiased">
        <GlobalParallelogramParallax />
        <KillNextPortal />
        <AuthProvider>
          <CartProvider>
            <SiteHeader />
            <GestureNavigationShell>{children}</GestureNavigationShell>
            <div className="relative z-[2]"><SiteFooterSlot><SiteFooter /></SiteFooterSlot></div>
            <LiveEditorToolbar />
            <GeminiPanelAssistant />
          </CartProvider>
        </AuthProvider>
        <GoogleAdsTagAndConsent />
        <EngagementTelemetryTracker />
        <Analytics />
        <Script src="/bm-unified-shell.js" strategy="afterInteractive" />
        <Script src="/bm-haptic-sound.js" strategy="afterInteractive" />
        <Script src="/bm-i18n.js?v=2" strategy="afterInteractive" />
        <Script src="/bm-optical-clarity.js?v=1" strategy="afterInteractive" />
      </body>
    </html>
  );
}
