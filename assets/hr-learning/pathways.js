/* Guided learning checklists: no tracking, no account, no learning-engine storage access. */
(function(root){
  "use strict";
  const ORDER=["explore","learn","practice","evaluate","reflect","improve"];
  const slugs=/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
  const clean=value=>String(value||"").replace(/\s+/g," ").trim();
  const validCompleted=value=>Array.isArray(value)?ORDER.filter(stage=>value.includes(stage)):[];
  const parseSaved=raw=>{
    try{const data=JSON.parse(raw);return data&&data.optIn===true ? validCompleted(data.completed) : null}
    catch(error){return null}
  };
  const stageLabel=id=>id[0].toUpperCase()+id.slice(1);
  const markdown=model=>{
    const lines=["# "+clean(model.title), "", clean(model.outcome),clean(model.prerequisites),clean(model.artifact),"","## Learning Cycle Checklist",""];
    const checked=validCompleted(model.completed);
    for(const stage of model.stages){
      lines.push(`- [${checked.includes(stage.id)?"x":" "}] ${clean(stage.title)}`,"",
        "  Activity: "+clean(stage.activity),"","  Demonstrate Your Learning: "+clean(stage.evidence),"",
        "  Resource: "+clean(stage.label)+" — "+clean(stage.url),"","  My Notes: ________________________________","");
    }
    lines.push("## Reflection & Next Step","","What did I understand more clearly?","",
      "________________________________________________","","What would I change or practice next?","","________________________________________________","",
      "Checkmarks indicate completed activities only. This worksheet is for private learning; it is not a certification, spiritual, financial or medical result.");
    return lines.join("\n")+"\n";
  };
  if(typeof module!=="undefined"&&module.exports){module.exports={ORDER,validCompleted,parseSaved,markdown};return}
  const doc=root.document;
  function mountPath(el){
    const id=el.dataset.hrPath;
    if(!slugs.test(id||""))return;
    const key="hr-path-session-v1:"+id;
    const controls=el.querySelector("[data-hr-path-controls]"),
      remember=el.querySelector("[data-hr-remember]"),
      label=el.querySelector("[data-hr-progress-label]"),
      progress=el.querySelector("progress"),
      status=el.querySelector("[data-hr-path-status]"),
      reset=el.querySelector("[data-hr-reset]"),
      download=el.querySelector("[data-hr-download]"),
      print=el.querySelector("[data-hr-print]");
    const checks=Array.from(el.querySelectorAll("[data-hr-check]"));
    if(!controls||!remember||!label||!progress||!status||!reset||!download||!print||checks.length!==6||
      new Set(checks.map(x=>x.dataset.hrCheck)).size!==6||checks.some(x=>!ORDER.includes(x.dataset.hrCheck)))return;
    let completed=[],persistent=false;
    try{
      const saved=parseSaved(root.sessionStorage.getItem(key));
      if(saved!==null){completed=saved;persistent=true}
    }catch(error){}
    function announce(message){status.textContent=message}
    function render(){
      remember.checked=persistent;
      const n=completed.length;
      progress.max=6;progress.value=n;progress.textContent=n+" of 6";
      label.textContent=n+" of 6 Steps Completed";
      checks.forEach(c=>{
        c.checked=completed.includes(c.dataset.hrCheck);
        const row=c.closest("[data-hr-stage]");
        if(row)row.dataset.hrStageComplete=String(c.checked);
      });
    }
    function save(){
      if(!persistent)return true;
      try{root.sessionStorage.setItem(key,JSON.stringify({optIn:true,completed:validCompleted(completed)}));return true}
      catch(error){persistent=false;announce("Tab Storage Is Unavailable. Checkmarks Remain on This Page.");return false}
    }
    function remove(){
      try{root.sessionStorage.removeItem(key);return true}
      catch(error){return false}
    }
    checks.forEach(c=>{
      c.closest("[data-hr-check-control]")?.removeAttribute("hidden");
      c.addEventListener("change",()=>{
        completed=validCompleted(checks.filter(x=>x.checked).map(x=>x.dataset.hrCheck));
        const saved=save();render();
        if(saved)announce(label.textContent+". "+(completed.length===6?"Learning Cycle Checklist Complete. Reflect or Choose Your Next Step.":""));
      });
    });
    remember.addEventListener("change",()=>{
      persistent=remember.checked;
      if(persistent){
        if(save())announce("Checkmarks Will Be Kept in This Tab When Storage Is Available.");
      }else{
        announce(remove()?"Saved Tab Checkmarks Removed. Current Page Checkmarks Remain.":"Could Not Remove Tab Storage. Clear It in Your Browser If Needed.");
      }
      render();
    });
    reset.addEventListener("click",()=>{
      completed=[];persistent=false;const removed=remove();render();
      announce(removed?"Checklist Reset. Saved Tab Checkmarks Removed.":"Checklist Reset on This Page. Browser Storage Could Not Be Cleared.");
    });
    print.addEventListener("click",()=>root.print());
    download.addEventListener("click",()=>{
      const model={
        title:el.querySelector("[data-hr-path-title]")?.textContent,
        outcome:el.querySelector("[data-hr-path-outcome]")?.textContent,
        prerequisites:el.querySelector("[data-hr-path-prerequisites]")?.textContent,
        artifact:el.querySelector("[data-hr-path-artifact]")?.textContent,
        completed:validCompleted(completed),
        stages:Array.from(el.querySelectorAll("[data-hr-stage]")).map(row=>{
          const a=row.querySelector("a.hr-path-resource");
          return {id:row.dataset.hrStage,title:row.querySelector("h3")?.textContent,
            activity:row.querySelector("[data-hr-stage-activity]")?.textContent,
            evidence:row.querySelector("[data-hr-stage-evidence]")?.textContent,
            label:a?.textContent,url:a?.getAttribute("href")};
        })
      };
      try{
        const blob=new root.Blob([markdown(model)],{type:"text/markdown;charset=utf-8"});
        const url=root.URL.createObjectURL(blob);
        const a=doc.createElement("a");a.href=url;a.download="Herbal-Rancher-"+id+"-worksheet.md";a.hidden=true;doc.body.appendChild(a);a.click();a.remove();
        root.setTimeout(()=>root.URL.revokeObjectURL(url),1000);
        announce("Worksheet Download Started.");
      }catch(error){announce("Worksheet Download Is Unavailable. Print the Learning Path Instead.")}
    });
    controls.hidden=false;render();
  }
  function mount(){doc.querySelectorAll("[data-hr-path]").forEach(mountPath)}
  if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})(typeof window!=="undefined"?window:globalThis);
