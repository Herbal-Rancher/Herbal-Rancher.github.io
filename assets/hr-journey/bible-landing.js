/* The existing Bible study engine retains all selectors, data and tools. */
(function(){
 const root=document.querySelector("[data-hr-bible-launch]"), app=document.getElementById("blc");
 if(!root||!app)return;
 const home=root.querySelector("[data-hr-bible-home]");
 const buttons=Array.from(app.querySelectorAll("[data-to]"));
 const modes=new Set(Array.from(app.querySelectorAll(".mode"),e=>e.id));
 const controls=Array.from(root.querySelectorAll("[data-hr-bible-mode]"));
 if(!home||!buttons.some(b=>b.onclick)||!modes.has("personal"))return;
 let selected="home";
 function update(mode){selected=mode;home.hidden=mode!=="home";app.hidden=mode==="home";
   controls.forEach(a=>{if(a.closest("nav")&&a.dataset.hrBibleMode===mode)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 }
 function activate(mode,focus){
   if(mode==="home"){update(mode);if(focus)root.querySelector("nav a").focus();return true}
   const button=buttons.find(b=>b.dataset.to===mode&&b.onclick);
   if(!modes.has(mode)||!button)return false;
   update(mode);button.click();
   if(focus){const section=document.getElementById(mode);const target=section.querySelector("summary,h2")||section;target.tabIndex=-1;target.focus({preventScroll:true});app.scrollIntoView({block:"start"});}
   return true;
 }
 function readHash(){
   const key=location.hash.slice(1);
   if(!key||key==="bible-home"){activate("home",false);return}
   if(modes.has(key)){activate(key,false);return}
   // Preserve historical in-app anchors, including the library and study sections.
   if(app.contains(document.getElementById(key))){activate("personal",false);return}
 }
 controls.forEach(a=>a.addEventListener("click",e=>{e.preventDefault();const mode=a.dataset.hrBibleMode;
   if(activate(mode,true)){const hash=mode==="home"?"#bible-home":"#"+mode;if(location.hash!==hash)history.pushState(null,"",hash);}
 }));
 if(typeof MutationObserver!=="undefined")new MutationObserver(()=>{
   if(selected==="home")return;const visible=Array.from(app.querySelectorAll(".mode")).find(e=>!e.hidden);
   if(visible&&visible.id!==selected){update(visible.id);history.replaceState(null,"","#"+visible.id);}
 }).observe(app,{subtree:true,attributes:true,attributeFilter:["hidden"]});
 window.addEventListener("hashchange",readHash);root.hidden=false;activate("home",false);readHash();
})();
