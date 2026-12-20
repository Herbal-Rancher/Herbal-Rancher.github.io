# Bible v0.2 installation
Extract into repository root. Replaces Bible/index.markdown and Bible/center.markdown; the latter is a compatibility link. Existing local notes use the same storage key.

## Remove previous personal work from public site
Before publishing, move `_posts/bible/` and `assets/images/bible/` to a private backup OUTSIDE the repository. Do not simply hide links. Check other pages for links to old studies, rebuild and verify old URLs no longer resolve. If the repository is public, prior Git history may still contain these files; removing them from the current tree does not erase history. No automatic deletion is performed.

## Visual standard
Use diverse skin tones, ages, cultures and families in new imagery; distinguish historically informed biblical scenes from contemporary reflection. No bundled personal images or new artwork in this release. Local image selection remains available.

## Test
Run bundle exec jekyll serve and visit /bible-study/. Check tiles, chapter selection, collapsible panels, selected phrase marking log, local save, export/import and mobile layout. Marking is a text log, not persistent inline highlighting.
