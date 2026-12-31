{
const $=i=>document.getElementById(i);
document.querySelectorAll('.tr i[data-w]').forEach(e=>{e.style.left='0';e.style.width=e.dataset.w+'%'});
// The Patient Owner. r = machine-owned wealth divided by everyone else's. Each year r grows by (edge - levy).
const S=[.1,.5,1,2,5,10],YEARS=[25,50,100];
const calc=()=>{const s=S[$('st').value],e=+$('ed').value,l=+$('lv').value,g=1+(e-l)/100,r0=s/(100-s),share=y=>{const r=r0*g**y;return 100*r/(1+r)};
 $('sto').textContent=s+'%';$('edo').textContent=e+(e===1?' point':' points')+' a year';$('lvo').textContent=l?l+(l===1?' point':' points')+' a year':'none';
 YEARS.forEach((y,i)=>{const v=share(y);$('v'+i).textContent=(v<.095?'under 0.1':v>99?'over 99':v<10?v.toFixed(1):Math.round(v))+'%';$('b'+i).style.left='0';$('b'+i).style.width=v+'%'});
 const half=g>1?Math.ceil(Math.log(1/r0)/Math.log(g)):0;
 $('say').textContent=g>1?`Machines own half of everything after about ${half} years.`:g===1?'The levy cancels the advantage. Their share never grows.':'The levy outweighs the advantage. Their share shrinks.'};
['st','ed','lv'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
