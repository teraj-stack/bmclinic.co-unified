// Server-fn helper for triggering app email sends from inside other server fns.
// Calls the transactional send pipeline in-process to avoid an SSR self-fetch
// that fails against the dev server (self-signed TLS on localhost:8080).
export async function sendAppEmail(opts: {
  templateName: string;
  recipientEmail: string;
  idempotencyKey?: string;
  templateData?: Record<string, unknown>;
}): Promise<{ ok: boolean; status: number; body: unknown }> {
  // Dynamic import keeps React Email + supabase service client out of the
  // client bundle (this module is reachable from *.functions.ts files where
  // only handler bodies are stripped, not top-level imports).
  const { sendTransactionalCore } = await import("./send-core.server");
  const res = await sendTransactionalCore({
    userId: "server-fn",
    templateName: opts.templateName,
    recipientEmail: opts.recipientEmail,
    idempotencyKey: opts.idempotencyKey,
    templateData: opts.templateData,
  });
  return { ok: res.ok, status: res.status, body: res.body };
}
