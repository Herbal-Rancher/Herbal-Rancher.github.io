# Herbal Rancher v1.7 — Refined Home & Navigation

December 24, 2026 · Release Candidate

## What's Included

- Short browser-tab/page titles: **Trading**, **Bible Study**, and **Shop**. The main menu now uses those same concise labels. The full visible page banners (Trading Journey, Bible Learning & Study Center, Herbal Rancher Shop) and catalog resource names remain distinct so established design, resource discovery, and saved routes remain intact. Depending on the site's SEO theme, the tab title may also include the site name.
- Revised personal welcome explicitly describes the subjects Sherri is excited to explore more deeply and share.
- Home content order: brief welcome; Learning with Purpose; Quick Navigation (Explore Journeys, Guided Learning Paths, My Learning, Search Resources); How the Site Works (including the six-stage learning cycle); the seven existing color-coded journey cards; Search Learning Resources and the expandable directory.
- The welcome, purpose, quick links and learning cycle are open, unboxed editorial content. The original topic cards are unchanged, and the search/filter box is retained beneath them. The header toolbar and mobile menu still jump directly to `/#search`; the anchor is focusable. Current URLs, compatibility redirects, footer and data behavior are unchanged.
- No new personal records, account system, analytics or independent journey engine changes. All previous v1.6 search filters, title correction, link-state styling and My Learning features are retained.

## Baseline & Installation

This is a cumulative guarded overlay that recognizes the exact original v1.1 supplied snapshot and v1.2, v1.3, v1.4, v1.4.1, v1.5 and v1.6 packages. It includes all reviewed platform changes but not every website file. If newer branch releases or local edits changed a managed file, the installer detects the conflict before writing and stops. Merge carefully rather than force-overwriting.

1. Back up the repository and any private personal records outside the public repository. Check local changes and commit/stash unrelated work before creating the release branch:

    ```powershell
    git status
    git switch -c release/platform-v1.7
    ```

2. Extract HERBAL-RANCHER-V1.7-INSTALL.zip into a temporary directory outside the repository. In your repository root, run the dry-run with the actual extracted path:

    ```powershell
    py "C:\path\to\extracted\_tools\apply_release.py" --repo .
    ```

    Review the report. If there are unexpected local changes, do not force the installer. Preserve your newer journey engines and merge only reviewed changes. If dry run is clear:

    ```powershell
    py "C:\path\to\extracted\_tools\apply_release.py" --repo . --apply
    git status
    git diff
    ```

3. Do not commit private records, backups, installation ZIPs, or private audit output. If not already done, move private administration records out of the public repo. Jekyll build exclusions are not Git repository privacy controls. Review tree/history separately.

4. After merging changes, regenerate public path pages and both discovery catalogs using Python 3.10+ and PyYAML. Run the following acceptance checks with your actual GitHub Pages Jekyll environment and Node.js:

    ```powershell
    py -m pip install PyYAML
    py _tools/build_learning_paths.py --repo .
    py _tools/build_learning_paths.py --repo . --check
    py _tools/build_discovery.py --repo .
    py _tools/build_discovery.py --repo . --check
    py _tools/build_learning_dashboard.py --repo .
    py _tools/build_learning_dashboard.py --repo . --check
    py -m unittest discover -s _tools -p "test_*.py"
    node _tools/test_discovery_js.cjs
    node _tools/test_discovery_dom.cjs
    node _tools/test_learning_paths_js.cjs
    node _tools/test_footer_bible_js.cjs
    node _tools/test_learning_dashboard.cjs
    node _tools/test_learning_dashboard_dom.cjs
    py _tools/hr_audit.py --source . --json ../herbal-rancher-source-audit.json
    bundle exec jekyll build
    py _tools/hr_audit.py --built _site --json ../herbal-rancher-built-audit.json
    bundle exec jekyll serve
    ```

    Use the actual repository's existing Gemfile. If a public resource moved, update the maintained YAML and regenerate, not the generated JS/HTML. When adding a journey, maintain the existing public catalog rules.

## Local Acceptance Checklist

| Area | Verify |
|---|---|
| Browser Tab & Main Menu Names | Open Trading, Bible Study and Shop on the installed Jekyll site. Verify concise requested titles and site name if appended by the theme. Confirm full banners, menu category colors and unchanged canonical URLs. |
| Home Layout | Confirm the welcome, Learning with Purpose, Quick Navigation and How the Site Works are open, readable sections without enclosing cards. The seven existing colored journey cards follow; Search is directly below the cards. |
| Quick Navigation & Header Search | Activate every Quick Navigation link, desktop and mobile header Search, and the footer Search link from Home and another journey. Confirm correct destination, focus, URL anchor and results. Check legacy Start Here and Explore redirects. |
| Search & My Learning | Search by topic, journey and resource type; clear filters and test the corrected 04.0 Milestone Assessment. Check saved favorites/resume points, optional history, goals and saved guided-path snapshots. The original 233 resources and 11 paths remain. |
| Appearance | Test light/dark, high contrast, increased text, narrow 320/390/768/1280 CSS pixel widths and 200% zoom. Check keyboard focus, native visited and hover styling, mobile menu, and all 7 topic cards. |
| Guided Paths & Independent Workspaces | Verify shared learning-cycle content remains on the guided paths hub. Open Network+, Security+, Test Readiness, Bible Study, Trading, Wellness and Shop; verify their existing content and footer guides. |
| Build & Deploy | Build locally, run the built-site audit, review Git diff and confirm all missing assets and privacy constraints. Publish through the existing workflow only after acceptance. |

## Verification and Limitations

- Verified all 138 manifest-managed v1.6 entries against the saved baseline. Confirmed the seven Home journey card source blocks are byte-for-byte unchanged.
- 29 Python tests passed, including newly added Home flow, short tab metadata, stable routes, header search and quick-link checks. All six JavaScript test scripts passed. The generated learning paths, search directory and My Learning catalogs are current without modification (233 resources, 11 paths and 66 stages).
- Source audit: zero errors, 29 inherited warnings (17 distinct missing asset paths referenced 28 times, plus missing Gemfile). No missing files have been fabricated or replaced. All link-state rules from v1.6 remain intact.
- The offline preview now includes 21 panels, adding the original Shop landing content; the browser title in the preview updates with the selected page, with shorter labels on Bible Study, Trading and Shop. Validated all panel IDs, internal anchors, labels, resource counts and script syntax; the preview is not a live Jekyll build. Actual journey tools and personal records are not loaded. My Learning preview storage is temporary in-memory only; non-preview workspace links open the current published site.
- Full Jekyll build and real browser acceptance remain pending because this snapshot lacks the actual local Gemfile and a working local browser. No changes have been made to the published website.

## Next Step

Review and accept the shared Home, header, link states and accessibility locally. Then shift the focus to independent branch improvements, retaining the agreed navigation patterns, colors, resource discoverability, and privacy safeguards. Missing assets still require their authoritative source copies.

The guarded installer was tested against all seven supported baselines, including dry run, application, repeat application and a deliberate conflict; all passed. The cumulative manifest contains 140 website/support files.
