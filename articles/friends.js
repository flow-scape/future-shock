{
const $=i=>document.getElementById(i);
// The Other End: per 100 lonely moments. One unit = the comfort of being answered by a person.
const calc=()=>{const r=+$('r').value,c=+$('c').value,b=+$('b').value,you=r,all=r*(1+b/100);
 const set=(k,x)=>{$('v'+k).textContent=Math.round(x);$('b'+k).style.width=Math.max(0,x/2)+'%'};
 set(1,you);set(2,c);set(3,all);set(4,c);
 $('ro').textContent=r+' in 100';$('co').textContent=c+'%';$('bo').textContent=b<0?'costs them '+-b+'%':b+'%';
 const u=c-you,g=c-all,e=1e-9;
 $('out').textContent=Math.abs(g)<e?'Counting everyone, it comes out even.':u>e&&g<0?'The trap: the person talking feels better, and the group as a whole is worse off.':g>0&&u>e?'Better for the person talking, and better counting everyone.':g>0?'Better counting everyone, though not for the person talking.':'Worse counting everyone, and no better for the person talking.'};
['r','c','b'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
