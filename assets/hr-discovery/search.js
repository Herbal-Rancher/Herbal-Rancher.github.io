/* Local directory search. No requests, tracking, user data or HTML injection. */
(function(root){
  "use strict";
  const normalized = value => String(value || "").normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^\p{L}\p{N}+]+/gu," ").trim();
  const words = value => normalized(value).split(/\s+/).filter(Boolean);
  const matches = (entry, query, family, type="") => {
    if(family && family !== entry.family) return false;
    if(type && type !== entry.type) return false;
    const haystack = normalized([entry.title,entry.description,entry.keywords,entry.family,entry.group,entry.type,entry.url].join(" "));
    return words(query).every(word=>haystack.includes(word));
  };
  if(typeof module !== "undefined" && module.exports){module.exports={normalized,words,matches};return}
  function mount(){
    const doc=root.document, directory=doc.getElementById("hr-directory");
    if(!directory)return;
    const query=doc.getElementById("hr-resource-query"), category=doc.getElementById("hr-resource-family"),
      typeSelect=doc.getElementById("hr-resource-type"), controls=doc.getElementById("hr-search-filter"), status=doc.getElementById("hr-search-status"),
      clear=doc.getElementById("hr-search-clear"), empty=doc.getElementById("hr-search-empty");
    if(!query||!category||!controls||!status||!clear||!empty)return;
    const groups=Array.from(directory.querySelectorAll("[data-hr-resource-group]")).map(el=>{
      const summary=el.querySelector("summary"), name=summary?.firstElementChild?.textContent || "";
      const entries=Array.from(el.querySelectorAll("[data-hr-resource]")).map(node=>({
        node, family:node.dataset.hrFamily, type:node.dataset.hrType, title:node.querySelector("a")?.textContent || "",
        description:node.querySelector("p")?.textContent || "", keywords:node.dataset.hrKeywords,
        url:node.querySelector("a")?.getAttribute("href") || "", group:name
      }));
      return {el,entries,name,defaultOpen:el.open,count:el.querySelector("[data-hr-resource-count]")};
    });
    const jumps=Array.from(doc.querySelectorAll("[data-hr-jump]"));
    const count=groups.reduce((n,g)=>n+g.entries.length,0);
    let wasFiltering=false;
    const outer=doc.getElementById("hr-home-directory");
    function render(){
      const q=query.value.trim(), family=category.value, type=typeSelect?.value || "", filtering=Boolean(q||family||type);
      let shown=0;
      if(filtering && outer)outer.open=true;
      for(const g of groups){
        let visible=0;
        for(const entry of g.entries){
          const ok=matches(entry,q,family,type);
          entry.node.hidden=!ok;
          if(ok)visible++;
        }
        shown+=visible;
        g.el.hidden=visible===0;
        if(g.count)g.count.textContent=visible+" "+(visible===1?"Resource":"Resources");
        if(filtering && visible)g.el.open=true;
        else if(!filtering && wasFiltering)g.el.open=g.defaultOpen;
        const jump=jumps.find(j=>j.dataset.hrJump===g.el.dataset.hrResourceGroup);
        if(jump)jump.hidden=visible===0;
      }
      wasFiltering=filtering;
      empty.hidden=shown!==0;
      status.textContent=filtering ? shown+" of "+count+" resources match your search." : count+" resources available. Expand a journey to browse.";
    }
    // The entry form sends the query in a fragment, not a server query parameter.
    // Remove it once read; no search history is stored by the application.
    if(root.location.hash.startsWith("#q=")){
      try{
        query.value=decodeURIComponent(root.location.hash.slice(3)).slice(0,200);
        root.history.replaceState(null,"",root.location.pathname+root.location.search+"#search");
        if(outer)outer.open=true;
      }catch(e){}
    }
    if(outer && root.location.hash.startsWith("#resources-")){
      const target=groups.find(g=>"#"+g.el.id===root.location.hash);
      if(target){outer.open=true;target.el.open=true;target.el.scrollIntoView?.({block:"start"});}
    }
    let timer;
    query.addEventListener("input",()=>{root.clearTimeout(timer);timer=root.setTimeout(render,120)});
    category.addEventListener("change",()=>{root.clearTimeout(timer);render()});
    typeSelect?.addEventListener("change",()=>{root.clearTimeout(timer);render()});
    clear.addEventListener("click",()=>{root.clearTimeout(timer);query.value="";category.value="";if(typeSelect)typeSelect.value="";render();query.focus()});
    jumps.forEach(j=>j.addEventListener("click",()=>{const g=groups.find(g=>g.el.dataset.hrResourceGroup===j.dataset.hrJump);if(g){if(outer)outer.open=true;g.el.open=true}}));
    controls.hidden=false;status.hidden=false;render();
  }
  if(root.document.readyState==="loading")root.document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})(typeof window!=="undefined"?window:globalThis);
