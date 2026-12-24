/* Reveal a footer disclosure before navigating to its old or new deep links. */
(function(){
 function reveal(scroll){
   const hash=location.hash.slice(1);if(!hash)return;
   let target;try{target=document.getElementById(decodeURIComponent(hash));}catch(e){return}
   const footer=document.querySelector(".hr-site-footer");if(!target||!footer||!footer.contains(target))return;
   for(let el=target;el&&el!==footer;el=el.parentElement)if(el.tagName==="DETAILS")el.open=true;
   if(scroll)requestAnimationFrame(()=>target.scrollIntoView({block:"start",behavior:"auto"}));
 }
 window.addEventListener("hashchange",()=>reveal(true));
 document.addEventListener("hr:routechange",()=>reveal(false));
 document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash)reveal(true)});
 reveal(true);
})();
