# Herbal Rancher — Independent Journey Releases

**Goal:** one website, independently maintained journeys. A release should never silently replace a newer file from a different journey.

## Ownership and version policy

| Module | Owns | Release prefix |
|---|---|---|
| Shared Foundation | _config.yml, global layouts/includes, homepage, shared navigation/theme/breadcrumbs/footer | foundation-v... |
| Network | Network portfolio, Network+ study/testing and networking labs, dedicated assets | network-v... |
| Cybersecurity | Cybersecurity portfolio, Security+, CySA+, FastTrack, security labs and dedicated assets | cybersecurity-v... |
| Bible Study | Bible study content, learning tools and dedicated assets | bible-v... |
| Trading | Trading pages, simulator, trading library and dedicated assets | trading-v... |
| Wellness Health | Health, nutrition, education, core, its own assets and wellness navigation | wellness-health-v... |
| Fitness Studio | Fitness page, fitness-specific assets, exercise library, coaches, player and builder | fitness-v... |
| Shop / Business | Shop and business pages | shop-v... |

When a release requires a shared file (e.g. adding a menu item), classify it as a shared integration change, list it explicitly, and merge only the relevant portion rather than replacing the whole file. Never assume a package dated later includes all previously installed packages.

## Release lifecycle

1. Start from the **actual repository state**, with Git status clean or clearly understood. Backup/export any browser records you need; don't commit private exports.
2. Create a journey-specific feature branch (e.g. `git switch -c fitness-v0.13`), or use a clean checkout of the production branch if that's your normal workflow.
3. Inspect the release's manifest and proposed paths before installing. Stop if a different journey changed a shared file or the installer detects a mismatch.
4. Install the specific patch, diff the changes, run local tests, and test mobile. Other modules stay unchanged.
5. Stage only the intended paths. Commit and integrate into your normal GitHub Pages production branch after review. A release tag such as `fitness-v0.13.0` can mark the tested commit. Don't tag releases you haven't installed.
6. Run a short sitewide regression check: homepage, global menus, breadcrumbs, theme, each journey landing page, and the updated page. Check the published site after deployment.
7. If a foundation patch is needed, apply it separately and preserve all journey-owned paths. Commit it separately for rollback.

## Installed-version register

A downloadable ZIP is a *candidate release*, not proof that it is installed. The following versions are known delivered examples, not verified production state. Fill in the installed version/commit from your repository after each release. This register can become a site-admin-only checklist later.

| Component | Known delivered example | Installed on your computer / GitHub | Commit / date |
|---|---|---|---|
| Foundation | v1.8.11 | Verify | |
| Network | v1.8 / RC6.1 (later network patches may exist) | Verify | |
| Cybersecurity | FastTrack v0.4 (later patches may exist) | Verify | |
| Bible Study | Independent branch | Verify | |
| Trading | v1.6.2 (known cumulative release) | Verify | |
| Wellness Health | v1.2.1 | Verify | |
| Fitness Studio | v0.13.0 (this package) | Not installed by this deliverable | |
| Shop / Business | Independent branch | Verify | |

Future installers should maintain independent files under `_data/hr_releases/`, including: component, version, release date, compatibility, exact owned paths, cross-module dependencies, validation, notes. The installed version register should reflect actual commits, not downloads. The Fitness package introduces the first demonstrated manifest and guarded installer, not a migration of all other modules.

## Handling Health v1.2.1

The earlier Wellness Health v1.2.1 overlay also replaces the Fitness page to add Core Foundations. If installing it later, merge that link change with the current page (preferred), or install it before re-running the guarded Fitness v0.13 installer. Do not let a blanket replacement erase newer Fitness work. If the script stops, send the current Fitness page plus renderer so we can merge them.

## If something breaks

Use `git status`, `git diff`, and your Git history to understand what changed before undoing it. Revert the specific release commit if it has already been committed and is the cause; do not reset or force-push the repository or overwrite another journey. If unrelated files changed, do not include them in the rollback. Restore the backed-up page only if you have verified no newer desired changes will be lost.
