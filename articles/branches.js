{
const $=i=>document.getElementById(i);
// Time Apart: 100 years to 1 million, each step multiplies the time
document.querySelectorAll('.tr i[data-to]').forEach(e=>{e.style.left='0';e.style.width=100*(Math.log10(+e.dataset.to)-2)/4+'%'});

// The Height Gap: centimeters, one step per 25-year generation
const GAIN=2.5,N=8,PARENTS=10000;
const run=(cross,head)=>{const g=[0];for(let t=1;t<=N;t++)g.push((1-cross)*(g[t-1]+(t<=head?GAIN:0)));return g};
let A,B;
const draw=()=>{const v=$('ch'),W=v.clientWidth||320,H=240,L=30,R=12,P=12,Q=26,x=t=>L+(W-L-R)*t/N,y=n=>P+(H-P-Q)*(1-n/20);
 let h='';for(let n=0;n<=20;n+=5)h+=`<line x1="${L}" x2="${W-R}" y1="${y(n)}" y2="${y(n)}" stroke="var(--line)"/><text x="${L-6}" y="${y(n)+4}" text-anchor="end">${n}</text>`;
 [0,2,4,6,8].forEach(t=>h+=`<text x="${x(t)}" y="${H-6}" text-anchor="${t===8?'end':t?'middle':'start'}">${t*25}${t===8?' years':''}</text>`);
 const p=s=>s.map((n,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(n).toFixed(1)).join('');
 h+=`<path d="${p(A)}" fill="none" stroke="var(--a)" stroke-width="2.5"/><path d="${p(B)}" fill="none" stroke="var(--b)" stroke-width="2.5"/>`;
 v.innerHTML=h};
const calc=()=>{const c=+$('cr').value,s=+$('hs').value;
 A=run(0,s);B=run(c/100,s);
 $('cro').textContent=c+'%';$('hso').textContent=s===N?'never shared':s*25+' years';
 const top=Math.max(...B),end=B[N],f=n=>n<.05?'almost 0':n.toFixed(1);
 $('out').textContent=top-end>.05?`The gap peaks at ${f(top)} cm and is ${f(end)} cm after 200 years.`:`The gap is ${f(end)} cm after 200 years.`;
 const k=PARENTS*c/200;
 $('sp').textContent=c?`Newcomers per generation: ${k.toLocaleString('en-US')}. About 1 is enough to stop groups drifting apart by luck alone.`:'Newcomers per generation: none. The groups could now drift apart, but 200 years is far too short to make two species.';
 draw()};
['cr','hs'].forEach(i=>$(i).addEventListener('input',calc));calc();
new ResizeObserver(draw).observe($('ch'));
}
