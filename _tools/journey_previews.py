"""Run after Jekyll so standalone HTML labs also receive sharing metadata."""
import re
from pathlib import Path
from html import escape, unescape
from urllib.parse import quote

SITE = 'https://herbal-rancher.github.io'
TAG = re.compile(r'<(?:meta|link)\b(?:[^>"\']|"[^"]*"|\'[^\']*\')*>',re.I)
KEY = re.compile(r'''\b(?:name|property|rel)\s*=\s*["']([^"']+)["']''',re.I)

def render(text, path):
    root = path.split('/')[0]
    family = re.search(r'<body\b[^>]*\bdata-hr-family="(network|security)(?:-lab)?"',text,re.I)
    if root in ('network-portfolio','security-portfolio'):
        name = root.split('-')[0]
    elif family:
        name = family[1].lower()
    else:
        return text
    route = path[:-10] if path.endswith('/index.html') else path
    url = SITE + '/' + quote(route, safe='/+%~')
    image = SITE+'/assets/images/social/'+name+'-portfolio.jpg'
    label = name.title()+'+ Portfolio'
    alt = label+' by Sherri Sanders-Scott, Herbal Rancher'
    title = re.search(r'<title[^>]*>(.*?)</title>',text,re.I|re.S)
    headline = unescape(title[1].strip()) if title else label
    description = ('Explore networking labs, study guides and Network+ practice with Sherri Sanders-Scott.'
        if name=='network' else 'Explore cybersecurity coursework, projects and Security+ study resources with Sherri Sanders-Scott.')
    tags = {'og:url':url,'og:image':image,'og:image:type':'image/jpeg','og:image:width':'1200',
            'og:image:height':'630','og:image:alt':alt,'twitter:card':'summary_large_image',
            'twitter:image':image,'twitter:image:alt':alt}
    if route == name+'-portfolio/':
        tags.update({'og:title':label+' | Herbal Rancher','twitter:title':label+' | Herbal Rancher','og:description':description})
    end = re.search(r'</head\s*>|<body\b|</title\s*>',text,re.I) if '</head>' not in text.lower() else re.search('</head>',text,re.I)
    if not end:
        return text
    pos = end.end() if end[0].lower().startswith('</title') else end.start()
    keys=set()
    def clean(match):
        key = KEY.search(match[0])
        if not key: return match[0]
        k = key[1].lower()
        if k in tags or k.startswith(('og:image:', 'twitter:image:')) or k=='canonical':
            return ''
        keys.add(k)
        return match[0]
    head=TAG.sub(clean,text[:pos])
    for key,value in [('og:type','website'),('og:title',headline),('twitter:title',headline),('og:description',description)]:
        if key not in keys: tags.setdefault(key,value)
    lines = ['<link rel="canonical" href="'+escape(url)+'">']
    for key,value in tags.items():
        attr='property' if key.startswith('og:') else 'name'
        lines.append(f'<meta {attr}="{key}" content="{escape(value)}">')
    return head.rstrip()+'\n'+'\n'.join(lines)+'\n'+text[pos:]

if __name__=='__main__':
    folder=Path('_site')
    for n in ('network','security'):
        if not (folder/'assets/images/social'/f'{n}-portfolio.jpg').is_file():
            raise SystemExit('Missing portfolio image for '+n)
    count=0
    for p in folder.rglob('*'):
        if not p.is_file() or p.suffix.lower() not in ('.html','.htm'):continue
        s=p.read_text(encoding='utf-8')
        updated=render(s,p.relative_to(folder).as_posix())
        if updated!=s:
            p.write_text(updated,encoding='utf-8')
            count+=1
    print(f'Updated {count} journey previews')
