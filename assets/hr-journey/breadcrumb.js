/* Current page remains an accessible link, including active workspace fragments. */
(()=>{
 "use strict";
 const update=()=>{
   const crumb=document.querySelector(".hr-breadcrumb [aria-current=page]");
   if(!crumb || crumb.tagName!=="A")return;
   crumb.setAttribute("href",location.pathname+location.search+location.hash);
 };
 document.addEventListener("DOMContentLoaded",update);
 window.addEventListener("hashchange",update);
 window.addEventListener("popstate",update);
 document.addEventListener("hr:routechange",update);
 update();
})();
