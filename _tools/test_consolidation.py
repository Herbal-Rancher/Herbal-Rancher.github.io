import re,unittest
from pathlib import Path
from html.parser import HTMLParser
import yaml
ROOT=Path(__file__).resolve().parent.parent
class Tags(HTMLParser):
    def __init__(self,source):super().__init__();self.ids=[];self.tags=[];self.feed(source)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs);self.tags.append((tag,a))
        if a.get("id"):self.ids.append(a["id"])
class LayoutTests(unittest.TestCase):
    def read(self,p):return (ROOT/p).read_text(encoding="utf-8")
    def test_home_merge(self):
        source=self.read("index.markdown")
        self.assertEqual(source.count("hr-learning-cycle.html"),1)
        self.assertEqual(source.count("hr-home-directory.html"),1)
        self.assertNotIn("hr-home-about",source)
        self.assertEqual(source.count('class="hr-home-card"'),7)
        directory=self.read("_includes/hr-home-directory.html")
        self.assertEqual(directory.count('id="hr-resource-query"'),1)
        self.assertIn('id="hr-home-directory"',directory)
        for p in ("start-here/index.html","explore/index.html"):
            self.assertIn("data-hr-home-redirect",self.read(p))
        groups=yaml.safe_load(self.read("_data/hr_discovery_groups.yml"))
        self.assertEqual(len(groups),7);self.assertNotIn("home",[g["id"] for g in groups])
    def test_home_flow(self):
        source=self.read("index.markdown")
        ordered=['class="hr-home-intro"','id="learning-purpose"','id="hr-home-quick-title"',
                 'hr-learning-cycle.html','id="journeys"','class="hr-home-grid"','hr-home-directory.html']
        self.assertEqual([source.index(x) for x in ordered],sorted(source.index(x) for x in ordered))
        self.assertIn("genuinely excited to explore",source)
        self.assertEqual(source.count('href="#search"'),1)
        self.assertIn('href="#journeys"',source)
        cycle=self.read("_includes/hr-learning-cycle.html")
        self.assertIn("How the Site Works",cycle)
        self.assertEqual(cycle.count('class="hr-cycle-steps"'),1)
        self.assertEqual(cycle.count("<li><strong>"),6)
        self.assertIn('id="search" tabindex="-1"',self.read("_includes/hr-home-directory.html"))
        self.assertGreaterEqual(self.read("_includes/header.html").count('#search'),2)
        css=self.read("assets/hr-discovery/discovery.css")
        self.assertIn(".hr-home-flow .hr-home-section,.hr-home-flow .hr-cycle",css)
        self.assertIn(".hr-home-flow .hr-cycle-steps li{background:transparent;border:0",css)
    def test_short_tab_titles(self):
        pairs=[("Trading/index.markdown","Trading","Trading Journey","/trading/"),
               ("Bible/index.markdown","Bible Study","Bible Learning & Study Center","/bible-study/"),
               ("shop/index.markdown","Shop","Herbal Rancher Shop","/shop/")]
        nav=yaml.safe_load(self.read("_data/hr_navigation.yml"))
        for p,short,full,url in pairs:
            fm=yaml.safe_load(self.read(p).split("---",2)[1])
            self.assertEqual(fm["title"],short)
            self.assertEqual(fm["hr_header_title"],full)
            self.assertEqual(fm["permalink"],url)
            self.assertEqual(next(n["label"] for n in nav if n["url"]==url),short)
    def test_footer_and_ids(self):
        footer=self.read("_includes/footer.html")
        self.assertEqual(footer.count("Appearance &amp; Settings"),1)
        self.assertEqual(footer.count("<summary>Help &amp; Resources</summary>"),1)
        self.assertNotIn("hr-site-settings.html",self.read("_layouts/default.html"))
        for page,guide,marker in [("Bible/index.markdown","_includes/hr-bible-help.html","blcHelp"),("Trading/index.markdown","_includes/hr-trading-help.html","tj-help")]:
            p=self.read(page);g=self.read(guide)
            self.assertNotIn('id="'+marker+'"',p)
            self.assertIn('id="'+marker+'"',g)
            self.assertIn(guide.split("/")[-1],footer)
            ids=Tags(p+g).ids;self.assertEqual(len(ids),len(set(ids)))
            self.assertIn("Privacy &amp; Downloads",g)
    def test_banner_and_launch(self):
        nav=yaml.safe_load(self.read("_data/hr_navigation.yml"))
        self.assertEqual(next(x for x in nav if x["family"]=="trading")["label"],"Trading")
        bible=self.read("Bible/index.markdown")
        self.assertIn("layout: page",bible);self.assertIn("hr_header_id: blc-top",bible)
        self.assertNotIn('<header id="blc-top"',bible)
        self.assertIn("hr-bible-landing.html",bible)
        self.assertNotIn('.hr-journey-hero[data-hr-journey="trading"]',self.read("assets/trading-v1/workspace.css"))
        self.assertIn('class="hr-launch-card"',self.read("_includes/hr-bible-landing.html"))
        self.assertIn('class="hr-launch-card"',self.read("assets/trading-v1/workspace.js"))
if __name__=="__main__":unittest.main()
