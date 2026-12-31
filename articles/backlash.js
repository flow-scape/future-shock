{
const $=i=>document.getElementById(i);
// The Two Ballots: 50 plus or minus blame, plus longing
const ballots=()=>{const b=+$('bl').value,l=+$('lg').value,s=$('sh').checked?.5:1,out=50+b+l,inn=50-b*s+l;
 const pts=n=>n+(n===1?' point':' points');
 $('blo').textContent=pts(b);$('lgo').textContent=pts(l);
 $('ov').textContent=out;$('iv').textContent=inn;$('ob').style.width=out+'%';$('ib').style.width=inn+'%';
 $('say').textContent=out===50&&inn===50?'Nothing has moved. The parties are level.':inn>50?'The restorers win even on their own watch. The pull of the past beats the blame.':inn===50?'The restorers win from opposition, but only tie on their own watch.':'The restorers win from opposition and lose from office. Mostly, voters are throwing out whoever governs.'};
['bl','lg','sh'].forEach(i=>$(i).addEventListener('input',ballots));ballots();

// The Worry Swap: Pew Research Center, % more concerned than excited, 2021 to 2026
const D=[31,31,46,46,51,56],R=[45,45,59,55,50,49];let cur=null;
const draw=()=>{const v=$('ch'),W=v.clientWidth||320,H=240,L=40,Z=14,P=12,Q=26,x=i=>L+(W-L-Z)*i/5,y=n=>P+(H-P-Q)*(65-n)/40;
 let h='';for(let n=25;n<=65;n+=10)h+=`<line x1="${L}" x2="${W-Z}" y1="${y(n)}" y2="${y(n)}" stroke="var(--line)"/><text x="${L-6}" y="${y(n)+4}" text-anchor="end">${n}%</text>`;
 D.forEach((_,i)=>h+=`<text x="${x(i)}" y="${H-6}" text-anchor="${i===5?'end':i?'middle':'start'}">${2021+i}</text>`);
 h+=`<line x1="${x(3.5)}" x2="${x(3.5)}" y1="${P}" y2="${H-Q}" stroke="var(--soft)" stroke-dasharray="3 4"/>`;
 for(const [s,c] of [[D,'a'],[R,'b']])h+=`<path d="${s.map((n,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(n).toFixed(1)).join('')}" fill="none" stroke="var(--${c})" stroke-width="2.5"/>`+s.map((n,i)=>`<circle cx="${x(i)}" cy="${y(n)}" r="${i===cur?6:3.5}" fill="var(--${c})"/>`).join('');
 if(cur!=null)$('tip').textContent=`${2021+cur}: ${D[cur]}% of Democrats, ${R[cur]}% of Republicans.`;
 v.innerHTML=h};
const mv=e=>{const r=$('ch').getBoundingClientRect();cur=Math.max(0,Math.min(5,Math.round(5*(e.clientX-r.left-40)/(r.width-54))));draw()};
$('ch').addEventListener('pointermove',mv);$('ch').addEventListener('pointerdown',mv);
new ResizeObserver(draw).observe($('ch'));draw();
}
