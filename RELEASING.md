# Releasing

One version covers the config and the workflows.

1. Run `npm run changeset` and commit the file with your change.
2. Merging to `main` opens a `chore: version packages` pull request.
3. Merging that one publishes to npm and tags the release.

## One-time setup

Publishing stays off until these are done:

1. Publish the first version by hand, because npm needs the package to exist first.
2. Add this repo as a [trusted publisher](https://docs.npmjs.com/trusted-publishers) with the workflow filename `release.yml`.
3. Allow GitHub Actions to create pull requests, under Settings > Actions > General.
4. Set the repository variable `NPM_PUBLISH` to `true`.
