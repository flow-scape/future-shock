{
const $=i=>document.getElementById(i);
// Two-layer climate model: average settings from 12 climate models (Geoffroy et al.). Units: W, years, degrees C.
const L=1.11,G=.70,C=7.7,D=106,PACE=.02,DT=.02,AFTER=60;
// Returns yearly temperatures from the start of dimming: a = never dimmed, b = dimmed then stopped.
const run=(years,wind)=>{const a=[],b=[];let T=0,deep=0,hold=0,haze=0;const n=Math.round((years+AFTER)/DT);
 for(let i=0;i<=n;i++){const t=i*DT;
  if(i%Math.round(1/DT)===0){a.push(PACE*t);b.push(PACE*t+T)}
  if(t<years-1e-9){
   // While running, supply exactly the shade that keeps the surface at its starting temperature.
   T=-PACE*t;haze=C*-PACE+L*T+G*(T-deep);hold=haze;deep+=DT*G*(T-deep)/D;T=-PACE*(t+DT);
  }else{
   // After: supply falls in a straight line to zero over the wind-down; haze clears with a one-year fade.
   const s=wind?hold*Math.max(0,1-(t-years)/wind):0;haze+=DT*(s-haze);
   const dT=(haze-L*T-G*(T-deep))/C;deep+=DT*G*(T-deep)/D;T+=DT*dT}}
 return {a,b}};
let A,B,Y,cur=null;
const calc=()=>{Y=+$('yr').value;const w=+$('wd').value;({a:A,b:B}=run(Y,w));
 $('yro').textContent=Y+' years';$('wdo').textContent=w?'over '+w+' years':'all at once';
 let fast=0;for(let i=Y;i+10<=Y+AFTER;i++)fast=Math.max(fast,B[i+10]-B[i]);
 $('out').textContent=`Hidden warming when the dimming stops: ${A[Y].toFixed(1)}°C. Fastest ten years afterward: ${fast.toFixed(2)}°C of warming, ${(fast/.2).toFixed(1)} times the pace of a world that never dimmed.`;draw()};
const draw=()=>{const v=$('rb'),W=v.clientWidth||320,H=240,l=36,R=10,P=12,Q=26,N=A.length-1,mx=Math.ceil(A[N]*2)/2,x=m=>l+(W-l-R)*m/N,y=n=>P+(H-P-Q)*(1-n/mx);
 let h='';for(let n=0;n<=mx+.01;n+=.5)h+=`<line x1="${l}" x2="${W-R}" y1="${y(n)}" y2="${y(n)}" stroke="var(--line)"/><text x="${l-6}" y="${y(n)+4}" text-anchor="end">${n.toFixed(1)}</text>`;
 for(let m=0;m<=N;m+=20)h+=`<text x="${x(m)}" y="${H-6}" text-anchor="${m===0?'start':x(m)>W-30?'end':'middle'}">${m}</text>`;
 h+=`<line x1="${x(Y)}" x2="${x(Y)}" y1="${P}" y2="${H-Q}" stroke="var(--soft)" stroke-dasharray="3 4"/><text x="${x(Y)+(x(Y)>W/2?-6:6)}" y="${P+12}" text-anchor="${x(Y)>W/2?'end':'start'}">Stop begins</text>`;
 const p=s=>s.map((n,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(Math.max(0,n)).toFixed(1)).join('');
 h+=`<path d="${p(A)}" fill="none" stroke="var(--a)" stroke-width="2.5"/><path d="${p(B)}" fill="none" stroke="var(--b)" stroke-width="2.5"/>`;
 if(cur!=null){const c=Math.min(N,cur);h+=`<line x1="${x(c)}" x2="${x(c)}" y1="${P}" y2="${H-Q}" stroke="var(--ink)" opacity=".4"/>`;
  $('tip').textContent=`Year ${c}: ${A[c].toFixed(1)}°C of extra warming if never dimmed, ${Math.max(0,B[c]).toFixed(1)}°C with dimming.`}
 v.innerHTML=h};
const mv=e=>{const r=$('rb').getBoundingClientRect(),N=A.length-1;cur=Math.max(0,Math.min(N,Math.round(N*(e.clientX-r.left-36)/(r.width-46))));draw()};
$('rb').addEventListener('pointermove',mv);$('rb').addEventListener('pointerdown',mv);
['yr','wd'].forEach(i=>$(i).addEventListener('input',calc));calc();
new ResizeObserver(draw).observe($('rb'));
}
