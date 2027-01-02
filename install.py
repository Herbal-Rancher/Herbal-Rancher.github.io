from pathlib import Path
import sys,re
root=Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
page=root/'network-portfolio/network-plus/index.md'
img=root/'assets/images/social/network-plus.png'
banner=Path(__file__).with_name('network-plus.png').read_bytes()
if not page.is_file(): sys.exit('Provide the folder containing network-portfolio.')
raw=page.read_bytes().decode('utf8')
nl='\r\n' if '\r\n' in raw else '\n'
head,sep,body=raw.partition(nl+'---'+nl)
if not sep or 'permalink: /network-portfolio/network-plus/' not in head: sys.exit('Page layout changed. Review before applying.')
block="""canonical_url: https://herbal-rancher.github.io/network-portfolio/network-plus/
image:
  path: https://herbal-rancher.github.io/assets/images/social/network-plus.png
  width: 2056
  height: 765
  alt: "Networking and cybersecurity artwork for the Herbal Rancher Network+ Certification Study Center" """.rstrip().replace('\n',nl)
if block not in head:
    if re.search(r'^(canonical_url|image):',head,re.M): sys.exit('Existing preview settings found. Review before applying.')
    head+=nl+block
if img.exists() and img.read_bytes()!=banner: sys.exit('Another image already uses this filename.')
img.parent.mkdir(parents=True,exist_ok=True)
if not img.exists(): img.write_bytes(banner)
out=head+sep+body
if raw!=out: page.write_bytes(out.encode('utf8'))
print('Network+ preview ready. Review and commit these two files:',page,img,sep='\n')
