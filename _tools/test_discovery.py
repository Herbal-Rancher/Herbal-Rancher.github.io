import tempfile,unittest
from pathlib import Path
import yaml
from build_discovery import collect,valid_url,family
class DiscoveryTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory()
        self.root=Path(self.tmp.name)
        (self.root/"_data").mkdir()
        (self.root/"_data/hr_featured_resources.yml").write_text("[]")
        (self.root/"_data/hr_discovery_groups.yml").write_text("- {id: network, label: Network+}\n")
    def tearDown(self): self.tmp.cleanup()
    def page(self,rel,front,body=""):
        p=self.root/rel;p.parent.mkdir(parents=True,exist_ok=True)
        p.write_text("---\n"+front+"\n---\n"+body,encoding="utf-8")
    def test_publish_metadata_only(self):
        self.page("network-portfolio/index.md","layout: page\ntitle: Networking\npermalink: /network-portfolio/\ntags: [VLAN, subnetting]","PRIVATE BODY NOT INDEXED")
        data=collect(self.root)
        self.assertEqual(len(data),1)
        self.assertIn("VLAN",data[0]["keywords"])
        self.assertNotIn("PRIVATE BODY",str(data))
    def test_excluded_and_private(self):
        self.page("network-portfolio/hidden.md","layout: page\ntitle: Hidden\npermalink: /network-portfolio/hidden/\nsearch_exclude: true")
        self.page("network-portfolio/unpublished.md","layout: page\ntitle: Unpublished\npermalink: /network-portfolio/unpublished/\npublished: false")
        self.page("private-admin/index.md","layout: page\ntitle: Secret\npermalink: /network-portfolio/payments/")
        self.assertEqual(collect(self.root),[])
    def test_url_guard(self):
        for url in ("//evil.example","/../private","https://evil.example","/foo?x=y","/foo#x","/foo\\bar"):
            self.assertFalse(valid_url(url))
        self.assertTrue(valid_url("/network-portfolio/"))
        self.assertEqual(family("/network-portfolio/sf-1041-network-exam-prep/"),"career")
    def test_featured_dedupe(self):
        self.page("network-portfolio/index.md","layout: page\ntitle: Original\npermalink: /network-portfolio/")
        (self.root/"_data/hr_featured_resources.yml").write_text("- {family: network, title: Featured, url: /network-portfolio/}\n")
        self.assertEqual(len(collect(self.root)),1);self.assertEqual(collect(self.root)[0]["title"],"Featured")

class ContentQualityTests(unittest.TestCase):
    def test_number_guard(self):
        from build_discovery import check_assessment_title
        data={"lesson":"04.0"}
        p=Path("_posts/assessments/a.md")
        with self.assertRaisesRegex(ValueError,"does not match lesson 04.0"):
            check_assessment_title(data,"0004.0 Milestone Assessment",p)
        check_assessment_title(data,"04.0 Milestone Assessment",p)
    def test_types(self):
        from build_discovery import resource_type
        self.assertEqual(resource_type({"content_type":"discussion"},Path("_posts/assessments/a.md")),"Discussion")
        self.assertEqual(resource_type({"content_type":"Lab"},Path("_posts/labs/a.md")),"Lab")
        self.assertEqual(resource_type({"hr_path_id":"test"},Path("learning-paths/test/index.html")),"Guided Path")
        with self.assertRaises(ValueError):resource_type({"hr_resource_type":"Bogus"},Path("network-portfolio/a.md"))
    def test_report_title_everywhere(self):
        import json
        root=Path(__file__).resolve().parent.parent
        url="/network-portfolio/formative-modules/lesson-4-0/milestone-network-incident-investigation/"
        title="04.0 Milestone Assessment | Network Troubleshooting Incident Investigation Report"
        result=next(r for r in collect(root) if r["url"]==url)
        self.assertEqual(result["title"],title)
        self.assertEqual(result["description"],"Assessment")
        self.assertEqual(result["resource_type"],"Assessment")
        js=(root/"assets/hr-learning/catalog.js").read_text()
        catalog=json.loads(js.split(" = ",1)[1].strip().removesuffix(";"))
        self.assertEqual(next(r for r in catalog["resources"] if r["url"]==url)["title"],title)

if __name__=="__main__":unittest.main()
