// Lógica da app: prancha, frase, voz, menu dos adultos, edição e cópia de segurança.
// Depende de icons.js (sv, I, CORE, TABS, ALL).
const $=id=>document.getElementById(id);
{
const KEY='prancha.app.v1';
const DEF={photos:{},labels:{},says:{},kinds:{},hidden:[],custom:{},size:'m',rate:0.9,speakTap:true};
let S=structuredClone(DEF);
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)S={...DEF,...s};}catch(e){}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}};
try{navigator.storage?.persist?.()}catch(e){}

// cartões criados pelos adultos entram no mapa ALL
const loadCustom=()=>{for(const t of Object.keys(S.custom))for(const c of S.custom[t])ALL[c.id]=c;};
loadCustom();

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label=c=>S.labels[c.id]||c.t;
const kind=c=>S.kinds[c.id]||c.k;
const speech=c=>S.says[c.id]||(S.labels[c.id]?S.labels[c.id]:(c.say||c.t));
const letter=c=>`<rect x="4" y="4" width="56" height="56" rx="12" fill="#f1f3f5" stroke="#2b2b33" stroke-width="2"/><text x="32" y="44" text-anchor="middle" font-size="32" font-weight="700" fill="#2b2b33" font-family="sans-serif">${esc((label(c)[0]||'?').toUpperCase())}</text>`;
const pic=c=>S.photos[c.id]?`<img alt="" src="${esc(S.photos[c.id])}">`:sv(I[c.id]||letter(c));
const isHidden=id=>S.hidden.includes(id);

let state={tab:'essencial',strip:[]};
let editing=false;

const cardHTML=c=>`<button class="card${isHidden(c.id)?' off':''}" data-id="${c.id}" style="--k:var(--k-${kind(c)})">${pic(c)}<b>${esc(label(c))}</b></button>`;
const visible=list=>editing?list:list.filter(c=>!isHidden(c.id));
const tabCards=t=>[...t.cards,...(S.custom[t.id]||[])];

function render(){
  document.body.className='size-'+S.size;
  $('board').classList.toggle('editing',editing);
  $('editbar').hidden=!editing;
  $('core').innerHTML=visible(CORE).map(cardHTML).join('');
  $('tabs').innerHTML=TABS.map(t=>`<button class="tab" role="tab" data-tab="${t.id}" aria-selected="${t.id===state.tab}" style="--k:var(--k-${t.k})"><i></i>${t.t}</button>`).join('');
  const tab=TABS.find(t=>t.id===state.tab)||TABS[0];
  $('grid').innerHTML=visible(tabCards(tab)).map(cardHTML).join('')+(editing?`<button class="card add" id="addCard"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 12v40M12 32h40" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg><b>Novo cartão</b></button>`:'');
  $('hint').textContent=tab.id==='pessoas'&&!Object.keys(S.photos).length?'Dica para os adultos: carregue sem largar nos três pontos lá em cima e escolha "Editar cartões" para pôr fotos reais da família.':'';
  renderStrip();
  save();
}
function renderStrip(){
  $('phrase').innerHTML=state.strip.map(id=>{const c=ALL[id];return c?`<span class="chip" style="--k:var(--k-${kind(c)})">${pic(c)}${esc(label(c))}</span>`:''}).join('');
  $('phrase').scrollLeft=$('phrase').scrollWidth;
}
function save(){try{sessionStorage.setItem('prancha.state',JSON.stringify(state))}catch(e){}}
function sentence(){
  const w=state.strip.map(id=>ALL[id]).filter(Boolean).map(speech);
  return w.map((x,i)=>i?x.toLowerCase():x.charAt(0).toUpperCase()+x.slice(1)).join(' ');
}

