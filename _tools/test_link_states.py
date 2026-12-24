"""Test explicit design color pairs and source integration, not browser cascade or AT."""
import re,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
def luminance(h):
    rgb=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    return sum(w*(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for w,x in zip((.2126,.7152,.0722),rgb))
def ratio(a,b):
    x,y=sorted((luminance(a),luminance(b)))
    return (y+.05)/(x+.05)
class LinkStateTests(unittest.TestCase):
    def test_explicit_palette_pairs(self):
        pairs=[
          ('#59376e','#ffffff'),('#59376e','#faf7f8'),('#32182e','#faf7f8'),
          ('#e8c9ff','#221b28'),('#fff0fb','#17131a'),('#fff0fb','#221b28'),
          ('#48136e','#ffffff'),('#efd5ff','#000000'),('#002868','#ffffff'),('#ffe681','#000000'),
          ('#ffffff','#35233d'),('#ffffff','#21152b'),('#ffffff','#21518a'),
          ('#782446','#ffffff'),('#54112d','#f9ebf0'),('#ffffff','#601537'),
          ('#ffffff','#782446'),('#21518a','#f8fbff'),('#59376e','#f8fbff'),('#20314a','#f8fbff'),
          ('#a8cdfb','#171a22'),('#e8c9ff','#171a22'),('#fff0fb','#171a22'),
          ('#58238d','#ffffff'),('#d6baff','#251e2f'),('#79501e','#fffdf9'),('#efd09c','#28231f'),
          ('#14578d','#ffffff'),('#9ce3ff','#221b28'),
        ]
        theme=(ROOT/'assets/hr-journey/site.css').read_text()
        for ink,tint,bright,dark in re.findall(r'--hr-nav-ink:(#[\da-f]{6});--hr-nav-accent:#[\da-f]{6};--hr-nav-tint:(#[\da-f]{6});--hr-nav-bright:(#[\da-f]{6});--hr-nav-dark-tint:(#[\da-f]{6})',theme):
            pairs.extend([(ink,tint),(ink,'#ffffff'),(bright,dark),(bright,'#221b28')])
        for tone,tint in re.findall(r'--hr-tone:(#[\da-f]{6});--hr-tone-light:(#[\da-f]{6})',theme):
            pairs.extend([('#ffffff',tone),(tone,'#ffffff'),(tone,tint)])
        for a,b in pairs:
            with self.subTest(foreground=a,background=b):self.assertGreaterEqual(ratio(a,b),4.5)
    def test_shared_and_standalone_styles(self):
        css=(ROOT/'assets/hr-journey/link-states.css').read_text()
        self.assertEqual(css.count('{'),css.count('}'))
        for state in (':visited',':hover',':focus-visible',':active'):
            self.assertIn(state,css)
            self.assertIn(state,(ROOT/'assets/hr-journey/standalone.css').read_text())
        layout=(ROOT/'_layouts/default.html').read_text()
        self.assertIn('link-states.css',layout)
        self.assertGreater(layout.index('link-states.css'),layout.index('dashboard.css'))
        self.assertIn('forced-colors',css)
if __name__=='__main__':unittest.main()
