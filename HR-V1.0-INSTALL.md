# Herbal Rancher v1.0.1 — Unified Learning Journeys

**One brand. Many journeys. One exceptional learning experience.**

Release: December 20, 2026

## v1.0.1 — Color-Coded Navigation

Every main menu item retains its own journey's text color and underline, across all pages and both Light and Dark themes. Active items gain a tinted background and a stronger underline. The mobile menu uses the same colors. This is a presentation-only update; no learning content or saved progress changes.

If you already installed v1.0, you only need the updated `assets/hr-journey/site.css` and `_layouts/default.html` files from this archive (the layout refreshes the stylesheet cache). If you have not installed v1.0, use the entire overlay below.

## What this package is

This is a **repository-root overlay**, built from the supplied `JOURNEY-HEADERS-INSTALL.zip` snapshot. It is not a full copy of the website. Keep the existing repository, study banks, scripts, images, posts, and configuration history. The overlay intentionally replaces only the files included in this package; it does not remove existing files.

Site v1.0 is the shared presentation and navigation release. It preserves the existing Bible Study v0.9.4 (including the Visio Divina gallery and Scripture Connections), Wellness Studio v0.12, Network+ release-candidate learning engines, and SF 1041 practice content. No study data migration or new account is required. Your saved browser data remains subject to normal browser-local storage behavior.

## Installation

1. Back up your current repository and commit any uncommitted changes you want to keep.
2. Extract `HERBAL-RANCHER-V1.0.1-INSTALL.zip` **into the root of your existing Herbal-Rancher.github.io repository**, keeping all folder paths intact. Confirm replacement of the included files after reviewing the backup. Do not extract into a nested release folder.
3. The new shared layouts already load the header, appearance, navigation and footer includes. Do not paste additional copies of those includes into individual pages.
4. From the local repository, run these commands in PowerShell or your usual terminal if you have Ruby and Bundler configured:

   ```powershell
   bundle install
   bundle exec jekyll serve
   ```

   Visit the local URL printed by Jekyll. The included Gemfile targets the GitHub Pages dependency set used by the supplied lockfile. The original lockfile and any local vendor directory are not replaced by this overlay. Do not commit generated dependency or build directories.
5. Review `git status` and `git diff`, check the pages listed below, then commit and push your intended changes through your normal GitHub Pages process. No live site has been changed by this package.

## What's new

- Six homepage learning entry points, with the new brand statement.
- Journey-specific pastel headers, typography and subtle graphic patterns installed through shared Jekyll page and post layouts: wine for home, blue for networking, green for security, lavender for Bible Study, rose for wellness/fitness, botanical cream and sage for recipes, warm gold for trading, and additional slate/plum accents for portfolio and readiness.
- Responsive navigation, visible mobile menu above banners, breadcrumb navigation, back-to-top links and keyboard-accessible skip link.
- Bottom-of-page appearance and privacy resources, retaining the existing shared Light/Dark preference storage key. Bible Study keeps its own integrated controls. Older study engines with fixed colors retain light internal surfaces in a dark shell for readability.
- Nine standalone Network+ labs use a matching header and shared appearance controls, with mobile table and fieldset sizing adjustments.
- Restored missing shared includes and a compatible Gemfile. Existing educational artwork, practice-bank data and lab scripts are retained.
- Trading is once again visible in top navigation, and incomplete Trading and Security+ certification-center material is identified as developing rather than advertised as finished.

## Acceptance checks

After local Jekyll compilation, open Home, Network+, the Network+ practice and interactive labs, Security+, SF 1041 Security Exam Prep, Test Readiness Lab, Wellness and Fitness, Bible Study, Trading+, and About.

- Confirm the theme switches at the bottom and persists on navigation.
- Resize to a narrow mobile viewport and open the menu. It should appear above the header and not cover links permanently.
- Select a Bible verse, visit Visio Divina, and confirm existing saved studies are still available on the same browser/origin.
- Start a wellness routine and a Network+ practice session; inspect results.
- Confirm each standalone lab loads and its tables scroll locally on a narrow screen.
- Check old posts and images on the published site before announcing the release.

## Verification and limits

The overlay was prepared from the supplied repository. Source-based HTML fixtures were tested in Chromium at desktop and mobile widths, including the actual Bible, Wellness and practice engine payloads and nine direct HTML lab pages. Ruby/Jekyll was not installed in the build environment, so the full Liquid/Jekyll compilation and GitHub Pages deployment remain local acceptance steps. The accompanying standalone homepage preview is a visual preview; its links open the currently hosted website, not an installed copy of v1.0.

The Security+ certification center and Trading resources remain in development. This release does not claim to complete those courses. It adds no site upload feature.
