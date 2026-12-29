# ADR 0001: Web stack

## Status

Accepted

## Context

The web client is static files behind CloudFront, with a strict Content-Security-Policy and no server of its own ([infra ADR 0011](https://github.com/joncripe/steel-ledger-infra/blob/main/docs/adr/0011-dns-and-static-web-hosting.md)). Each environment has its own API hostname.

## Decision

- **React, Vite and TypeScript**, built to static files.
- **React Router in data mode.** Loaders can redirect before a page renders, which sign-in needs. Framework mode emits inline scripts, which the CSP blocks.
- **Oxlint and Prettier.** ESLint's TypeScript plugin doesn't support TypeScript 7.
- **The API address is set at build time** through `VITE_API_BASE_URL`. A production build fails unless it is a bare HTTPS origin.

## Consequences

- Each environment needs its own build, so prod gets a rebuild, not the files tested in stage. Nothing checks that stage ran the same commit first.
- A missing or malformed API address fails the build. A valid but wrong one does not.
- Oxlint has fewer plugins than ESLint. Its support for custom rules is in alpha, so an upgrade may break ours.
