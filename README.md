# steel-ledger-web

<img src=".github/crest.svg" alt="The Steel Ledger crest" align="right" width="110">

[![CI](https://img.shields.io/github/actions/workflow/status/joncripe/steel-ledger-web/ci.yml?branch=main&event=push&label=CI&labelColor=434f5e)](https://github.com/joncripe/steel-ledger-web/actions/workflows/ci.yml)
![Coverage](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fdev.steelledger.app%2Fcoverage.json&query=%24.total.lines.pct&suffix=%25&label=coverage&labelColor=434f5e&color=d4a72c)

The web client for The Steel Ledger, a portal for an armored combat team. No phone pockets, no problem.

**Live:** [steelledger.app](https://steelledger.app) · [stage](https://stage.steelledger.app) · [dev](https://dev.steelledger.app)

**Stack:** React · Vite · TypeScript · React Router · Vitest · Oxlint · Prettier · GitHub Actions

- [Run it locally](.github/CONTRIBUTING.md#local-setup)
- [What the project is and how the repos fit together](https://github.com/joncripe/steel-ledger-infra/blob/main/docs/scope.md)
- [Full architecture diagram](https://github.com/joncripe/steel-ledger-infra#the-plan)
- [Decisions](docs/adr/)
- [Metrics](https://joncripe.github.io/steel-ledger-web/)

## The plan

```mermaid
graph LR
    CF[CloudFront + S3] -->|site files| Web[Web app<br/>React]
    Web -->|REST| API[Steel Ledger API]

    classDef infra fill:#844fba,stroke:#c9a24b,stroke-width:2px,color:#fff
    classDef web fill:#3178c6,stroke:#c9a24b,stroke-width:2px,color:#fff
    classDef api fill:#238636,stroke:#c9a24b,stroke-width:2px,color:#fff
    class CF infra
    class Web web
    class API api
    linkStyle default stroke:#a67c33,stroke-width:2px
```

Built so far: a landing page, the API client, and deploys to every env. Public team pages are next, then Google sign-in.

## How changes ship

PR → checks → merge to main → dev deploys → click to promote stage / prod

PR checks: `oxlint` · `prettier` · `typecheck` · `vitest` · `build`

## Built with AI

I build this with Claude Code as a coding assistant. I make the design decisions, review the changes, and own the result. The reasoning is in the [decision records](docs/adr/).
