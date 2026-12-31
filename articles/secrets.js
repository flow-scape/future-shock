{
const $=i=>document.getElementById(i),big=n=>n.toLocaleString('en-US');
const round=n=>{const p=10**Math.max(0,Math.floor(Math.log10(n))-1);return Math.round(n/p)*p};

// Locks a Year: minutes in a year / minutes per lock * machines
const TIMES=[[9,'9 minutes'],[18,'18 minutes'],[1440,'1 day'],[14400,'10 days'],[139680,'97 days']],DAY=45e9;
const locks=(min,n)=>525600/min*n;
const door=()=>{const [m,t]=TIMES[+$('mi').value],n=10**$('ma').value,k=locks(m,n),y=round(DAY/k);
 $('mio').textContent=t;$('mao').textContent=big(n);
 $('lout').textContent=`About ${big(round(k))} locks a year.`;
 $('lday').textContent=`For scale: at that pace, one day of connections at a single large network (45 billion) would take about ${y>=1e9?big(y/1e9)+' billion':y>=1e6?big(y/1e6)+' million':big(y)} years to open.`};
['mi','ma'].forEach(i=>$(i).addEventListener('input',door));door();

// The Boredom Line: value starts at 10 times a human's reading cost and halves every h years
const HALF=[[1/12,'month'],[.5,'6 months'],[1,'year'],[2,'2 years'],[5,'5 years'],[10,'10 years'],[20,'20 years']],START=10,SPAN=40;
const until=(h,cost)=>h*Math.log2(START/cost);
const say=y=>y<1.95?Math.round(y*12)+' months':Math.round(y)+' years';
const bore=()=>{const [h,t]=HALF[+$('hl').value],c=10**-$('ch').value,a=until(h,1),b=until(h,c);
 $('hlo').textContent=t;$('cho').textContent=big(10**$('ch').value)+' times';
 $('bout').textContent=`Worth a person's time for about ${say(a)}. Worth an AI's time for about ${say(b)}.`;
 const v=$('bo'),W=v.clientWidth||320,H=240,L=10,R=10,P=12,Q=26,x=y=>L+(W-L-R)*y/SPAN,y=n=>P+(H-P-Q)*(1-Math.log10(n))/6.5;
 let s='';for(let i=0;i<=4;i++)s+=`<text x="${x(i*10)}" y="${H-6}" text-anchor="${i===4?'end':i?'middle':'start'}">${i?i*10+(i===4?' years':''):'now'}</text>`;
 for(const [n,l,k] of [[1,'a person stops reading','a'],[c,'an AI stops reading','b']])s+=`<line x1="${L}" x2="${W-R}" y1="${y(n)}" y2="${y(n)}" stroke="var(--${k})" stroke-width="2" stroke-dasharray="5 4"/><text x="${W-R}" y="${y(n)-6}" text-anchor="end">${l}</text>`;
 const end=Math.min(SPAN,h*Math.log2(START/10**-5.5));
 s+=`<line x1="${x(0)}" y1="${y(START)}" x2="${x(end)}" y2="${y(START*2**(-end/h))}" stroke="var(--ink)" stroke-width="2.5"/>`;
 for(const [q,n,k] of [[a,1,'a'],[b,c,'b']])if(q<=SPAN)s+=`<circle cx="${x(q)}" cy="${y(n)}" r="5" fill="var(--${k})" stroke="var(--card)" stroke-width="2"/>`;
 v.innerHTML=s};
['hl','ch'].forEach(i=>$(i).addEventListener('input',bore));bore();
new ResizeObserver(bore).observe($('bo'));
}
