import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sentinel Shield • Zjednoczone Centrum Wojskowe (SPEC-OPS)',
  description:
    'Oryginalny wojskowy Sentinel Shield: latające drony, Desant G.R.O.M., Stół Hologramowy, skrypty offline, Watchdog, analiza fal Wi-Fi/Bluetooth, Rezonans Studio i HoloArch 3D.',
  alternates: { canonical: '/sentinel-shield-preview' },
  robots: { index: false, follow: false },
};

export default function SentinelShieldPreviewPage() {
  return (
    <main className="min-h-screen w-full bg-[#060907]">
      <iframe
        src="/sentinel-shield/index.html"
        title="Sentinel Shield — Zjednoczone Centrum Wojskowe"
        className="h-screen w-full border-0 bg-[#060907]"
      />
    </main>
  );
}
