{
const $=i=>document.getElementById(i);
// Yearly chance of death for US men at exact ages 40 to 105 (Social Security 2023 period table)
const Q=[[40,.003115],[50,.005126],[55,.007491],[60,.011337],[65,.016455],[70,.022903],[75,.033802],[80,.055633],[85,.09268],[90,.159458],[95,.262268],[100,.366568],[105,.467998]];
const die=a=>{let i=0;while(i<Q.length-2&&a>Q[i+1][0])i++;const [x,p]=Q[i],[y,q]=Q[i+1];return Math.min(1,Math.exp(Math.log(p)+(a-x)*Math.log(q/p)/(y-x)))};
// One seat, taken at 53. Each year the holder may die or be removed; a term limit ends it outright.
const seat=(extra,out,limit,grip)=>{let here=1,years=0,dead=0;
 for(let t=0;t<120&&t<limit;t++){const d=die(53+t-extra),r=out*(grip?.5**(t/10):1),stay=here*(1-d)*(1-r);dead+=here*d;years+=(here+stay)/2;here=stay}
 return{years,dead}};
if(typeof document!=='undefined'){
document.querySelectorAll('.tr i[data-w]').forEach(e=>{e.style.width=e.dataset.w+'%'});
const calc=()=>{const e=+$('ex').value,p=$('pu').value/100,l=$('tl').checked?18:1e9,g=$('gr').checked,a=seat(0,p,l,g),b=seat(e,p,l,g),n=x=>x.toFixed(1).replace('.0','');
 $('exo').textContent=e+' years';$('puo').textContent=p?$('pu').value+' in 100':'none';
 $('av').textContent=n(a.years)+' years';$('bv').textContent=n(b.years)+' years';
 $('ab').style.width=Math.min(100,a.years*100/60)+'%';$('bb').style.width=Math.min(100,b.years*100/60)+'%';
 const d=b.years-a.years;$('say').textContent=(e===0?'Same lifespans, same reign.':d<.05?'The longer life changes almost nothing.':`The longer life adds ${n(d)} years to the average reign.`)+` ${Math.round(100*b.dead)} in 100 long-lived holders die in the seat.`};
['ex','pu','tl','gr'].forEach(i=>$(i).addEventListener('input',calc));calc();
}else module.exports={seat};
}
