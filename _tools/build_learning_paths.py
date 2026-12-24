#!/usr/bin/env python3
"""Generate public guided learning pages from vetted pathway metadata. Python + PyYAML."""
from pathlib import Path
import argparse,html,re,sys
import yaml
from build_discovery import FRONT,PUBLIC_DIRS,SITE_DIRS,valid_url
STAGES=("Explore","Learn","Practice","Evaluate","Reflect","Improve")
GROUPS={"network":"Network+","security":"Security+","career":"Test Readiness & Career","bible":"Bible Study","trading":"Trading Journey","wellness":"Wellness","shop":"Shop"}
SLUG=re.compile(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*\Z")
FIELDS=("id","family","title","level","summary","outcome","prerequisites","artifact","next_id","notice","keywords","steps")
STEP_FIELDS=("stage","title","activity","evidence","resource_label","resource_url")
def esc(value):return html.escape(str(value),quote=True)
def route(id):return "/learning-paths/"+id+"/"
def liq(url):
    if not valid_url(url) or "'" in url:raise ValueError("Unsafe pathway URL: "+str(url))
    return "{{ '"+url+"' | relative_url }}"
def link(url,label,classes=""):
    return '<a href="'+liq(url)+'"'+(' class="'+esc(classes)+'"' if classes else '')+'>'+esc(label)+'</a>'
def public_routes(root):
    routes=set()
    for dirname in PUBLIC_DIRS+SITE_DIRS:
        directory=root/dirname
        if not directory.is_dir() or directory.is_symlink():continue
        for path in sorted(directory.rglob("*")):
            if path.is_symlink() or not path.is_file() or path.suffix.lower() not in (".md",".markdown",".html"):continue
            if not path.resolve().is_relative_to(directory.resolve()):continue
            rel=path.relative_to(root)
            if any(p.startswith(".") or p in {"private","private-admin","admin-template","admin","_site","vendor"} for p in rel.parts):continue
            m=FRONT.match(path.read_text(encoding="utf-8",errors="replace"))
            if not m:continue
            d=yaml.safe_load(m.group(1))
            if isinstance(d,dict) and d.get("layout") is not None and d.get("published") is not False and valid_url(d.get("permalink")):
                routes.add(d["permalink"])
    return routes
def validate(paths,routes):
    if not isinstance(paths,list) or not paths:raise ValueError("Expected nonempty pathway list.")
    ids=set()
    for p in paths:
        if not isinstance(p,dict) or set(p)!=set(FIELDS):raise ValueError("Unexpected pathway schema")
        if not all(isinstance(p[k],str) for k in FIELDS if k!="steps"):raise ValueError("Pathway text fields must be strings")
        ident=p["id"]
        if not SLUG.fullmatch(ident) or ident in ids:raise ValueError("Invalid or duplicate pathway slug: "+ident)
        ids.add(ident)
        if p["family"] not in GROUPS or p["level"] not in ("Foundations","Applied"):raise ValueError("Invalid pathway family/level: "+ident)
        if not all(p[k].strip() for k in ("title","summary","outcome","prerequisites","artifact","keywords")):raise ValueError("Missing content: "+ident)
        if not isinstance(p["steps"],list) or len(p["steps"])!=6:raise ValueError("Exactly six steps required: "+ident)
        for expected,s in zip(STAGES,p["steps"]):
            if not isinstance(s,dict) or set(s)!=set(STEP_FIELDS) or not all(isinstance(s[k],str) and s[k].strip() for k in STEP_FIELDS):raise ValueError("Invalid step: "+ident)
            if s["stage"]!=expected:raise ValueError("Incorrect step order: "+ident)
            if s["resource_url"] not in routes:raise ValueError("Missing public destination: "+s["resource_url"]+" ("+ident+")")
            # Stage links are only verified public root-relative routes, never external or file-system paths.
            liq(s["resource_url"])
    for p in paths:
        if p["next_id"] and (p["next_id"] not in ids or p["next_id"]==p["id"]):raise ValueError("Invalid next pathway: "+p["id"])
    return paths
def front(d):
    return "---\n"+yaml.safe_dump(d,sort_keys=False,allow_unicode=True,width=120)+"---\n"
def card(p):
    return f'''<article class="hr-path-card" data-family="{esc(p["family"])}">
  <div class="hr-path-card-heading"><h3>{esc(p["title"])}</h3><span class="hr-path-level">{esc(p["level"])}</span></div>
  <p>{esc(p["summary"])}</p>
  <p class="hr-path-outcome"><strong>Learning Outcome:</strong> {esc(p["outcome"])}</p>
  {link(route(p["id"]),"Open Learning Path","hr-action")}
</article>'''
def home_link(label,anchor):
    return link("/",label,"hr-action hr-action-secondary").replace('| relative_url }}"','| relative_url }}#'+anchor+'"')
def hub(paths):
    groups=[]
    for fam,label in GROUPS.items():
        entries=[p for p in paths if p["family"]==fam]
        if not entries:continue
        groups.append(f'''<section class="hr-path-family" id="journey-{fam}" aria-labelledby="journey-title-{fam}"><h2 id="journey-title-{fam}">{esc(label)}</h2><div class="hr-path-grid">{"".join(card(p) for p in entries)}</div></section>''')
    nav="".join(f'<a href="#journey-{fam}">{esc(label)}</a>' for fam,label in GROUPS.items() if any(p["family"]==fam for p in paths))
    return front(dict(layout="page",title="Guided Learning Paths",permalink="/learning-paths/",hr_journey="home",hr_header_description="Choose a learning goal and use the six-step Herbal Rancher Learning Cycle."))+f'''<!-- Generated by _tools/build_learning_paths.py. Edit _data/hr_learning_paths.yml. -->
<div class="hr-reader hr-learning-hub">
  <section class="hr-path-intro">
    <h2>Learn with a Clear Purpose</h2>
    <p>Choose one of {len(paths)} paths. Each guides you from an initial question to practice, evaluation and a next step using available Herbal Rancher learning resources.</p>
    <p>Foundations paths are designed as introductions; Applied paths build on introductory knowledge. Work at your own pace and repeat any step.</p>
    <nav class="hr-directory-jumps" aria-label="Jump to Journey">{nav}</nav>
  </section>
  {''.join(groups)}
  {{% include hr-learning-cycle.html %}}
  <section class="hr-next"><h2>Prefer to Browse?</h2><p>You can explore public resources without following a pathway.</p>{home_link("Search Learning Resources","search")} {home_link("Choose Your Journey","journeys")}</section>
</div>
'''
def detail(p,byid):
    ident=p["id"]
    stages=[]
    for index,s in enumerate(p["steps"],1):
        stage=s["stage"].lower()
        stages.append(f'''<li class="hr-path-step" id="step-{stage}" data-hr-stage="{stage}">
  <div class="hr-path-step-heading"><h3><span class="hr-path-stage">{esc(s["stage"])}</span> {esc(s["title"])}</h3></div>
  <p data-hr-stage-activity>{esc(s["activity"])}</p>
  <p class="hr-path-evidence"><strong>Demonstrate Your Learning:</strong> <span data-hr-stage-evidence>{esc(s["evidence"])}</span></p>
  {link(s["resource_url"],s["resource_label"],"hr-path-resource")}
  <div class="hr-path-check" data-hr-check-control hidden><label for="hr-check-{stage}"><input id="hr-check-{stage}" type="checkbox" data-hr-check="{stage}"> Mark {esc(s["stage"])} Complete</label></div>
</li>''')
    next_link=link(route(p["next_id"]),byid[p["next_id"]]["title"],"hr-action hr-action-secondary") if p["next_id"] else ""
    notice=f'<p class="hr-path-notice">{esc(p["notice"])}</p>' if p["notice"] else ""
    return front(dict(layout="page",title=p["title"],permalink=route(ident),hr_journey=p["family"],hr_path_id=ident,hr_header_description=p["summary"],keywords=p["keywords"]))+f'''<!-- Generated by _tools/build_learning_paths.py. Edit _data/hr_learning_paths.yml. -->
<div class="hr-reader hr-learning-path" data-hr-path="{ident}" data-family="{p["family"]}">
  <section class="hr-path-overview" aria-labelledby="hr-path-overview-title">
    <h2 id="hr-path-overview-title">Your Learning Goal</h2>
    <span class="hr-path-level">{esc(p["level"])}</span>
    <p data-hr-path-title class="hr-visually-hidden">{esc(p["title"])}</p>
    <p data-hr-path-outcome><strong>Learning Outcome:</strong> {esc(p["outcome"])}</p>
    <p data-hr-path-prerequisites><strong>Before You Begin:</strong> {esc(p["prerequisites"])}</p>
    <p data-hr-path-artifact><strong>What You Will Create:</strong> {esc(p["artifact"])}</p>
    {notice}
  </section>
  <section class="hr-path-session" data-hr-path-controls hidden aria-labelledby="hr-path-session-title">
    <h2 id="hr-path-session-title">Your Session Checklist</h2>
    <p>Mark a step when you have completed its learning activity. Checkmarks represent activities only, not mastery, certification, spiritual growth or health outcomes.</p>
    <div class="hr-path-progress"><label for="hr-path-progress" data-hr-progress-label>0 of 6 Steps Completed</label><progress id="hr-path-progress" value="0" max="6">0 of 6</progress></div>
    <label class="hr-path-remember"><input type="checkbox" data-hr-remember> Keep Checkmarks in This Tab While Navigating</label>
    <p class="hr-path-storage-note">Off by default. When enabled, only completed step IDs are stored in this tab's session storage when available. Some browsers may restore tab sessions. Reset to remove this path's saved checkmarks. No notes or learning records are collected here.</p>
    <div class="hr-ml-path-actions" data-ml-path-actions hidden><button type="button" class="hr-action hr-action-secondary" data-ml-action="save-path">Save Progress to My Learning</button><button type="button" class="hr-action hr-action-secondary" data-ml-action="restore-path">Load Saved Checkmarks</button><p>Only these selected activity checkmarks are saved or loaded. <a href="{{{{ '/my-learning/' | relative_url }}}}">My Learning</a></p></div>
    <div class="hr-discover-actions"><button type="button" class="hr-action" data-hr-download>Download Learning Worksheet</button><button type="button" class="hr-action hr-action-secondary" data-hr-print>Print Learning Path</button><button type="button" class="hr-action hr-action-secondary" data-hr-reset>Reset Checklist</button></div>
    <p class="hr-path-status" data-hr-path-status role="status" aria-live="polite" aria-atomic="true"></p>
  </section>
  <noscript><p>The full learning path is available below. Session checkmarks and worksheet downloads need JavaScript; you can print this page using your browser.</p></noscript>
  <section aria-labelledby="hr-steps-title"><h2 id="hr-steps-title">Work Through the Learning Cycle</h2>
    <ol class="hr-path-steps">{''.join(stages)}</ol>
  </section>
  <section class="hr-next"><h2>Choose Your Next Step</h2><p>Repeat this path to strengthen understanding, choose a related path, or return to the directory.</p><div class="hr-discover-actions">{next_link} {link("/learning-paths/","All Learning Paths","hr-action")} {home_link("Search Learning Resources","search")}</div></section>
</div>
<script defer src="{{{{ '/assets/hr-learning/pathways.js' | relative_url }}}}?v={{{{ site.hr_platform_version | default: '1.4' }}}}"></script>
'''
def generate(root,check=False):
    paths=validate(yaml.safe_load((root/"_data/hr_learning_paths.yml").read_text(encoding="utf-8")),public_routes(root))
    byid={p["id"]:p for p in paths}
    pages={"learning-paths/index.html":hub(paths)}
    for p in paths:pages["learning-paths/"+p["id"]+"/index.html"]=detail(p,byid)
    # Prevent silent stale or orphaned generated pages. Never delete an unexpected existing file.
    target=root/"learning-paths"
    if target.exists():
        orphan=[f.relative_to(root).as_posix() for f in target.glob("*/index.html") if f.relative_to(root).as_posix() not in pages]
        if orphan:raise ValueError("Review stale path pages before regeneration: "+", ".join(orphan))
    if not check:
        for rel in pages:
            dest=root/rel
            if dest.exists() and "<!-- Generated by _tools/build_learning_paths.py." not in dest.read_text(encoding="utf-8"):
                raise ValueError("Refusing to overwrite a non-generated page: "+rel)
    for rel,content in pages.items():
        dest=root/rel
        if check:
            if not dest.exists() or dest.read_text(encoding="utf-8")!=content:raise ValueError("Generated learning page is stale: "+rel)
        else:
            dest.parent.mkdir(parents=True,exist_ok=True);dest.write_text(content,encoding="utf-8")
    print(f"Validated {len(paths)} pathways, {sum(len(p['steps']) for p in paths)} guided stages, {len(pages)} generated pages.")
    return paths
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--repo",type=Path,default=Path.cwd());p.add_argument("--check",action="store_true");a=p.parse_args()
    try:generate(a.repo.resolve(),a.check)
    except ValueError as e:print(str(e),file=sys.stderr);return 1
    return 0
if __name__=="__main__":sys.exit(main())
