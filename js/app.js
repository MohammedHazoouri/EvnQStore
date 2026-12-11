(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang=localStorage.getItem('evnq_lang')==='ar'?'ar':'en';
let filter='all', openModel=null, order=null; // order = {model, method, sending, done}
const t=k=>(T[lang][k]??T.en[k]??k);
const L=(o)=>o?(typeof o==='string'?o:(o[lang]||o.en||'')):'';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/*- - - - - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - - */
const CATS=['wedding','Gradution','birthday','Love','christmas','11/11','other'];
/*- - - - - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - -  - - - */
const catOf=m=>CATS.includes(m.category)?m.category:'other';
const IC={
 whatsapp:'<svg viewBox="0 0 24 24"><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5z"/><path d="M9 8.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-.8-.4-1.5-1.1-1.9-1.9l.8-1-1-2z"/></svg>',
 instagram:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/></svg>',
 telegram:'<svg viewBox="0 0 24 24"><path d="M21 3L3 10.5l6 2.2 2 6 3-4 5 3.5z"/><path d="M9 12.7L21 3"/></svg>',
 messenger:'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-9 9c0 3 1.5 5.4 3.8 6.9V22l3.2-1.8A9 9 0 1 0 12 3z"/><path d="M7 14l3.5-4 2.5 2 3.5-3.5"/></svg>'
};
const METHODS=['whatsapp','instagram','telegram','messenger'];
const MNAME={whatsapp:'WhatsApp',instagram:'Instagram',telegram:'Telegram',messenger:'Messenger'};

function setLang(l){
  lang=l; localStorage.setItem('evnq_lang',l);
  const h=document.documentElement; h.lang=l; h.dir=l==='ar'?'rtl':'ltr';
  document.title=t('title'); $('meta[name=description]').content=t('desc');
  $$('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
  $$('[data-i18n-aria]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.i18nAria)));
  $('#lang').textContent=t('langBtn');
  renderFilters(); renderGrid(); renderNotes(); renderFooter();
  if($('#detail').open) renderDetail();
  if($('#orderDlg').open) renderOrder(true);
}
function renderFilters(){
  $('#filters').innerHTML=['all',...CATS.filter(c=>MODELS.some(m=>catOf(m)===c))].map(c=>`<button class="chip${c===filter?' on':''}" data-f="${c}">${t(c)}</button>`).join('');
}
function renderGrid(){
  const list=MODELS.filter(m=>filter==='all'||catOf(m)===filter);
  $('#grid').innerHTML=list.length?list.map(m=>`<article class="card"><img src="${esc(m.image||'images/default.svg')}" onerror="this.onerror=null;this.src='images/default.svg'" alt="${esc(L(m.name))}" loading="lazy" width="400" height="500"><div class="body"><span class="tag">${t(catOf(m))}</span><h3>${esc(L(m.name))}</h3><p>${esc(L(m.description))}</p><button class="btn btn-sm" data-d="${esc(m.id)}">${t('details')}</button></div></article>`).join(''):`<p class="msg">${t('empty')}</p>`;
}
function renderNotes(){ $('#notesList').innerHTML=NOTES.map(n=>`<div>${esc(L(n))}</div>`).join(''); }
function renderFooter(){
  $('#fIg').href=SOCIAL.instagram||'#'; $('#fIg').style.display=SOCIAL.instagram?'':'none';
  const m=$('#fMail'); m.textContent=SOCIAL.email||''; m.href='mailto:'+SOCIAL.email; m.style.display=SOCIAL.email?'':'none';
}
function renderDetail(){
  const m=openModel; if(!m) return;
  $('#detail').innerHTML=`<button class="x" data-close aria-label="${t('close')}">×</button><img class="dimg" src="${esc(m.image||'images/default.svg')}" onerror="this.onerror=null;this.src='images/default.svg'" alt="${esc(L(m.name))}"><div class="dbody"><h2>${esc(L(m.name))}</h2><p>${esc(L(m.description))}</p><dl class="dl"><dt>${t('category')}</dt><dd>${t(catOf(m))}</dd><dt>${t('purpose')}</dt><dd>${esc(L(m.purpose))}</dd><dt>${t('price')}</dt><dd>${esc(m.price||'—')}</dd><dt>${t('duration')}</dt><dd>${esc(L(m.duration)||'—')}</dd></dl><div class="dact">${m.previewUrl?`<a class="btn btn-ghost" href="${esc(m.previewUrl)}" target="_blank" rel="noopener">${t('preview')}</a>`:`<small>${t('noPreview')}</small>`}<button class="btn" data-order>${t('order')}</button></div></div>`;
}
function renderOrder(keep){
  const o=order, m=o.model, d=$('#orderDlg');
  if(o.done){ d.innerHTML=`<button class="x" data-close aria-label="${t('close')}">×</button><div class="dbody ok"><h2>${t('okTitle')}</h2><p>${t('okText')}</p><p style="margin-top:1rem">${t('orderNo')}: <strong>${esc(o.done)}</strong></p></div>`; return; }
  let vals={}; if(keep&&$('#of')){ const f=$('#of'); vals={name:f.name.value,info:f.info.value,notes:f.notes.value}; }
  d.innerHTML=`<button class="x" data-close aria-label="${t('close')}">×</button><div class="dbody"><h2>${t('orderTitle')}</h2><p>${t('orderDesc')}</p>
  <form id="of" novalidate>
   <label for="n">${t('yourName')}</label><input id="n" name="name" autocomplete="name" maxlength="80"><div class="err" data-e="name"></div>
   <label>${t('selected')}</label><div class="sel">${m?esc(L(m.name))+' · '+esc(m.id):'—'}</div><div class="err" data-e="model"></div>
   <fieldset><legend>${t('contactHow')}</legend><div class="methods">${METHODS.map(k=>`<button type="button" class="m${o.method===k?' on':''}" data-m="${k}">${IC[k]}${MNAME[k]}</button>`).join('')}</div><div class="err" data-e="method"></div></fieldset>
   <label for="i">${o.method?t('ph_'+o.method):t('contactInfo')}</label><input id="i" name="info" maxlength="120" ${o.method?`placeholder="${esc(t('ex_'+o.method))}"`:`disabled placeholder="${esc(t('pickMethod'))}"`} dir="ltr" style="text-align:start"><div class="err" data-e="info"></div>
   <label for="x">${t('extra')}</label><textarea id="x" name="notes" rows="3" maxlength="600"></textarea>
   <div class="err form-err" data-e="form" hidden></div>
   <div class="dact"><button class="btn" id="sub" type="submit">${t('submit')}</button></div></form></div>`;
  const f=$('#of'); if(vals.name!==undefined){f.name.value=vals.name;f.info.value=vals.info;f.notes.value=vals.notes;}
}
function validate(f){
  const o=order, e={}, name=f.name.value.trim(), info=f.info.value.trim();
  if(!name) e.name=t('eName');
  if(!o.model) e.model=t('eModel');
  if(!o.method) e.method=t('eMethod');
  else if(!info) e.info=t('eContact');
  else if(o.method==='whatsapp'){ const d=info.replace(/[\s()\-+.]/g,''); if(!/^\d{7,15}$/.test(d)) e.info=t('eWhatsapp'); }
  else if(info.replace(/^@/,'').length<3) e.info=t('eShort');
  $$('#of [data-e]').forEach(x=>{x.textContent=e[x.dataset.e]||''; if(x.dataset.e==='form')x.hidden=true;});
  return Object.keys(e).length?null:{name,info};
}
async function submit(ev){
  ev.preventDefault(); const o=order; if(o.sending) return;
  const f=$('#of'), v=validate(f); if(!v) return;
  const fe=$('[data-e=form]'); fe.hidden=true;
  if(!/^https:\/\/script\.google\.com\//.test(GOOGLE_SCRIPT_URL)){ fe.textContent=t('eConf'); fe.hidden=false; return; }
  o.sending=true; const b=$('#sub'); b.disabled=true; b.textContent=t('sending');
  o.rid=o.rid||('r'+Date.now().toString(36)+Math.random().toString(36).slice(2,8));
  const payload={requestId:o.rid,name:v.name,lang,modelId:o.model.id,modelName:L(o.model.name),price:o.model.price||'',method:o.method,contact:v.info,notes:f.notes.value.trim()};
  const ctl=new AbortController(), to=setTimeout(()=>ctl.abort(),25000);
  try{
    // text/plain avoids a CORS preflight, which Apps Script cannot answer; the response is still readable.
    const r=await fetch(GOOGLE_SCRIPT_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:ctl.signal});
    const j=await r.json();
    if(j&&j.ok&&j.orderId){ o.done=j.orderId; renderOrder(); }
    else throw new Error('server');
  }catch(err){
    o.sending=false; b.disabled=false; b.textContent=t('submit');
    fe.textContent=err.message==='server'?t('eServer'):t('eNet'); fe.hidden=false;
  }finally{clearTimeout(to);}
}
function openOrder(m){ order={model:m,method:'',sending:false,done:null}; renderOrder(); $('#detail').close(); $('#orderDlg').showModal(); }

document.addEventListener('click',e=>{
  const c=e.target.closest('[data-f],[data-d],[data-close],[data-order],[data-m]'); 
  if(e.target.tagName==='DIALOG') e.target.close();
  if($('#links').classList.contains('open')&&e.target.closest('#links a')) $('#links').classList.remove('open');
  if(!c) return;
  if(c.dataset.f){filter=c.dataset.f;renderFilters();renderGrid();}
  else if(c.dataset.d){openModel=MODELS.find(m=>m.id===c.dataset.d);renderDetail();$('#detail').showModal();}
  else if(c.hasAttribute('data-close')) c.closest('dialog').close();
  else if(c.hasAttribute('data-order')) openOrder(openModel);
  else if(c.dataset.m){order.method=c.dataset.m;renderOrder(true);$('#i').focus();}
});
document.addEventListener('submit',e=>{ if(e.target.id==='of') submit(e); });
$('#lang').addEventListener('click',()=>setLang(lang==='en'?'ar':'en'));
$('#burger').addEventListener('click',()=>$('#links').classList.toggle('open'));
setLang(lang);
})();
