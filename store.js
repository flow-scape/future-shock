// Reading state lives only on this device.
const KEY='future-shock';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}};
const save=s=>{try{localStorage.setItem(KEY,JSON.stringify(s));return true}catch{return false}};
const getArticle=id=>(load().articles||{})[id]||{};
const setArticle=(id,patch)=>{const s=load();s.articles=s.articles||{};s.articles[id]={...s.articles[id],...patch};return save(s)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{return false}};
if('serviceWorker' in navigator)navigator.serviceWorker.register(document.documentElement.dataset.root+'sw.js').catch(()=>{});
