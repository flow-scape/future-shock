{
const B=document.body,id=B.dataset.id,ver=+B.dataset.version,secs=[...document.querySelectorAll('main>section[id]')],name=s=>s.querySelector('h2').textContent;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let st=getArticle(id);
if(!st.opened||st.version!==ver){setArticle(id,{opened:true,version:ver,total:secs.length});st=getArticle(id)}
const count=()=>getArticle(id).count||0;
const toc=el('ol','toc');toc.append(...secs.map(s=>{const l=el('li'),a=el('a','',name(s));a.href='#'+s.id;l.append(a);return l}));
const det=el('details');det.append(el('summary','','Sections'),toc);
const bar=el('div','resume'),wrap=el('div','in');wrap.append(bar,det);document.querySelector('.hero').after(wrap);wrap.classList.add('nav');
const show=()=>{const n=count(),fin=getArticle(id).done>=ver;
 [...toc.children].forEach((l,i)=>l.classList.toggle('read',i<n));
 btns.forEach((b,i)=>{const here=i===n-1;b.classList.toggle('on',here);b.setAttribute('aria-pressed',here);b.textContent=here?(i===secs.length-1?'Finished. Tap to undo':'Your place is saved here. Tap to undo'):(i===secs.length-1?'Mark as finished':'I’ve read to here')});
 bar.replaceChildren();if(n&&!fin&&secs[n]){const a=el('a','btn','Continue: '+name(secs[n]));a.href='#'+secs[n].id;bar.append(a)}};
const btns=secs.map((s,i)=>{const b=el('button','mark');b.type='button';b.addEventListener('click',()=>{const n=count()===i+1?i:i+1,ok=setArticle(id,{count:n,next:secs[n]&&n?{id:secs[n].id,title:name(secs[n])}:null,done:n===secs.length?ver:0});show();if(!ok)b.textContent='Couldn’t save on this phone'});(s.querySelector('.in')||s).append(b);return b});
document.querySelectorAll('.fig>h3').forEach(h=>{const t=h.textContent,b=el('button','name',t);b.type='button';b.title='Copy this name';h.replaceChildren(b);
 b.addEventListener('click',async()=>{const ok=await copy(`“${t}” (from “${document.title}”)`);b.textContent=ok?'Name copied':t;setTimeout(()=>b.textContent=t,1400)})});
show();
}
