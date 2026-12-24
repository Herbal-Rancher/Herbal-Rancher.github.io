#!/usr/bin/env python3
"""Read-only Herbal Rancher release audit. Reports paths and findings, never secret values."""
import argparse
import collections
import html
from html.parser import HTMLParser
import json
from pathlib import Path, PurePosixPath
import posixpath
import re
import sys
from urllib.parse import urlsplit, unquote

PRIVATE = {"ai-production-log.csv", "authorship-register.csv", "license-register.csv",
           "master-roadmap.md", "product-review-template.md", "threat-model.md"}
PRIVATE_DIR = {"admin-template", "private-admin", "admin", "private-records"}
SKIP = {".git", ".jekyll-cache", ".sass-cache", "vendor", "node_modules", "_site", "__pycache__"}
SECRET = re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{30,}|\bgithub_pat_[A-Za-z0-9_]{40,}|\bAKIA[A-Z0-9]{16}\b|\bsk-(?:proj-)?[A-Za-z0-9_-]{30,}")
FRONT = re.compile(r"\A\ufeff?---\s*\n(.*?)\n---\s*(?:\n|$)", re.S)
LITERAL = re.compile(r"""\{\{\s*['"](/[^'"]*)['"]\s*\|\s*(?:relative_url|absolute_url)\s*\}\}|(?:href|src|poster)\s*=\s*['"](/[^'"{}\s]+)['"]|\]\((/[^\s){}]+)\)""", re.I)

def items(root):
    for p in sorted(root.rglob("*")):
        if p.is_symlink() or not p.is_file(): continue
        rel=p.relative_to(root)
        if any(x in SKIP for x in rel.parts): continue
        yield p, rel.as_posix()

def read(p):
    return p.read_text(encoding="utf-8", errors="replace")

def private_path(rel):
    parts=PurePosixPath(rel.lower()).parts
    return (parts[-1] in PRIVATE or any(p in PRIVATE_DIR for p in parts[:-1])
            or parts[-1] == ".env" or parts[-1].startswith(".env.")
            or PurePosixPath(rel).suffix.lower() in {".pem",".p12",".pfx",".key"})

def normalized(path):
    return "/" + posixpath.normpath("/" + path.lstrip("/")).lstrip("/")

def source_aliases(rel, front):
    permalink=front.get("permalink") if front else None
    if isinstance(permalink,str) and ":" not in permalink:
        path=normalized(permalink)
        if permalink.endswith("/"): return {path.rstrip("/")+"/", path.rstrip("/")+"/index.html"}
        return {path}
    if rel.startswith("_posts/"): return set()
    p="/"+rel
    if front and p.endswith((".md",".markdown")): p=str(PurePosixPath(p).with_suffix(".html"))
    return {p,p[:-len("index.html")]} if p.endswith("/index.html") else {p}

def target_exists(routes, path):
    if path.endswith("/"): return path in routes or path+"index.html" in routes
    return path in routes or path+"/" in routes or path+"/index.html" in routes

