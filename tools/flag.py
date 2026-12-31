#!/usr/bin/env python3
"""Flag a passage. Run from anywhere:
  python3 tools/flag.py update ARTICLE "words from the passage" "Was: ... Now: ..."
  python3 tools/flag.py first  ARTICLE "words from the passage" "Why it's worth reading first" RANK
  python3 tools/flag.py unfirst ARTICLE
The words must appear exactly once in the article's HTML, in a visible paragraph or list item.
An update flag belongs to the article's current version, so raise the version before flagging."""
import json,re,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
def flag(kind,aid,words='',note='',rank=0,version=None):
    lf=ROOT/'articles.json';arts=json.loads(lf.read_text());a=next(x for x in arts if x['id']==aid)
    if kind=='unfirst':a.pop('first',None)
    else:
        f=ROOT/a['path'];s=f.read_text()
        if s.count(words)!=1:sys.exit(f'{aid}: found {s.count(words)} times: {words[:60]}')
        at=s.index(words);start=max(m.start() for m in re.finditer(r'<(?:p|li)(?=[ >])',s[:at]))
        head=s[:start]
        if head.count('<details')!=head.count('</details>'):sys.exit(f'{aid}: that passage is inside a closed-up section: {words[:60]}')
        secs=re.findall(r'<section id="([^"]+)"',head)
        if not secs:sys.exit(f'{aid}: not inside a section')
        tag=re.match(r'<(p|li)([^>]*)>',s[start:]);old=re.search(r'id="([^"]+)"',tag[2])
        if old:pid=old[1]
        else:
            n=1+max([int(x) for x in re.findall(r'id="flag-(\d+)"',s)] or [0]);pid=f'flag-{n}'
            s=s[:start]+f'<{tag[1]} id="{pid}"{tag[2]}>'+s[start+tag.end():];f.write_text(s)
        e={'at':pid,'sec':len(secs)-1,'note':note}
        if kind=='first':a['first']={'id':f'first-{a["version"]}-{pid}','rank':int(rank),**e}
        else:
            v=version or a['version'];a.setdefault('updates',[]).append({'id':f'v{v}-{pid}','v':v,**e})
    lf.write_text(json.dumps(arts,indent=1,ensure_ascii=False)+'\n')
if __name__=='__main__':
    if len(sys.argv)<3:sys.exit(__doc__)
    flag(*sys.argv[1:])
