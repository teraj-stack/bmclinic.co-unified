import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { redactSensitive, redactObject } from "./lib/error-redact";
import { isSafeLoggingEnabled } from "./lib/safe-logging";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

function describeRequest(request: Request) {
  const url = new URL(request.url);
  return {
    method: request.method,
    // search string can carry tokens — redact before logging.
    path: redactSensitive(url.pathname + url.search),
    host: url.host,
    referer: redactSensitive(request.headers.get("referer") ?? "") || null,
    userAgent: request.headers.get("user-agent") ?? null,
  };
}

function generateErrorId(): string {
  // Short, human-readable. Time prefix (sortable) + 6 random chars.
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `ERR-${ts}-${rand}`;
}

function logSsrError(stage: string, errorId: string, request: Request, error: unknown, extras: Record<string, unknown> = {}) {
  const err = error instanceof Error ? error : new Error(String(error));
  const safeMode = isSafeLoggingEnabled();
  if (safeMode) {
    // Minimal log — no message, no stack, no headers, no extras.
    // eslint-disable-next-line no-console
    console.error(`[SSR ERROR :: ${stage} :: ${errorId}] (safe-mode: details suppressed)`);
    return;
  }
  // eslint-disable-next-line no-console
  console.error(`[SSR ERROR :: ${stage} :: ${errorId}]`, {
    errorId,
    stage,
    timestamp: new Date().toISOString(),
    request: describeRequest(request),
    error: {
      name: err.name,
      message: redactSensitive(err.message),
      stack: redactSensitive(err.stack),
      cause: redactObject((err as Error & { cause?: unknown }).cause),
    },
    ...redactObject(extras),
  });
}

async function normalizeCatastrophicSsrResponse(request: Request, response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  const errorId = generateErrorId();
  const captured = consumeLastCapturedError();
  const err = captured instanceof Error ? captured : new Error(`h3 swallowed SSR error: ${body}`);
  logSsrError("h3-swallowed", errorId, request, err, {
    h3Body: body,
    recoveredViaGlobal: Boolean(captured),
  });

  const safeMode = isSafeLoggingEnabled();
  return new Response(
    renderErrorPage({
      errorId,
      stage: "h3-swallowed",
      message: safeMode ? undefined : redactSensitive(err.message),
      stack: safeMode ? undefined : redactSensitive(err.stack),
      requestPath: safeMode ? undefined : redactSensitive(new URL(request.url).pathname),
      timestamp: new Date().toISOString(),
      safeMode,
    }),
    {
      status: 500,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "x-error-id": errorId,
      },
    },
  );
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const startedAt = Date.now();
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(request, response);
    } catch (error) {
      const errorId = generateErrorId();
      logSsrError("pre-dispatch-throw", errorId, request, error, {
        elapsedMs: Date.now() - startedAt,
      });
      const err = error instanceof Error ? error : new Error(String(error));
      const safeMode = isSafeLoggingEnabled();
      return new Response(
        renderErrorPage({
          errorId,
          stage: "pre-dispatch-throw",
          message: safeMode ? undefined : redactSensitive(err.message),
          stack: safeMode ? undefined : redactSensitive(err.stack),
          requestPath: safeMode ? undefined : redactSensitive(new URL(request.url).pathname),
          timestamp: new Date().toISOString(),
          safeMode,
        }),
        {
          status: 500,
          headers: {
            "content-type": "text/html; charset=utf-8",
            "x-error-id": errorId,
          },
        },
      );
    }
  },
};
