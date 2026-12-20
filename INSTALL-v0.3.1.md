# SF 1041 integration v0.3.1

1. Back up or commit your current repository. Stop Jekyll if running.
2. Extract this overlay to a temporary directory. Merge the `_posts`, `network-portfolio`, and `security-portfolio` directories into the repository root, replacing only the three files listed below. Do not delete existing directories.
3. Run `bundle exec jekyll serve` from your repository root using your normal setup.
4. Visit `/test-readiness-lab/`, verify both City cards and their eligible list codes, both Study Center buttons and the official SF careers link.
5. Open the Security Core page, verify the shared green theme and site header/footer, try Quick Drill, Focused Review, Progress and City Simulation. Confirm existing progress remains available in the same browser and origin.
6. Review `git diff`, then commit and push when satisfied.

## Changed files
- `network-portfolio/test-prep/index.markdown`
- `_posts/test-prep/2026-09-11-testprep-01-sf-1041-network-exam-prep.md`
- `security-portfolio/sf-1041-security-exam-prep/index.html`

No question bank, global CSS, shared layout, or testing engine logic changes. Security+ certification study center is still planned. The Network+ count is 1,000 entries in the supplied questions.json snapshot. No generated `_site` files are included. The installation guide is for reference and need not be copied into the repository.

Validation: security bank contains 210 unique IDs; inline engine JavaScript is identical to the uploaded source and passes Node syntax checking. Jekyll is not installed in the validation environment, so full build and browser verification remain local steps.
