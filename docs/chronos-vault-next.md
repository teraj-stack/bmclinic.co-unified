# Chronos Vault: Next.js cloud preview

## Implemented

- `npm run build` rebuilds the Vault client from source using the root lockfile,
  then builds the Next.js application. No Express server or local Mac is started.
- `/vault` and `/vault/` serve the UI. `/chronos-sandbox` starts a private test
  session **only** when `VERCEL_ENV=preview` and `CHRONOS_SANDBOX=true`.
- Cloud maps, tasks, notes, layouts and non-TaskKill workspace snapshots use
  PostgreSQL (`TASKKILL_DATABASE_URL`, falling back to `DATABASE_URL`). They are
  stored in new `chronos_cloud_documents_v1` and `chronos_sandbox_sessions_v1`
  tables, never existing TaskKill or clinical tables. Tables initialize lazily;
  the preview database role needs CREATE TABLE privileges.
- Documents are isolated by `CHRONOS_DATA_NAMESPACE` and verified identity.
  Sandbox browser sessions get random HttpOnly SameSite cookies, hashed tokens
  in the database and independent owners, expiring after 24 hours. Expired
  sandbox sessions/documents are cleaned on the next sandbox creation.
  This is logical isolation in the existing preview database, **not a dedicated
  database branch**. Do not enter patient data or secrets in it.
- First writes and updates use revision preconditions. A stale tab gets 409;
  missing revision gets 428. Cloud writes do not overwrite a newer revision.
- The browser attaches Firebase ID tokens only to same-origin Chronos APIs.
  The backend verifies signature, project and expiry plus verified email.
  Fake local Google sessions and hosted caller-selected admin roles are removed.
  Firebase accounts have private workspaces, not automatic access to other users.
- Client caches are separated by cloud identity; old local Mac/browser data is
  neither imported nor silently uploaded. The status banner distinguishes
  PostgreSQL persistence from Google Drive connectivity and displays write errors.
- Serverless voice/OCR, work audit, SEO and AI code-analysis handlers use the
  existing JSON response contracts. They require a verified Firebase user in
  `CHRONOS_AI_ALLOWED_UIDS` (comma-separated UID list). Sandbox sessions cannot
  spend AI credits. Encrypted tasks are excluded from work-audit prompts.

## Preview setup

For branch `fix/chronos-vault-next-startup`, configure Preview-only variables:

- `CHRONOS_SANDBOX=true`
- `CHRONOS_DATA_NAMESPACE=chronos-sandbox-pr1`
- a unique generated `NEXTAUTH_SECRET` (do not reuse the historical source value)
- the existing `TASKKILL_DATABASE_URL` connection

The three branch-specific values above are not production settings. Standard
Vercel deployment protection remains in place; a sandbox application session
never bypasses Vercel Authentication.

For real account sign-in, the Firebase owner must enable Google authentication
and authorize the exact preview hostname in the existing Firebase project. This
repository does not grant Firebase administrative access. Existing NextAuth
credential logins are intentionally rejected on hosted deployments; configure a
verified provider before enabling clinical/CMS access. Sandbox cookies grant
access only to the Chronos test API, not clinical/CMS admin routes.

### AI

Either set `CHRONOS_AI_ENABLED=true` to use Vercel AI Gateway with deployment OIDC
(no provider API key), or configure `GEMINI_API_KEY` for direct Gemini access.
Also set `CHRONOS_AI_ALLOWED_UIDS` to the Firebase accounts allowed to spend.
`CHRONOS_GEMINI_MODEL` defaults to `gemini-2.5-flash`. Actual availability,
provider limits and gateway credits must be verified before enabling usage.
No paid inference is run by the sandbox. No unverified AI answer is returned as
an actual malware scan certificate.

## Still not migrated / not verified

This is **not the complete migration of every feature advertised by the old UI**:

- Google Drive background synchronization: the old Mac mount is removed from the
  cloud path. The legacy `/api/gdrive-sync/*` compatibility routes persist a
  workspace snapshot in PostgreSQL and explicitly report `mode=cloud-postgres`,
  `driveConnected=false`. They do not claim to upload anything to Drive.
- Team invitations, shared memberships and delegated roles need a reviewed
  membership model and end-to-end tests with verified Google accounts. The old
  unauthenticated invitation endpoints are not exposed.
- Scheduled PDF/email delivery requires an authenticated mail provider and a
  durable job/schedule implementation. The endpoint returns an explicit 503,
  not a fake sent receipt or a process-local spool.
- Local autoscaler/control-plane simulations do not control Vercel infrastructure
  and return 501 rather than fabricated cloud telemetry. Use Vercel observability.
- OSV/custom scanner connectors are not ported. The scanner handshake returns 503;
  optional AI static analysis is not a substitute for those scanners.
- Voice media may be submitted for transient AI processing, but server-side audio
  archiving is not implemented. Recordings are not saved to ephemeral local disk.
- macOS Vision/Swift/Framous batch processing and other local Aether/Chomik services
  are outside this cloud backend. They require a separately selected hosted
  replacement, not a localhost proxy.
- Firebase/Google sign-in, real AI inference and external provider flows remain
  unverified without owner configuration. Existing data is not migrated.

## Checks

```sh
npm ci
npx tsx --test scripts/verify-chronos-cloud.test.ts
NODE_OPTIONS=--max-old-space-size=3072 npx tsc --noEmit
NODE_OPTIONS=--max-old-space-size=3072 npm run build
npm start -- --port 3100
node scripts/verify-vault-next.mjs
```

SQL tests use pg-mem for isolation and revision behavior; they do not prove live
PostgreSQL connectivity. The preview browser test must separately prove a write
and a reread from the cloud. To verify the sandbox without entering credentials:
open `/chronos-sandbox`, create a session, add a task, then view `/api/tasks?map=bmclinic`
and reload `/vault/`. Check the persisted title in the API, not just localStorage.
