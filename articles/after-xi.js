{
const $=i=>document.getElementById(i);
// The Funeral Test
document.querySelectorAll('.tr i[data-w]').forEach(e=>{e.style.width=e.dataset.w+'%'});

// The Heir's Hand. UN medium projection: [year, % aged 0-14, % aged 65+]
const D=[[2026,14.8,15.1],[2030,12.1,18.3],[2035,9.5,22.8],[2040,9.4,26.6],[2045,9.7,28.5]],per=(k,o)=>(100-k-o)/o,M=per(40.3,4),MAX=15;
const at=y=>{let i=0;while(i<D.length-2&&y>D[i+1][0])i++;
 const [a,k,o]=D[i],[b,l,p]=D[i+1],t=(y-a)/(b-a);return per(k+(l-k)*t,o+(p-o)*t)};
$('mv').textContent=Math.round(M);$('mb').style.width=100*M/MAX+'%';
const go=()=>{const y=+$('yr').value,n=at(y);
 $('yro').textContent=y;$('xl').textContent='When Xi goes, '+y;$('xv').textContent=n.toFixed(1);$('xb').style.width=100*n/MAX+'%';
 $('out').textContent=`Xi would turn ${y-1953} that year. His successor would have ${n.toFixed(1)} working-age people for each older person. Mao's had ${Math.round(M)}.`};
$('yr').addEventListener('input',go);go();
}
