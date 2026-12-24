/* Private, optional shared reading preferences. Preserves all existing app storage. */
(function(root){
  "use strict";
  const key="hr-site-reading-v1";
  const options={size:["standard","large","larger"],spacing:["standard","relaxed"],contrast:["standard","high"],motion:["system","reduce"]};
  const defaults={size:"standard",spacing:"standard",contrast:"standard",motion:"system"};
  function validate(input){
    const value={...defaults};
    if(input && typeof input==="object"){
      for(const name of Object.keys(options))if(options[name].includes(input[name]))value[name]=input[name];
    }
    return value;
  }
  function parse(raw){try{return validate(JSON.parse(raw))}catch(e){return {...defaults}}}
  if(typeof module!=="undefined"&&module.exports){module.exports={validate,parse,defaults};return}
  const doc=root.document,html=doc.documentElement;
  let prefs={...defaults};
  let persisted=true;
  try{prefs=parse(root.localStorage.getItem(key))}catch(e){persisted=false}
  function apply(){
    html.dataset.hrReadSize=prefs.size;
    html.dataset.hrReadSpacing=prefs.spacing;
    html.dataset.hrReadContrast=prefs.contrast;
    html.dataset.hrReadMotion=prefs.motion;
    const form=doc.getElementById("hr-reading-options");
    if(form)for(const input of form.querySelectorAll("input[type=radio]"))input.checked=prefs[input.name]===input.value;
  }
  function announce(message){
    const status=doc.getElementById("hr-reading-status");
    if(status)status.textContent=message;
  }
  function save(){
    try{root.localStorage.setItem(key,JSON.stringify(prefs));persisted=true}
    catch(e){persisted=false}
    announce(persisted?"Reading Preferences Saved on This Device.":"Preferences Applied for This Page. Browser Storage Is Unavailable.");
  }
  apply();
  function mount(){
    const form=doc.getElementById("hr-reading-options");
    if(form){
      form.hidden=false;
      form.addEventListener("submit",e=>e.preventDefault());
      form.addEventListener("change",e=>{
        const input=e.target;
        if(input.type==="radio" && options[input.name]?.includes(input.value)){
          prefs=validate({...prefs,[input.name]:input.value});apply();save();
        }
      });
      form.querySelector("[data-hr-reading-reset]")?.addEventListener("click",()=>{
        prefs={...defaults};apply();let removed=true;
        try{root.localStorage.removeItem(key)}catch(e){removed=false}
        announce(removed?"Reading Preferences Reset.":"Defaults Applied for This Page. Browser Storage Is Unavailable.");
      });
      if(!persisted)announce("Browser Storage Is Unavailable. Preferences Will Apply to This Page Only.");
    }
    for(const form of doc.querySelectorAll("[data-hr-discover-form]")){
      form.addEventListener("submit",event=>{
        event.preventDefault();
        const value=form.querySelector("[data-hr-discover-query]")?.value.trim().slice(0,200)||"";
        const url=new URL(form.action,root.location.href);
        if(url.origin!==root.location.origin)return;
        if(value)url.hash="q="+encodeURIComponent(value);
        root.location.assign(url.href);
      });
    }
  }
  root.addEventListener("storage",e=>{
    if(e.key===key||e.key===null){prefs=parse(e.newValue);apply()}
  });
  if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})(typeof window!=="undefined"?window:globalThis);
