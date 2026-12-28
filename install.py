from pathlib import Path
import argparse,re,tempfile,shutil
p=argparse.ArgumentParser(description="Install Herbal Rancher v1.8.4. Preview by default.")
p.add_argument('repo',type=Path)
p.add_argument('--apply',action='store_true')
args=p.parse_args()
root=args.repo.resolve()
src=Path(__file__).resolve().parent/'files'
cfg=root/'_config.yml'
files=['network-portfolio/index.markdown','_includes/hr-network-work.html']
if not cfg.is_file() or not (root/files[0]).is_file() or not (root/'_includes/hr-guided-learning-link.html').is_file():
 raise SystemExit('Select the existing Herbal Rancher repository root with guided learning installed.')
data=cfg.read_bytes()
pat=rb"""(?m)^(hr_platform_version:[ \t]*)(["']?)([0-9]+\.[0-9]+(?:\.[0-9]+)?)\2([ \t]*(?:#[^\r\n]*)?\r?)$"""
hits=list(re.finditer(pat,data))
if len(hits)!=1:raise SystemExit('Expected one hr_platform_version setting. Check _config.yml before installing.')
v=hits[0][3].decode()
if tuple(map(int,v.split('.')))>(1,8,4):raise SystemExit('A newer platform version is installed. No changes made.')
print('Platform',v,'-> 1.8.4')
changes={cfg:re.sub(pat,lambda m:m[1]+b'"1.8.4"'+m[4],data)}
changes.update({root/f:(src/f).read_bytes() for f in files})
changes={f:d for f,d in changes.items() if not f.exists() or f.read_bytes()!=d}
for f in changes:print(f.relative_to(root))
if not changes:print('Already up to date.');raise SystemExit(0)
if not args.apply:print('Preview only. Add --apply to install.');raise SystemExit(0)
backup=Path(tempfile.mkdtemp(prefix='Herbal-Rancher-184-'))
print('Backup:',backup)
for f in changes:
 if f.exists():
  b=backup/f.relative_to(root)
  b.parent.mkdir(parents=True,exist_ok=True)
  shutil.copy2(f,b)
for f,d in changes.items():f.write_bytes(d)
print('Installed. Restart Jekyll to reload the platform version.')
