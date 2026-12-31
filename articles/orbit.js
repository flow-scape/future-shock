{
const $=i=>document.getElementById(i);
document.querySelectorAll('.tr i[data-w]').forEach(e=>e.style.width=e.dataset.w+'%');

// All money in thousands of dollars per kilowatt of computing equipment.
const R=.08,LIFE=5,CHIPS=23,BUILDING=15,RUN=.9,SPARES=.05,KG=1000/70;
const yearly=n=>R/(1-(1+R)**-n); // yearly payment that repays 1 over n years
// Share of the computing paid for that is delivered over the chips' life, later work discounted.
// loss: chips lost per year. wait: months idle at the start. fade: yearly fall in the value of a chip's work.
const delivered=(loss,wait=0,fade=0)=>{let got=0,all=0;for(let m=0;m<LIFE*12;m++){const t=(m+.5)/12,w=((1-fade)/(1+R))**t;all+=w;if(m>=wait)got+=w*(1-loss)**t}return got/all};
const ground=(wait,chip=1)=>(CHIPS*chip*(1+SPARES)*yearly(LIFE)+BUILDING*yearly(14))/delivered(0,wait)+RUN;
const orbit=(launch,loss,sat,chip=1,fade=0)=>(CHIPS*chip+sat+launch*KG/1000)*yearly(LIFE)/delivered(loss,0,fade);

const say=(o,g)=>{const q=o/g;return q>=1.995?`costs ${q.toFixed(1)} times as much as the ground`:q>1.015?`costs ${Math.round(100*(q-1))}% more than the ground`:q<.985?`costs ${Math.round(100*(1-q))}% less than the ground`:'costs about the same as the ground'};
const money=n=>'$'+(Math.round(n*10)*100).toLocaleString('en-US');
const calc=()=>{const la=+$('la').value,fa=$('fa').value/100,sa=+$('sa').value,wa=+$('wa').value;
 const g=ground(wa),o=orbit(la,fa,sa),mx=Math.max(g,o);
 $('lao').textContent=la?'$'+la.toLocaleString('en-US')+' a kilogram':'free';$('fao').textContent=$('fa').value+'%';
 $('sao').textContent=sa?'$'+sa+',000 per kilowatt':'free';$('wao').textContent=wa===1?'1 month':wa+' months';
 $('ev').textContent=money(g);$('ov').textContent=money(o);$('eb').style.width=100*g/mx+'%';$('ob').style.width=100*o/mx+'%';
 $('out').textContent=`Orbit ${say(o,g)}.`;
 $('free').textContent=la?`If launch were free, and nothing else changed: orbit ${say(orbit(0,fa,sa),g)}.`:'Launch is already free here.'};
['la','fa','sa','wa'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
