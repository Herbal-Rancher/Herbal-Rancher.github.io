# Herbal Rancher — Shared Appearance Integration

The v0.9.2 installation package automatically loads the shared appearance stylesheet and script for Bible Study and the Bible Study center link page. The selector stores a light/dark choice under one same-origin browser key: `hr-site-appearance-v1`. It never sends data.

## Apply the selector to the entire Jekyll website

The package installs these NEW files only, without replacing existing shared layouts:
- `_includes/hr-appearance.html`
- `assets/hr-appearance/theme.css`
- `assets/hr-appearance/theme.js`

After extracting the package into the existing repository, add the following line once to the shared head include or default layout (inside the HTML head, after the main stylesheet):

```liquid
{% include hr-appearance.html %}
```

Pages using that shared layout automatically receive the appearance selector and share the same browser preference. The script is safe if loaded twice by the Bible page and shared layout. This styles common Jekyll site chrome and generic cards, controls, and content. Bible Study has comprehensive local light/dark styling. Other bespoke sections (Wellness, Network+, Security+, etc.) may need their own color overrides if their styling hardcodes colors or uses specialized charts. Check them individually before publishing. This package does not include or replace those sections or the site's existing shared layout.

The common CSS gives a positioned site header an elevated layer so its dropdown can open over the Bible banner. The Bible workspace isolates its banner underneath. Existing header positioning is otherwise preserved. Test the actual site menu at mobile width after deploying.

Local theme preference is browser- and origin-specific; the standalone preview and hosted site do not share storage. No upload controls, accounts, or external dependencies were added.
