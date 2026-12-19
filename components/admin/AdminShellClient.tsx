'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { GeminiTriggerButton } from '@/components/ai/GeminiPanelAssistant';

export default function AdminShellClient({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/admin' || pathname === '/admin/';

  if (isHome) {
    // Clean, airy, full-width light page for the 5-rosette hub — NO left sidebar!
    return (
      <div className="admin-rosettes-home relative z-10 min-h-screen w-full bg-[#f4f6f9] text-slate-900">
        <style>{`
          #bm-unified-backdrop { display: none !important; }
          html body .admin-rosettes-home,
          html[data-bm-skin] body .admin-rosettes-home {
            background: linear-gradient(160deg, #fafbfc 0%, #f1f4f8 52%, #e8eef4 100%) !important;
            color: #0f172a !important;
          }
        `}</style>
        <main className="mx-auto w-full max-w-[1780px] px-2 py-2 sm:px-3.5 sm:py-3">
          {children}
        </main>
      </div>
    );
  }

  // Subpages (/admin/*): NO bulky left sidebar — just a sleek slim top bar back to the 5 rosettes
  return (
    <div className="admin-crisp-shell relative z-10 flex min-h-screen flex-col bg-[#0a0f16] text-[#f8fafc]">
      <style>{`
        #bm-unified-backdrop { display: none !important; }
        html body .admin-crisp-shell,
        html[data-bm-skin] body .admin-crisp-shell {
          background: #0a0f16 !important;
          color: #f8fafc !important;
        }
        html body .admin-crisp-shell .glass-card,
        html[data-bm-skin] body .admin-crisp-shell .glass-card {
          background: #111823 !important;
          color: #f8fafc !important;
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
          border: 1px solid rgba(255, 255, 255, 0.16) !important;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
        }
        html body .admin-crisp-shell .metal-chrome-edge,
        html[data-bm-skin] body .admin-crisp-shell .metal-chrome-edge {
          background-color: #172233 !important;
          background-image:
            radial-gradient(ellipse 68% 45% at 24% 8%, rgba(224, 242, 254, 0.34) 0%, rgba(255, 255, 255, 0) 64%),
            linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(125, 211, 252, 0.08) 42%, rgba(6, 12, 30, 0.24) 55%, rgba(1, 3, 12, 0.56) 100%) !important;
          color: #f8fafc !important;
          border: 1px solid rgba(125, 211, 252, 0.32) !important;
          border-bottom: 2px solid rgba(0, 0, 0, 0.78) !important;
          box-shadow:
            inset 0 1.5px 1px rgba(224, 242, 254, 0.45),
            inset 0 -2.5px 4px rgba(0, 0, 0, 0.66),
            0 11px 22px -5px rgba(0, 0, 0, 0.92),
            0 4px 10px -2px rgba(0, 0, 0, 0.74) !important;
        }
        html body .admin-crisp-shell .metal-chrome-edge:hover,
        html[data-bm-skin] body .admin-crisp-shell .metal-chrome-edge:hover {
          background-color: #213148 !important;
          border-color: rgba(56, 189, 248, 0.68) !important;
          box-shadow:
            inset 0 1.8px 1.5px rgba(224, 242, 254, 0.62),
            inset 0 -2.5px 4px rgba(0, 0, 0, 0.54),
            0 16px 28px -5px rgba(0, 0, 0, 0.96),
            0 6px 20px -5px rgba(0, 229, 255, 0.42) !important;
        }
      `}</style>

      <div className="relative z-20 border-b border-white/12 bg-[#0d141d]/95 px-4 py-2.5 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white/15"
            >
              ← Wróć do 5 Rozet (Pulpit)
            </Link>
            <span className="hidden text-xs text-slate-400 sm:inline font-mono">{pathname}</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <a
              href="/vault/index.html"
              className="rounded-xl border border-violet-400/60 bg-violet-700/90 px-3 py-1.5 font-bold text-white hover:bg-violet-600 transition no-underline"
            >
              🟣 Chronos Vault
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/taskkill/index.html?map=scalenie-3016"
              className="rounded-xl border border-teal-400/50 bg-[#0B3037] px-3 py-1.5 font-bold text-teal-100 hover:bg-[#134E5E] transition no-underline"
            >
              🌿 Mapa Myśli
            </a>
            <Link
              href="/admin/visual-sitemap"
              className={`rounded-xl border px-3 py-1.5 font-bold transition no-underline ${
                pathname === '/admin/visual-sitemap'
                  ? 'border-[#DFC6A7] bg-[#DFC6A7]/20 text-[#F4E3C9]'
                  : 'border-[#DFC6A7]/45 bg-[#1E1E1E] text-[#DFC6A7] hover:bg-[#2C2C2C]'
              }`}
            >
              🎨 Mapa ekranów UI / Visual Sitemap
            </Link>
            <a
              href="/sentinel-shield"
              className="rounded-xl border border-amber-400/50 bg-zinc-900 px-3 py-1.5 font-bold text-amber-200 hover:bg-zinc-800 transition no-underline"
            >
              🛡️ Sentinel Shield
            </a>
            <GeminiTriggerButton label="Gemini · Głos" autoSend={false} />
            <Link
              href="/admin/seo-analityka"
              className={`rounded-xl border px-3 py-1.5 font-semibold transition ${
                pathname === '/admin/seo-analityka'
                  ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-100'
                  : 'border-white/12 bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              Google Search Control
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-white/12 bg-white/5 px-3 py-1.5 font-medium text-slate-300 hover:bg-white/10"
            >
              Strona główna ↗
            </Link>
          </div>
        </div>
      </div>

      <main
        className={
          pathname === '/admin/visual-sitemap'
            ? 'w-full flex-1 p-0 overflow-hidden'
            : 'mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6'
        }
      >
        {children}
      </main>
    </div>
  );
}
