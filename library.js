{
const $=i=>document.getElementById(i),NOTES='https://github.com/flow-scape/futures-wiki/issues/new';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const status=a=>{const s=getArticle(a.id);
 if(s.done)return s.done<a.version?['Updated','new']:['Finished','done'];
 if(s.next)return ['Next: '+s.next.title,'mid'];
 return s.opened?['Opened','mid']:['New','new']};
const draw=l=>{$('list').replaceChildren(...l.map(a=>{const [t,c]=status(a),k=el('a','card '+c);k.href=a.path;
 k.append(el('span','tag '+c,t),el('b','',a.title),el('span','tease',a.teaser));
 const s=getArticle(a.id);if(s.total&&!(s.done>=a.version)){const p=el('progress');p.max=s.total;p.value=s.count||0;p.setAttribute('aria-label',`${s.count||0} of ${s.total} sections read`);k.append(p)}
 return k}))};
let arts=[];
const go=()=>fetch('articles.json').then(r=>r.json()).then(l=>{arts=l.sort((a,b)=>b.date.localeCompare(a.date));draw(arts)}).catch(()=>{$('list').replaceChildren(el('p','','Couldn’t load the articles. Check your connection and try again.'))});
go();addEventListener('pageshow',e=>{if(e.persisted)go()});
navigator.serviceWorker?.ready.then(r=>r.active?.postMessage('refresh'));
const sent=()=>{const s=(load().sent||[]).slice(-5).reverse();if(!s.length)return $('sent').replaceChildren();
 const u=el('ul','sent');u.append(...s.map(t=>el('li','',t)));$('sent').replaceChildren(el('h3','','Recently sent from this phone'),u)};
sent();
$('ask').addEventListener('submit',e=>{e.preventDefault();const t=$('topic').value.trim();if(!t){$('msg').textContent='Type something first.';return}
 const first=t.split('\n')[0].slice(0,80),a=el('a');a.href=NOTES+'?title='+encodeURIComponent('Topic: '+first)+'&body='+encodeURIComponent(t);a.target='_blank';a.rel='noopener noreferrer';
 copy(t).then(ok=>{$('msg').textContent='Finish by submitting the note on GitHub.'+(ok?' If your words didn’t carry over, paste them: they’re copied.':'')});
 document.body.append(a);a.click();a.remove();const s=load();s.sent=[...(s.sent||[]),first].slice(-20);save(s);sent();$('topic').value=''});
}
