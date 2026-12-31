{
const $=i=>document.getElementById(i);
document.querySelectorAll('.tr i[data-w]').forEach(e=>e.style.width=e.dataset.w+'%');

// The Doubters. Each doubter's limit is spread over a bell curve: middle 40, spread 15 (percent of colleagues refusing).
const below=x=>{const z=(x-40)/15,t=1/(1+.2316419*Math.abs(z)),
 p=.3989423*Math.exp(-z*z/2)*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
const settle=(first,loyal)=>{const rest=100-loyal-first;let out=first;
 for(let i=0;i<500;i++){const n=first+Math.round(rest*below(out));if(n===out)break;out=n}return out};

const show=()=>{const m=+$('ma').value,f=+$('fi').value,c=+$('co').value,gone=settle(f,c),stay=100-gone,need=Math.ceil(60*(100-m)/100);
 $('mao').textContent=m+'%';$('fio').textContent=f;$('coo').textContent=c;
 $('sv').textContent=stay;$('nv').textContent=need;$('sb').style.width=stay+'%';$('nb').style.width=need+'%';
 const v=$('dots'),W=v.clientWidth||320,s=23,L=(W-9*s)/2;let h='';
 for(let i=0;i<100;i++){const x=L+(i%10)*s,y=16+(i/10|0)*s;
  h+=i<c?`<circle cx="${x}" cy="${y}" r="7" fill="var(--a)"/>`:i<stay?`<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="var(--a)" stroke-width="2"/>`:
   `<path d="M${x-5} ${y-5}l10 10m0-10l-10 10" stroke="var(--b)" stroke-width="2.5"/>`}
 v.innerHTML=h;
 $('dout').textContent=stay<need?'The crackdown fails. Too many people said no.':c>=need?'The crackdown succeeds, and the doubters no longer matter. The loyal few are enough.':'The crackdown succeeds, but only because enough doubters went along.'};
['ma','fi','co'].forEach(i=>$(i).addEventListener('input',show));show();
new ResizeObserver(show).observe($('dots'));
}
