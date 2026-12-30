#!/usr/bin/env python3
"""Check the public site assets, named research documents, JS syntax and source index."""
from pathlib import Path
import re,json,subprocess,sys
root=Path(__file__).resolve().parents[1]
errors=[]
for fname in ['index.html','style.css','app.js','data.js','archive.js','assets/favicon.svg','assets/aquarium-hero.jpg','.nojekyll']:
    if not (root/fname).is_file(): errors.append('Missing '+fname)
html=(root/'index.html').read_text()
for link in re.findall(r'(?:href|src)="([^"]+)"',html):
    if not link.startswith(('#','http')) and not (root/link).exists(): errors.append('Broken asset: '+link)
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
