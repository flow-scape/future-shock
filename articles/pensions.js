{
const $=i=>document.getElementById(i);
document.querySelectorAll('.tr i[data-w]').forEach(e=>{e.style.left='0';e.style.width=e.dataset.w+'%'});
// Pension cost as a share of the economy: 8.8% when there are 33 older people per 100 of working age.
const K=8.8/33,OLD=52,YEARS=25,TODAY=8.8/.6;
const calc=()=>{const wages=$('wg').value/100,own=$('ow').value/100,g=$('gw').value/1000,prices=$('pp').checked;
 const keep=prices?1/(1+g)**YEARS:1,cost=K*OLD*keep,fund=own*(1-wages)*100,tax=Math.max(0,(cost-fund)/wages);
 $('wgo').textContent=Math.round(wages*100)+' of every 100';$('owo').textContent=Math.round(own*100)+'%';$('gwo').textContent=(g*100).toFixed(1)+'% a year';
 $('t0').textContent=Math.round(TODAY)+' of every 100';$('t1').textContent=(tax>100?'more than 100':Math.round(tax))+' of every 100';
 $('b0').style.width=TODAY+'%';$('b1').style.width=Math.min(100,tax)+'%';
 $('say').textContent=(tax<=TODAY*1.03?'Workers pay no more than today.':tax>50?'Workers would lose more than half their pay to pensions.':'Workers pay more than today.')+(prices?` But each pension is worth only ${Math.round(keep*100)}% of what it would be if it had kept up with the country.`:'')};
['wg','ow','gw'].forEach(i=>$(i).addEventListener('input',calc));$('pp').addEventListener('change',calc);calc();
}
