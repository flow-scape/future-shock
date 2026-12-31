{
const $=i=>document.getElementById(i);
// Philippines, 2025, in billions of US dollars: office-work revenue and money sent home through banks.
const OFFICE=40.3,HOME=35.6,MAX=42;
const calc=()=>{const lost=$('lost').value/100,stay=$('stay').value/100,now=OFFICE*stay,left=now*(1-lost),gap=now-left;
 $('losto').textContent=$('lost').value+'%';$('stayo').textContent=$('stay').value+'%';
 [now,left,HOME].forEach((n,i)=>{$('o'+i).textContent='$'+n.toFixed(1)+' billion';$('p'+i).style.left='0';$('p'+i).style.width=100*n/MAX+'%'});
 $('say').textContent=gap?`The country loses $${gap.toFixed(1)} billion a year. To fill the gap, Filipinos abroad would have to send home ${Math.round(100*gap/HOME)}% more.`:'Nothing is lost, so there is no gap to fill.'};
['lost','stay'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
