{
const $=i=>document.getElementById(i);
// The Zero Test: share of each price that is energy, in percent
const share={ai:7,al:30,wa:35,ho:60,hy:62};
const zero=()=>{const p=+$('pr').value;$('pro').textContent=p===100?"today's price":p?p+'% of today':'free';
 for(const k in share){const left=Math.round(100-share[k]*(1-p/100));$(k+'v').textContent=p===100?'100, as today':left+' left';$(k+'b').style.width=left+'%'}
 $('zout').textContent=p===100?'Slide energy down to free.':p?'Falling, but not evenly.':'Energy is free. Everything still has a price.'};
$('pr').addEventListener('input',zero);zero();

// The Idle Machine: dollars per kilogram of hydrogen
const YEARLY=.08/(1-1.08**-20)+.03; // repay over 20 years at 8%, plus 3% a year upkeep
const KWH=33.3/.63,FULL=8000;       // electricity per kilogram; hours a year on paid power
const cost=(machine,hours,price)=>machine*YEARLY*KWH/hours+price*KWH/1000;
const idle=()=>{const h=+$('hr').value,m=+$('ma').value,p=+$('po').value,f=cost(m,h,0),d=cost(m,FULL,p),x=cost(m,FULL,p*(1-h/FULL)),mx=Math.max(f,d);
 $('hro').textContent=h.toLocaleString('en-US')+' of 8,760';$('mao').textContent='$'+m.toLocaleString('en-US')+' per kilowatt';$('poo').textContent='$'+p+' per megawatt-hour';
 $('fv').textContent='$'+f.toFixed(2);$('dv').textContent='$'+d.toFixed(2);$('fb').style.width=100*f/mx+'%';$('db').style.width=100*d/mx+'%';$('xv').textContent='$'+x.toFixed(2);$('xb').style.width=100*x/mx+'%';
 const q=f/d;$('iout').textContent=q>1.95?`Running only on free power costs ${q.toFixed(1)} times as much as paying for it all.`:q>1.03?`Running only on free power costs ${Math.round(100*(q-1))}% more than paying for it all.`:q<.97?`Running only on free power costs ${Math.round(100*(1-q))}% less than paying for it all.`:'Free-only and paid-only tie.'};
['hr','ma','po'].forEach(i=>$(i).addEventListener('input',idle));idle();
}
