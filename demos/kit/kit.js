/* Shared helpers for AutoCrew Agents demo pages */
(()=>{
'use strict';
const K=window.K={};
K.$=s=>document.querySelector(s);
K.$$=s=>[...document.querySelectorAll(s)];
K.E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
K.sleep=ms=>new Promise(r=>setTimeout(r,matchMedia('(prefers-reduced-motion: reduce)').matches?Math.min(ms,60):ms));
const I={
 check:'<path d="M20 6 9 17l-5-5"/>',warn:'<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 2.5 17.5A2 2 0 0 0 4.2 20.5h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
 shield:'<path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6z"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',mail:'<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',inbox:'<path d="M4 13h4l2 3h4l2-3h4"/><path d="M5 5h14l1 8v6H4v-6z"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',ban:'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
 doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 msg:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',db:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
 send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
 box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
 truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',play:'<path d="M7 4v16l13-8z"/>',
 video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',hash:'<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>'};
K.I=I;
K.ic=(n,c='ic')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]||''}</svg>`;
let t0=null;
/* Agent activity feed: kind = tool | guard | warn | think | wr */
K.ev=(kind,icon,title,sub,feedSel='#feed')=>{
  const f=K.$(feedSel);if(!f)return;
  const e=f.querySelector('.aempty');if(e)e.remove();
  if(t0===null)t0=performance.now();
  const s=((performance.now()-t0)/1000).toFixed(1)+'s';
  const d=document.createElement('div');d.className='ev '+kind;
  d.innerHTML=`<span class="dot">${K.ic(icon)}</span><div>${K.E(title)}${sub?`<small>${K.E(sub)}</small>`:''}</div><span class="ms">${s}</span>`;
  f.prepend(d);
};
K.resetFeed=(html='',feedSel='#feed')=>{const f=K.$(feedSel);if(f)f.innerHTML=html;t0=null};
let tt;
K.toast=msg=>{let t=K.$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
/* Two-view switch: buttons .vs [data-v], body[data-view] */
K.setView=(v,cb)=>{document.body.dataset.view=v;K.$$('.vs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));
  const vb=K.$('#vbar'),nav=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navh'))||64;
  if(vb){const top=vb.getBoundingClientRect().top;if(top>nav+2||top<nav-2){}}
  if(cb)cb(v)};
K.initViews=cb=>K.$$('.vs button').forEach(b=>b.addEventListener('click',()=>{
  const vb=K.$('#vbar'),before=vb?vb.getBoundingClientRect().top:0;
  K.setView(b.dataset.v,cb);
  /* keep the switch in the same place on screen after the view changes */
  if(vb){const after=vb.getBoundingClientRect().top;if(Math.abs(after-before)>1)scrollBy({top:after-before,behavior:'instant'})}
}));
/* named icons placed by the page builder */
K.$$('[data-ic]').forEach(e=>{e.outerHTML=K.ic(e.dataset.ic)});

/* phone: tables in the team view stack into cards; labels come from the header */
K.stackTables=()=>K.$$('.tv table').forEach(t=>{const h=[...t.querySelectorAll('thead th')].map(x=>x.textContent.trim());if(!h.length)return;t.classList.add('stk');
  const lab=()=>t.querySelectorAll('tbody tr').forEach(r=>[...r.children].forEach((td,i)=>{if(!td.hasAttribute('data-l'))td.setAttribute('data-l',h[i]||'')}));
  lab();if(!t._mo){t._mo=new MutationObserver(lab);t._mo.observe(t,{childList:true,subtree:true})}});
document.addEventListener('DOMContentLoaded',()=>K.stackTables());
/* nav edge and reveal on scroll */
document.addEventListener('DOMContentLoaded',()=>{
  const nav=K.$('#nav');if(nav){const onS=()=>nav.classList.toggle('sc',scrollY>8);addEventListener('scroll',onS,{passive:true});onS()}
  const els=K.$$('.rv');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('on'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
});
})();
/* hide the view switch once the demo is scrolled past (Dec 19 polish) */
(()=>{const h=document.getElementById('how'),b=document.querySelector('.vbar');if(!h||!b)return;let r=0;const f=()=>{r=0;document.body.classList.toggle('pastdemo',h.getBoundingClientRect().top<innerHeight*0.4)};addEventListener('scroll',()=>{if(!r){r=1;requestAnimationFrame(f)}},{passive:true});addEventListener('resize',f);f()})();
