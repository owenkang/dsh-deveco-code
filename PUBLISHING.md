# Publishing

Steps to release `dsh-deveco-code` to npm and list it in a DeepSeek Harness plugin market.

## 1. Preconditions

| Item | Requirement |
|---|---|
| Node.js | `>=24.22.3` (matches `engines.node`) |
| pnpm | The version in `packageManager` (11.28.5) |
| npm/npx | Ships with Node.js; the default `devecocliPath` runs the pinned CLI (`npm:@deveco/deveco-cli@1.3.14-alpha`) through `npx --yes`, which needs npm cache access or a prior cache fill |
| npm account | Optional. The package is unscoped and `dsh-deveco-code` is unclaimed on the public registry; publishing to npm needs an account that can push it |
| Registry | Public npm. This project targets no private registry |
| `index.json` host | The Git repository itself; clients read `index.json` from the default branch |

The name and version in `package.json` must match the market entry. The market reader refuses a mismatch between a listed entry and the installed package.

## 2. Version

Raise `version` in `package.json` before publishing. Use the same value in `index.json` (`scripts/build-market-index.mjs` reads it, so no separate edit is needed). Keep `engines.dsh` unchanged unless the plugin actually depends on a different harness range.

## 3. Verify

```sh
pnpm install
pnpm run build        # tsc → lib/
pnpm run typecheck
pnpm run test         # 34 tests
pnpm run verify       # bundle patch + desensitization
npm pack --dry-run    # inspect the published file list
```

`prepublishOnly` reruns build, test, and verify, so a failing check blocks the publish.

## 4. Publish the release commit

The market entry installs from Git, so the release is a commit:

```sh
git add -A
git commit -m "release: 0.1.0"
git tag v0.1.0
git push origin main --tags
```

Publishing to npm is optional and independent: `npm publish` uses the same manifest, and `publishConfig.access` is already `public`.

## 5. Generate the market index

Run after the release commit exists and the working tree is clean:

```sh
pnpm run market:index
node scripts/build-market-index.mjs --check
```

The script records `HEAD` as both the install commit and the `publishTimestamp` source, and refuses to run on a dirty tree. `--commit <sha>` pins another commit; `--source npm` generates a registry entry instead.

## 6. Commit the index

```sh
git add index.json && git commit -m "chore: publish market index" && git push
```

Commit `index.json` and push it. The index document is read from the default branch; its version entry pins the commit a client installs.

If the index is served from a static host instead, copy `index.json` and `icon.svg` there and keep them next to each other, because `"icon": "icon.svg"` resolves against the index URL.

Users add the address as an index source, then install from the market. The bundle joins the profile only after it is enabled.

## 7. Verify the installed result

```sh
dsh plugin --profile <name> add dsh-deveco-code@<version>
```

Then, in that profile:

- the Plugins page lists `dsh-deveco-code` with the title and description from `locale/<language>.json`;
- enabling it adds the five presets `harmony`, `harmony-debug`, `harmony-dfx`, `harmony-full`, and `harmony-ask`;
- a session using one of them exposes `harmony_build`, `harmony_run`, `harmony_check`, `harmony_docs`, `harmony_ui`, `arkts_static_check`, and `spec_write`;
- project skills placed under `.deveco/skill(s)/**/SKILL.md` are discovered for a session working in that repository;
- the default `devecocliPath` (`npm:@deveco/deveco-cli@1.3.14-alpha`) resolves through `npx` for the account running DSH, or a configured local command/path resolves and reports `check arkts` support; `DEVECO_HOME` is set when the CLI needs it.

## 8. Withdrawing a version

Remove or replace the version entry in `index.json` and commit it; the `dist-tags.latest` target must move to a version that stays listed. A published npm version is a separate decision (`npm unpublish` or a fixed successor). A commit already pushed stays reachable, so treat a bad release as needing a successor, not a rewrite.

## Open questions before the first release

These need a decision that this repository cannot make on its own:

- **Repository ownership.** The manifest names `https://github.com/owenkang/dsh-deveco-code`. If the repository moves, `repository.url` in `package.json` and the generated `source.url` in `index.json` must move together.
- **Tracked CLI version.** All four CLI skills are pinned to `@deveco/deveco-cli-common@1.3.14-alpha` (the current `latest` release); bump the tracked version together when the upstream dist-tag moves.
- **Removed skill.** `ui-verification-with-deeplink` is no longer bundled because neither the repository nor the CLI package publishes it.

## 9. Listing on dsh-market

The community catalog at `awesome-dsh-plugin/awesome-dsh-plugin` lists one plugin per YAML file. This repository's entry is [dsh-market-entry.yml](dsh-market-entry.yml); the file name in the catalog is `data/plugins/owenkang__dsh-deveco-code.yml`, derived from the repository address.

```sh
git clone --depth 1 https://github.com/awesome-dsh-plugin/awesome-dsh-plugin.git /tmp/awesome
cp dsh-market-entry.yml /tmp/awesome/data/plugins/owenkang__dsh-deveco-code.yml
cd /tmp/awesome && npm ci && node scripts/generate-readme.mjs   # the same validation CI runs
```

`generate-readme.mjs` exits non-zero and prints the offending field, so a wrong file name, URL, category, or icon is caught before the pull request.

Before submitting:

| Gate | State |
|---|---|
| `dsh.bundle` in `package.json` | declared (`./cordis.patch.yml`) |
| Repository at least 1 day old | created 2026-12-11T03:37:57Z — qualifies after 2026-12-12T03:37:57Z |
| `dsh-plugin` topic on the repository | must be added; not automatable over SSH |
| Raster storefront icon | `icon-180.png`, served from `raw.githubusercontent.com` |
| Working code, no placeholder | the bundle builds, installs, and mounts |

Open one pull request that adds only `data/plugins/owenkang__dsh-deveco-code.yml`. Do not edit the generated READMEs by hand and do not touch other entries.

The repository age gate is a CI snapshot: a submission blocked at "0.5 days old" is re-run automatically once the repository ages past the bar, so an early pull request turns green without another push.
