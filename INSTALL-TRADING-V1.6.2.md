# Herbal Rancher — Trading Journey v1.6.2

**Release:** Smart Ticker Search & Beginner-Friendly Learning  
**Base:** Trading Journey v1.6.1 cumulative packet

## Install

1. Back up your existing repository. In the deployed Trading Journey, download current records from Help & Resources → Privacy & Downloads (JSON is a recordkeeping export, not an import/restore feature).
2. Extract the cumulative ZIP and merge its Trading/, assets/, and _includes/ folders into the repository root. Replace only supplied files; do not remove unrelated pages or assets.
3. Commit and push, wait for the site rebuild, and refresh the page. Clear page cache if needed, not browser-local site data.
4. Complete the acceptance checks.

All nine tools, ordered learning groups, guided workflow, case deletion, appearance, on-device records, mobile navigation and original local storage key are retained. No files have been deployed automatically.

## Smart Ticker Search

Stock Analysis Center, Top 10 Watchlist, Trade Planner, Guided Workflow and Trading Journal now use one **Ticker or Company Name** field. The separate search field, choose ticker list, manual field and pagination are removed.

Type one or more letters of a ticker or business name. Matching tickers and companies appear as you type, ranked with exact tickers first, then ticker prefixes and company name matches. Tap a result to confirm. The first 15 results appear immediately; Show All Matches exposes a scrollable list of every matching entry without paging. Type more letters to narrow. If an unlisted symbol is entered, select Use [Symbol] as Manual Ticker. Searches that are not confirmed cannot be saved as another ticker. Escape cancels the search; keyboard arrows and Enter navigate and select results. Guided-case journal entries remain fixed to their case ticker; use New Lab for independent research.

The existing [SEC EDGAR ticker/exchange directory](https://www.sec.gov/files/company_tickers_exchange.json) includes 7,603 symbol-to-company associations from December 21, 2026. The bundled snapshot is not comprehensive or necessarily current. Yahoo Finance remains an external research link for the selected ticker in Stock Analysis Center; no Yahoo data or live quotes are fetched. Check the current symbol and listing before researching.

## Beginner-Friendly Pattern Lab

All 18 pattern examples now contain an everyday-language explanation, a concrete example from the supplied fictional chart, what to watch, and what would change the interpretation (invalidation). Chart Evidence and What Would Change the Pattern? retain the original quiz skills and scores. The glossary includes simpler explanations of swing highs/lows, support, resistance, pullbacks, retests and other foundational terms, with new entries for higher/lower highs and lows and reversal.

## Simulator Field Guidance

Descriptions are next to all six settings (scenario, side, order type, quantity, stop trigger, limit price). Dynamic guidance explains whether stop/limit prices apply and how Buy or Sell affects those fields. Try These Practice Settings uses the current fictional quote, selected order type and side; Load Example Settings fills a valid illustrative quantity and applicable price fields. For example, at the starting fictional $100 quote, a Sell Stop-Limit example uses 10 shares, a $98 stop and a $97 limit. It is only a mechanics exercise, not an order recommendation. Market orders require neither stop nor limit. The sample system, chart, order engine, triggered/pending/filled statuses, and next quote controls remain unchanged.

## Acceptance Checks

- Search the five ticker-entry tools for AAP, Apple, Microsoft and Berkshire Hathaway. Select a match; test an unlisted manual ticker; type a broad first letter and Show All Matches. Verify that no old pagination or redundant visible ticker input appears.
- Try typing a company name without selecting; the form should require a confirmed symbol. Test Escape, keyboard and touch selection, and selecting a different ticker with unsaved analysis; canceling should preserve the prior research.
- Verify ticker prefill when reopening saved research, editing a watchlist candidate, creating a plan or journal from a saved record, and starting a guided case. Linked journal ticker remains read-only.
- Look at Uptrend: compare the chart peaks ($99, $102, $106) and dips ($96, $99, $103). Verify the plain-English explanation and linked glossary; repeat for other patterns and take a practice quiz.
- Switch the simulator among Buy/Sell and Market/Limit/Stop/Stop-Limit; check dynamic hints and load an example. Compare a Sell Stop with a Sell Stop-Limit during Gap Down and Rebound. Exercise Next Quote, Cancel Order and Reset Scenario.
- Confirm prior records, guided cases, checklist, fold preferences, themes and data exports persist. Verify mobile rendering.

## Verification & Limits

Automated JavaScript checks cover the prior features, search ranking, combined company/ticker search, manual entry, confirmation/cancel, keyboard selection, separate form state, chart explanations, and simulator guidance for all eight order/side combinations. The standalone HTML and ZIP contents were checked. A working local browser binary is unavailable, so actual mobile rendering, keyboard/screen-reader interaction and live Jekyll deployment require your acceptance testing. Preview and deployed site have separate browser-local data. No live data, alerts, brokerage connection, automated trading or guaranteed outcomes are provided.

**Lifelong learning through disciplined practice, thoughtful reflection, and continuous improvement.**
