{
const $=i=>document.getElementById(i);
// The Robot Count. Shipments start at 50,000 in 2026 and grow by a fixed share until a factory ceiling.
const JOBS=1.8e9,FIRST=5e4,Y0=2026,Y1=2070;
const share=(grow,work,life,cap)=>{const made=[];let p=FIRST;
 return Array.from({length:Y1-Y0+1},()=>{made.push(Math.min(p,cap));p=Math.min(cap,p*(1+grow));
  return Math.min(1,made.slice(-life).reduce((a,b)=>a+b)*work/JOBS)})};
const when=(s,t)=>{const i=s.findIndex(n=>n>=t);return i<0?null:Y0+i};
let S,cur=null;
const calc=()=>{const g=+$('gr').value,w=+$('wo').value/4,l=+$('li').value,c=+$('ca').value;
 S=share(g/100,w,l,c*1e6);
 $('gro').textContent=g+'% a year';$('woo').textContent=w===1?'1 person':w<1?(w===.5?'half a person':w===.25?'a quarter of a person':'three quarters of a person'):w+' people';
 $('lio').textContent=l+' years';$('cao').textContent=c+' million a year';
 const a=when(S,.1),b=when(S,.5),top=Math.min(100,Math.round(c*1e6*l*w/JOBS*100));
 $('out').textContent=(a?`A tenth of physical work in ${a}. `:'Robots don\'t reach a tenth of physical work by 2070. ')+(b?`Half in ${b}.`:'They don\'t reach half by 2070.');
 $('top').textContent=top>=100?'With the factories at full tilt, there would be enough robots for all of it.':`With the factories at full tilt, robots could never do more than about ${top}% of it.`;draw()};
const draw=()=>{const v=$('ch'),W=v.clientWidth||320,H=240,L=42,R=10,P=12,Q=26,x=i=>L+(W-L-R)*i/(Y1-Y0),y=n=>P+(H-P-Q)*(1-n);
 let h='';for(const n of [0,.25,.5,.75,1])h+=`<line x1="${L}" x2="${W-R}" y1="${y(n)}" y2="${y(n)}" stroke="var(--line)"/><text x="${L-6}" y="${y(n)+4}" text-anchor="end">${n*100}%</text>`;
 [2030,2040,2050,2060,2070].forEach(t=>h+=`<text x="${x(t-Y0)}" y="${H-6}" text-anchor="${t===Y1?'end':'middle'}">${t}</text>`);
 h+=`<path d="${S.map((n,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(n).toFixed(1)).join('')}" fill="none" stroke="var(--b)" stroke-width="2.5"/>`;
 if(cur!=null){h+=`<line x1="${x(cur)}" x2="${x(cur)}" y1="${P}" y2="${H-Q}" stroke="var(--ink)" opacity=".4"/><circle cx="${x(cur)}" cy="${y(S[cur])}" r="5" fill="var(--b)" stroke="var(--card)" stroke-width="2"/>`;
  const q=S[cur]*100;$('tip').textContent=`${Y0+cur}: robots could do ${q<.1?'less than 0.1':q<10?q.toFixed(1):Math.round(q)}% of the world's physical work.`}
 v.innerHTML=h};
const mv=e=>{const r=$('ch').getBoundingClientRect();cur=Math.max(0,Math.min(Y1-Y0,Math.round((Y1-Y0)*(e.clientX-r.left-42)/(r.width-52))));draw()};
$('ch').addEventListener('pointermove',mv);$('ch').addEventListener('pointerdown',mv);
['gr','wo','li','ca'].forEach(i=>$(i).addEventListener('input',calc));calc();
new ResizeObserver(draw).observe($('ch'));

// The Break-Even Wage. Dollars per hour of human-equivalent work: 5-year life, 8% cost of money, upkeep 20% of price a year.
const YEARLY=.08/(1-1.08**-5)+.2,wage=(price,hours,speed)=>price*YEARLY/(hours*speed);
const pay=()=>{const p=+$('pr').value*1000,s=$('sp').value/100,h=+$('ho').value,a=wage(p,4000,s),b=wage(p,h,s),f=n=>'$'+(n<10?n.toFixed(2):Math.round(n));
 $('pro').textContent='$'+p.toLocaleString('en-US');$('spo').textContent=$('sp').value+'%';$('hoo').textContent=h.toLocaleString('en-US');
 $('av').textContent=f(a)+' an hour';$('bv').textContent=f(b)+' an hour';$('ab').style.width=Math.min(100,a)+'%';$('bb').style.width=Math.min(100,b)+'%';
 $('pout').textContent=`On scattered jobs, the robot only pays if the person costs more than ${f(b)} an hour.`};
['pr','sp','ho'].forEach(i=>$(i).addEventListener('input',pay));pay();
}
