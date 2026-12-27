# CLAUDE.md

## What this repo is

The web client for **The Steel Ledger**: React, Vite and TypeScript, served as static files.

## Where the "why" lives

- Project scope and repo map: [`steel-ledger-infra/docs/scope.md`](https://github.com/joncripe/steel-ledger-infra/blob/main/docs/scope.md)
- Web decisions: [`docs/adr`](./docs/adr)
- Hosting, hostnames and security headers: [infra ADR 0011](https://github.com/joncripe/steel-ledger-infra/blob/main/docs/adr/0011-dns-and-static-web-hosting.md)
- Other infra decisions: [`steel-ledger-infra/docs/adr`](https://github.com/joncripe/steel-ledger-infra/tree/main/docs/adr)
- Jira: project `TSL`, epic `TSL-40` (Web Portal MVP)

## Conventions

- Setup, commands, branches and commits: [CONTRIBUTING.md](./CONTRIBUTING.md)
- Call the API through `apiFetch` in `src/api.ts`.
- `VITE_*` values end up in the public bundle. Never put a secret in one.
- The hosted site's Content-Security-Policy is set in `steel-ledger-infra` (`modules/static-site`). It blocks inline scripts, `<style>` tags, `data:` URIs and requests to other hosts, and none of that shows up in local dev.
- Sign-in is Google first and runs through the API, not a provider SDK in this app.
- Pin GitHub Actions to a full commit SHA, with the version in a comment. Exception: the shared workflows in `steel-ledger-infra` are called from `main`.
