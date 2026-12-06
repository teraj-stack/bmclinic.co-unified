import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Smartphone, Copy, Check, ExternalLink, Wifi, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type MobileQrCardProps = {
  targetPath?: string;
  compact?: boolean;
};

export function MobileQrCard({
  targetPath = "/myskincode-tool",
  compact = false,
}: MobileQrCardProps) {
  const defaultBase =
    (import.meta.env.VITE_PUBLIC_MOBILE_URL as string | undefined)?.trim() ||
    (typeof window !== "undefined" ? window.location.origin : "http://127.0.0.1:3030");

  const [endpoints, setEndpoints] = useState<{ tunnelUrl?: string; lanHttpsUrl?: string }>({});
  const [mobileUrl, setMobileUrl] = useState<string>(() => {
    const cleanBase = defaultBase.replace(/\/+$/, "");
    return `${cleanBase}${targetPath}`;
  });
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/mobile-endpoints.json?t=" + Date.now())
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        setEndpoints(data);
        const preferred = (data.tunnelUrl || data.lanHttpsUrl || "").replace(/\/+$/, "");
        if (preferred) {
          setMobileUrl(`${preferred}${targetPath}`);
        }
      })
      .catch(() => {});
  }, [targetPath]);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(mobileUrl, {
      width: compact ? 190 : 240,
      margin: 2,
      color: { dark: "#0f172a", light: "#ffffff" },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [mobileUrl, compact]);

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(mobileUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="rounded-2xl border border-primary/30 bg-card/80 p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {qrDataUrl && (
          <div className="shrink-0 self-center rounded-xl border bg-white p-2.5 shadow-sm">
            <img
              src={qrDataUrl}
              alt="Kod QR do aparatu na telefonie"
              width={compact ? 156 : 196}
              height={compact ? 156 : 196}
              className="block rounded"
            />
          </div>
        )}
        <div className="min-w-0 flex-1 space-y-2.5 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Smartphone className="h-4 w-4" />
              <span>Otwórz aparat na telefonie (Kod QR)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {endpoints.tunnelUrl && (
                <button
                  type="button"
                  onClick={() => setMobileUrl(`${endpoints.tunnelUrl!.replace(/\/+$/, "")}${targetPath}`)}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 cursor-pointer"
                >
                  <Globe className="h-3 w-3" />
                  Tunel HTTPS (zalecany)
                </button>
              )}
              {endpoints.lanHttpsUrl && (
                <button
                  type="button"
                  onClick={() => setMobileUrl(`${endpoints.lanHttpsUrl!.replace(/\/+$/, "")}${targetPath}`)}
                  className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium hover:bg-muted cursor-pointer"
                >
                  <Wifi className="h-3 w-3" />
                  Sieć lokalna (:3443)
                </button>
              )}
            </div>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Zeskanuj kod QR aparatem iPhone’a lub Androida, aby uruchomić pełny moduł{" "}
            <strong>CameraSession</strong> i <strong>CameraStudio</strong> (kalibracja białej kartki,
            ostrzenie Laplacjana, dystans, poziomica i 6-etapowe ujęcia) bezpośrednio na telefonie.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Input
              value={mobileUrl}
              onChange={(e) => setMobileUrl(e.target.value)}
              className="h-8 font-mono text-xs"
              aria-label="Adres URL dla telefonu"
            />
            <div className="flex shrink-0 gap-1.5">
              <Button type="button" size="sm" variant="outline" onClick={copyUrl}>
                {copied ? <Check className="mr-1 h-3.5 w-3.5" /> : <Copy className="mr-1 h-3.5 w-3.5" />}
                {copied ? "Skopiowano" : "Kopiuj"}
              </Button>
              <a
                href={mobileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center rounded-md border px-2.5 text-xs hover:bg-muted"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
