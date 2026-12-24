import unittest,re,yaml
from pathlib import Path
from html.parser import HTMLParser
from build_learning_dashboard import generate
ROOT=Path(__file__).resolve().parent.parent
class IDs(HTMLParser):
    def __init__(self,s):super().__init__();self.ids=[];self.labels=[];self.feed(s)
    def handle_starttag(self,t,attrs):
        a=dict(attrs)
        if a.get("id"):self.ids.append(a["id"])
        for key in ("for","aria-labelledby"):
            if a.get(key):self.labels.extend(a[key].split())
class DashboardTests(unittest.TestCase):
    def read(self,p):return (ROOT/p).read_text(encoding="utf-8")
    def test_fresh_catalog(self):
        d=generate(ROOT,True);self.assertEqual(len(d["resources"]),len(yaml.safe_load(self.read("_data/hr_resources.yml"))))
        self.assertEqual(sum(bool(x.get("pathId")) for x in d["resources"]),len(yaml.safe_load(self.read("_data/hr_learning_paths.yml"))))
        self.assertEqual(len({r["url"] for r in d["resources"]}),len(d["resources"]))
        for row in d["resources"]:self.assertTrue(set(row)<=set(("url","title","family","keywords","pathId")))
    def test_page_integrity(self):
        page=self.read("my-learning/index.html");a=IDs(page)
        self.assertEqual(len(a.ids),len(set(a.ids)));self.assertTrue(set(a.labels)<=set(a.ids))
        self.assertIn("search_exclude: true",page)
        self.assertIn("data-ml-enabled hidden",page)
        self.assertIn("data-ml-history disabled",page)
        self.assertNotIn('data-ml-history checked',page)
    def test_paths(self):
        for p in (ROOT/"learning-paths").glob("*/index.html"):
            s=p.read_text();self.assertIn("data-ml-path-actions hidden",s)
            self.assertEqual(s.count('data-ml-action="save-path"'),1)
            self.assertEqual(s.count('data-ml-action="restore-path"'),1)
            self.assertEqual(s.count('data-hr-check="'),6)
    def test_layout(self):
        layout=self.read("_layouts/default.html")
        self.assertIn("hr-my-learning-actions.html",layout);self.assertIn("dashboard.js",layout)
        self.assertIn("data-hr-learning-route",layout)
        self.assertIn("/my-learning/",self.read("_includes/header.html"))
        self.assertIn("/my-learning/",self.read("_includes/footer.html"))
        self.assertEqual(self.read("_includes/footer.html").count("<summary>Help &amp; Resources</summary>"),1)
        self.assertEqual(self.read("_includes/footer.html").count("<summary>Appearance &amp; Settings</summary>"),1)
if __name__=="__main__":unittest.main()
