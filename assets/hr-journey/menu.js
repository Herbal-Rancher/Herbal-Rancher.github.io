/* Close navigation disclosures on outside interaction, Escape or selection. */
(()=>{
 "use strict";
 const selector="details.hr-mobile-menu, details[data-tj-menu]";
 const menus=()=>Array.from(document.querySelectorAll(selector+""));
 const close=(menu,restore=false)=>{if(!menu.open)return;menu.open=false;if(restore)menu.querySelector("summary")?.focus();};
 const outside=e=>menus().forEach(menu=>{if(menu.open&&!menu.contains(e.target))close(menu);});
 document.addEventListener("pointerdown",outside);
 document.addEventListener("focusin",outside);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){const open=menus().filter(m=>m.open);if(open.length){e.preventDefault();close(open.find(m=>m.contains(document.activeElement))||open[0],true);open.forEach(m=>close(m));}}});
 document.addEventListener("click",e=>{
   outside(e);
   const menu=e.target.closest(selector);
   if(menu&&e.target.closest("a[href],button[data-go]"))close(menu);
 });
 document.addEventListener("toggle",e=>{if(e.target.matches?.(selector)&&e.target.open)menus().forEach(m=>{if(m!==e.target)close(m);});},true);
})();