// voz
let voices=[];
const loadV=()=>{try{voices=speechSynthesis.getVoices()}catch(e){}};
try{loadV();speechSynthesis.onvoiceschanged=loadV}catch(e){}
function say(text){
  $('said').textContent=text;
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang='pt-PT';
    const v=voices.find(v=>v.lang==='pt-PT'||v.lang==='pt_PT')||voices.find(v=>/^pt/i.test(v.lang));
    if(v)u.voice=v;
    u.rate=S.rate;
    speechSynthesis.speak(u);
  }catch(e){}
}

// menu dos adultos: carregar sem largar 1,5 s
let holdT=null;
const adult=$('adult');
const stopHold=()=>{clearTimeout(holdT);adult.classList.remove('hold')};
adult.addEventListener('pointerdown',e=>{e.preventDefault();adult.classList.add('hold');holdT=setTimeout(()=>{stopHold();openMenu()},1500)});
for(const ev of ['pointerup','pointerleave','pointercancel'])adult.addEventListener(ev,stopHold);
adult.addEventListener('contextmenu',e=>e.preventDefault());
adult.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openMenu()}});

function openMenu(){
  $('mRate').value=S.rate;$('mRateV').textContent=Math.round(S.rate*100)+'%';
  $('mTap').checked=S.speakTap;
  for(const b of $('mSize').children)b.setAttribute('aria-pressed',b.dataset.v===S.size);
  $('mEdit').textContent=editing?'Terminar edição':'Editar cartões';
  $('mMsg').textContent='';
  $('menu').showModal();
}
$('mClose').addEventListener('click',()=>$('menu').close());
$('mEdit').addEventListener('click',()=>{editing=!editing;$('menu').close();render()});
$('doneEdit').addEventListener('click',()=>{editing=false;render()});
$('mGuide').addEventListener('click',()=>{$('menu').close();$('guia').hidden=false;$('guia').scrollTop=0});
$('gClose').addEventListener('click',()=>{$('guia').hidden=true});
$('mSize').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;S.size=b.dataset.v;persist();for(const x of $('mSize').children)x.setAttribute('aria-pressed',x===b);render()});
$('mRate').addEventListener('input',e=>{S.rate=+e.target.value;$('mRateV').textContent=Math.round(S.rate*100)+'%';persist()});
$('mRate').addEventListener('change',()=>say('Olá, esta é a minha voz'));
$('mTap').addEventListener('change',e=>{S.speakTap=e.target.checked;persist()});

