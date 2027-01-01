{
const B=document.body,id=B.dataset.id,ver=+B.dataset.version,secs=[...document.querySelectorAll('main>section[id]')],names=new Map(secs.map(s=>[s,s.querySelector('h2').textContent])),name=s=>names.get(s);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let st=getArticle(id);
if(!st.opened||!st.readAt||st.version!==ver){setArticle(id,{opened:true,readAt:readAt(st),version:ver,total:secs.length});st=getArticle(id)}
const count=()=>getArticle(id).count||0;
const toc=el('ol','toc');toc.append(...secs.map(s=>{const l=el('li'),a=el('a','',name(s));a.href='#'+s.id;l.append(a);return l}));
const det=el('details');det.append(el('summary','','Sections'),toc);
const bar=el('div','resume'),wrap=el('div','in');wrap.append(bar,det);document.querySelector('.hero').after(wrap);wrap.classList.add('nav');
let art={};const waiting=()=>pending(art,getArticle(id)).filter(u=>u.v<=ver&&document.getElementById(u.at)),boxId=f=>'box-'+f.id;
const box=(f,first)=>{const p=document.getElementById(f.at);if(!p)return;const d=el('div','flag'+(first?'':' upd'));d.id=boxId(f);
 const paint=()=>{const off=seen(getArticle(id),f),b=el('button','',off?'Undo':first?'Got it':'Checked');b.type='button';
  p.classList.toggle('flagged',!off);d.classList.toggle('off',off);d.replaceChildren(el('b','',first?(off?'Flag cleared':'Read this first'):(off?'Update checked':'Updated')));
  if(!off)d.append(el('p','',f.note));
  b.addEventListener('click',()=>{const ok=setSeen(id,f,!off);paint();show();if(ok)d.querySelector('button').focus({preventScroll:true});else d.append(el('p','','Couldn’t save on this phone'))});d.append(b);
  const nx=waiting()[0];if(off&&!first&&nx){const a=el('a','','Next update');a.href='#'+boxId(nx);d.append(a)}};
 paint();p.tagName==='LI'?p.prepend(d):p.before(d)};
fetch(document.documentElement.dataset.root+'articles.json').then(r=>r.json()).then(l=>{art=l.find(a=>a.id===id)||{};
 const s=getArticle(id);waiting().forEach(u=>box(u));if(art.first&&!s.done)box(art.first,true);show();
 if(location.hash.startsWith('#box-'))document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})}).catch(()=>{});
const show=()=>{const n=count(),fin=!!getArticle(id).done;
 [...toc.children].forEach((l,i)=>l.classList.toggle('read',i<n));
 btns.forEach((b,i)=>{const here=i===n-1;b.classList.toggle('on',here);b.setAttribute('aria-pressed',here);b.textContent=here?(i===secs.length-1?'Finished. Tap to undo':'Your place is saved here. Tap to undo'):(i===secs.length-1?'Mark as finished':'I’ve read to here')});
 bar.replaceChildren();const up=waiting();if(up.length){const a=el('a','btn upd',plural(up.length));a.href='#'+boxId(up[0]);bar.append(a)}if(n&&!fin&&secs[n]){const a=el('a','btn','Continue: '+name(secs[n]));a.href='#'+secs[n].id;bar.append(a)}};
// Opens a new Claude chat with the question started. Nothing is sent until the reader sends it.
const ask=s=>{const a=el('a','ask','Ask Claude about this'),q=`About the section “${name(s)}” in “${document.title}” (${location.origin+location.pathname}).\n\nPlease read the article first. Check its sources only if my question needs it.\n\nMy question: `;
 a.href='https://claude.ai/new?q='+encodeURIComponent(q);a.target='_blank';a.rel='noopener noreferrer';return a};
const btns=secs.map((s,i)=>{const b=el('button','mark');b.type='button';b.addEventListener('click',()=>{const n=count()===i+1?i:i+1,was=readAt(getArticle(id)),ok=setArticle(id,{count:n,readAt:Array.from({length:n},(_,j)=>was[j]||ver),next:secs[n]&&n?{id:secs[n].id,title:name(secs[n])}:null,done:n===secs.length?ver:0});show();if(!ok)b.textContent='Couldn’t save on this phone'});(s.querySelector('.in')||s).append(b,ask(s));return b});
document.querySelectorAll('.fig>h3,main>section[id] h2').forEach(h=>{const t=h.textContent,b=el('button','name',t);b.type='button';b.title='Copy this name';h.replaceChildren(b);
 b.addEventListener('click',async()=>{const ok=await copy(`“${t}” (from “${document.title}”)`);h.style.minHeight=h.offsetHeight+'px';b.textContent=ok?'Name copied':'Couldn’t copy';setTimeout(()=>{b.textContent=t;h.style.minHeight=''},1400)})});
show();
}
