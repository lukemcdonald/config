# Releasing

One version covers the npm package and the shared workflows.

1. Run `npm run changeset`, pick the bump and commit the file with your change.
2. Merging to `main` opens a `chore: version packages` pull request.
3. Merging that one publishes to npm, tags the release and moves the major tag.

A workflow change needs a changeset too. Other repos don't get it until it's released.

## Versions

- `v1.0.0` marks one release and never moves.
- `v1` moves to each new 1.x release. Repos that use `@v1` get it on their next run.

Pick a major bump when a repo has to change something to keep working, such as a new required secret, a renamed job that branch rules require, or a removed export. That release creates `v2`, and repos on `@v1` stay where they are until you switch them.

If a release breaks other repos, point `v1` back at the last good one, then fix it in a new release:

```sh
git fetch --tags --force
git push --force origin 'v1.0.0^{}:refs/tags/v1'
```

## One-time setup

Publishing stays off until these are done:

1. Publish the first version by hand, because npm needs the package to exist first.
2. Push its `v1.0.0` and `v1` tags.
3. Add this repo as a [trusted publisher](https://docs.npmjs.com/trusted-publishers) with the workflow filename `release.yml`.
4. Allow GitHub Actions to create pull requests, under Settings > Actions > General.
5. Set the repository variable `NPM_PUBLISH` to `true`.
