#!/usr/bin/env python3
"""Embed authored research briefs into the static viewer. Source markdown is canonical."""
from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[1]
docs={}
sources={}
for p in sorted((root/'research').glob('*.md')):
    content=p.read_text()
    docs[p.stem]=content
    for line in content.splitlines():
        for match in re.finditer(r'https?://[^\s<>"\]]+',line):
            url=match.group(0).rstrip('.,;)')
            label_match=re.search(r'\[([^\]]+)\]\('+re.escape(url),line)
            label=label_match.group(1) if label_match else re.sub(r'^[-* ]+','',line.split(url)[0]).strip(' :·—*')
            if not label or len(label)>220: label=url.split('/')[2]
            if 'reddit.com' in url:
                kind='Community anecdote'
            elif any(s in url for s in ['pubmed','pmc.ncbi','doi.org','journals.asm','sciencedirect','jstage','wiley.com','springer.com','frontiersin.org','mdpi.com']):
                kind='Scientific literature'
            elif any(s in url for s in ['.gov','merckvetmanual','msdvetmanual','tamu.edu','ornamentalfish.org','sdat.ch','edu/','illinois.gov']):
                kind='Official / institutional'
            else:
                kind='Husbandry / commercial' 
            if url not in sources: sources[url]={'url':url,'title':label,'kind':kind,'docs':[]}
            if p.stem not in sources[url]['docs']: sources[url]['docs'].append(p.stem)
(root/'archive.js').write_text('const ARCHIVE = '+json.dumps({'docs':docs,'sources':list(sources.values())},ensure_ascii=False,indent=2)+';\n')
print(f'{len(docs)} briefs, {len(sources)} unique source URLs')
