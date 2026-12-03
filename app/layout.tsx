import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'BM Clinic Studio & Chronos Vault (:3022)',
    template: '%s | BM Clinic Studio',
  },
  description:
    'Odseparowana platforma narzędziowa: Atelier (Design Studio), Atelier Haptika (Aether), Spatial 3D, Parallax 3D, Proktologia 3D, RUTA, Drzewo Zadań oraz Chronos Vault.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body className="min-h-screen bg-[#060b10] text-[#f5f2eb] antialiased">
        {children}
        <Script src="/bm-unified-shell.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