class Audit:
    def __init__(self):
        self.findings=[]
        self.hosts=collections.defaultdict(set)
    def add(self, severity, code, source, detail):
        entry={"severity":severity,"code":code,"source":source,"detail":detail}
        if entry not in self.findings: self.findings.append(entry)
    def inspect_private(self,p,rel):
        if private_path(rel):
            self.add("error","PRIVATE_PATH",rel,"Remove from public repository/build; keep authorized private copy.")
        if rel.lower()=="readme.md" and "Private Herbal Rancher Administration" in read(p)[:1000]:
            self.add("error","PRIVATE_README",rel,"Move administration README outside the public repository.")
        if p.suffix.lower() in {".html",".md",".markdown",".js",".json",".yml",".yaml",".csv",".txt",".css"}:
            if SECRET.search(read(p)):
                self.add("warning","POSSIBLE_SECRET",rel,"Review possible credential/key pattern; value intentionally omitted.")
    def sources(self,root):
        try: import yaml
        except ImportError: raise SystemExit("Source mode requires PyYAML: python -m pip install PyYAML. Built-site mode needs only Python.")
        class UniqueLoader(yaml.SafeLoader):
            pass
        def mapping(loader,node,deep=False):
            pairs=loader.construct_pairs(node,deep=deep)
            result={}
            for key,value in pairs:
                if key in result: raise ValueError("Duplicate YAML key: "+str(key))
                result[key]=value
            return result
        UniqueLoader.add_constructor(yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG,mapping)
        def parse(s,rel):
            try: return yaml.load(s,Loader=UniqueLoader)
            except Exception as exc:
                self.add("error","YAML",rel,str(exc).splitlines()[0])
                # Best-effort inventory, but keep the error.
                try:return yaml.safe_load(s)
                except Exception:return None
        config=root/"_config.yml"
        if not config.is_file(): self.add("error","CONFIG","_config.yml","Missing Jekyll config.");return
        cfg=parse(read(config),"_config.yml") or {}
        if not (root/"Gemfile").is_file(): self.add("warning","GEMFILE","Gemfile","Missing from snapshot; use the actual repository's Gemfile.")
        excludes=cfg.get("exclude") or []
        def excluded(rel):
            return any(rel==x or rel.startswith(str(x).rstrip("/")+"/") for x in excludes)
        routes=collections.defaultdict(set)
        source={}
        metadata={}
        for p,rel in items(root):
            # Do not flag audit scripts' own test patterns, no social or personal values in reports.
            if rel.startswith("_tools/"):continue
            self.inspect_private(p,rel)
            if excluded(rel):continue
            if rel.startswith(("_includes/","_layouts/","_data/")):
                if p.suffix in {".html",".md",".markdown"}:source[rel]=read(p)
                continue
            if rel.startswith("_") and not rel.startswith("_posts/"):continue
            front=None
            if p.suffix.lower() in {".html",".md",".markdown"}:
                s=read(p);source[rel]=s
                match=FRONT.match(s)
                if match: front=parse(match.group(1),rel) or {};metadata[rel]=front
            for alias in source_aliases(rel,front): routes[alias].add(rel)
        for path,owners in routes.items():
            if len(owners)>1 and not path.endswith("/index.html"):
                self.add("error","DUPLICATE_ROUTE",path,", ".join(sorted(owners)))
        nav=root/"_data"/"hr_navigation.yml"
        if not nav.is_file():
            self.add("error","NAV_DATA","_data/hr_navigation.yml","Shared desktop/mobile navigation list missing.")
        else:
            data=parse(read(nav),"_data/hr_navigation.yml") or []
            families=set()
            if not isinstance(data,list):self.add("error","NAV_DATA","_data/hr_navigation.yml","Expected a list.")
            else:
                for entry in data:
                    if not isinstance(entry,dict) or not all(isinstance(entry.get(k),str) and entry[k] for k in ("family","label","url")):
                        self.add("error","NAV_DATA","_data/hr_navigation.yml","Invalid journey entry.");continue
                    if entry["family"] in families:self.add("error","NAV_DATA","_data/hr_navigation.yml","Duplicate family "+entry["family"])
                    families.add(entry["family"])
                    if not target_exists(routes,entry["url"]):self.add("error","NAV_TARGET","_data/hr_navigation.yml",entry["url"])
        for rel,s in source.items():
            for match in LITERAL.finditer(s):
                link=next(x for x in match.groups() if x is not None)
                if link.startswith("//"):continue
                try:path=unquote(urlsplit(html.unescape(link)).path)
                except ValueError:continue
                if path and not target_exists(routes,path) and not (path.startswith("/assets/") and (root/path.lstrip("/")).is_dir()):
                    self.add("warning","SOURCE_LINK",rel,path)
        for rel,front in metadata.items():
            for key,value in front.items():
                if isinstance(value,str) and value.startswith("/assets/") and not target_exists(routes,value):
                    self.add("warning","FRONT_ASSET",rel,key+": "+value)
        # Distinct warning: source scan doesn't resolve arbitrary Liquid or generated post URLs.
        self.add("info","SOURCE_SCOPE","_config.yml","Literal root-relative links only; verify unresolved references in built-site mode.")
        self.counts={"route_aliases":len(routes),"source_pages_and_templates":len(source)}
    def built(self,root,baseurl):
        pages={}
        files={}
        for p,rel in items(root):
            self.inspect_private(p,rel)
            path="/"+rel
            files[path]=p
            if path.endswith("/index.html"): files[path[:-len("index.html")]]=p
            if p.suffix.lower()==".html":
                parser=Page()
                parser.feed(read(p));pages[p]=parser
                for ident,n in parser.ids.items():
                    if n>1:self.add("warning","DUPLICATE_ID",rel,ident)
        for p,page in pages.items():
            rel=p.relative_to(root).as_posix()
            source_url="/"+rel
            if source_url.endswith("/index.html"):source_url=source_url[:-len("index.html")]
            for tag,attr,value in page.links:
                if "{{" in value or "{%" in value:self.add("error","UNRENDERED_LIQUID",rel,tag+" "+attr);continue
                try: u=urlsplit(value)
                except ValueError:self.add("warning","INVALID_URL",rel,tag+" "+attr);continue
                if u.scheme or u.netloc:
                    if (u.scheme in {"http","https"} or u.netloc) and tag in {"script","iframe","img","link","video","audio","source"}:
                        self.hosts[tag].add(u.hostname or "(unknown)")
                    continue
                # Empty href is not necessarily an error, and JS widgets commonly use #.
                path=unquote(u.path)
                if not path: dest=source_url
                elif path.startswith("/"):
                    if baseurl and path.startswith(baseurl+"/"):path=path[len(baseurl):]
                    dest=path
                else:dest=posixpath.join(posixpath.dirname(source_url) if not source_url.endswith("/") else source_url,path)
                trail=dest.endswith("/")
                dest=normalized(dest)
                if trail and not dest.endswith("/"):dest+="/"
                target=files.get(dest) or files.get(dest.rstrip("/")+"/index.html")
                if not target:
                    self.add("error","BROKEN_BUILT_LINK",rel,dest);continue
                if u.fragment and target in pages:
                    frag=unquote(u.fragment)
                    if frag not in pages[target].ids:
                        self.add("warning","FRAGMENT_REVIEW",rel,dest+"#"+frag+" (may be a JS route)")
        self.counts={"html_pages":len(pages),"file_aliases":len(files)}

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True);self.links=[];self.ids=collections.Counter()
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if a.get("id"):self.ids[a["id"]]+=1
        if tag=="a" and a.get("name") and a["name"]!=a.get("id"):self.ids[a["name"]]+=1
        attrs_to_check={"a":("href",),"link":("href",),"script":("src",),"iframe":("src",),
                        "img":("src",),"video":("src","poster"),"audio":("src",),"source":("src",),"track":("src",)}
        for attr in attrs_to_check.get(tag,()):
            if a.get(attr):self.links.append((tag,attr,a[attr]))

