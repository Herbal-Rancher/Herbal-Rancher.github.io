# Herbal Rancher Content & Resource Standards

Platform v1.6 · Editorial and release checklist (source only)

## One Resource, One Canonical Location

- Keep existing permalinks stable. Update titles in their original front matter, not in generated search or dashboard catalogs.
- Match numbered assessment titles to the authored lesson number exactly (e.g. `04.0`, not `0004.0`). The catalog generator rejects a numeric mismatch rather than guessing the correct lesson.
- Use concise Title Case, clear learning outcomes, and a meaningful resource type. Use an explicit `hr_resource_type` override only where the classification is known: Assessment, Discussion, Lab, Video, Study Diagram, Scripture Study, Exam Prep, Guided Path, or Resource.
- Keep search metadata public and limited to titles, descriptions, topic keywords, canonical URLs, journey, and type. No personal goals, health results, trades, Scripture notes, answer history or private administration metadata.
- Regenerate the learning paths, directory and dashboard catalogs in order after a content update.

## Content & Evidence Checklist

For new or revised materials, include the following as appropriate, not redundant decorative headings:

1. **Learning Outcome:** What should the learner be able to explain or do?
2. **Prerequisites:** What foundational knowledge or setup is required?
3. **Learn & Practice:** Clear explanation, worked example or practice activity, and accessible alternatives.
4. **Reflect & Improve:** Evidence or self-check and a recommended next step.
5. **Sources:** Name author/organization, document or edition, link, publication date if known, and date actually reviewed. Distinguish official documentation, authored learning notes, interpretation, practice scenarios and independent research. Never invent a source, testing result, date or endorsement. Check currency for current claims.
6. **Availability:** Confirm referenced PDFs, images, download links and videos actually exist. Record missing material for follow-up, not a fabricated replacement or an unverified external reference.
7. **Accessibility:** Use descriptive link text, readable contrast, keyboard focus, visible hover and visited states, captions/transcripts where available, meaningful alt text, and proper heading order.
8. **Privacy & Rights:** Confirm permission to publish, avoid personal/sensitive data, distinguish permissions and attribution from endorsement, and keep private records outside the public Git repository.

## Acceptance

Review shared pages and standalone apps in both themes, high-contrast and enlarged-text settings, keyboard-only, narrow screens and 200% zoom. Build Jekyll and run the built-site audit. Verify every modified route and resource, test external sources individually where relevant, and record pass/fail and unresolved findings. A passing source audit or a numerical color-pair test is not a rendered-site accessibility certification.
