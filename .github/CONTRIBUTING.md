# Contributing

## Local setup

Install the Node version in `package.json` under `devEngines`, then:

```
npm ci
npm run dev
```

If PowerShell says running scripts is disabled, type `npm.cmd` instead of `npm`.

In VS Code, Run and Debug has **App** and **Tests** entries, both with breakpoints.

`.env.development` points the app at a local API. A production build needs the address set, e.g. in PowerShell:

```powershell
$env:VITE_API_BASE_URL = "https://api.dev.steelledger.app"
npm run build
```

## Deploys

Merging to `main` deploys to [dev](https://dev.steelledger.app). For anything else, use Actions → CI → Run workflow:

- **dev** accepts any branch. The next merge to `main` replaces it.
- **stage** and **prod** only accept `main`, and get its latest commit.

Re-running an old run deploys that run's commit again.

To roll back, revert on `main` and deploy again.

## Branch naming

One branch per Jira ticket, named after the key (e.g. `TSL-48`). Small changes with no ticket use `type/short-description`, e.g. `fix/broken-link`.

## Commits

Past-tense title, no body. Work on a ticket starts with its key: `TSL-123 Past-tense summary`. Split a PR into one commit per logical change.

## Pull requests

- Before pushing, run `npm run format` and `npm run check`. CI runs the same checks, then a production build.
- Fill out the PR template.
- `main` is protected, and CI must pass before merging.
- New architecturally significant decision? Add an ADR to [`docs/adr`](../docs/adr), don't only describe it in a PR.

## Review

Solo for now: self-review before merge. [CODEOWNERS](CODEOWNERS) requests review automatically once a second contributor joins.
