#!/usr/bin/env python3
"""Safe Fitness-only overlay. Python 3.8+. Check by default; --apply writes."""
import argparse, json, hashlib, shutil, sys, tempfile, datetime
from pathlib import Path

HERE=Path(__file__).resolve().parent
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--repo',type=Path,default=Path.cwd(),help='Herbal Rancher Git repository root')
p.add_argument('--apply',action='store_true',help='Write after successful preflight; otherwise dry run')
args=p.parse_args()
repo=args.repo.resolve()
page=repo/'wellness/fitness/index.html'
if not (repo/'_config.yml').is_file() or not page.is_file():
    sys.exit('STOP: choose the Herbal Rancher root containing _config.yml and wellness/fitness/index.html.')
def read(path):return path.read_text(encoding='utf-8-sig')
def normalized_hash(path):return hashlib.sha256(read(path).encode()).hexdigest()
manifest=json.loads(read(HERE/'_data/hr_releases/fitness.json'))
# Guard the known canvas API because the new enhanced coach renderer is based on it.
walker=repo/'assets/js/wellness-walk.js'
main=repo/'assets/js/wellness.js'
if not walker.is_file() or not main.is_file():
    sys.exit('STOP: existing Fitness Studio v0.12 assets not found. No files changed.')
if normalized_hash(walker)!=manifest['compatible_walker_sha256']:
    sys.exit('STOP: the original coach renderer differs from the tested v0.12 baseline. Request a merge against your current Fitness Studio files; no files changed.')
if 'function coachChoices()' not in read(main) or "const options=$('instructor').children" not in read(main):
    sys.exit('STOP: incompatible instructor selector. No files changed.')
old=read(page)
new=old
marker='<!-- HR FITNESS v0.13: video library -->'
panel=read(HERE/'video-panel.html').strip()
ops=[
 ('{% include wellness-nav.html %}', '{% include wellness-nav.html %}\n<link rel="stylesheet" href="{{ \'/assets/hr-fitness-v013/studio.css\' | relative_url }}">'),
 ('<option>Leilani</option></select>', '<option>Leilani</option><option>Amina</option><option>Nia</option><option>Maya</option></select>'),
 ('<summary>Follow-Along Videos &amp; YouTube</summary>', '<summary>Follow-Along Videos &amp; YouTube</summary>\n '+marker+'\n '+panel),
 ('<script defer src="{{ \'/assets/js/wellness-walk.js\' | relative_url }}"></script>', '<script defer src="{{ \'/assets/js/wellness-walk.js\' | relative_url }}"></script>\n<script defer src="{{ \'/assets/hr-fitness-v013/wellness-walk.js\' | relative_url }}"></script>'),
 ('?v=012"></script>', '?v=012"></script>\n<script defer src="{{ \'/assets/hr-fitness-v013/video-library.js\' | relative_url }}"></script>'),
]
if marker in old:
    if not all(replacement in old for _,replacement in ops):
        sys.exit('STOP: partial or customized Fitness v0.13 markup detected; request a merge. No files changed.')
else:
    for anchor,replacement in ops:
        if new.count(anchor)!=1:sys.exit('STOP: Fitness page differs at expected anchor: '+anchor+'\nNo files changed.')
        # Reject partial installation before appending.
        if replacement in old:sys.exit('STOP: partial prior installation; no files changed.')
        new=new.replace(anchor,replacement,1)
sources=[x for x in (HERE/'assets/hr-fitness-v013').iterdir() if x.is_file()]
sources.append(HERE/'_data/hr_releases/fitness.json')
for source in sources:
    target=repo/source.relative_to(HERE)
    if target.exists() and (not target.is_file() or target.read_bytes()!=source.read_bytes()):
        sys.exit('STOP: existing file differs: '+str(target.relative_to(repo))+'\nNo files changed.')
changes=[x for x in sources if not (repo/x.relative_to(HERE)).exists()]
if new!=old:print('PATCH wellness/fitness/index.html (only five targeted insertions)')
for source in changes: print('ADD  '+str(source.relative_to(HERE)).replace('\\','/'))
print('Preserve all other files; no commits or pushes.')
if not args.apply:
    print('Preflight successful. Run again with --apply to install.');sys.exit(0)
if not changes and new==old: print('Already installed; nothing changed.');sys.exit(0)
# Backup outside the repository; roll back if any write fails.
backup=Path(tempfile.mkdtemp(prefix=repo.name+'-fitness-v013-backup-',dir=repo.parent))
backup_page=backup/'wellness/fitness/index.html'
backup_page.parent.mkdir(parents=True);shutil.copy2(page,backup_page)
created=[]
try:
    for source in changes:
        target=repo/source.relative_to(HERE);target.parent.mkdir(parents=True,exist_ok=True)
        created.append(target);shutil.copy2(source,target)
    if new!=old:
        # Preserve original newline convention, BOM if present.
        raw=page.read_bytes();newline='\r\n' if b'\r\n' in raw else '\n'
        enc='utf-8-sig' if raw.startswith(b'\xef\xbb\xbf') else 'utf-8'
        with open(page,'w',encoding=enc,newline=newline) as f:f.write(new)
except Exception:
    shutil.copy2(backup_page,page)
    for t in created:
        if t.is_file():t.unlink()
    raise
print('Fitness v0.13 installed. Original page backup: '+str(backup_page))
print('Review git status/diff, test locally, then commit when ready.')
