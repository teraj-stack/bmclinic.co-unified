import { Component, type ErrorInfo, type ReactNode } from "react";
import { redactSensitive } from "@/lib/error-redact";
import { isSafeLoggingEnabled } from "@/lib/safe-logging";

interface Props {
  name?: string;
  children: ReactNode;
  fallback?: (error: Error, info: ErrorInfo | null) => ReactNode;
}

interface State {
  error: Error | null;
  info: ErrorInfo | null;
}

/**
 * Class boundary used both on the server (SSR) and client. Logs a structured
 * payload to console — including component stack — so blank-screen renders
 * surface a precise origin instead of a generic "SSR rendering failed".
 *
 * When safe-logging mode is enabled, the boundary only emits a minimal label
 * (boundary name + env) and renders a generic UI — no message, stack, URL or
 * component stack reach the browser.
 */
export class SsrErrorBoundary extends Component<Props, State> {
  state: State = { error: null, info: null };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    const safeMode = isSafeLoggingEnabled();
    const isServer = typeof window === "undefined";
    const env = isServer ? "SSR" : "CLIENT";

    if (safeMode) {
      // eslint-disable-next-line no-console
      console.error(
        `[${env} ERROR BOUNDARY${this.props.name ? ` :: ${this.props.name}` : ""}] (safe-mode: details suppressed)`,
      );
      this.setState({ info });
      return;
    }

    const url = isServer
      ? "(server)"
      : redactSensitive(`${window.location.pathname}${window.location.search}`);

    // eslint-disable-next-line no-console
    console.error(`[${env} ERROR BOUNDARY${this.props.name ? ` :: ${this.props.name}` : ""}]`, {
      env,
      boundary: this.props.name ?? "root",
      url,
      message: redactSensitive(error.message),
      name: error.name,
      stack: redactSensitive(error.stack),
      componentStack: redactSensitive(info.componentStack ?? ""),
      timestamp: new Date().toISOString(),
    });

    this.setState({ info });
  }

  render() {
    const { error, info } = this.state;
    if (error) {
      if (this.props.fallback) return this.props.fallback(error, info);
      const safeMode = isSafeLoggingEnabled();
      return (
        <div style={{ padding: 24, fontFamily: "system-ui, sans-serif", color: "#f87171" }}>
          <h1 style={{ fontSize: 18, marginBottom: 8 }}>Wystąpił błąd renderowania</h1>
          {safeMode ? (
            <p style={{ fontSize: 12, color: "#cbd5e1" }}>
              Szczegóły zostały ukryte (tryb bezpiecznego logowania). Skontaktuj się z obsługą.
            </p>
          ) : (
            <>
              <pre style={{ whiteSpace: "pre-wrap", fontSize: 12, color: "#cbd5e1" }}>
                {error.message}
              </pre>
              {info?.componentStack && (
                <details style={{ marginTop: 12, fontSize: 12, color: "#94a3b8" }}>
                  <summary style={{ cursor: "pointer" }}>Stos komponentów</summary>
                  <pre style={{ whiteSpace: "pre-wrap" }}>{info.componentStack}</pre>
                </details>
              )}
            </>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
