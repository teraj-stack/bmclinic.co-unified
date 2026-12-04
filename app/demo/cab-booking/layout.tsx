import type { ReactNode } from 'react';

export default function CabBookingDemoLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className="cab-booking-demo min-h-screen"
      style={{ fontFamily: "'BM Sans', 'Montserrat', system-ui, sans-serif" }}
    >
      {/* Isolate demo from site chrome (header/footer live in root layout). */}
      <style>{`
        body:has(.cab-booking-demo) header,
        body:has(.cab-booking-demo) footer {
          display: none !important;
        }
      `}</style>
      {children}
    </div>
  );
}
