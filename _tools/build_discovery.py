#!/usr/bin/env python3
"""Generate the public directory from allowlisted front matter and vetted featured links.

No file bodies, user records, hidden data, credentials or private admin folders are indexed.
Run after merging a journey update. Requires PyYAML.
"""
from pathlib import Path
import argparse, re, sys
import yaml

FRONT = re.compile(r"\A\ufeff?---\s*\n(.*?)\n---\s*(?:\n|$)", re.S)
PUBLIC_PREFIXES = {
    "/network-portfolio/": "network", "/security-portfolio/": "security",
    "/bible-study/": "bible", "/trading/": "trading", "/wellness/": "wellness", "/shop/": "shop",
}
PUBLIC_DIRS = ("network-portfolio", "security-portfolio", "Bible", "Trading", "wellness", "shop", "_posts")
SITE_DIRS = ("start-here", "explore", "accessibility", "site-help", "privacy", "intellectual-property", "About", "learning-paths")
ALLOWED_KINDS = {"assessments":"Assessment","labs":"Lab","videos":"Video","diagrams":"Study Diagram","bible":"Scripture Study","test-prep":"Exam Prep"}
RESOURCE_TYPES = ("Assessment", "Discussion", "Lab", "Video", "Study Diagram", "Scripture Study", "Exam Prep", "Guided Path", "Resource")
CONTENT_TYPES = {"assessment-milestone":"Assessment","assessment-summative":"Assessment","assessment-summarative":"Assessment",
                 "discussion":"Discussion","lab":"Lab","video":"Video","diagram":"Study Diagram","book-study":"Scripture Study","study-method":"Scripture Study"}
def resource_type(data, rel):
    explicit = data.get("hr_resource_type")
    if explicit is not None:
        if explicit not in RESOURCE_TYPES:
            raise ValueError(f"Invalid hr_resource_type in {rel}: {explicit}")
        return explicit
    if data.get("hr_path_id"): return "Guided Path"
    if rel.parts[0] == "_posts" and rel.parts[1] == "test-prep": return "Exam Prep"
    return CONTENT_TYPES.get(str(data.get("content_type", "")).lower(), ALLOWED_KINDS.get(rel.parts[1],"Resource") if rel.parts[0]=="_posts" else "Resource")
def check_assessment_title(data, title, rel):
    # Do not infer a new lesson number: compare the authored display title with its own metadata.
    if rel.parts[:2] != ("_posts","assessments"): return
    lesson = str(data.get("lesson", ""))
    prefix = re.match(r"^(\d+\.\d+)\b", title)
    if prefix and re.fullmatch(r"\d+\.\d+", lesson) and prefix[1] != lesson:
        raise ValueError(f"Assessment title prefix {prefix[1]} does not match lesson {lesson}: {rel}")


def clean(v):
    return " ".join(str(v or "").split())[:240]

def family(url):
    if url == "/test-readiness-lab/" or "/sf-1041-" in url:
        return "career"
    if url.startswith("/network-portfolio/bible/"):
        return "bible"
    return next((fam for prefix,fam in PUBLIC_PREFIXES.items() if url.startswith(prefix)),None)

def valid_url(url):
    return isinstance(url,str) and url.startswith("/") and not url.startswith("//") and "?" not in url and "#" not in url and not any(x in url for x in ("..","\\",":","\n","\r"))

def collect(root):
    root=root.resolve()
    seen={}
    candidates=[]
    # Only these directory names, never the arbitrary working tree.
    for dirname in PUBLIC_DIRS+SITE_DIRS:
        directory=root/dirname
        if not directory.is_dir() or directory.is_symlink(): continue
        for path in sorted(directory.rglob("*")):
            if path.is_symlink() or not path.is_file() or path.suffix.lower() not in {".md",".markdown",".html"}:continue
            if not path.resolve().is_relative_to(directory.resolve()):continue
            rel=path.relative_to(root)
            if any(p.startswith(".") or p in {"private","private-admin","admin-template","admin","_site","vendor"} for p in rel.parts):continue
            # Only index explicit, published page URLs. Never derive a route from a filename.
            match=FRONT.match(path.read_text(encoding="utf-8",errors="replace"))
            if not match:continue
            data=yaml.safe_load(match.group(1))
            if not isinstance(data,dict) or data.get("published") is False or data.get("search_exclude") is True or data.get("layout") is None:continue
            url=data.get("permalink")
            if not valid_url(url):continue
            if url in seen:raise ValueError("Duplicate catalog route: "+url)
            seen[url]=rel.as_posix()
            fam=family(url)
            if url.startswith("/learning-paths/") and data.get("hr_path_id") and data.get("hr_journey") in {"network","security","career","bible","trading","wellness","shop"}:
                fam=data["hr_journey"]
            title=clean(data.get("hr_header_title") or data.get("title"))
            if not fam or not title or rel.parts[:3]==("_posts","bible","old") or url=="/bible-study/center/":continue
            check_assessment_title(data, title, rel)
            kind=resource_type(data, rel)
            keys=[]
            for key in ("tags","topics","keywords","lab_title","category_display","subcategory_display"):
                value=data.get(key,[])
                if isinstance(value,list):keys.extend(clean(x) for x in value if isinstance(x,(str,int)))
                elif isinstance(value,(str,int)):keys.append(clean(value))
            # No page body, excerpts, arbitrary frontmatter or personal data.
            desc=clean(data.get("hr_header_description"))
            if not desc:
                desc=kind if kind!="Resource" else ""
            candidates.append(dict(family=fam,title=title,url=url,description=desc,resource_type=kind,keywords=" ".join(keys)[:1200]))
    featured=yaml.safe_load((root/"_data/hr_featured_resources.yml").read_text(encoding="utf-8"))
    groups={x["id"] for x in yaml.safe_load((root/"_data/hr_discovery_groups.yml").read_text(encoding="utf-8"))}
    result=[]
    urls=set()
    kinds={e["url"]:e["resource_type"] for e in candidates}
    for entry in featured:
        url=entry.get("url")
        if not valid_url(url) or url not in seen:raise ValueError("Featured route missing or invalid: "+str(url))
        if entry.get("family") not in groups or url in urls:raise ValueError("Invalid/duplicate featured entry: "+url)
        urls.add(url)
        kind=entry.get("resource_type",kinds.get(url,"Resource"))
        if kind not in RESOURCE_TYPES:raise ValueError("Invalid featured resource type: "+url)
        result.append({k:clean(entry.get(k)) for k in ("family","title","url","description","keywords")} | {"resource_type":kind})
    for entry in sorted(candidates,key=lambda e:(e["family"],e["title"].casefold(),e["url"])):
        if entry["url"] not in urls:
            urls.add(entry["url"]);result.append(entry)
    return result

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--repo",type=Path,default=Path.cwd())
    p.add_argument("--check",action="store_true",help="Check generated data is current without writing.")
    a=p.parse_args();root=a.repo.resolve()
    entries=collect(root)
    output=root/"_data/hr_resources.yml"
    serialized="# Generated by _tools/build_discovery.py; edit hr_featured_resources.yml for featured items.\n"+yaml.safe_dump(entries,allow_unicode=True,sort_keys=False,width=120)
    if a.check:
        if not output.exists() or output.read_text(encoding="utf-8")!=serialized:
            print("Catalog is stale. Run build_discovery.py.");return 1
    else:output.write_text(serialized,encoding="utf-8")
    print(f"Public directory: {len(entries)} resources, no page bodies indexed.")
    return 0
if __name__=="__main__":sys.exit(main())
