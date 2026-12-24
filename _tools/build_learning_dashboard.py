#!/usr/bin/env python3
"""Generate a static, public-only route catalog for My Learning; no user data."""
from pathlib import Path
import argparse,json,re,yaml
from build_discovery import collect
ROUTE=re.compile(r"^/[A-Za-z0-9_./~-]+/?$")
def generate(root,check=False):
    resources=collect(root)
    directory=yaml.safe_load((root/"_data/hr_resources.yml").read_text(encoding="utf-8"))
    if resources!=directory:raise ValueError("Resource directory is stale. Run build_discovery.py first.")
    groups=yaml.safe_load((root/"_data/hr_discovery_groups.yml").read_text(encoding="utf-8"))
    families={g["id"]:g["label"] for g in groups}
    paths=yaml.safe_load((root/"_data/hr_learning_paths.yml").read_text(encoding="utf-8"))
    path_routes={"/learning-paths/"+p["id"]+"/":p["id"] for p in paths}
    out=[]
    for row in resources:
        url=row["url"]
        if not ROUTE.fullmatch(url) or "//" in url or ".." in url or row["family"] not in families:
            raise ValueError("Unexpected catalog route or category: "+url)
        out.append({k:row[k] for k in ("url","title","family","keywords")}|({"pathId":path_routes[url]} if url in path_routes else {}))
    if not set(path_routes)<=set(r["url"] for r in out):raise ValueError("One or more learning paths are absent from public directory.")
    obj={"schema":1,"families":families,"resources":out}
    source="/* Generated public resource metadata. No user records. */\nwindow.HR_PUBLIC_LEARNING_CATALOG = "+json.dumps(obj,ensure_ascii=True,separators=(",",":"))+";\n"
    dest=root/"assets/hr-learning/catalog.js"
    if check:
        if not dest.exists() or dest.read_text(encoding="utf-8")!=source:raise ValueError("My Learning catalog is stale.")
    else:dest.write_text(source,encoding="utf-8")
    print(f"My Learning catalog: {len(out)} public resources, {len(path_routes)} paths.")
    return obj
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--repo",type=Path,default=Path.cwd());p.add_argument("--check",action="store_true");a=p.parse_args()
    try:generate(a.repo.resolve(),a.check)
    except (OSError,ValueError) as e:p.error(str(e))
if __name__=="__main__":main()
