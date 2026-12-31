// Reading state lives only on this device.
const KEY='future-shock';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}};
const save=s=>{try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch{return false}};
const getArticle=id=>(load().articles||{})[id]||{};
const setArticle=(id,patch)=>{const s=load();s.articles=s.articles||{};s.articles[id]={...s.articles[id],...patch};return save(s)};
// The version each section was read at, in order. Older saves only kept a count.
const readAt=s=>s.readAt||(s.done?Array(s.total||0).fill(s.done):Array(s.count||0).fill(s.version||1));
const seen=(s,f)=>!!(s.seen||{})[f.id];
// Changes to parts this reader has already read, and hasn't checked off.
const pending=(a,s)=>(a.updates||[]).filter(u=>readAt(s)[u.sec]<u.v&&!seen(s,u));
const setSeen=(id,f,on)=>setArticle(id,{seen:{...getArticle(id).seen,[f.id]:on}});
const plural=n=>n===1?'1 update to check':n+' updates to check';
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{return false}};
if('serviceWorker' in navigator)navigator.serviceWorker.register(document.documentElement.dataset.root+'sw.js').catch(()=>{});
