# Herbal Rancher Fitness Studio v0.13
**Independent release • January 2, 2027 • Fitness only**

## Important: do not unzip over your repository

This release is a patch, not a cumulative website. It adds a self-contained directory, a release manifest and five targeted insertions into the existing Fitness Studio page. The installer validates the known v0.12 coach renderer, existing instructor API, and page anchors before writing. It stops when a file differs rather than overwriting another release.

Requirements: Python 3.8+ (Windows: use `py -3`), existing Herbal Rancher Jekyll repo with Fitness Studio v0.12. The installer does not install dependencies or perform a Git commit/push. It needs write permission to the repository and its parent for a backup.

### Windows PowerShell (recommended)
1. Download and extract the ZIP **outside** the repository (for example, Downloads\Fitness-v0.13).
2. Open PowerShell in the extracted folder containing install-fitness.py. Replace the example path below with your repository's actual path.

```powershell
py -3 .\install-fitness.py --repo "C:\path\to\Herbal-Rancher.github.io"
```

3. The first command is a dry run. Read the proposed paths. If successful, install:

```powershell
py -3 .\install-fitness.py --repo "C:\path\to\Herbal-Rancher.github.io" --apply
```

If Python is available via `python` instead of `py -3`, substitute that command. On macOS/Linux use `python3 ./install-fitness.py --repo "/path/to/repo"` and append `--apply` to install.

4. In your repository, run `git status --short` and `git diff -- wellness/fitness/index.html`. Existing uncommitted unrelated changes should not be included in the fitness commit. Run `bundle exec jekyll serve`; inspect /wellness/fitness/ on desktop and mobile.
5. Confirm the nine coach choices, animation and Movement Library; select Cardio/Step/Rebound and low/medium/high, check a video link, and test existing favorites, timer, audio and built-in Studio videos. Save or export important records before any deployment.
6. Stage only the listed Fitness paths, not unrelated Network or Cybersecurity changes:

```powershell
git add -- wellness/fitness/index.html assets/hr-fitness-v013 _data/hr_releases/fitness.json
git diff --cached --stat
git commit -m "Fitness v0.13 - diverse coaches and cardio step rebound video library"
git push
```

Only commit when the staged diff contains the intended updates; if other work was already staged, review and separate it first. The script backs up the original page outside the repository on successful apply. A preflight failure is not a reason to force-copy files; request a merge of the current source.

## If Wellness Health v1.2.1 is not installed

Fitness v0.13 does not require the Health v1.2.1 update. The prior Health v1.2.1 package includes a copy of the older Fitness page to add the Core Foundations link. If applying that Health overlay later, do so before re-running this Fitness installer, or selectively merge its Core Foundations link. Re-run the default dry run and --apply to restore the Fitness v0.13 insertions on a compatible page. An already installed exact patch is a no-op; if the page or renderer was customized, the installer stops.

Network and Cybersecurity updates are not prerequisites. None of their files are included. No private lab data is included.

## What's new

- Nine selectable illustrated coaches (six existing plus Amina, Nia and Maya), expanded skin-tone/color palette, stronger visually varied builds. Existing choreography, pace, and audio cues remain the same. Original generated studio image shows fictional adults with a range of ages and athletic body shapes; it is not a recording or portrayal of video instructors.
- Ten curated publisher video links: Cardio, Step Aerobics, Rebound; low, medium, high movement/bounce and separate light, moderate, high effort filters. Reset filters, equipment notes, and clear count. Videos open on the original publisher site, not downloaded or copied. Existing Studio videos and music remain accessible below the new catalog.
- Approximate movement labels based on descriptions: no clinical evaluation of individual videos, actual impact, intensity, voice, or suitability. Rebound levels describe bounce/complexity, not floor impact. Media may contain ads or music. External video links do not automatically track calories. No new audio or motion video is generated.
- The generated team photograph is static. The existing canvas animation is still schematic, not a photoreal motion-capture instructor.

## Release management

Keep one production branch for GitHub Pages and use journey-specific feature branches, separate commits and release tags. Maintain each module's own release manifest in _data/hr_releases/ (the Fitness file is included now). A manifest describes the package, not proof that a different release has been installed. Before installing any future overlay: inspect its manifest, git status, and diffs; avoid blanket Replace All. For a new shared foundation update, keep module-owned pages/data/assets untouched unless separately reviewed and merged. Record actual installed versions only after the commit is tested. Never commit private health exports or credentials.

Suggested tags: foundation-v1.8.11, network-<actual-version>, cybersecurity-<actual-version>, wellness-health-v1.2.1, fitness-v0.13.0, bible-<actual-version>, trading-<actual-version>. Create a tag only if the corresponding release is actually installed. A release package is not the same as production's deployed version.

## Catalog sources (titles/description checked January 2, 2027)

- https://www.youtube.com/watch?v=out05p3_t5k
- https://www.youtube.com/watch?v=q7ytBN8eaiM
- https://www.youtube.com/watch?v=V9Xt3mZebTk
- https://www.youtube.com/watch?v=Un7zOjgo1Rg
- https://www.youtube.com/watch?v=1txsO6wWzIs
- https://www.youtube.com/watch?v=2FBL92VJqJM
- https://www.kathysmith.com/power-step-aerobics/
- https://www.youtube.com/watch?v=eOBXJZNa9zw
- https://www.youtube.com/watch?v=QunNg_SIopw
- https://www.youtube.com/watch?v=Ktd8jMDq7es

## Limitations

The release was developed against the saved December Fitness Studio v0.12 baseline, not the current GitHub production checkout, which is not synced into this workspace. The check mode deliberately stops on incompatible code. The standalone preview tests the new catalog and enhanced animated coach art; it does not contain the full timer, audio, favorites or existing videos. Full repository and on-device media testing is required before publish.
