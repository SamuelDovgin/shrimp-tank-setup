#!/usr/bin/env python3
"""Check the public site assets, named research documents, JS syntax and source index."""
from pathlib import Path
import re,json,subprocess,sys,struct
root=Path(__file__).resolve().parents[1]
errors=[]
for fname in ['index.html','style.css','app.js','data.js','archive.js','manifest.webmanifest','assets/aquarium-hero.jpg','.nojekyll']:
    if not (root/fname).is_file(): errors.append('Missing '+fname)
html=(root/'index.html').read_text()
for link in re.findall(r'(?:href|src)="([^"]+)"',html):
    if not link.startswith(('#','http')) and not (root/link).exists(): errors.append('Broken asset: '+link)
icon_sizes={
    'assets/favicon-16.png':16,
    'assets/favicon-32.png':32,
    'assets/apple-touch-icon.png':180,
    'assets/icon-192.png':192,
    'assets/icon-512.png':512,
    'assets/icon-512-maskable.png':512,
    'assets/shrimp-share.png':512,
}
for name,size in icon_sizes.items():
    try:
        data=(root/name).read_bytes()
        if data[:8]!=b'\x89PNG\r\n\x1a\n' or struct.unpack('>II',data[16:24])!=(size,size):
            errors.append('Invalid icon dimensions: '+name)
    except (OSError,struct.error) as e:
        errors.append('Missing or unreadable icon: '+name)
manifest=json.loads((root/'manifest.webmanifest').read_text())
for icon in manifest['icons']:
    expected=icon_sizes.get(icon['src'])
    if expected is None or icon['sizes']!=f'{expected}x{expected}':
        errors.append('Manifest icon mismatch: '+icon['src'])
if manifest['display']!='standalone' or manifest['scope']!='./':
    errors.append('Incorrect standalone manifest scope/display')
for property,value in {
    'og:image':'https://samueldovgin.github.io/shrimp-tank-setup/assets/shrimp-share.png',
    'og:image:width':'512','og:image:height':'512',
}.items():
    if f'property="{property}" content="{value}"' not in html:
        errors.append('Missing sharing metadata: '+property)
for name in ('app.js','data.js','archive.js'):
    subprocess.run(['node','--check',str(root/name)],check=True)
archive=json.loads((root/'archive.js').read_text().removeprefix('const ARCHIVE = ').rstrip().removesuffix(';'))
for doc,md in archive['docs'].items():
    p=root/'research'/f'{doc}.md'
    if not p.exists() or p.read_text()!=md: errors.append('Stale archive document: '+doc)
urls=[s['url'] for s in archive['sources']]
if len(urls)!=len(set(urls)): errors.append('Duplicate URLs')
for source in archive['sources']:
    if not source['url'].startswith('https://'): errors.append('Invalid URL '+source['url'])
    if any(d not in archive['docs'] for d in source['docs']): errors.append('Invalid source document reference')
if errors:
    print('\n'.join(errors));sys.exit(1)
print(f'PASS: {len(archive["docs"])} archive briefs, {len(urls)} source links, site assets and JavaScript syntax.')
