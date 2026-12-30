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

## Screenshots

Every PR that can change the site gets screenshots of each page at a phone and a desktop size, merged with `main`. Open the PR's Screenshots run from its checks and go to Summary, which links to the download. GitHub keeps them for 7 days, and they aren't needed to merge.

To take the same screenshots locally:

```
npm run screenshots
```

They land in `screenshots/`, which git ignores. The first run downloads the browser that matches the pinned `playwright` version. Fonts differ between Windows and Linux, so only compare screenshots taken by GitHub.

For a branch without a PR, use Actions → Screenshots → Run workflow and pick the branch. For any other commit, check it out in a second folder, run `npm ci` there and pass the folder: `npm run screenshots -- ../folder`.

Pages come from `src/routes.ts`. A path with a parameter, like `/teams/:id`, is skipped with a warning. Screenshots always use the reduced motion setting.

## Deploys

Merging to `main` deploys to [dev](https://dev.steelledger.app). For anything else, use Actions → CI → Run workflow:

- **dev** accepts any branch. The next merge to `main` replaces it.
- **stage** and **prod** only accept `main`, and get its latest commit.

Re-running an old run deploys that run's commit again.

To roll back, revert on `main` and deploy again.

## Branch naming

One branch per Jira ticket, named after the key (e.g. `TSL-48`). Small changes with no ticket use `type/short-description`, e.g. `fix/broken-link`.

## Commits

Ticket work is one commit with the key and a brief title: `TSL-123 Brief title`. Anything else gets a past-tense title and one commit per logical change. No body on either.

## Pull requests

- Before pushing, run `npm run format` and `npm run check`. CI runs the same checks, then a production build.
- Fill out the PR template.
- `main` is protected, and CI must pass before merging.
- New architecturally significant decision? Add an ADR to [`docs/adr`](../docs/adr), don't only describe it in a PR.

## Review

Solo for now: self-review before merge. [CODEOWNERS](CODEOWNERS) requests review automatically once a second contributor joins.
