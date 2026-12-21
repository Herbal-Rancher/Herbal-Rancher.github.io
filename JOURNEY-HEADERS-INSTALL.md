# Herbal Rancher Journey Headers — v1.0

This is a **non-destructive styling overlay** for the Herbal Rancher Jekyll site.
It uses the lavender Bible Study v0.9.2 banner as the shared visual reference.
There are no replacements for learning pages, journals, saved studies, scripts,
existing layout files, site navigation, or artwork.

## Install

1. Back up or commit your current repository.
2. Extract this ZIP into the root of the repository (the folder containing
   `_config.yml`). It adds the files listed below; it does not replace the layout.
3. Add this line **once** to the site's shared HTML head, after the other
   stylesheets (usually `_includes/head.html` or `_layouts/default.html`):

   ```liquid
   {% include hr-journey-headers.html %}
   ```

   If the site already loads the shared v0.9.2 `hr-appearance.html` include on
   every page, you can instead append the line above to that include. Choose
   one location, not both. Keep the existing appearance include and its files.
4. Run the usual Jekyll build locally or preview the GitHub Pages deployment.
   Check the homepage, all journey entry pages, subpages, mobile navigation,
   and both appearance modes. Commit the added files and modified include.

### Files added

- `assets/hr-journey/headers.css` — all header palettes, typography, responsive artwork and menu layering.
- `assets/hr-journey/headers.js` — applies the header style to recognizable existing page headings; retains original title, metadata, links and markup.
- `_includes/hr-journey-headers.html` — loads the shared assets with Jekyll-relative URLs.
- `_includes/hr-journey-header.html` — optional explicitly placed header component.
- This installation guide.

### Journey identities

| Journey | Color | Motif | `hr_journey` |
|---|---|---|---|
| Homepage | Deep wine on blush | Concentric rings | home |
| Bible Study | Deep violet on lavender | Quiet rings | bible |
| Network+ | Cobalt on ice blue | Connected grid | network |
| Network labs | Same blue palette | Diagonal circuits | network-lab |
| Security+ | Forest green on mint | Geometric mesh | security |
| Security labs | Same green palette | Layered digital lines | security-lab |
| Wellness | Wine on soft rose | Gentle curves | wellness |
| Fitness Studio | Wine on soft rose | Dynamic waves | fitness |
| Nutrition | Olive on cream and sage | Botanical shapes | nutrition |
| Trading | Bronze on champagne | Market grid | trading |
| Technology Portfolio | Slate blue on silver | Structured grid | technology |
| Career & Education | Plum on lilac | Fine diagonal pattern | career |

Bible Study v0.9.2 is intentionally left unchanged. Standard Jekyll page headers,
a single recognizable custom hero containing an H1, and the standard Minima home
heading are automatically enhanced. Known route families choose a palette;
unknown routes receive the default brand palette if a supported heading is found.
The system will not guess between ambiguous headers or touch the global site
navigation, and it does not invent titles. All geometry is local CSS, with no
remote image dependencies. Existing photo artwork in a page's markup is not removed.
If a page uses an essential background image, opt it out or adapt its exact markup
before applying a new background to that hero.

### Customize any specific page

Optional YAML front matter:

```yaml
hr_journey: network-lab
hr_header_label: Herbal Rancher / Network Technology
hr_header_description: Practice, review and strengthen your networking skills.
```

Use `hr_journey` to select the exact style even when the path is not recognizable.
A known route family takes precedence over the older, broader `hr_theme` setting
unless `hr_journey` is explicitly set. The label and description are used only if
the page does not already supply its own.

For a custom layout, add `data-hr-journey-header` to the *existing* page heading
container (which must contain the H1). Optionally set its `data-hr-journey` attribute
to one of the names above. To leave a particular heading unchanged, add
`data-hr-journey-skip` to that header or its containing page section.

Alternatively, replace the existing header (do not add a duplicate H1) with:

```liquid
{% include hr-journey-header.html journey="network" title="Network+ Certification Study Center" label="Herbal Rancher / Network Technology" description="Study, practice and master essential networking concepts." %}
```

The explicit component gets the styling even with JavaScript disabled if the
shared CSS is loaded. Auto-enhancement needs JavaScript; without it, the original
page headings remain available.

### Light and dark modes

The signature headers stay softly tinted with dark lettering in both modes,
just as the Bible Study v0.9.2 header does. The shared appearance controls
remain responsible for the surrounding page. Install or retain the v0.9.2
appearance include site-wide if you want the cross-page theme selector.
No new preference key, account, file-upload control, telemetry or study-data
operation is introduced by this header release.

### Scope and verification

The original Bible v0.9.2 and prior Wellness materials served as the design
references. The full current website source was not available, so this package
does not claim that every bespoke page layout has been inspected or integrated.
Generic and explicitly marked headers were tested in a local browser. If any
page has an unusual or conflicting hero, the exact current website source is
needed to safely tailor the selectors and guarantee all-page coverage.
