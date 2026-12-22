# Herbal Rancher — Trading Journey v1.6.1

**Release:** Learning Sequence, Ticker Selection & Guided Case Management  
**Base:** Trading Journey v1.6 cumulative release

## Install

1. Back up the existing repository. On the deployed Trading Journey, download the existing records under **Help & Resources → Privacy & Downloads**. JSON is a recordkeeping export, not an import/restore feature.
2. Extract the cumulative ZIP. Merge its `Trading/`, `assets/`, and `_includes/` folders into the repository root. Replace only the supplied files; do not remove unrelated files.
3. Commit and push, wait for the site rebuild, and refresh. If necessary refresh the page cache, not browser-local site data.
4. Run the acceptance checks below.

The packet preserves the v1.6 header, compact mobile navigation, bookmarks, all nine tools, collapsible cards, guided workflow, directory snapshot, and existing browser-local data key. No deployment is performed automatically.

## Learning Sequence

| Learn & Practice | Research & Prepare | Record & Improve |
| --- | --- | --- |
| Trade-cyclopedia | Stock Analysis Center | Trading Journal & Labs |
| Pattern Recognition Lab (explore, practice, and test) | Top 10 Watchlist | Performance Dashboard |
| Trading Simulator | Trade Planner | |
| | Trade Readiness | |

Proceed down each column, then to the next. The standalone simulator teaches order mechanics before researching a case. Guided Workflow applies those skills to a paper or no-trade case, and includes a separate fictional order rehearsal after the readiness checkpoint. The no-trade path skips unnecessary planning and simulation.

All tools remain directly accessible. In Trade Readiness, Stock Analysis Center and Trade Planner appear first with saved-record statuses and direct navigation buttons. The checklist becomes checkable only after complete dated research and a valid plan (including rationale) for the same ticker are saved and there are no unsaved changes. A no-trade journal entry can be recorded at any time.

## Ticker Selection

Stock Analysis Center, Guided Workflow (Start a Guided Case), and Trading Journal (new or independent labs) now share the same searchable SEC snapshot of 7,603 symbols from December 21, 2026. Search by company name or ticker, choose an option, and press **Use Selected Ticker**. Each picker has separate search and paging state; manual entry remains available for unlisted symbols. Selecting a symbol fills only the relevant ticker field in Journal or Guided Workflow.

A journal tied to an existing guided case uses that case's fixed ticker. Select **New Lab** to create a separate entry for a different ticker.

[SEC ticker/exchange directory](https://www.sec.gov/files/company_tickers_exchange.json) is a static symbol association snapshot, not a current listing guarantee or live market data. Yahoo Finance remains an external research link in Stock Analysis Center.

## Guided Case Management

- **Delete Active Case:** Available on the active Guided Workflow case card. Removes an active case without archiving it.
- **Archive Incomplete Case:** Keeps an incomplete case for later review.
- **Saved Guided Cases (count):** Expanded by default. Expand any completed or incomplete archived case and choose **Delete Case**.
- Deletion requires confirmation and cannot be undone. It deletes only the selected case and checkpoint snapshots; underlying research, watchlist, plan, trading labs and performance data are retained. Journal records linked to a deleted case become independent journal records.

## Acceptance Checks

- On desktop and phone, verify the three category names and nine tool destinations, in the sequence shown above. Confirm tool cards open and close as before.
- Start a new guided case using the ticker search; try both a directory symbol and a manually entered ticker. Verify the objective and path remain unchanged when selecting a ticker.
- Create or edit an independent journal entry using the directory or manual entry. For a guided journal record, verify the ticker is fixed to the case; New Lab restores independent ticker choice.
- Archive an incomplete test case. Expand it under Saved Guided Cases and select Delete Case. Cancel once to verify it remains; then confirm. Repeat with a completed case and an active test case. Verify unrelated cases and saved tool records remain.
- Open Trade Readiness with no saved matching records. Its indicators should identify the first missing prerequisite; checklist items should be visible but disabled. Save matching research and a valid complete plan for a fictional practice case, then verify the ten items can be checked. Changes to research or plan reset readiness as before.
- Reload the deployed page and verify records, fold preferences and settings remain intact. Test the guided paper and no-trade paths, dark mode, mobile menus and exports.

## Verification & Limits

JavaScript syntax and static HTML references were validated. Automated tests cover all previous components plus independent ticker picker behavior, manual fallback, the ordered workspace, readiness prerequisite gating, confirmation/cancellation and targeted deletion of active/completed/incomplete cases, and preservation of unrelated data. The previous local browser launch failed because the browser binary was unavailable, so real mobile rendering and the live Jekyll build still require acceptance checks. Standalone previews and the deployed site have separate browser-local records. No live quotes, brokerage connections, automatic stock ranking, alerts or orders are provided.

**Lifelong learning through disciplined practice, thoughtful reflection, and continuous improvement.**
