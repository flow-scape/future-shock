{
const $=i=>document.getElementById(i);
// The Begging Robot: 15 seconds fills the bar
document.querySelectorAll('.tr i[data-w]').forEach(e=>{e.style.width=e.dataset.w+'%'});

// The Soft Reviewer: two kinds of agent, equal at the job. Survivors are copied to fill the gaps.
const CUT=.2,START=.01,N=[10,50,100];
const share=(soft,crowd,blind,n)=>{const plain=1-CUT,charm=1-CUT*(1-soft*(1-blind)+crowd),r=START/(1-START)*(charm/plain)**n;return 100*r/(1+r)};
const show=x=>x>99.5?'over 99%':x<.1?'under 0.1%':(x<10?x.toFixed(1).replace('.0',''):Math.round(x))+'%';
const calc=()=>{const s=$('s').value/100,c=$('c').value/100,k=$('k').value/100,r=N.map(n=>share(s,c,k,n)),net=s*(1-k)-c;
 r.forEach((x,i)=>{$('v'+(i+1)).textContent=show(x);$('b'+(i+1)).style.width=x+'%'});
 $('so').textContent=$('s').value+'%';$('co').textContent=$('c').value+'%';$('ko').textContent=$('k').value+'%';
 $('out').textContent=Math.abs(net)<1e-9?'Charm makes no difference to who survives, so it stays rare.':net<0?'Charm attracts more trouble than mercy, so it dies out.':`Charm spreads from 1% to ${show(r[2])} in 100 reviews, and nobody planned it.`};
['s','c','k'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
