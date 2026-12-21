/* Herbal Rancher appearance preference. No telemetry, network requests or study-data access. */
(function(){
 'use strict';
 if(window.hrAppearance)return;
 const key='hr-site-appearance-v1',root=document.documentElement;
 let preference='light';
 try{const v=localStorage.getItem(key);if(v==='light'||v==='dark')preference=v}catch(e){}
 root.dataset.hrTheme=preference;
 function update(){
  root.dataset.hrTheme=preference;
  for(const b of document.querySelectorAll('[data-hr-theme-select]'))b.setAttribute('aria-pressed',String(b.dataset.hrThemeSelect===preference));
 }
 function set(theme){if(theme!=='dark'&&theme!=='light')return;preference=theme;update();try{localStorage.setItem(key,theme)}catch(e){}}
 function mount(){
  const header=document.querySelector('.site-header');
  if(header&&getComputedStyle(header).position==='static')header.classList.add('hr-position-menu');
  let hosts=[...document.querySelectorAll('[data-hr-theme-controls]')];
  if(!hosts.length){
   const container=document.querySelector('main .wrapper')||document.querySelector('main')||document.querySelector('.page-content')||document.body;
   if(!container)return;
   const host=document.createElement('div');host.className='hr-appearance-placement';host.setAttribute('data-hr-theme-controls','');container.prepend(host);hosts=[host];
  }
  for(const host of hosts){
   if(host.querySelector('[data-hr-theme-select]'))continue;
   const group=document.createElement('div');group.className='hr-appearance';group.setAttribute('role','group');group.setAttribute('aria-label','Appearance');
   const title=document.createElement('span');title.className='hr-appearance-label';title.textContent='Appearance';group.append(title);
   for(const [value,label] of [['light','Light'],['dark','Dark']]){
    const b=document.createElement('button');b.type='button';b.dataset.hrThemeSelect=value;b.textContent=label;b.setAttribute('aria-pressed','false');b.onclick=()=>set(value);group.append(b);
   }
   host.append(group)
  }
  update()
 }
 window.hrAppearance={set,get:()=>preference,mount};
 window.addEventListener('storage',e=>{if(e.key===key&&(e.newValue==='light'||e.newValue==='dark')){preference=e.newValue;update()}});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
