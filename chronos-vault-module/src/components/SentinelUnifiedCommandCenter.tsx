import React from 'react';
import { Shield, ExternalLink } from 'lucide-react';

export const SentinelUnifiedCommandCenter: React.FC = () => {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/35 bg-[#080d0a] px-4 py-2.5 text-slate-100 shadow-lg">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/50 bg-[#121a14]">
            <Shield className="h-4 w-4 text-amber-400" />
          </div>
          <div className="font-mono">
            <div className="text-xs font-black uppercase tracking-widest text-amber-200">
              SENTINEL SHIELD • ZJEDNOCZONE CENTRUM WOJSKOWE (SPEC-OPS)
            </div>
            <div className="text-[11px] text-slate-400">
              Latające drony • Desant G.R.O.M. na telefon • Stół Hologramowy • Skrypty Offline & Watchdog • Analiza Fal Wi-Fi/BT • Rezonans Studio • HoloArch 3D
            </div>
          </div>
        </div>
        <a
          href="/sentinel-shield/index.html"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 font-mono text-xs font-bold text-amber-200 transition hover:bg-amber-500/25"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Otwórz pełny ekran
        </a>
      </div>

      <iframe
        src="/sentinel-shield/index.html"
        title="Sentinel Shield — Zjednoczone Centrum Wojskowe"
        className="w-full h-[84vh] min-h-[760px] rounded-2xl border-2 border-[#26382b] bg-[#060907] shadow-2xl"
      />
    </div>
  );
};

export default SentinelUnifiedCommandCenter;
