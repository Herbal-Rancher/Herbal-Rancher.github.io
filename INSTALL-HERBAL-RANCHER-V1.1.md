# Herbal Rancher v1.1 — Business, Wellness & Privacy Foundation
Date: December 21, 2026
Baseline: the provided JOURNEY-HEADERS-INSTALL.zip snapshot. This is an incremental overlay, not a replacement repository.

## Release Highlights

- Every shared breadcrumb item including current page is an anchor. Trading workspace current-page links update when #knowledge, #analysis or another view changes. Nine standalone Network+ labs also link the current page.
- Complementary journey-specific CSS motifs use the existing signature colors. Bible's bespoke banner retains its content and ring art; the pattern is additive.
- Wellness landing page and navigation: My Health, Nutrition Center, Fasting Education, and coach design brief alongside existing Fitness Studio, Recipe Center, and Health Education.
- My Health: optional dated adult measurements and BMI; dated lab result entry, lab-specific upper/lower intervals, grouping by biomarker/unit/lab, chart, previous and baseline delta/percent, edit/delete, print, JSON and CSV. No personal data preloaded. Memory-only by default, opt-in device persistence. Optional manually reviewed educational AI prompt copy; no embedded service.
- Nutrition: serving-adjusted food/meal entry, calorie/macronutrient and optional nutrient daily totals, record editing/deleting, JSON/CSV and same storage controls. Manual label/USDA lookup, not an integrated food API.
- Trading v1.6.3: preserves v1.6.2 workspace and local-data keys; adds Market Research & Risk Guide, in-context research explanations and a manual bid-ask spread practice calculator.
- Shop v0.1: collection and product-review foundation, no real endorsements, affiliate accounts, external checkout or live purchases.
- Site-wide privacy and intellectual property notices; separate private administration templates supplied apart from overlay.

## Install Locally (Jekyll / GitHub Pages)

1. Commit or back up your current working repository. This overlay is based on the snapshot supplied on December 21; check your local differences before applying. Do not replace the repository wholesale.
2. Review the ZIP file list. Extract into a temporary folder, then copy/merge the contents into your repository root (the directory containing _config.yml). Existing same-path files are updated, unrelated assets are not removed. Preserve any newer user changes not in the source snapshot. In particular merge _data/hr_navigation.yml if your actual repo already has it: retain your current entries, add Shop at /shop/ with family: shop, and retain the proper existing route for each category. The attachment did not contain _data/, so the supplied file reconstructs the shared navigation from its page routes.
3. Review _config.yml changes; preserve any newer local settings. The package assumes your existing Minima theme, Gemfile and Jekyll setup. The provided baseline omitted Gemfile; the overlay intentionally does not invent or replace it.
4. Start your usual local server:

    bundle exec jekyll serve

5. Open http://localhost:4000/ and check every journey, including screen widths ~390px and desktop/light/dark modes. Do not deploy until local acceptance passes.
6. Keep the separate Herbal-Rancher-v1.1-PRIVATE-ADMIN.zip outside your public repo. The templates are not verified ownership records. Do not commit private authorship evidence, personal records or API credentials.
7. Commit only reviewed site changes and use your usual GitHub Pages publishing process. The new Shop is a non-transactional concept/catalog; do not activate commercial transactions on GitHub Pages without a separate hosting and terms review.

## Local Acceptance Checklist

- Home, all top-level navigation links, each journey, Shop, About: current breadcrumb is clickable, header titles readable, patterns visible without blocking text. Confirm mobile menu and keyboard focus.
- Trading: open Trade-cyclopedia, check breadcrumb href ends in /trading/#knowledge; then return to Workspace, Stock Analysis Center and Help, checking fragment updates. Verify ticker autocomplete and existing guided cases, research, journal, watchlist, planner, labs, exports. Confirm bid 59.90 and ask 60.10 gives $0.20 spread and 0.33%. Invalid quotes must show validation.
- Health: enter fictional LDL 200 and 150 mg/dL under same alias and different dates. Change is -50, -25%; record-specific limits should be shown. Test mixed units/labs remain separate, zero-baseline change displays Not Calculable, edit/delete, downloads and print. Check that data is memory-only by default; explicitly enable storage and reload, then disable and confirm the saved copy is removed. Clear all. Test private browsing/storage errors.
- Nutrition: enter 2 servings of a fictional food with 100 kcal, 10g protein, 12g carbs, 2g fat per serving; daily totals should be 200 kcal, 20g protein, 24g carbs, 4g fat. Verify optional missing values marked partial. Check edit, delete, exports, privacy controls.
- Coach page: design brief only; existing animated instructors still function in /wellness/fitness/.
- Shop: no checkout or collection of customer data; verify footer privacy and IP links.
- Ensure no unexpected private data, upload controls, API tokens or new external tracking scripts in deployed pages. Review other existing scripts and embeds separately.

## Verification Performed

- JS syntax checks for changed scripts; isolated executable checks for percentage changes, zero baseline, numeric blank/CSV escaping, bid/ask calculations and hash breadcrumb behavior.
- Static checks for navigation destinations, new wellness relative asset references, unique IDs, standalone breadcrumbs, and offline preview source/assets.
- Full Jekyll build and browser acceptance were **not completed**: Ruby/Jekyll and a working Chromium binary are unavailable in the build environment. The separate HTML preview is a self-contained orientation tool using the release sources with an isolated iframe preview; production URL routing, persistent storage and clipboard are not validated in that file.
- Not a complete clinical, legal, security, accessibility or copyright audit. Reference ranges are entered from the actual lab report, not generated from height or weight. No diagnoses or personalized diet targets.
- Realistic coach art/rigging, automatic food lookup/database, fasting schedule tracker, embedded AI and real commerce are intentionally deferred.
