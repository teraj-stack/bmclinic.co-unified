import type { ReactNode } from 'react';

export default function RaycastDemoLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="min-h-screen bg-[#0a0a0a] text-white"
      style={{
        ['--font-raycast-sans' as string]: "'BM Sans', system-ui, sans-serif",
        ['--font-raycast-mono' as string]: "ui-monospace, SFMono-Regular, Menlo, monospace",
      }}
    >
      {children}
    </div>
  );
}
