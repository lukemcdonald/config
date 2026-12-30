# config

My shared [Oxlint](https://oxc.rs/docs/guide/usage/linter) and [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) config, built on [Ultracite](https://www.ultracite.ai), plus reusable GitHub Actions workflows.

## Lint and format

```sh
npm install -D @thelukemcdonald/config oxfmt oxlint ultracite
```

`oxlint.config.ts`, with `shared` after any Ultracite presets:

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

`oxfmt.config.ts`:

```ts
import shared from '@thelukemcdonald/config/oxfmt'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...shared,
})
```

## Workflows

Each file starts with the setup to copy into your repo:

- [`pr-title.yml`](.github/workflows/pr-title.yml) checks that pull request titles follow Conventional Commits.
- [`code-review.yml`](.github/workflows/code-review.yml) has Claude review pull requests.

Replace `<commit-sha>` with a full commit SHA from this repo. Dependabot's `github-actions` updates can keep it current.

## Development

```sh
npm install
npm run validate
```

See [RELEASING.md](RELEASING.md) to publish.
