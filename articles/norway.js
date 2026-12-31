{
const $=i=>document.getElementById(i);
document.querySelectorAll('.tr i[data-w]').forEach(e=>{e.style.left='0';e.style.width=e.dataset.w+'%'});
// Out of every 100 dollars earned, the government spends NEED.
const NEED=40;
const calc=()=>{const wages=+$('wa').value,own=$('ow').value/100,cit=$('ci').value/100;
 const straight=own*(100-wages)*(1-cit),free=Math.min(NEED,straight),tax=NEED-free,rate=100*tax/(100-straight),share=Math.round(100*free/NEED);
 $('wao').textContent=wages+' of every 100';$('owo').textContent=Math.round(own*100)+'%';$('cio').textContent=Math.round(cit*100)+'%';
 $('av').textContent=share+'%';$('tv').textContent=100-share+'%';$('ab').style.width=share+'%';$('tb').style.width=100-share+'%';
 $('say').textContent=straight>=NEED?'This government could run without taxing anyone.':`The tax rate is ${Math.round(rate)}%. After tax, people together keep ${Math.round(100-straight-tax)} of every 100 dollars earned.`};
['wa','ow','ci'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