def main():
    p=argparse.ArgumentParser(description=__doc__)
    mode=p.add_mutually_exclusive_group(required=True)
    mode.add_argument("--source",type=Path)
    mode.add_argument("--built",type=Path)
    p.add_argument("--baseurl",default="")
    p.add_argument("--json",type=Path,help="Write report outside the public repository.")
    a=p.parse_args()
    root=(a.source or a.built).resolve()
    if not root.is_dir():p.error("Audit directory not found.")
    audit=Audit()
    if a.source:audit.sources(root)
    else:audit.built(root,a.baseurl.rstrip("/"))
    findings=sorted(audit.findings,key=lambda f:({"error":0,"warning":1,"info":2}[f["severity"]],f["code"],f["source"],f["detail"]))
    summary=dict(collections.Counter(f["severity"] for f in findings))
    result={"mode":"source" if a.source else "built","counts":getattr(audit,"counts",{}),"summary":summary,"external_resource_hosts":{k:sorted(v) for k,v in audit.hosts.items()},"findings":findings}
    print(json.dumps({k:v for k,v in result.items() if k!="findings"},indent=2))
    for f in findings: print("{severity:7} {code:21} {source} — {detail}".format(**f))
    if a.json:a.json.write_text(json.dumps(result,indent=2)+"\n",encoding="utf-8")
    return 1 if summary.get("error") else 0

if __name__=="__main__":sys.exit(main())
