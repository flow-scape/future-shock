{
const $=i=>document.getElementById(i);
// The Research Funnel: bar lengths are the growth multiples, on a plain scale from 0 to 100
document.querySelectorAll('.tr i[data-w]').forEach(e=>{e.style.width=e.dataset.w+'%'});

// The Hundred-Day Project: people's days + AI's days + waiting days, all shrunk by the experiments skipped
const S=[1,2,5,10,20,50,100];
const run=(share,speed,skip,wait)=>{const work=100-wait,k=1-skip;
 return {p:k*work*(1-share),a:k*work*share/speed,c:k*wait}};
const days=n=>n===0?'0 days':n<1?'under a day':(n<10?n.toFixed(1).replace('.0',''):Math.round(n))+(n===1?' day':' days');
const calc=()=>{const sh=$('sh').value/100,sp=S[$('sp').value],ta=$('ta').value/100,wa=+$('wa').value,r=run(sh,sp,ta,wa),t=r.p+r.a+r.c;
 $('sho').textContent=$('sh').value+'%';$('spo').textContent=sp===1?'same as people':sp+' times faster';$('tao').textContent=$('ta').value+'%';$('wao').textContent=wa+' of 100';
 const top=Math.max(r.p,r.a,r.c);
 for(const k of ['p','a','c']){$(k+'v').textContent=days(r[k]);$(k+'b').style.width=r[k]+'%';$(k+'b').classList.toggle('hot',r[k]===top)}
 const x=100/t,lim=100/((1-ta)*wa);
 $('out').textContent=`The project takes ${days(t)}: ${x.toFixed(1)} times as fast as before. If AI did all the hands-on work instantly, it would reach ${lim.toFixed(1)} times and stop.`};
['sh','sp','ta','wa'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
