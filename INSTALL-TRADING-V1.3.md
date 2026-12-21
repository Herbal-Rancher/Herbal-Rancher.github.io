# Herbal Rancher — Trading Journey v1.3

**Release:** Stock Analysis Center & Workspace Organization  
**Base:** Your Uploaded `wellness.zip` (Trading v1.2-r2)

## Install

1. Download `HERBAL-RANCHER-TRADING-V1.3-CUMULATIVE.zip` and extract it.
2. Back up your existing GitHub repository and download your Trading Journey records from the current Help & Resources section. The JSON download is a record export, not an import/restore mechanism.
3. Copy the extracted `Trading/`, `assets/` and `_includes/` directories into your **existing repository root**. Merge directories; replace only the files included in this packet. Do not delete other files or replace the repository wholesale.
4. Commit and push. Wait for GitHub Pages to rebuild. Refresh the Trading page (use Ctrl+F5 if necessary).
5. Confirm the acceptance checks below. This packet does not publish changes automatically.

The archive includes all Trading pages and the existing Trading assets, the shared header, the breadcrumb include (with Home and Bible Study breadcrumbs retained), the site-settings include, and the new shared menu script. It does not replace unrelated Bible, Wellness, Network+, Security+, site configuration, layouts or styles.

## Three Workspaces

| Learn & Practice | Research & Opportunities | Plan, Record & Improve |
| --- | --- | --- |
| Trade Readiness | Stock Analysis Center | Trade Planner |
| Pattern Recognition Lab | Top 10 Watchlist | Trading Journal & Labs |
| Trade-cyclopedia | | Performance Dashboard |
| Trading Simulator | | |

Each tool opens directly from its group. In a tool, use the Workspace button or the three grouped navigation menus. The site Menu and workspace menus close after selection, when clicking or focusing outside, and on Escape.

## Help & Resources

Five collapsed sections appear at the bottom of the workspace and every trading tool:
- Appearance & Settings
- Study Guide & Learning Tools
- Pattern Practice, Trading Journal & Review
- Privacy & Downloads
- Independent Research & Educational Resources

The prior top Help button is removed. The old `#help` link still targets the bottom section. The shared theme setting is mounted only once on the Trading landing page. Home and Bible breadcrumbs are retained.

## Stock Analysis Center

The original research form and watchlist/planner handoffs are preserved. Optional collapsed calculators add:
- Market & sector comparison: same-period stock return minus index and sector returns, in percentage points.
- Fundamentals: trailing P/E, return on common equity, and comparable-period revenue growth; leave data unavailable rather than guessing.
- Technicals: 5-, 10-, 20-, and 50-period simple moving averages, Wilder-style 14-period RSI, change over the entered series, and current volume relative to the previous 20 observations. Enter 10–200 chronological closes; at least 15 are needed for RSI, 50 for SMA50, and 21 matching volumes for relative volume.
- Evidence Review: documents what was entered, without judging accuracy or giving a buy/sell signal.

Definitions and independent references are in Help & Resources. Calculators are based on manually entered, verified data. No live market feed, automated stock screening, alerts or brokerage connection is added. The watchlist remains a manual evidence-completeness ranking, not a prediction.

## Acceptance Checks

- On a desktop, see three grouped cards and nine direct tool buttons. On mobile, verify the groups stack and there is no horizontal page overflow.
- Open a workspace group menu; click an unrelated area of the page, then reopen and press Escape. Repeat with the main mobile Menu.
- Visit Pattern Recognition Lab: Choose Pattern displays category groups. Apply a category filter; Previous and Next should stay within that category.
- Verify the compact glossary still searches, filters, pages and saves favorites.
- Confirm existing paper/real journal entries, research, plans, watchlist, favorites and lab progress appear on the same domain and browser. v1.3 continues to use `hr-trading-journey-v1` without removing prior data. New optional research fields start blank.
- Test analysis with fictional numbers: stock 5%, index 2%, sector 7% over the same period yields +3 and -2 percentage points. Price $100 and positive trailing EPS $5 yields P/E 20×. Income 20 and average common equity 100 yields ROE 20%; revenue 120 versus 100 yields growth 20%. Fifty closing prices 51–100 yield SMA50 $75.50 and RSI 100. Do not treat these examples as trade recommendations.
- Check Appearance & Settings under Help, all exports, and Back to Top; verify Home and Bible breadcrumbs still appear.

## Verification

Passed JavaScript syntax and ID checks; existing core calculation, order simulation, 54-question practice, glossary and favorite tests; new workspace grouping, category grouping, indicator arithmetic, missing data, legacy-record comparison and menu-handler logic tests. Local browser rendering and GitHub Pages deployment could not be tested because a working browser executable and complete site build configuration were unavailable in this environment. Open the standalone preview to verify interactions and appearance on your own device. Its local records are separate from the deployed site's records.

**Lifelong learning through disciplined practice, thoughtful reflection, and continuous improvement.**
