/* Current page is always an accessible link. Preserve in-page workspace fragments. */
(()=>{"use strict";
 const update=()=>{const a=document.querySelector(".hr-breadcrumb [aria-current=page]");if(a){a.href=location.pathname+location.search+location.hash;}};
 document.addEventListener("DOMContentLoaded",update);window.addEventListener("hashchange",update);
 window.addEventListener("popstate",update);document.addEventListener("hr:routechange",update);update();
})();
