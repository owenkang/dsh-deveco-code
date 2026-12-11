# Publishing

Steps to release `dsh-deveco-code` to npm and list it in a DeepSeek Harness plugin market.

## 1. Preconditions

| Item | Requirement |
|---|---|
| Node.js | `>=24.22.3` (matches `engines.node`) |
| pnpm | The version in `packageManager` (11.28.5) |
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
pnpm run test         # 18 tests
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
- a session using one of them exposes `harmony_build`, `harmony_run`, `harmony_check`, `harmony_docs`, `harmony_ui`, and `spec_write`;
- `devecocli --version` resolves for the account running DSH, and `DEVECO_HOME` is set when the CLI needs it.

## 8. Withdrawing a version

Remove or replace the version entry in `index.json` and commit it; the `dist-tags.latest` target must move to a version that stays listed. A published npm version is a separate decision (`npm unpublish` or a fixed successor). A commit already pushed stays reachable, so treat a bad release as needing a successor, not a rewrite.

## Open questions before the first release

These need a decision that this repository cannot make on its own:

- **Repository ownership.** The manifest names `https://github.com/owenkang/dsh-deveco-code`. If the repository moves, `repository.url` in `package.json` and the generated `source.url` in `index.json` must move together.
- **Tracked CLI version.** The stable line is pinned to `@deveco/deveco-cli-common@1.3.12`. `hmos-one-sdk-skill` follows `1.3.14-alpha` until a stable release includes it; bump both together when the upstream line moves.
- **Removed skill.** `ui-verification-with-deeplink` is no longer bundled because neither the repository nor the CLI package publishes it.
