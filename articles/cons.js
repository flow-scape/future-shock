{
const $=i=>document.getElementById(i);
// The Exit Door: bar width is people out of 100
document.querySelectorAll('.tr i[data-w]').forEach(e=>{e.style.width=e.dataset.w+'%'});

// The Second Yes: chance that at least one of n attempts gets every approval it needs
const ever=(q,n)=>100*(1-(1-q)**n);
const show=x=>x>99.5&&x<100?'over 99%':x>0&&x<.1?'under 0.1%':(x<10?x.toFixed(1).replace('.0',''):Math.round(x))+'%';
const calc=()=>{const n=+$('n').value,k=+$('k').value,s=$('s').value/100,p=1/k;
 const r=[ever(p,n),ever(p*(s+(1-s)*p),n),ever(p*p,n)];
 r.forEach((x,i)=>{$('v'+(i+1)).textContent=show(x);$('b'+(i+1)).style.width=x+'%'});
 $('no').textContent=n;$('ko').textContent='1 time in '+k;$('so').textContent=$('s').value+'%';
 $('out').textContent=s===0?'With no shared influence, the second person is as good as a stranger.':s===1?'The second person always follows the first. You have one decision with two signatures.':`Shared influence raises the risk from ${show(r[2])} to ${show(r[1])}. One person alone: ${show(r[0])}.`};
['n','k','s'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
