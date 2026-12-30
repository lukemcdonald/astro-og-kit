# Releasing

0.x only, published to npm `latest`. Publishing uses [trusted publishing](https://docs.npmjs.com/trusted-publishers/) (OIDC). No `NPM_TOKEN`. The release script refuses anything that is not 0.x.

## Day to day

1. Make your change.
2. From the repo root, run `npx changeset`. Pick `@thelukemcdonald/astro-og-kit`, the bump, and a short summary.
3. Commit the new file in `.changeset/` with the rest of the work and open a PR.
4. When that PR merges to `main`, GitHub opens or updates a Version PR titled `chore: version packages`.
5. Merge the Version PR. CI publishes with `changeset publish`.

Docs and CI-only PRs do not need a changeset. If `packages/astro-og-kit/src` changed without one, the required `check` fails. Use `npx changeset --empty` when you touched `src` but it should not release.

PR titles must be Conventional Commits. `pr-title` stays advisory: the Version PR is opened with `GITHUB_TOKEN`, so that check never runs there and must not be required.

### Version PR and `check`

`main` requires `check`. The Version PR is opened with `GITHUB_TOKEN`, which does not start `push` / `pull_request` workflows. After opening or updating that PR, `release.yml` dispatches `ci.yml` onto `changeset-release/*`. If `check` is still missing, merge with admin bypass.

## One-time leftover setup

1. **First publish** (npm only accepts a trusted publisher for a package that already exists). From an up-to-date `main`, before merging the Version PR:

   ```sh
   npm ci && npm run build
   npm login
   npm publish -w @thelukemcdonald/astro-og-kit --provenance=false
   ```

   `--provenance=false` is for this local publish only. Provenance can only be generated in CI.

2. **Trusted publisher**: needs npm 11.15+ and 2FA on your npm account.

   ```sh
   npx npm@11 trust github @thelukemcdonald/astro-og-kit --file release.yml --repo lukemcdonald/astro-og-kit --allow-publish
   ```

   A new config must complete its first publish within [2 days](https://docs.npmjs.com/trusted-publishers/), so merge the Version PR right after.

3. **Repo setting**: Settings → Actions → General → enable Allow GitHub Actions to create and approve pull requests.

## Later: 1.0

1. Remove `scripts/guard-0x-version.mjs` from the release script.
2. Add a major changeset, merge, then merge the Version PR.
