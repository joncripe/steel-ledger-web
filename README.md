# steel-ledger-web

[![CI](https://github.com/joncripe/steel-ledger-web/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/joncripe/steel-ledger-web/actions/workflows/ci.yml)
![Coverage](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdev.steelledger.app%2Fcoverage.json&query=%24.total.lines.pct&suffix=%25&label=coverage)

The web client for The Steel Ledger, a portal for an armored combat team. No phone pockets, no problem.

**Live:** [steelledger.app](https://steelledger.app) · [stage](https://stage.steelledger.app) · [dev](https://dev.steelledger.app)

**Stack:** React · Vite · TypeScript · React Router · Vitest · Oxlint · Prettier · GitHub Actions

- [Run it locally](.github/CONTRIBUTING.md#local-setup)
- [What the project is and how the repos fit together](https://github.com/joncripe/steel-ledger-infra/blob/main/docs/scope.md)
- [Full architecture diagram](https://github.com/joncripe/steel-ledger-infra#the-plan)
- [Decisions](docs/adr/)

## The plan

```mermaid
graph LR
    CF[CloudFront + S3] -->|site files| Web[Web app<br/>React]
    Web -->|REST| API[Steel Ledger API]
```

Built so far: a landing page, the API client, and deploys to every env. Public team pages are next, then Google sign-in.

## How changes ship

PR → checks → merge to main → dev deploys → click to promote stage / prod

PR checks: `oxlint` · `prettier` · `typecheck` · `vitest` · `build`

## Built with AI

I build this with Claude Code as a coding assistant. I make the design decisions, review the changes, and own the result. The reasoning is in the [decision records](docs/adr/).
