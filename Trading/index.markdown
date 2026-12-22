---
title: Trading+
layout: page
permalink: /trading/
hr_journey: trading
hr_header_title: "Trading Journey"
hr_header_description: "Analyze. Plan. Practice. Execute. Improve."
---
<link rel="stylesheet" href="{{ '/assets/trading-v1/workspace.css' | relative_url }}?v=1.6.2">
<div id="tj" markdown="0">
  <noscript><p>This trading workspace requires JavaScript. The educational reference pages and SEC resources remain available on the website.</p></noscript>
  <div id="tj-home">
    <h2 class="tj-home-head">Trading Workspace</h2>
    <p class="tj-muted">New to trading? Follow the three groups in order, or resume a guided paper practice or no-trade case.</p>
    <details class="tj-home-workflow" id="tj-home-workflow">
      <summary><span><strong>Guided Trading Workflow</strong><small id="tj-home-workflow-status">Start a Paper Practice or No-Trade Review</small></span></summary>
      <div class="tj-home-workflow-body"><p class="tj-muted">After learning the vocabulary, patterns and order mechanics, apply the process in a guided case.</p><button type="button" class="tj-primary" data-go="workflow" id="tj-home-workflow-open">Open Guided Workflow</button></div>
    </details>
    <div class="tj-workspace-groups" id="tj-tiles"></div>
    <p><a href="{{ '/trading/research-guide/' | relative_url }}">Learn How to Research Market, Fundamentals, Technicals &amp; Risks →</a></p><div class="tj-home-foot">Prices and scenarios in the simulator are fictional. No live quotes, brokerage connection or automated recommendations.</div>
  </div>
  <nav id="tj-nav" class="tj-nav" aria-label="Trading workspace sections" hidden></nav>
  <div id="tj-workflow-bar" class="tj-workflow-bar" hidden>
    <div><strong id="tj-workflow-bar-title"></strong><small id="tj-workflow-bar-next"></small></div>
    <div class="tj-row"><button type="button" data-go="workflow">Return to Workflow</button><button type="button" id="tj-workflow-bar-record" class="tj-primary">Record Checkpoint</button></div>
  </div>
  <div id="tj-status" role="status" aria-live="polite" class="tj-muted"></div>

  <section class="tj-panel tj-stack" id="tj-workflow" data-view="workflow" hidden>
    <h2 tabindex="-1">Guided Trading Workflow</h2>
    <p class="tj-muted">A local practice record, not a trade signal. Start here after exploring the Learn &amp; Practice tools, or review them at any time. Follow research, watchlist, planning, readiness, simulated order practice, journal and review. No brokerage order is placed.</p>
    <form id="tj-workflow-start" class="tj-card tj-form">
      <h3>Start a Guided Case</h3>
      <div class="tj-grid"><div class="tj-smart-ticker" id="tj-workflow-ticker-picker">
          <label for="tj-workflow-ticker-search">Ticker or Company Name</label>
          <input id="tj-workflow-ticker-search" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="tj-workflow-ticker-options" aria-describedby="tj-workflow-ticker-selected" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. AAPL or Apple" required>
          <input type="text" name="ticker" hidden tabindex="-1" aria-hidden="true">
          <small id="tj-workflow-ticker-selected" class="tj-ticker-selected" aria-live="polite">Type a symbol or company name.</small>
          <div id="tj-workflow-ticker-panel" class="tj-smart-panel" hidden>
            <div id="tj-workflow-ticker-options" role="listbox" aria-label="Matching Tickers" class="tj-smart-options"></div>
            <div class="tj-smart-footer"><small id="tj-workflow-ticker-count" role="status" aria-live="polite"></small><button type="button" id="tj-workflow-ticker-all" hidden>Show All Matches</button></div>
          </div>
        </div><label>Learning Path<select name="route"><option value="paper">Paper Practice</option><option value="pass">No-Trade Review</option></select></label></div>
      <label>Practice Objective<textarea name="objective" required placeholder="What do you want to understand, test or improve?"></textarea></label>
      <button type="submit" class="tj-primary">Start Guided Case</button>
    </form>
    <div id="tj-workflow-active" class="tj-stack" hidden>
      <div class="tj-card tj-stack">
        <div class="tj-row tj-between"><h3 id="tj-workflow-case-title"></h3><span id="tj-workflow-progress-label" class="tj-badge"></span></div>
        <p id="tj-workflow-case-objective" class="tj-muted"></p>
        <div class="tj-meter" role="progressbar" id="tj-workflow-progress" aria-label="Documented Workflow Checkpoints" aria-valuemin="0" aria-valuemax="100"><span id="tj-workflow-progress-fill"></span></div>
        <div class="tj-row"><button type="button" id="tj-workflow-pass">Choose No-Trade Review</button><button type="button" id="tj-workflow-archive" class="tj-danger">Archive Incomplete Case</button><button type="button" id="tj-workflow-delete-active" class="tj-danger">Delete Active Case</button></div>
      </div>
      <div class="tj-card tj-stack tj-workflow-next">
        <h3 id="tj-workflow-next-title"></h3><p id="tj-workflow-next-hint"></p><p class="tj-notice" id="tj-workflow-next-status" role="status"></p>
        <label id="tj-workflow-review-label" hidden>Dashboard Review &amp; Next Improvement<textarea id="tj-workflow-review" placeholder="What did you learn from the paper or no-trade results, and what will you change?"></textarea></label>
        <div class="tj-row"><button type="button" id="tj-workflow-open" class="tj-primary">Open Tool</button><button type="button" id="tj-workflow-record">Record Checkpoint</button></div>
      </div>
      <div id="tj-workflow-steps" class="tj-workflow-steps" aria-label="Workflow Steps"></div>
    </div>
    <details id="tj-workflow-history" open><summary id="tj-workflow-history-summary">Saved Guided Cases</summary><p class="tj-muted">Expand a completed or incomplete case to review or delete it. Deleting a case retains its saved research, plans, watchlist, and trading journal records.</p><div id="tj-workflow-history-list"></div></details>
    <details><summary>How Checkpoints Work</summary><p>Each checkpoint stores a dated snapshot of the saved information used during this case. Open the recommended tool, complete and save its work, then record the checkpoint. Reopen an earlier checkpoint to revise it; later checkpoints will need to be recorded again but underlying research, watchlist and journal records remain. A no-trade review skips watchlist, planning, readiness and simulation. Simulator results are fictional order-mechanics exercises; journal entries require your own recorded observations. Delete Active Case removes the current case without archiving it. Delete Case removes an archived case after confirmation; linked journal entries become independent records.</p></details>
  </section>

  <section class="tj-panel tj-stack" id="tj-analysis" data-view="analysis" hidden>
    <div class="tj-row tj-between"><h2 tabindex="-1">Stock Analysis Center</h2></div>
    <p class="tj-muted">Review Market &amp; Sector, Fundamentals, and Technicals in one place. Enter verified, dated data from your chosen sources; nothing is retrieved automatically.</p>
    <details class="tj-card"><summary>How to Research a Stock — Step by Step</summary>
      <p>Begin with the broad market and sector, evaluate the business, review price and volume, then check events and liquidity. Record specific evidence and dates. Mixed evidence is a valid result.</p>
      <ol><li><strong>Market &amp; Sector:</strong> compare identical periods using the broad index, sector benchmark and stock; record relative performance and trend.</li><li><strong>Fundamentals:</strong> open SEC filings and compare revenue, earnings, cash flow, debt and valuation with earlier periods and peers.</li><li><strong>Technicals:</strong> examine trend, support/resistance, moving averages and volume on the chosen time frame. Identify invalidation evidence.</li><li><strong>Risks:</strong> verify news and earnings dates, examine bid/ask and volume, and check upcoming economic events.</li></ol>
      <p><a class="tj-btn" href="{{ '/trading/research-guide/' | relative_url }}">Open Market Research &amp; Risk Guide →</a></p>
    </details>
    <div class="tj-card tj-research-picker">
      <label>Saved Research<select id="tj-saved-research"><option value="">Choose Saved Research</option></select></label>
      <div class="tj-row"><button type="button" id="tj-open-research" disabled>Open Saved Research</button><button type="button" id="tj-new-research">New Research</button></div>
    </div>
    <form id="tj-analysis-form" class="tj-form">
      <div class="tj-grid tj-three">
        <div class="tj-smart-ticker" id="tj-ticker-picker">
          <label for="tj-ticker-search">Ticker or Company Name</label>
          <input id="tj-ticker-search" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="tj-ticker-options" aria-describedby="tj-ticker-selected" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. AAPL or Apple" required>
          <input type="text" name="ticker" hidden tabindex="-1" aria-hidden="true">
          <small id="tj-ticker-selected" class="tj-ticker-selected" aria-live="polite">Type a symbol or company name.</small>
          <div id="tj-ticker-panel" class="tj-smart-panel" hidden>
            <div id="tj-ticker-options" role="listbox" aria-label="Matching Tickers" class="tj-smart-options"></div>
            <div class="tj-smart-footer"><small id="tj-ticker-count" role="status" aria-live="polite"></small><button type="button" id="tj-ticker-all" hidden>Show All Matches</button></div>
          </div>
        </div>
        <label>Research Date<input name="date" type="date" required></label>
        <label>Research Horizon<select name="horizon"><option value="Daily / swing">Daily / Swing</option><option>Intraday</option><option value="Weekly / longer term">Weekly / Longer Term</option></select></label>
      </div>
      <div class="tj-row tj-ticker-research"><a id="tj-yahoo-quote" class="tj-btn" href="https://finance.yahoo.com/" target="_blank" rel="noopener noreferrer">Open Yahoo Finance ↗</a><small id="tj-ticker-company"></small></div>
      <label>Data Source (URL or Name)<input name="source" maxlength="300" required placeholder="Broker chart / SEC filing / date"></label>
      <div class="tj-grid tj-three">
        <div class="tj-card tj-stack"><h3>Market &amp; Sector</h3><label>Market Context<select name="market"><option value="">Not Evaluated</option><option>Rising</option><option>Falling</option><option>Sideways</option><option>Mixed</option></select></label><label>Evidence<textarea name="marketNotes" placeholder="Index, sector, volatility and events"></textarea></label></div>
        <div class="tj-card tj-stack"><h3>Fundamentals</h3><label>Company Review<select name="fund"><option value="">Not Evaluated</option><option value="Supports thesis">Supports Thesis</option><option value="Mixed evidence">Mixed Evidence</option><option value="Conflicts with thesis">Conflicts with Thesis</option></select></label><label>Evidence<textarea name="fundNotes" placeholder="Revenue, earnings, debt, material risks and filings"></textarea></label></div>
        <div class="tj-card tj-stack"><h3>Technicals</h3><label>Chart Structure<select name="pattern"><option value="">Not Evaluated</option></select></label><label>Evidence<textarea name="techNotes" placeholder="Time frame, trend, price levels and volume"></textarea></label></div>
      </div>
      <div class="tj-grid tj-three"><label>Observed Price ($)<input name="price" type="number" min="0.01" step="any"></label><label>Support ($)<input name="support" type="number" min="0.01" step="any"></label><label>Resistance ($)<input name="resistance" type="number" min="0.01" step="any"></label></div>
      <details><summary>How to Find &amp; Evaluate News, Earnings, Liquidity and Other Risks</summary>
      <ul><li>News: check dated company investor-relations releases and SEC 8-K filings; verify a claim against its original source.</li><li>Earnings: confirm date and session with company investor relations; note if estimated. Earnings gaps can exceed planned risk.</li><li>Liquidity: inspect timestamped bid, ask, quote size, and average daily volume in your broker. A spread is ask minus bid; percent spread is spread divided by midpoint × 100.</li><li>Other risks: macro announcements, company financing or litigation, trading halts, volatility, gaps and slippage. Consider research-further or no-trade if evidence is missing.</li></ul>
      <p><a href="{{ '/trading/research-guide/' | relative_url }}">Examples and Research Sources</a></p>
      <div id="tj-spread-lab" class="tj-card"><h3>Liquidity Practice Calculator</h3><p class="tj-muted">Manual hypothetical quotes only. This does not retrieve market data or decide trade readiness.</p>
       <div class="tj-grid"><label>Bid ($)<input id="tj-edu-bid" type="number" min=".01" step="any" value="59.90"></label><label>Ask ($)<input id="tj-edu-ask" type="number" min=".01" step="any" value="60.10"></label></div><p id="tj-edu-spread" aria-live="polite"></p>
      </div>
    </details>
    <label>News, Earnings Date, Liquidity and Other Risks<textarea name="risks" placeholder="News date/source; earnings confirmed or estimated and session; bid/ask/volume and timestamp; macro events; gaps/slippage; what challenges your thesis?"></textarea></label>
      <details><summary>Market &amp; Sector Comparison</summary>
        <p class="tj-muted">Optional: Enter percentage changes for the same date range, currency basis and return convention. Differences are percentage points; they are not forecasts.</p>
        <label>Comparison Period<input name="comparePeriod" placeholder="e.g. 20 trading days ending on research date"></label>
        <div class="tj-grid tj-three">
          <label>Stock Change (%)<input name="stockChange" type="number" step="any"></label>
          <label>Market / Index Change (%)<input name="marketChange" type="number" step="any"></label>
          <label>Sector Change (%)<input name="sectorChange" type="number" step="any"></label>
        </div><div id="tj-comparison-results" aria-live="polite"></div>
      </details>
      <details><summary>Fundamental Analysis Calculator</summary>
        <p class="tj-muted">Use figures from comparable reporting periods and the same currency and scale. Enter diluted earnings per share for the last 12 months if calculating P/E. A blank result means data is missing or the denominator is not meaningful.</p>
        <label>Reporting Period &amp; Units<input name="reportPeriod" placeholder="e.g. annual / USD millions"></label>
        <div class="tj-grid tj-three">
          <label>Trailing 12-Month EPS ($)<input name="eps" type="number" step="any"></label>
          <label>Net Income to Common Shareholders<input name="netIncome" type="number" step="any"></label>
          <label>Average Common Equity<input name="avgEquity" type="number" step="any"></label>
          <label>Current Period Revenue<input name="revenue" type="number" min="0" step="any"></label>
          <label>Comparable Prior Revenue<input name="priorRevenue" type="number" min="0" step="any"></label>
        </div><div id="tj-fund-results" aria-live="polite"></div>
      </details>
      <details><summary>Technical Analysis Calculator &amp; Chart</summary>
        <p class="tj-muted">Enter 10–200 closing prices, oldest first, separated by commas or spaces. Use consistent time intervals and price adjustment conventions. For example, enter at least 50 daily closes for a 50-day SMA.</p>
        <label>Closing Prices<textarea name="closes" placeholder="100, 101, 99, 103, 104, 103, 105, 106, 104, 108"></textarea></label>
        <label>Volume (Optional, Same Intervals)<textarea name="volumes" placeholder="Enter matching volume values, oldest first"></textarea></label>
        <button type="button" id="tj-calc-chart">Calculate Chart Summary</button><div id="tj-chart-results" aria-live="polite"></div><canvas id="tj-analysis-chart" width="760" height="230" hidden aria-label="Chart of manually entered closing prices"></canvas>
      </details>
      <details><summary>Evidence Review</summary><div id="tj-analysis-evidence" aria-live="polite"></div><p class="tj-muted">This only checks whether fields were documented. It does not verify accuracy or determine whether a trade is appropriate.</p></details>
      <label>Decision<select name="decision"><option value="Research further">Research Further</option><option value="Wait for evidence">Wait for Evidence</option><option value="Plan a paper trade">Plan a Paper Trade</option><option value="Pass / no trade">Pass / No Trade</option></select></label>
      <div class="tj-btnrow"><button class="tj-primary" type="submit">Save Research</button><button type="button" id="tj-analysis-watch">Add to Watchlist</button><button type="button" id="tj-analysis-plan">Open Trade Planner</button></div>
    </form>
  </section>

  <section class="tj-panel tj-stack" id="tj-patterns" data-view="patterns" hidden>
    <div class="tj-row tj-between"><h2 tabindex="-1">Pattern Recognition Lab</h2><span class="tj-badge">Synthetic Examples</span></div>
    <div class="tj-row"><button type="button" id="tj-pattern-learn" class="tj-primary" aria-pressed="true">Explore Patterns</button><button type="button" id="tj-pattern-quiz" aria-pressed="false">Practice Lab</button></div>
    <div id="tj-pattern-library" class="tj-stack">
      <div class="tj-library-tools"><label>Choose Pattern<select id="tj-pattern-select"></select></label><label>Pattern Category<select id="tj-pattern-category"><option value="">All Patterns</option></select></label></div>
      <canvas id="tj-pattern-chart" width="760" height="250" aria-label="Synthetic price pattern; explanation below"></canvas>
      <div id="tj-pattern-description" class="tj-pattern-info"></div>
      <div class="tj-row tj-between"><div class="tj-row"><button type="button" id="tj-pattern-prev">← Previous</button><button type="button" id="tj-pattern-next">Next →</button></div><button type="button" id="tj-pattern-reference">Open Definition →</button></div>
      <details id="tj-gallery-fold"><summary>Visual Pattern Library <span id="tj-pattern-count"></span></summary><div id="tj-pattern-gallery" class="tj-pattern-gallery"></div></details>
      <details id="tj-candles-fold"><summary>Candlestick Reference · Body, Wicks and Context</summary><p class="tj-muted">Each miniature uses fictional OHLC values. Green means close above open; red means below. Shapes alone do not predict the next bar.</p><div id="tj-candle-gallery" class="tj-candle-grid"></div></details>
    </div>
    <div id="tj-quiz" class="tj-stack" hidden>
      <div class="tj-row tj-between"><h3>Practice Sessions</h3><button type="button" id="tj-lab-setup-show" hidden>New Session</button></div>
      <div id="tj-lab-setup" class="tj-stack">
        <div class="tj-grid tj-three" id="tj-lab-stats"></div>
        <div class="tj-card tj-stack">
          <h3>Configure Practice</h3>
          <div class="tj-grid tj-three">
            <label>Skill<select id="tj-lab-skill"><option value="mixed">Mixed Skills</option><option value="recognition">Recognition</option><option value="evidence">Chart Evidence</option><option value="invalidation">What Would Change the Pattern?</option></select></label>
            <label>Pattern Category<select id="tj-lab-category"><option value="">All Categories</option></select></label>
            <label>Session Length<select id="tj-lab-length"><option value="5">5 Questions</option><option value="10" selected>10 Questions</option><option value="18">18 Questions</option><option value="all">All Matching Questions</option></select></label>
          </div>
          <div class="tj-row"><label class="tj-check"><input id="tj-lab-missed" type="checkbox">Retry Latest Misses Only</label><label class="tj-check"><input id="tj-lab-replay" type="checkbox">Reveal Chart Step by Step</label></div>
          <p class="tj-muted" id="tj-lab-available" role="status"></p>
          <div class="tj-row"><button type="button" class="tj-primary" id="tj-lab-start">Start Practice</button><button type="button" id="tj-lab-reset">Reset Lab Progress</button></div>
        </div>
        <details><summary>Skill Breakdown</summary><div id="tj-lab-breakdown"></div></details>
        <p class="tj-muted">54 original question prompts across 18 chart structures. Charts are fictional variations of teaching examples, not historical market data or success predictions.</p>
      </div>
      <div id="tj-lab-active" class="tj-stack" hidden>
        <div class="tj-row tj-between"><span class="tj-badge" id="tj-lab-progress"></span><span id="tj-lab-skill-label" class="tj-badge"></span><span id="tj-lab-score" class="tj-muted"></span></div>
        <div class="tj-meter"><span id="tj-lab-meter"></span></div>
        <h3 id="tj-lab-question" tabindex="-1"></h3>
        <canvas id="tj-lab-chart" width="760" height="250" aria-label="Synthetic chart for the current practice question"></canvas>
        <div id="tj-lab-reveal-controls" class="tj-row" hidden><button type="button" id="tj-lab-reveal">Reveal Next Price</button><button type="button" id="tj-lab-reveal-all">Reveal Complete Chart</button><span id="tj-lab-reveal-status" class="tj-muted" role="status"></span></div>
        <fieldset class="tj-lab-choices" id="tj-lab-choices"><legend>Choose One Answer</legend><div id="tj-lab-options"></div></fieldset>
        <div class="tj-row"><button type="button" id="tj-lab-check" class="tj-primary">Check Answer</button><button type="button" id="tj-lab-next" hidden>Next Question →</button><button type="button" id="tj-lab-reference" hidden>Review Definition</button></div>
        <div id="tj-lab-feedback" role="status"></div>
      </div>
      <div id="tj-lab-complete" class="tj-card tj-stack" hidden><h3>Session Review</h3><div id="tj-lab-summary"></div><div class="tj-row"><button type="button" class="tj-primary" id="tj-lab-retry">Retry Session Misses</button><button type="button" id="tj-lab-finish">Return to Practice Setup</button></div></div>
    </div>
    <p class="tj-muted">These patterns illustrate possible structures, not proven probabilities or buy/sell signals. Validate with current data, time frame and risk controls.</p>
  </section>

  <section class="tj-panel tj-stack" id="tj-watchlist" data-view="watchlist" hidden>
    <div class="tj-row tj-between"><h2 tabindex="-1">Top 10 Watchlist</h2><button class="tj-primary" type="button" id="tj-watch-new">Add Candidate</button></div>
    <p class="tj-muted">Compare your researched candidates and record when to review them. Prices, levels and evidence are entered manually; rankings measure documented research, not expected returns.</p>
    <div class="tj-grid tj-three" id="tj-watch-stats" aria-label="Watchlist Overview"></div>
    <details id="tj-watch-editor"><summary id="tj-watch-editor-title">Add Candidate</summary>
      <form id="tj-watch-form" class="tj-form">
        <div class="tj-grid tj-three"><div class="tj-smart-ticker" id="tj-watch-ticker-picker">
          <label for="tj-watch-ticker-search">Ticker or Company Name</label>
          <input id="tj-watch-ticker-search" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="tj-watch-ticker-options" aria-describedby="tj-watch-ticker-selected" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. AAPL or Apple" required>
          <input type="text" name="ticker" hidden tabindex="-1" aria-hidden="true">
          <small id="tj-watch-ticker-selected" class="tj-ticker-selected" aria-live="polite">Type a symbol or company name.</small>
          <div id="tj-watch-ticker-panel" class="tj-smart-panel" hidden>
            <div id="tj-watch-ticker-options" role="listbox" aria-label="Matching Tickers" class="tj-smart-options"></div>
            <div class="tj-smart-footer"><small id="tj-watch-ticker-count" role="status" aria-live="polite"></small><button type="button" id="tj-watch-ticker-all" hidden>Show All Matches</button></div>
          </div>
        </div><label>Reviewed On<input name="date" type="date" required></label><label>Observed Price ($)<input name="price" type="number" min=".01" step="any"></label></div>
        <label>Data Source<input name="source" required maxlength="300" placeholder="Chart / filing / market source"></label>
        <div class="tj-grid tj-three"><label>Sector / Industry<input name="sector" maxlength="100" placeholder="e.g. Technology"></label><label>Chart Pattern<select name="pattern"><option value="">Not Evaluated</option></select></label><label>Research Status<select name="stage"><option value="Researching">Researching</option><option value="Monitoring">Monitoring</option><option value="On Hold">On Hold</option><option value="Archived">Archived</option></select></label></div>
        <label>Conditions to Monitor<textarea name="trigger" required placeholder="What evidence would support or invalidate the setup?"></textarea></label>
        <details><summary>Monitoring Levels &amp; Next Review</summary>
          <p class="tj-muted">Optional: choose your own reference levels and review date. The last entered price is compared with these levels, not with live quotes. A level being reached is not a trade signal.</p>
          <div class="tj-grid tj-three"><label>Lower Monitoring Level ($)<input name="lower" type="number" min=".01" step="any"></label><label>Upper Monitoring Level ($)<input name="upper" type="number" min=".01" step="any"></label><label>Next Review Date<input name="nextReview" type="date"></label></div>
          <label>Invalidation / Risks<textarea name="invalidation" placeholder="What would make the thesis no longer valid?"></textarea></label>
        </details>
        <h3>Evidence Checklist</h3><div class="tj-grid" id="tj-watch-checks"></div>
        <div class="tj-btnrow"><button class="tj-primary" type="submit">Save Candidate</button><button type="button" id="tj-watch-cancel">Cancel</button></div>
      </form>
    </details>
    <div class="tj-card tj-stack tj-watch-controls">
      <div class="tj-grid tj-four">
        <label>Search Candidates<input id="tj-watch-search" type="search" placeholder="Ticker, Sector, Pattern"></label>
        <label>Research Status<select id="tj-watch-filter"><option value="active">All Active</option><option value="Researching">Researching</option><option value="Monitoring">Monitoring</option><option value="On Hold">On Hold</option><option value="due">Due for Review</option><option value="Archived">Archived</option><option value="all">All Candidates</option></select></label>
        <label>Sort By<select id="tj-watch-sort"><option value="evidence">Evidence Completeness</option><option value="review">Next Review Date</option><option value="recent">Recently Reviewed</option><option value="ticker">Ticker A–Z</option></select></label>
        <label>Show<select id="tj-watch-scope"><option value="10">First 10 Matches</option><option value="all">All Matches</option></select></label>
      </div>
      <div class="tj-row tj-between"><span id="tj-watch-count" class="tj-muted" role="status"></span><button type="button" id="tj-watch-filter-reset">Clear Filters</button></div>
    </div>
    <div class="tj-row tj-between"><h3>Research Candidates</h3><div class="tj-row"><button type="button" id="tj-watch-compare" disabled>Compare Selected (0)</button><button type="button" id="tj-watch-compare-clear" disabled>Clear Selection</button><button type="button" id="tj-watch-export">Download CSV</button></div></div>
    <div id="tj-watch-results"></div>
    <details id="tj-watch-comparison" hidden><summary>Candidate Comparison</summary><p class="tj-muted">Compare up to four candidates. Metrics may represent different dates or reporting periods; verify comparability before drawing conclusions. No candidate is identified as a buy or sell.</p><div id="tj-watch-compare-results"></div></details>
    <details><summary>How Ranking &amp; Review Work</summary><p>One point per checked evidence item. The default order is by evidence count, then latest review date, then ticker. Filters and alternative sort orders change which candidates appear first. Archived candidates are retained but excluded from the active list. Review dates are manual reminders visible when you open the page; no automatic notification or live price feed is provided.</p><p>To compare, select two to four candidates. Open Research to access the latest individually saved analysis, or Edit to update the watchlist observations. The planner remains a separate, user-directed tool. Use different review dates and comparable periods carefully.</p></details>
  </section>

  <section class="tj-panel tj-stack" id="tj-planner" data-view="planner" hidden>
    <div class="tj-row tj-between"><h2 tabindex="-1">Trade Planner</h2><span class="tj-badge">Long Stock · Cash Only</span></div>
    <p class="tj-muted">Choose your own loss budget, planned levels and available cash. This educational calculator assumes whole shares and a long position; no leverage or short sales. Save your <button class="tj-inline-link" type="button" data-go="analysis">Stock Analysis</button> before completing Trade Readiness.</p>
    <form id="tj-plan-form" class="tj-form">
      <div class="tj-grid tj-three"><div class="tj-smart-ticker" id="tj-plan-ticker-picker">
          <label for="tj-plan-ticker-search">Ticker or Company Name</label>
          <input id="tj-plan-ticker-search" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="tj-plan-ticker-options" aria-describedby="tj-plan-ticker-selected" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. AAPL or Apple" required>
          <input type="text" name="ticker" hidden tabindex="-1" aria-hidden="true">
          <small id="tj-plan-ticker-selected" class="tj-ticker-selected" aria-live="polite">Type a symbol or company name.</small>
          <div id="tj-plan-ticker-panel" class="tj-smart-panel" hidden>
            <div id="tj-plan-ticker-options" role="listbox" aria-label="Matching Tickers" class="tj-smart-options"></div>
            <div class="tj-smart-footer"><small id="tj-plan-ticker-count" role="status" aria-live="polite"></small><button type="button" id="tj-plan-ticker-all" hidden>Show All Matches</button></div>
          </div>
        </div><label>Available Cash ($)<input name="cash" type="number" min="0.01" step="any" placeholder="10000" required></label><label>Planned Loss Budget ($)<input name="budget" type="number" min="0.01" step="any" placeholder="100" required></label><label>Entry ($)<input name="entry" type="number" min="0.01" step="any" required></label><label>Stop Trigger ($)<input name="stop" type="number" min="0.01" step="any" required></label><label>Target ($)<input name="target" type="number" min="0.01" step="any" required></label><label>Estimated Round-Trip Fees ($)<input name="fees" type="number" min="0" step="any" value="0"></label><label>Intended Mode<select name="mode"><option>Paper</option><option value="Real-money plan (record only)">Real-Money Plan (Record Only)</option></select></label><label>Entry Order Type<select name="order"><option>Limit</option><option>Market</option><option>Stop</option><option value="Stop-limit">Stop-Limit</option></select></label></div>
      <label>Entry Condition &amp; Exit Rationale<textarea name="rationale" placeholder="Price confirmation, invalidation and exit management"></textarea></label>
      <div id="tj-plan-results" role="status"></div>
      <div class="tj-btnrow"><button type="button" id="tj-plan-example">Load Fictional Example</button><button class="tj-primary" type="submit">Save Plan &amp; Review Readiness</button></div>
    </form>
    <details><summary>Calculation and Limitations</summary><p>Risk per share = entry minus stop. Quantity is the lesser of the whole shares affordable after estimated fees and those within the selected loss budget after estimated fees. Reward is target minus entry. Net scenarios subtract estimated round-trip fees. Actual fills, fees, gaps and slippage can produce larger losses; a stop-limit order might not execute at all.</p></details>
  </section>

  <section class="tj-panel tj-stack" id="tj-simulator" data-view="simulator" hidden>
    <div class="tj-row tj-between"><h2 tabindex="-1">Trading Simulator</h2><span class="tj-badge">Practice Only · Fictional Quotes</span></div>
    <p>Learn the mechanics of stock orders without sending an order to a brokerage. Buy and sell examples are independent; no portfolio or short-selling engine is implied.</p>
    <div class="tj-grid tj-sim-fields">
      <label>Price Scenario<select id="tj-sim-scenario" aria-describedby="tj-sim-scenario-help"><option value="normal">Gradual Movement</option><option value="gapdown">Gap Down and Rebound</option><option value="gapup">Gap Up and Pullback</option></select><small id="tj-sim-scenario-help"></small></label>
      <label>Side<select id="tj-sim-side" aria-describedby="tj-sim-side-help"><option>Buy</option><option>Sell</option></select><small id="tj-sim-side-help"></small></label>
      <label>Order Type<select id="tj-sim-type" aria-describedby="tj-sim-type-help"><option>Market</option><option>Limit</option><option>Stop</option><option value="Stop-limit">Stop-Limit</option></select><small id="tj-sim-type-help">How the order is allowed to execute. The choice determines which price fields appear.</small></label>
      <label>Quantity<input id="tj-sim-qty" type="number" step="1" min="1" value="10" aria-describedby="tj-sim-qty-help"><small id="tj-sim-qty-help">The number of fictional shares to buy or sell. Use any positive whole number; 10 is a simple practice quantity.</small></label>
      <label id="tj-sim-stop-label" hidden>Stop Trigger ($)<input id="tj-sim-stop" type="number" min=".01" step="any" value="98" aria-describedby="tj-sim-stop-help"><small id="tj-sim-stop-help"></small></label>
      <label id="tj-sim-limit-label" hidden>Limit Price ($)<input id="tj-sim-limit" type="number" min=".01" step="any" value="97" aria-describedby="tj-sim-limit-help"><small id="tj-sim-limit-help"></small></label>
    </div>
    <div id="tj-sim-explain" class="tj-notice"></div>
    <div class="tj-card tj-stack"><h3>Try These Practice Settings</h3><p id="tj-sim-example" class="tj-muted"></p><button type="button" id="tj-sim-example-load">Load Example Settings</button></div>
    <div class="tj-grid tj-three"><div class="tj-stat"><small>Current Quote (Fictional Price)</small><strong id="tj-sim-price">$100.00</strong></div><div class="tj-stat"><small>Order Status (Progress)</small><strong id="tj-sim-status">Not Placed</strong></div><div class="tj-stat"><small>Fill Price (Executed Price)</small><strong id="tj-sim-fill">—</strong></div></div>
    <canvas id="tj-sim-chart" width="760" height="220" aria-label="Fictional quote movement as simulation advances"></canvas>
    <div class="tj-btnrow"><button type="button" class="tj-primary" id="tj-sim-place">Place Simulated Order</button><button type="button" id="tj-sim-next">Next Quote →</button><button type="button" id="tj-sim-cancel">Cancel Order</button><button type="button" id="tj-sim-reset">Reset Scenario</button></div>
    <small>Place Simulated Order starts the exercise. Next Quote moves to the next price; Cancel Order stops an unfilled order; Reset Scenario starts over. A fill is an execution. Pending means waiting; triggered means a stop has activated but a stop-limit order may still be waiting.</small>
    <div id="tj-sim-log" role="status" class="tj-muted"></div>
    <details><summary>Understand This Simulator</summary><p>Each fictional quote is treated as immediately available for the full quantity, and triggers use the displayed price. The model ignores spreads, liquidity, partial fills, latency, expiration and exchange mechanics. Real orders may behave differently. Try a sell stop at $98 versus a sell stop-limit at $98 with a $97 limit in the gap-down scenario.</p><p>Bracket orders and one-cancels-the-other (OCO) instructions vary by brokerage. They are explained in the Trade-cyclopedia; this release does not simulate linked orders.</p></details>
  </section>

  <section class="tj-panel tj-stack" id="tj-readiness" data-view="readiness" hidden>
    <h2 tabindex="-1">Trade Readiness</h2>
    <p>Review the evidence and plan before considering a trade. “Complete” means you checked the preparation items, not that the trade is safe or likely profitable.</p>
    <div class="tj-card tj-stack tj-ready-prerequisites">
      <h3>Complete These Prerequisites in Order</h3>
      <div class="tj-ready-step"><div><strong>1. Stock Analysis Center</strong><small id="tj-ready-research-status" role="status"></small></div><button type="button" data-go="analysis">Open Analysis</button></div>
      <div class="tj-ready-step"><div><strong>2. Trade Planner</strong><small id="tj-ready-plan-status" role="status"></small></div><button type="button" data-go="planner">Open Planner</button></div>
    </div>
    <div id="tj-ready-plan" class="tj-notice"></div>
    <div id="tj-ready-gate" role="status"></div>
    <div class="tj-row tj-between"><h3 id="tj-ready-score">0 / 10 Checked</h3><span id="tj-ready-label" class="tj-badge">Prerequisites Needed</span></div>
    <div class="tj-meter"><span id="tj-ready-meter" style="width:0%"></span></div>
    <div id="tj-ready-checks"></div>
    <div class="tj-btnrow"><button type="button" class="tj-primary" data-go="journal">Open Journal</button><button type="button" id="tj-ready-reset">Reset Checklist</button></div>
    <small>A no-trade journal decision can be recorded at any time.</small>
  </section>

  <section class="tj-panel tj-stack" id="tj-journal" data-view="journal" hidden>
    <div class="tj-row tj-between"><h2 tabindex="-1">Trading Journal &amp; Labs</h2><span class="tj-badge">Local Records</span></div>
    <p class="tj-muted">Record paper or real-money outcomes manually. Record wins, losses and no-trade decisions; never confuse outcome with discipline.</p>
    <p id="tj-journal-workflow-note" class="tj-notice" hidden></p>
    <form id="tj-journal-form" class="tj-form">
      <div class="tj-grid tj-three"><div class="tj-smart-ticker" id="tj-journal-ticker-picker">
          <label for="tj-journal-ticker-search">Ticker or Company Name</label>
          <input id="tj-journal-ticker-search" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="tj-journal-ticker-options" aria-describedby="tj-journal-ticker-selected" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. AAPL or Apple" required>
          <input type="text" name="ticker" hidden tabindex="-1" aria-hidden="true">
          <small id="tj-journal-ticker-selected" class="tj-ticker-selected" aria-live="polite">Type a symbol or company name.</small>
          <div id="tj-journal-ticker-panel" class="tj-smart-panel" hidden>
            <div id="tj-journal-ticker-options" role="listbox" aria-label="Matching Tickers" class="tj-smart-options"></div>
            <div class="tj-smart-footer"><small id="tj-journal-ticker-count" role="status" aria-live="polite"></small><button type="button" id="tj-journal-ticker-all" hidden>Show All Matches</button></div>
          </div>
        </div><label>Date<input name="date" type="date" required></label><label>Mode<select name="mode"><option>Paper</option><option value="Real money (manual record)">Real Money (Manual Record)</option></select></label><label>Result<select name="status"><option>Closed</option><option>Open</option><option value="No trade">No Trade</option></select></label><label>Shares<input name="qty" type="number" min="1" step="1"></label><label>Entry Fill ($)<input name="entry" type="number" min=".01" step="any"></label><label>Exit Fill ($)<input name="exit" type="number" min=".01" step="any"></label><label>Total Fees ($)<input name="fees" type="number" min="0" step="any" value="0"></label><label>Original Planned Risk ($)<input name="plannedRisk" type="number" min=".01" step="any"></label></div>
      <div class="tj-grid"><label>Objective / What Did I Plan?<textarea name="objective" required></textarea></label><label>Market Evidence / Why Did I Act?<textarea name="evidence"></textarea></label><label>What Actually Happened?<textarea name="actual" required></textarea></label><label>What Did I Do Well?<textarea name="well"></textarea></label><label>What Went Wrong / Why?<textarea name="wrong"></textarea></label><label>What Will I Change Next Time?<textarea name="next" required></textarea></label></div>
      <label>Did I Follow My Documented Plan?<select name="discipline"><option value="Not assessed">Not Assessed</option><option>Yes</option><option>Partly</option><option>No</option><option value="Not applicable">Not Applicable</option></select></label>
      <div id="tj-journal-preview" role="status"></div>
      <div class="tj-btnrow"><button class="tj-primary" type="submit">Save Lab &amp; Review</button><button type="button" id="tj-journal-use-plan">Use Saved Plan</button><button type="button" id="tj-journal-new">New Lab</button></div>
    </form>
    <div class="tj-row tj-between"><h3>My Trading Labs</h3><button type="button" id="tj-journal-export">Download CSV</button></div><div id="tj-journal-list"></div>
  </section>

  <section class="tj-panel tj-stack" id="tj-performance" data-view="performance" hidden>
    <h2 tabindex="-1">Performance Dashboard</h2>
    <label>Review Mode<select id="tj-perf-mode"><option>Paper</option><option value="Real money (manual record)">Real Money (Manual Record)</option></select></label>
    <div id="tj-perf-stats" class="tj-grid tj-four"></div>
    <canvas id="tj-perf-chart" width="760" height="230" aria-label="Cumulative recorded realized net profit or loss for selected mode"></canvas>
    <div id="tj-perf-notes"></div>
    <details><summary>How Metrics Are Calculated</summary><p>Closed long-stock records only: shares × (exit − entry) − total fees. Win rate = profitable closed records ÷ all closed records, including break-even records. Process adherence = Yes ÷ assessed (Yes, Partly, No), for all selected-mode records. Open and no-trade records are excluded from realized P/L. Results do not measure investment returns or forecast future performance.</p></details>
  </section>

  <section class="tj-panel tj-stack" id="tj-knowledge" data-view="knowledge" hidden>
    <h2 tabindex="-1">Trade-cyclopedia</h2>
    <div class="tj-library-tools">
      <label>Search Terms<input type="search" id="tj-term-search" placeholder="Search names, acronyms, or explanations"></label>
      <label>Category<select id="tj-term-category"><option value="">All Categories</option></select></label>
    </div>
    <div class="tj-row tj-between"><label class="tj-check"><input type="checkbox" id="tj-term-favorites">Saved Favorites Only</label><button type="button" id="tj-term-reset">Clear Filters</button></div>
    <details class="tj-browse-filters"><summary>Browse Topics or A–Z</summary>
      <div class="tj-topic-grid" id="tj-term-topics" aria-label="Browse Topics"></div>
      <div id="tj-term-letters" class="tj-letters" aria-label="Filter by First Letter"></div>
    </details>
    <div id="tj-term-count" class="tj-muted" role="status"></div>
    <div class="tj-reference-layout">
      <div class="tj-reference-index"><div id="tj-terms" class="tj-term-list"></div><div class="tj-row tj-between tj-pages" id="tj-term-pages"><button type="button" id="tj-term-prev">← Previous</button><span id="tj-term-page" class="tj-muted"></span><button type="button" id="tj-term-next">Next →</button></div></div>
      <div class="tj-reference-detail tj-card" id="tj-term-detail" aria-live="polite"></div>
    </div>
  </section>

  <section id="tj-help" aria-labelledby="help">
    <h2 id="help" tabindex="-1">Help &amp; Resources</h2>
    <details><summary>Appearance &amp; Settings</summary><div data-hr-theme-controls></div><p>Choose Light or Dark. Your preference stays in this browser across Herbal Rancher pages.</p></details>
    <details><summary>Study Guide &amp; Learning Tools</summary>
      <h3>Guided Trading Workflow</h3><p>Start a ticker-specific paper practice or no-trade review. Save your work in each tool, record the next checkpoint, and reflect on your lessons. Resume your active case or view archived case snapshots at any time.</p><h3>Purpose &amp; Learning Philosophy</h3><p>Build disciplined judgment through a repeatable process: Learn → Understand → Practice → Document → Review → Improve → Teach.</p>
      <h3>Learn &amp; Practice</h3><p>Start with Trade-cyclopedia, explore chart examples and test recognition in the Pattern Recognition Lab, then practice fictional order mechanics with Trading Simulator.</p>
      <h3>Research &amp; Prepare</h3><p><a href="{{ '/trading/research-guide/' | relative_url }}">Market Research &amp; Risk Guide</a></p><p>Document market and sector conditions, company fundamentals, chart structure and risks in Stock Analysis Center. Use the Top 10 Watchlist to search, filter, compare and monitor your own candidates. Its default order measures evidence completeness, not predicted returns. Record a next review date and optional price-reference levels. Each ticker’s latest saved research is retained separately; update it as new evidence arrives. Next, use Trade Planner to document the entry, exit, costs, planned risk and rationale. Trade Readiness is last: its checklist becomes available once matching research and plan records are saved.</p>
      <h3>Record &amp; Improve</h3><p>Record paper observations and no-trade decisions in Trading Journal, complete an After Action Review, then review process adherence and outcomes in Performance Dashboard.</p>
      <p><strong>Preparation Is Not Prediction.</strong> A pattern, indicator or completed checklist does not guarantee a profitable result. Actual losses may exceed planned losses.</p>
    </details>
    <details><summary>Pattern Practice, Trading Journal &amp; Review</summary>
      <h3>Pattern Recognition Lab</h3><p>Explore the grouped chart library, or configure a practice session by skill, category and length. Reveal fictional prices one step at a time, check your answer, review the rationale and retry mistakes. Lab scores reflect recognition of teaching examples, not the likelihood of profitable trades.</p>
      <h3>Journal &amp; After Action Review</h3><p>Record paper and real trades, including no-trade decisions, losses and wins. Compare intended versus actual outcomes, what worked, what did not, and one improvement. Review process adherence alongside results.</p>
    </details>
    <details><summary>Privacy &amp; Downloads</summary><p>Guided case snapshots, research, plans, watchlists, journals, favorites and practice results stay in browser-local storage when available. The data is not encrypted; avoid account numbers, passwords or other sensitive information. Clearing browser data or using a different browser/origin can affect access. Download a copy before clearing. This version exports records but does not restore them from a file. No uploads, brokerage connections, automatic alerts or live market feeds are provided.</p><div class="tj-btnrow"><button type="button" id="tj-export-all">Download All Data (JSON)</button><button type="button" id="tj-export-watch-bottom">Download Watchlist CSV</button><button type="button" id="tj-export-journal-bottom">Download Journal CSV</button><button class="tj-danger" type="button" id="tj-clear-all">Delete Local Trading Data</button></div></details>
    <details><summary>Independent Research &amp; Educational Resources</summary><p>Verify current quotes, fees, market hours, financial statements and brokerage-specific order behavior with the relevant source.</p><h3>Ticker Directory &amp; Market Research</h3><p>All five ticker-entry tools use a single autocomplete field. Type one or more ticker letters or a company name, then tap a matching symbol. If the ticker is not listed, choose Use as Manual Ticker. Browse all matching symbols without pagination; no prices are fetched. The searchable directory is a bundled snapshot of <a href="https://www.sec.gov/files/company_tickers_exchange.json" target="_blank" rel="noopener noreferrer">SEC EDGAR ticker and exchange associations</a> retrieved December 21, 2026. It includes 7,603 distinct symbols mapped to Nasdaq, NYSE, CBOE or TXSE; it is not exhaustive, real-time or a list of recommended securities. Verify the current listing, security type and symbol before researching. Manual entry is available for symbols outside the snapshot. The Yahoo Finance link opens an external research page; no Yahoo quotes or API data are fetched or stored by this workspace.</p><div id="tj-source-list"></div><h3>About This Resource</h3><p>Herbal Rancher Trading Journey is an independent educational and research companion, not an investment adviser or brokerage. No commercial course material or branding is included. External resources are subject to their own terms and privacy policies.</p><p><a href="{{ '/about/' | relative_url }}">About the Portfolio &amp; Learning Approach</a></p></details>
    <p class="tj-home-foot">Independent educational resource · Trading involves risk, including loss of principal · v1.6.3</p>
  </section>
</div>

<script defer src="{{ '/assets/trading-v1/content.js' | relative_url }}?v=1.6.2"></script>
<script defer src="{{ '/assets/trading-v1/ticker-directory.js' | relative_url }}?v=1.6.2"></script>
<script defer src="{{ '/assets/trading-v1/workspace.js' | relative_url }}?v=1.6.3"></script>

<script defer src="{{ '/assets/trading-v1/research-guide.js' | relative_url }}?v=1.6.3"></script>