$('mSave').addEventListener('click',()=>{
  const d=new Date(),p=n=>String(n).padStart(2,'0');
  const name=`prancha-copia-${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}.json`;
  const blob=new Blob([JSON.stringify({app:'prancha',v:1,data:S})],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
  $('mMsg').textContent='Cópia guardada como '+name+'. Guarde-a num sítio seguro (por exemplo, no e-mail ou na nuvem).';
});
$('mLoad').addEventListener('change',async e=>{
  const f=e.target.files[0];if(!f)return;
  try{
    const j=JSON.parse(await f.text());
    if(j.app!=='prancha'||!j.data)throw 0;
    S={...DEF,...j.data};loadCustom();persist();render();
    $('mMsg').textContent='Cópia reposta.';
  }catch(err){$('mMsg').textContent='Este ficheiro não é uma cópia da prancha.'}
  e.target.value='';
});

// editar / criar cartão
let cur=null,pending=null,isNew=false;
function openEdit(id){
  isNew=!id;
  cur=id?ALL[id]:{id:'u'+Date.now().toString(36),t:'',k:'c',custom:true};
  pending=null;
  $('dtitle').textContent=isNew?'Novo cartão':'Editar: '+cur.t;
  $('dname').value=isNew?'':label(cur);
  $('dsay').value=S.says[cur.id]||'';
  $('dkind').value=kind(cur);
  $('dhide').checked=isHidden(cur.id);
  $('dhide').parentElement.hidden=isNew;
  $('dreset').hidden=isNew||cur.custom;
  $('ddel').hidden=isNew||!cur.custom;
  $('prev').innerHTML=isNew?sv(letter({t:'?',id:''})):pic(cur);
  $('dfile').value='';
  $('dlg').showModal();
}
$('dfile').addEventListener('change',e=>{
  const f=e.target.files[0];if(!f)return;
  const img=new Image(),url=URL.createObjectURL(f);
  img.onload=()=>{
    const n=320,cv=document.createElement('canvas');cv.width=n;cv.height=n;
    const s=Math.min(img.width,img.height);
    cv.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,n,n);
    pending=cv.toDataURL('image/jpeg',.82);URL.revokeObjectURL(url);
    $('prev').innerHTML=`<img alt="" src="${pending}">`;
  };
  img.src=url;
});
$('dreset').addEventListener('click',()=>{
  for(const m of ['photos','labels','says','kinds'])delete S[m][cur.id];
  S.hidden=S.hidden.filter(x=>x!==cur.id);persist();$('dlg').close();render();
});
$('ddel').addEventListener('click',()=>{
  for(const t of Object.keys(S.custom))S.custom[t]=S.custom[t].filter(c=>c.id!==cur.id);
  for(const m of ['photos','labels','says','kinds'])delete S[m][cur.id];
  delete ALL[cur.id];state.strip=state.strip.filter(x=>x!==cur.id);
  persist();$('dlg').close();render();
});
$('dform').addEventListener('submit',e=>{
  if(e.submitter?.value!=='save')return;
  const n=$('dname').value.trim(),s=$('dsay').value.trim(),k=$('dkind').value;
  if(isNew){
    if(!n&&!pending){e.preventDefault();$('dname').focus();return}
    cur.t=n||'Cartão';cur.k=k;
    (S.custom[state.tab]=S.custom[state.tab]||[]).push({id:cur.id,t:cur.t,k:cur.k,custom:true});
    ALL[cur.id]=S.custom[state.tab].at(-1);
  }else{
    if(n&&n!==cur.t)S.labels[cur.id]=n;else delete S.labels[cur.id];
    if(k!==cur.k)S.kinds[cur.id]=k;else delete S.kinds[cur.id];
    S.hidden=S.hidden.filter(x=>x!==cur.id);if($('dhide').checked)S.hidden.push(cur.id);
  }
  if(s)S.says[cur.id]=s;else delete S.says[cur.id];
  if(pending)S.photos[cur.id]=pending;
  if(!persist())$('hint').textContent='O tablet não tem espaço para guardar mais fotos. Apague algumas ou use fotos mais pequenas.';
  render();
});

// toques
document.addEventListener('click',e=>{
  if(e.target.closest('dialog'))return;
  if(e.target.closest('#addCard')){openEdit(null);return}
  const card=e.target.closest('.card');
  if(card){
    const id=card.dataset.id;
    if(editing){openEdit(id);return}
    state.strip.push(id);if(state.strip.length>12)state.strip.shift();
    renderStrip();save();
    if(S.speakTap)say(speech(ALL[id]));else $('said').textContent='';
    return;
  }
  const tab=e.target.closest('.tab');
  if(tab){state.tab=tab.dataset.tab;render();$('board').scrollTo({top:0})}
});
$('speak').addEventListener('click',()=>{const s=sentence();if(s)say(s)});
$('back').addEventListener('click',()=>{state.strip.pop();renderStrip();$('said').textContent='';save()});
$('clear').addEventListener('click',()=>{state.strip=[];renderStrip();$('said').textContent='';save()});

// manter o ecrã ligado enquanto a app está aberta
let lock=null;
const wake=async()=>{try{if(document.visibilityState==='visible')lock=await navigator.wakeLock?.request('screen')}catch(e){}};
document.addEventListener('visibilitychange',wake);wake();

try{const s=JSON.parse(sessionStorage.getItem('prancha.state')||'null');if(s){state.tab=s.tab||state.tab;state.strip=(s.strip||[]).filter(id=>ALL[id])}}catch(e){}
render();

if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
