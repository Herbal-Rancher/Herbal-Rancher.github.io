# Herbal Rancher Release Tools

These local, read-only audit tools are not a security certification. Do not publish audit reports that may identify private filenames. Keep them outside the public repository.

From the project directory (Windows PowerShell):
```powershell
py -m pip install PyYAML
py -m unittest discover -s _tools -p "test_*.py"
py _tools/hr_audit.py --source . --json ../herbal-rancher-source-audit.json
bundle exec jekyll build
py _tools/hr_audit.py --built _site --json ../herbal-rancher-built-audit.json
```

Source mode validates front matter, explicit route inventory, navigation, literal root-relative references, front matter asset references, common private filenames and a small credential-pattern list. It cannot fully resolve Liquid, computed URLs, post routes, JavaScript routes, embedded CSS, remote endpoints, or permissions. Built mode inspects generated HTML attributes and same-site paths/anchors, duplicate IDs and external HTML resource hosts. JavaScript fragments may produce review-only warnings; dynamic requests and CSS assets require manual review. The source scan needs PyYAML, while built mode uses only Python 3.10+. Both run offline. Error findings return nonzero; warnings require review. Reports intentionally omit matched credential values. Neither mode modifies the site. Review dependencies, history, files outside Git, and binary data separately. No automatic deletion.

## v1.3 Discovery Index

After merging a journey release, regenerate the public metadata directory, then verify its freshness and test the local search and reading preference logic:

```powershell
py _tools/build_discovery.py --repo .
py _tools/build_discovery.py --repo . --check
py -m unittest discover -s _tools -p "test_*.py"
node _tools/test_discovery_js.cjs
node _tools/test_discovery_dom.cjs
```

Edit `_data/hr_featured_resources.yml` to curate primary navigation destinations; `_data/hr_resources.yml` is generated. The generator looks only at named public journey source directories, explicit public permalinks and a narrow set of title/topic metadata fields. It excludes private directories, unpublished pages, pages marked `search_exclude: true`, and older duplicate Bible posts. Review every route and title before publishing, especially if a new journey adds content. It is not a Git history, secrets or content permissions review.

## v1.4 Guided Learning Paths

The source of all guided paths is `_data/hr_learning_paths.yml`. Modify activities, learning evidence, resource links, prerequisites and next steps there. Every path must contain the six ordered stages of the Herbal Rancher Learning Cycle. Regenerate the pages and directory before committing:

```powershell
py _tools/build_learning_paths.py --repo .
py _tools/build_learning_paths.py --repo . --check
py _tools/build_discovery.py --repo .
py _tools/build_discovery.py --repo . --check
py -m unittest discover -s _tools -p "test_*.py"
node _tools/test_learning_paths_js.cjs
```

The generator validates explicit public destinations and refuses to overwrite non-generated pages or delete orphaned paths. Review generated pages and the public directory before publishing. The path checklists use session-only opt-in storage independent of the individual journey apps. They represent activity completion, not mastery or personal outcomes.

## v1.4.1 Homepage and Landing Pages

Home includes the public resource directory directly; Start Here and Explore are retained only as compatibility redirects. Edit the seven journey groups and curated public resource metadata, then regenerate with build_discovery.py. Bible and Trading share the page header and landing components. Application-specific guides and their existing download IDs render in footer.html through hr-bible-help.html and hr-trading-help.html. Keep those IDs stable when updating the independent journey engines. Run the consolidation and footer navigation tests in addition to previous release checks.

## v1.5 My Learning Dashboard

The dashboard catalog is generated from the existing public resource directory and maintained path data. After any journey release, regenerate in order:

```powershell
py _tools/build_learning_paths.py --repo .
py _tools/build_discovery.py --repo .
py _tools/build_learning_dashboard.py --repo .
py _tools/build_learning_dashboard.py --repo . --check
node _tools/test_learning_dashboard.cjs
node _tools/test_learning_dashboard_dom.cjs
```

The catalog contains only public route IDs, titles, categories, keywords and guided-path IDs. The optional dashboard uses one browser-local record (`hr-my-learning-v1`), never reads another journey's storage, and writes only after explicit enable. Persistent recent-resource history is separately opt-in. Remove retired public references by updating the directory; noncatalogued URLs are not tracked or linked. User goals are rendered as text, not HTML; CSV export quotes and neutralizes spreadsheet formula-like text. Full local browser testing is still required after modifying the layout or engines.

## v1.6 Discovery & Content Standards

Use CONTENT-STANDARDS.md when adding or revising resources. The public directory derives a controlled resource type from authored metadata; an optional `hr_resource_type` value overrides this only for recognized types. The search UI filters by keyword, journey and resource type with no added storage or requests. A numbered assessment title must agree with its authored lesson number. Keep canonical URLs unchanged so saved resume points and favorites remain valid.

Link-state rules are centralized in assets/hr-journey/link-states.css (shared layout) and assets/hr-journey/standalone.css (standalone labs). Filled actions, plain links, category-colored navigation and native workspace links use separate readable foreground/background pairs. Native visited styling does not require tracking. Run the color-pair tests, then verify the actual rendered pages with the local browser checklist.

## v1.7 Home & Navigation Acceptance

The Home editorial flow intentionally separates its introduction, Learning with Purpose, Quick Navigation and How the Site Works from the original seven topic cards. Search is the last Home content section; `/#search` remains the global entry point. The shared cycle include still renders the existing Learning with Purpose section on the Guided Learning Paths hub. Browser-tab titles use the short page front matter title; the separate hr_header_title field preserves the established full visible banner and original catalog title. Verify header and mobile Search anchors, legacy redirects, quick links, historic favorites/resume and the three browser tabs in the actual local Jekyll build.
