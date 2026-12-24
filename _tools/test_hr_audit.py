import tempfile
import unittest
from pathlib import Path
from hr_audit import Audit, Page, source_aliases, target_exists, private_path

class AuditTests(unittest.TestCase):
    def test_aliases(self):
        self.assertEqual(source_aliases("about/index.md",{"permalink":"/about/"}),{"/about/","/about/index.html"})
        self.assertTrue(target_exists({"/about/index.html"},"/about/"))
        self.assertEqual(source_aliases("foo/index.html",None),{"/foo/","/foo/index.html"})
    def test_private(self):
        self.assertTrue(private_path("private-admin/test.csv"))
        self.assertTrue(private_path("AUTHORSHIP-REGISTER.csv"))
        self.assertTrue(private_path("keys/key.pem"))
        self.assertFalse(private_path("assets/pdfs/network-administration.pdf"))
    def test_built_links(self):
        with tempfile.TemporaryDirectory() as temp:
            root=Path(temp)
            (root/"next").mkdir()
            (root/"next/index.html").write_text('<p id="part">OK</p>')
            (root/"index.html").write_text('<a href="/demo/next/#part">Okay</a><a href="/demo/missing/">Broken</a><img src="https://example.org/picture.jpg"><a href="#script-route">Possible JS route</a><p id="same"></p><p id="same"></p>')
            audit=Audit();audit.built(root,"/demo")
            self.assertEqual(audit.hosts["img"],{"example.org"})
            self.assertEqual({x["code"] for x in audit.findings},{"BROKEN_BUILT_LINK","FRAGMENT_REVIEW","DUPLICATE_ID"})
            self.assertEqual(sum(x["code"]=="BROKEN_BUILT_LINK" for x in audit.findings),1)
    def test_source_nav(self):
        try: import yaml
        except ImportError: self.skipTest("PyYAML not installed")
        with tempfile.TemporaryDirectory() as temp:
            root=Path(temp);(root/"_data").mkdir()
            (root/"_config.yml").write_text("exclude: []\n")
            (root/"Gemfile").touch()
            (root/"index.html").write_text("---\npermalink: /\n---\n<a href='/missing/'>Broken</a>")
            (root/"_data/hr_navigation.yml").write_text("- {label: Home, url: /, family: home}\n")
            audit=Audit();audit.sources(root)
            self.assertEqual({x["code"] for x in audit.findings},{"SOURCE_LINK","SOURCE_SCOPE"})
    def test_secret_redaction(self):
        with tempfile.TemporaryDirectory() as temp:
            root=Path(temp);p=root/"sample.txt";p.write_text("ghp_"+"A"*36)
            audit=Audit();audit.inspect_private(p,"sample.txt")
            self.assertEqual(audit.findings[0]["code"],"POSSIBLE_SECRET")
            self.assertNotIn("A"*36,str(audit.findings))
if __name__=="__main__":unittest.main()
