# config

My shared [Oxlint](https://oxc.rs/docs/guide/usage/linter) and [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) config, plus reusable GitHub Actions workflows.

[Ultracite](https://www.ultracite.ai) is the base. This repo only holds what I change on top of it.

## Lint and format config

```sh
npm install -D @thelukemcdonald/config oxfmt oxlint ultracite
```

`oxlint.config.ts`. Pick the Ultracite presets the repo needs and list `shared` last:

```ts
import shared from '@thelukemcdonald/config/oxlint'
import { defineConfig } from 'oxlint'
import core from 'ultracite/oxlint/core'

export default defineConfig({
  extends: [core, shared],
  // Oxlint doesn't inherit ignore patterns through `extends`.
  ignorePatterns: core.ignorePatterns,
})
```

`oxfmt.config.ts`. Oxfmt has no `extends`, so spread the config:

```ts
import shared from '@thelukemcdonald/config/oxfmt'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...shared,
})
```

Anything specific to one repo, such as a framework rule or an ignored folder, belongs in that repo.

## Workflows

Pin each workflow to a full commit SHA. Dependabot's `github-actions` updates keep it current.

### PR title

Checks that the title follows Conventional Commits, without a scope.

```yaml
name: PR

on:
  pull_request:
    types: [edited, opened, reopened, synchronize]

permissions:
  pull-requests: read

jobs:
  title:
    uses: lukemcdonald/config/.github/workflows/pr-title.yml@<commit-sha> # v1.0.0
```

### Code review

Claude reviews the pull request and comments on it. It skips drafts, forks and Dependabot.

1. Install the [Claude GitHub App](https://github.com/apps/claude) on the repo.
2. Run `claude setup-token` and save the result as the `CLAUDE_CODE_OAUTH_TOKEN` Actions secret.
3. Add the workflow:

```yaml
name: Code review

on:
  pull_request:
    types: [opened, ready_for_review, reopened, synchronize]

concurrency:
  cancel-in-progress: true
  group: ${{ github.workflow }}-${{ github.ref }}

permissions:
  contents: read
  id-token: write
  issues: read
  pull-requests: read

jobs:
  review:
    uses: lukemcdonald/config/.github/workflows/code-review.yml@<commit-sha> # v1.0.0
    secrets:
      CLAUDE_CODE_OAUTH_TOKEN: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}
```

Don't switch the trigger to `pull_request_target`. It gives the job your secrets on pull requests from forks.

## Releasing

One version covers the config and the workflows.

1. Run `npm run changeset` and commit the file with your change.
2. Merging to `main` opens a `chore: version packages` pull request.
3. Merging that one publishes to npm and tags the release.

Publishing stays off until these are done once:

1. Publish the first version by hand, because npm needs the package to exist first.
2. Add this repo as a [trusted publisher](https://docs.npmjs.com/trusted-publishers) with the workflow filename `release.yml`.
3. Allow GitHub Actions to create pull requests, under Settings > Actions > General.
4. Set the repository variable `NPM_PUBLISH` to `true`.
