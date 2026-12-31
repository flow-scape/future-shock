{
const $=i=>document.getElementById(i);
// Catching Up. Work a chip dollar buys: 1 today, growing 49% a year in the past, at rate g after today.
const G=1.49,N=100,Y=12,WEAR=.05,HEAD=5;
const run=(g,lag,sp)=>{const q=t=>(t<0?G:g)**t,k=Math.exp(-WEAR/N);let a=0,b=0;const r=[0];r.hit=null;
 for(let i=0;i<HEAD*N;i++){const t=(i+.5)/N;a+=q(-t)*Math.exp(-WEAR*t)/N}
 for(let i=0;i<Y*N;i++){const t=(i+.5)/N;a=a*k+q(t)/N;b=b*k+sp*q(t-lag)/N;
  if(r.hit===null&&b/a>=.8)r.hit=(i+1)/N;if((i+1)%N===0)r.push(100*b/a)}
 return r};
let A,B,cur=null;
const calc=()=>{const lag=+$('la').value,sp=$('sp').value/100,g=1+$('gr').value/100;
 A=run(G,lag,sp);B=run(g,lag,sp);
 $('lao').textContent=lag?lag+(lag===1?' year':' years'):'none';
 $('spo').textContent=$('sp').value+'%';$('gro').textContent=$('gr').value==='0'?'not at all':$('gr').value+'% a year';
 const f=r=>r.hit===null?`only reaches ${Math.round(r[Y])}% by year ${Y}`:`reaches 80% of the leader after ${r.hit.toFixed(1)} years`;
 $('out').textContent=`If chips keep improving, the latecomer ${f(A)}. If they slow, it ${f(B)}.`;draw()};
const draw=()=>{const v=$('ch'),W=v.clientWidth||320,H=240,L=44,R=10,P=12,Q=26,mx=Math.max(100,Math.ceil(Math.max(...A,...B)/50)*50),st=mx>150?50:25,
 x=t=>L+(W-L-R)*t/Y,y=n=>P+(H-P-Q)*(1-n/mx);
 let h='';for(let n=0;n<=mx;n+=st)h+=`<line x1="${L}" x2="${W-R}" y1="${y(n)}" y2="${y(n)}" stroke="var(--line)"/><text x="${L-6}" y="${y(n)+4}" text-anchor="end">${n}%</text>`;
 [0,4,8,12].forEach((t,i)=>h+=`<text x="${x(t)}" y="${H-6}" text-anchor="${i===3?'end':i?'middle':'start'}">${i?'Year '+t:'Today'}</text>`);
 const p=s=>s.map((n,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(n).toFixed(1)).join('');
 h+=`<path d="${p(A)}" fill="none" stroke="var(--a)" stroke-width="2.5"/><path d="${p(B)}" fill="none" stroke="var(--b)" stroke-width="2.5"/>`;
 if(cur!==null){h+=`<line x1="${x(cur)}" x2="${x(cur)}" y1="${P}" y2="${H-Q}" stroke="var(--ink)" opacity=".4"/>`;
  for(const [s,c] of [[A,'a'],[B,'b']])h+=`<circle cx="${x(cur)}" cy="${y(s[cur])}" r="5" fill="var(--${c})" stroke="var(--card)" stroke-width="2"/>`;
  $('tip').textContent=`Year ${cur}: ${Math.round(A[cur])}% of the leader if chips keep improving, ${Math.round(B[cur])}% if they slow.`}
 v.innerHTML=h};
const mv=e=>{const r=$('ch').getBoundingClientRect();cur=Math.max(0,Math.min(Y,Math.round(Y*(e.clientX-r.left-44)/(r.width-54))));if(cur)draw()};
$('ch').addEventListener('pointermove',mv);$('ch').addEventListener('pointerdown',mv);
['la','sp','gr'].forEach(i=>$(i).addEventListener('input',()=>{cur=null;$('tip').textContent='Touch the chart for values.';calc()}));calc();
new ResizeObserver(draw).observe($('ch'));

// Keep or Replace, in $ billion a year for one gigawatt (Epoch AI). The age at which a new chip's
// whole cost per unit of work falls below what keeping the old one still costs.
const keep=()=>{const g=1+$('ef').value/100,m=+$('el').value,x=.6*(m-1),yrs=o=>Math.log((8.5+x)/(o+x))/Math.log(g);
 $('efo').textContent=$('ef').value+'% a year';$('elo').textContent=m===1?"today's price":m+" times today's";
 [['s',yrs(.9)],['t',yrs(3.5)]].forEach(([i,n])=>{$(i+'v').textContent=n>20?'over 20 years':n.toFixed(1)+' years';$(i+'b').style.width=Math.min(100,n*5)+'%'})};
['ef','el'].forEach(i=>$(i).addEventListener('input',keep));keep();
}
