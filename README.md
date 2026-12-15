# HireGo AI — Hiring Operating System

HireGo AI is a private Next.js App Router and TypeScript application for candidate
onboarding, managed hiring, employer recruitment workflows, and AI-assisted
screening. The application uses Prisma/PostgreSQL, server-side role and tenant
checks, and durable worker workflows. Do not use production data or credentials
for development or evaluation.

## Repository map

| Path | Responsibility |
| --- | --- |
| `src/app/` | App Router pages and server API routes |
| `src/lib/` | Domain services, validation, auth, workflow and data access |
| `src/tests/` | Unit, regression, integration and security tests |
| `prisma/` | PostgreSQL schema and migrations |
| `scripts/` | Isolated CI bootstrap, audit and worker utilities |
| `docs/` | Architecture, deployment and production-readiness references |
| `.github/workflows/` | CI validation, security scanning and release gates |

Architecture references: [AI and skill validation](docs/HIREGO_UNIVERSAL_SKILL_VALIDATION_AND_AI_ARCHITECTURE.md),
[security audit delivery](docs/SECURITY_AUDIT_DELIVERY.md),
[video analysis](VIDEO_ANALYSIS_ARCHITECTURE.md), and
[background recovery worker](docs/WORKFLOW_RECOVERY_WORKER.md).

## Fresh checkout — offline verification

Use Node.js 20 or newer and npm; the enforced offline coverage command requires Node.js 22.8 or newer. Dependencies are pinned by the committed lockfile.

```bash
npm ci
npm run test:offline
npm run test:offline:coverage
npm run audit:env
```

The offline entry point runs real RBAC, test-environment safety, knowledge-screening
policy, assessment-validation, referral fraud policy, structured-log, and environment contract tests without a live database or external API.
The coverage gate requires at least 90% lines, 80% branches and 90% functions across the five explicitly listed domain modules. It measures only this targeted subset, not the entire product.
The migration-safety regression also needs Bash (run on Linux/macOS or WSL).

## Local database and development

1. Copy `.env.example` to an ignored `.env.local` for local development. Supply
   the required variables from a secure local source. Never commit secrets.
2. Provision a dedicated PostgreSQL instance with pgvector (CI uses
   `pgvector/pgvector:0.8.6-pg16`). Use separate development credentials.
3. Export the local `DATABASE_URL` and `DIRECT_URL` in the shell for Prisma CLI
   commands; both must target the intended development database. Validate and generate:
   ```bash
   npx prisma validate
   npx prisma generate
   ```
4. Apply migrations following the repository's local/CI bootstrap procedure
   below for a new disposable database. Never use production URLs.
5. Run `npm run dev`; open http://localhost:3000.

## Full regression suite

Provision a **disposable localhost** database named `hirego_ci` or
`hirego_test` (or `hirego_test_<suffix>`). Export both database URLs to the
same database, unset production/provider/Redis credentials, and explicitly opt
in for this shell only. Use an isolated checkout with no production .env files.

```bash
export HIREGO_TEST_DATABASE=1
export NODE_ENV=test
npx prisma validate
npx prisma generate
bash scripts/run-isolated-ci-migrations.sh
npm test
npm run test:audit
npm run verify:phase5
```

The migration bootstrap deliberately inserts the isolated CI admin configuration
before later migrations. Its bootstrap helper accepts `hirego_ci` or
`hirego_test_phase5`; use one of those names for the full migration sequence.
Do not set `HIREGO_TEST_DATABASE=1` in production or a shared shell profile.
`NODE_ENV` and `VERCEL` are runtime/platform-managed; `HIREGO_AUDIT_BUILD` and
`BASE_URL` are script-only settings, and `MOCK_DB=true` is explicitly rejected by the runtime.
Live-flow verification requires a separate local development server connected
to the same disposable database; it expects actual development OTP responses,
not a master code.

## CI, deployment and security

- `deploy.yml`: enforced database-independent coverage on Node 22, isolated PostgreSQL migrations, full suite,
  typecheck, lint, audit and production build.
- `phase5-verification.yml`: Phase 5 verification and authenticated tenant/RBAC
  attack matrix on a disposable database.
- `security.yml`: production dependency audit, Gitleaks and CodeQL on supported Node 24 action versions, plus an explicit redacted full-history and working-tree scan.
  Never suppress real findings; rotate/revoke exposed credentials before
  considering coordinated history cleanup. For a complete local scan, see [secret response procedure](docs/SECRET_RESPONSE.md).

CI validates builds; it does not itself deploy Vercel or Railway. Follow
[Deployment guide](DEPLOYMENT.md) and [release checklist](DEPLOYMENT_CHECKLIST.md).
Production rollout must preserve server-side authentication, tenant isolation,
consent, malware quarantine, approvals, and auditability. See [AGENTS.md](AGENTS.md)
for repository-specific development rules.

## Payments

Stripe handles international credit-card payments and PayU handles domestic
Indian payments. Legacy PhonePe/Razorpay providers are not supported; do not
reintroduce them. Never test payment flows with live customer credentials.
