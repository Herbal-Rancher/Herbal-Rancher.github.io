import copy,tempfile,unittest
from pathlib import Path
import yaml
from build_learning_paths import STAGES,validate,detail,hub,generate
def example():
    return {"id":"example","family":"network","title":"Example & Learning","level":"Foundations","summary":"Test","outcome":"Explain","prerequisites":"None","artifact":"Worksheet","next_id":"","notice":"","keywords":"network",
     "steps":[dict(stage=stage,title="Example",activity="Read <example>",evidence="Explain",resource_label="Resource",resource_url="/network-portfolio/") for stage in STAGES]}
class LearningPathTests(unittest.TestCase):
    def test_valid_and_escaped(self):
        path=example();validate([path],{"/network-portfolio/"})
        output=detail(path,{})
        self.assertIn("Read &lt;example&gt;",output);self.assertEqual(output.count('data-hr-stage="'),6)
        self.assertIn("hr_path_id: example",output);self.assertIn("{{ '/network-portfolio/' | relative_url }}",output)
    def test_bad_stage_order(self):
        path=example();path["steps"][0]["stage"]="Improve"
        with self.assertRaises(ValueError):validate([path],{"/network-portfolio/"})
    def test_missing_route_and_external(self):
        path=example()
        with self.assertRaises(ValueError):validate([path],set())
        path["steps"][0]["resource_url"]="//evil.example"
        with self.assertRaises(ValueError):validate([path],{"//evil.example","/network-portfolio/"})
    def test_bad_id_and_next(self):
        path=example();path["id"]="../private"
        with self.assertRaises(ValueError):validate([path],{"/network-portfolio/"})
        path=example();path["next_id"]="missing"
        with self.assertRaises(ValueError):validate([path],{"/network-portfolio/"})
        with self.assertRaises(ValueError):validate([example(),example()],{"/network-portfolio/"})
    def test_hub_contains_path_and_cycle(self):
        result=hub([example()]);self.assertIn("journey-network",result);self.assertIn("hr-learning-cycle.html",result);self.assertIn("/learning-paths/example/",result)
    def test_regenerate_and_guard(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);(root/"_data").mkdir();(root/"network-portfolio").mkdir()
            (root/"network-portfolio/index.md").write_text("---\nlayout: page\ntitle: Network\npermalink: /network-portfolio/\n---\n")
            (root/"_data/hr_learning_paths.yml").write_text(yaml.safe_dump([example()]))
            generate(root);generate(root,True)
            p=root/"learning-paths/example/index.html";p.write_text("User-authored file")
            with self.assertRaises(ValueError):generate(root)
if __name__=="__main__":unittest.main()
