# Network+ v1.0 RC5 — Local acceptance candidate

Back up your repository and export existing results. Extract the overlay into the repository root, merging matching directories. No unrelated files should be deleted. Run your existing Jekyll workflow (`bundle exec jekyll serve` from the repo root). Open http://localhost:4000/network-portfolio/network-plus/ (adjust port/baseurl if configured). Do not publish until local acceptance.

Includes unchanged pass 10 bank (1,000 active, 1,172 archived, 4,000 choice explanations), shared navigation, specialized lab links, new diagnostic evidence lab, timed answer preservation, unanswered exam tracking and post-session percentage reporting. Existing storage keys unchanged. CSV includes a session difficulty summary section; print report includes session breakdown tables. No import/upload. Unanswered questions are now recorded as incorrect in mastery as well as exam scores.

Validation: bank structure and counts checked; JavaScript syntax checked. Browser test attempted but environment blocked localhost with ERR_BLOCKED_BY_ADMINISTRATOR. Jekyll/Bundler not available. Full technical audit, mobile layout, CSV/print workflow, browser storage and individual lab interactions still require local testing. The earlier chat demonstrations are not all implemented; the new diagnostic lab implements a subset. This is a local acceptance candidate, not a verified public release.

Acceptance: open all five navigation pages; run a 10-question practice, check four explanations and final breakdown; timed exam select, skip, return and submit; check history after reload; export CSV and print PDF; check review search and each specialized lab. Do not reset real history for testing. Use a separate browser profile for destructive tests.
