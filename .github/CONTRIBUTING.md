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

Each environment deploys one run at a time, and a newer run replaces one still waiting. Re-running an old run deploys that run's commit again.

`deploy` is a separate job so npm packages never run with AWS access. It uploads `assets/` first, so the new `index.html` never points at a missing file.

To roll back, revert on `main` and deploy again.

## Branch naming

One branch per Jira ticket, named after the key (e.g. `TSL-48`). Small changes with no ticket use `type/short-description`, e.g. `fix/broken-link`.

## Commits

Ticket work is one commit with the key and a brief title: `TSL-123 Brief title`. Anything else gets a past-tense title and one commit per logical change. No body on either.

## Pull requests

- Before pushing, run `npm run format` and `npm run check`. CI runs the same checks, then a production build.
- Fill out the PR template.
- Start the description with "In this PR I:" and a short list. `pebble / check` looks at that, the branch name, the commit titles and the comments in Terraform, Python and YAML files. Before pushing, run `npx "github:mostlybirds/pebble#d7642baa3a7bf4d3fb253dbff7d24a8943812b0e" rules`, which checks all but the description and needs Node.js 24 or newer. Keep its commit the same as the one in `pebble.yml`.
- `main` is protected, and CI must pass before merging.
- New architecturally significant decision? Add an ADR to [`docs/adr`](../docs/adr), don't only describe it in a PR.

## Review

Solo for now: self-review before merge. [CODEOWNERS](CODEOWNERS) requests review automatically once a second contributor joins.
