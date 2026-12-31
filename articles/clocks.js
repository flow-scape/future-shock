{
const $=i=>document.getElementById(i);
// The Four Clocks: days, on a scale where each step multiplies the time
const lo=Math.log(7),hi=Math.log(3650),px=d=>100*(Math.log(d)-lo)/(hi-lo);
document.querySelectorAll('.tr i[data-from]').forEach(e=>{const a=px(+e.dataset.from),b=px(+e.dataset.to);e.style.left=a+'%';e.style.width=(b-a)+'%'});

// Chips sold, in millions of H100-equivalents. Month 0 = January 2026; Taiwan stops at month 24.
const G=[2.2,2.2,1.9,1.7,1.5],M=60,T=24;
const sold=(loss,rec)=>{let f=2.1/2.2**(5.5/12);const fl=[];
 for(let m=0;m<M;m++){fl.push(f);f*=G[Math.min(m/12|0,4)]**(1/12)}
 const s=[31.5-fl.slice(0,6).reduce((a,b)=>a+b)];
 fl.forEach((x,m)=>s.push(s[m]+x*(m>=T?1-loss*Math.max(0,1-(m-T)/rec):1)));return s};

// The Chip Cushion
let A,B,cur=null;
const calc=()=>{const c=+$('cu').value,l=$('lo').value/100,r=$('re').value*12,run=s=>s.map((_,i)=>s[Math.max(0,i-c)]);
 A=run(sold(0,r));B=run(sold(l,r));
 $('cuo').textContent=c+(c===1?' month':' months');$('loo').textContent=$('lo').value+'%';$('reo').textContent=$('re').value+' years';
 const d=k=>Math.round(100*(1-B[T+k]/A[T+k]));
 $('out').textContent=`AI computing power is ${d(6)}% lower than it would have been after 6 months, ${d(12)}% after a year and ${d(24)}% after two years.`;draw()};
const draw=()=>{const v=$('ch'),W=v.clientWidth||320,H=240,L=36,R=10,P=12,Q=26,x=m=>L+(W-L-R)*(m-12)/36,mx=Math.ceil(A[48]/100)*100,y=n=>P+(H-P-Q)*(1-n/mx);
 let h='';for(let n=0;n<=mx;n+=100)h+=`<line x1="${L}" x2="${W-R}" y1="${y(n)}" y2="${y(n)}" stroke="var(--line)"/><text x="${L-6}" y="${y(n)+4}" text-anchor="end">${n}</text>`;
 [12,24,36,48].forEach((m,i)=>h+=`<text x="${x(m)}" y="${H-6}" text-anchor="${i===3?'end':i?'middle':'start'}">${2027+i}</text>`);
 h+=`<line x1="${x(T)}" x2="${x(T)}" y1="${P}" y2="${H-Q}" stroke="var(--soft)" stroke-dasharray="3 4"/><text x="${x(T)-6}" y="${P+12}" text-anchor="end">Taiwan stops</text>`;
 const p=s=>s.slice(12,49).map((n,i)=>(i?'L':'M')+x(i+12).toFixed(1)+' '+y(n).toFixed(1)).join('');
 h+=`<path d="${p(A)}" fill="none" stroke="var(--a)" stroke-width="2.5"/><path d="${p(B)}" fill="none" stroke="var(--b)" stroke-width="2.5"/>`;
 if(cur!=null){h+=`<line x1="${x(cur)}" x2="${x(cur)}" y1="${P}" y2="${H-Q}" stroke="var(--ink)" opacity=".4"/>`;
  for(const [s,c] of [[A,'a'],[B,'b']])h+=`<circle cx="${x(cur)}" cy="${y(s[cur])}" r="5" fill="var(--${c})" stroke="var(--card)" stroke-width="2"/>`;
  $('tip').textContent=`${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][cur%12]} ${2026+(cur/12|0)}: ${Math.round(A[cur])} million with Taiwan, ${Math.round(B[cur])} million without.`}
 v.innerHTML=h};
const mv=e=>{const r=$('ch').getBoundingClientRect();cur=Math.max(12,Math.min(48,Math.round(12+36*(e.clientX-r.left-36)/(r.width-46))));draw()};
$('ch').addEventListener('pointermove',mv);$('ch').addEventListener('pointerdown',mv);
['cu','lo','re'].forEach(i=>$(i).addEventListener('input',calc));calc();
const ro=new ResizeObserver(draw);ro.observe($('ch'));

// China's Gap, end of 2030. The same growth in China's own output applies in peace and in war.
const gap=()=>{const y=+$('gr').value,g=$('go').value/10,world=sold(0,1)[60];
 let p=1.3,home=3,other=5.8,war=6;for(let i=0;i<3;i++){p*=g;home+=p;war+=p;other*=1.9}
 const peace=(world-home-other)/(home+other),hit=(sold(.9,y>10?1e9:y*12)[60]-6)/war;
 $('gro').textContent=y>10?'never':y+' years';$('goo').textContent=g.toFixed(1)+'x a year';
 const f=n=>n<10?n.toFixed(1).replace('.0',''):Math.round(n);
 $('pv').textContent=f(peace)+' times';$('wv').textContent=f(hit)+' times';
 $('pb').style.width=Math.min(100,peace*2)+'%';$('wb').style.width=Math.min(100,hit*2)+'%';
 const q=hit/peace;$('gout').textContent=q>1.1?'China ends up further behind than if it had left Taiwan alone.':q<.9?'China ends up closer than if it had left Taiwan alone.':'It makes little difference to China either way.'};
['gr','go'].forEach(i=>$(i).addEventListener('input',gap));gap();
}
