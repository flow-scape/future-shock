{
const $=i=>document.getElementById(i);
// The Hundred-Dollar Bill: bar lengths are dollars per $100 of revenue
document.querySelectorAll('.tr i[data-w]').forEach(e=>{e.style.width=e.dataset.w+'%'});

// The Payback Race. EARN: $ billions a month after serving, selling and overhead (first half of 2026)
const EARN=(16.286-2.380-3.808-1.050)/6,MAX=24;
const payback=(cost,lead,keep)=>cost<=EARN*lead?cost/EARN:keep>0?lead+(cost-EARN*lead)/(EARN*keep):Infinity;
const f=n=>n.toFixed(1).replace('.0','');
const mo=n=>f(n)+(f(n)==='1'?' month':' months');
const calc=()=>{const c=+$('co').value,l=+$('le').value,s=+$('sp').value,k=$('ke').value/100,lead=l/s,p=payback(c,lead,k);
 $('coo').textContent='$'+f(c)+' billion';$('leo').textContent=mo(l);$('spo').textContent=s===1?'not at all':f(s)+' times';$('keo').textContent=$('ke').value+'%';
 $('pv').textContent=p===Infinity?'never':p>60?'over 5 years':mo(p);$('lv').textContent=mo(lead);
 $('pb').style.width=Math.min(100,100*p/MAX)+'%';$('lb').style.width=100*lead/MAX+'%';
 $('pb').classList.toggle('hot',p>lead);
 $('out').textContent=p<=lead?'The model pays for itself before a good copy arrives.':p===Infinity?'The model never earns back its cost.':p>MAX?'The copy arrives first, and payback takes more than two years.':`The copy arrives first. The lab needs another ${mo(p-lead)} on reduced earnings.`};
['co','le','sp','ke'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
