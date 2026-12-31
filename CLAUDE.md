# CLAUDE.md

## What this repo is

The web client for **The Steel Ledger**: React, Vite and TypeScript, served as static files.

## Where the "why" lives

- Project scope, repo map and contracts: [`steel-ledger-infra/docs/scope.md`](https://github.com/joncripe/steel-ledger-infra/blob/main/docs/scope.md)
- Web decisions: [`docs/adr`](./docs/adr)
- Hosting, hostnames and security headers: [infra ADR 0011](https://github.com/joncripe/steel-ledger-infra/blob/main/docs/adr/0011-dns-and-static-web-hosting.md)
- Checks, comments and folder rules: [`steel-ledger-infra/docs/deterministic-guardrails.md`](https://github.com/joncripe/steel-ledger-infra/blob/main/docs/deterministic-guardrails.md)
- Jira: project `TSL`, epic `TSL-40` (Web Portal MVP)

## Conventions

- Setup, checks, branches and commits: [CONTRIBUTING.md](./.github/CONTRIBUTING.md)
- Docs here cover this repo only. For another repo, link to the [contract](https://github.com/joncripe/steel-ledger-infra/blob/main/docs/scope.md#contracts) instead of describing its stack.
- Each feature gets its own folder, `src/features/<name>/`. Only `src/routes.ts` imports from it.
- `VITE_*` values end up in the public bundle. Never put a secret in one.
- The hosted site's Content-Security-Policy is set in `steel-ledger-infra` (`modules/static-site`). It blocks inline scripts, `<style>` tags, `data:` URIs and requests to other hosts, and none of that shows up in local dev.
- Sign-in is Google first and runs through the API, not a provider SDK in this app.
