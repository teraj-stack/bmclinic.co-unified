# Chronos Vault under Next.js

The main application is built with `npm run build` and started with `npm start`.
Next.js serves the checked-in Vault frontend at `/vault` (also `/vault/`) from
`public/vault/index.html`. Extensionless deep links use the same entry; existing
JS, CSS, images and service-worker files are served normally. Missing assets
remain 404s. This does not rebuild or migrate the Vite frontend sources.

`server-master.ts` is a separate local Express launcher. It imports
`chronos-vault-module/server.ts`, so excluding only the module directory from
TypeScript does not isolate it: imports from included files still enter the
program. Both are excluded from the Next.js type-check. No Express dependency
is needed to serve the frontend through Next.js; application type checking
remains enabled.

## Verify

```sh
npm ci
npm run build
npm start -- --port 3100
# In a second terminal:
node scripts/verify-vault-next.mjs
```

The HTTP check verifies entry routes, a deep link, referenced bundles and missing
asset handling. It does not verify Firebase sign-in or external integrations.

## Backend boundary

This startup/routing fix does **not** port the local Express APIs into Next.js.
The Vault client already has localStorage/offline state and direct Firebase
integration. Shared TaskKill mindmaps/tasks/layout, Drive background sync,
server-side voice/OCR, SEO/email dispatch and control-plane endpoints are
implemented in `chronos-vault-module/server.ts`, not in App Router route handlers.
They are not started by `next start` or by a standard Next.js deployment.
The existing `/api/ai/*` and `/api/security/*` fallback rewrites still target
localhost:3002; they require that local service and are not a hosted backend.

Do not treat loading `/vault` as proof that those integrations work. Porting them
requires authenticated route handlers, durable shared storage instead of local
JSON/audio files, and replacement of process-local timers/workers. Do not enable
the old unauthenticated filesystem-write endpoints on a public deployment.
Firebase/Google sign-in and permissions must also be verified on the actual host.
