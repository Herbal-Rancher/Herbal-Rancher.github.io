/* My Learning v1 — optional, explicitly enabled browser-local learning records. */
(function(root){
"use strict";
const KEY="hr-my-learning-v1", STAGES=["explore","learn","practice","evaluate","reflect","improve"];
const STATUSES={"planned":"Planned","in-progress":"In Progress","completed":"Completed"};
const LIMITS={goals:50,recent:20};
const clean=(v,n=120)=>typeof v==="string"?v.replace(/[\u0000-\u001f\u007f]/g," ").replace(/\s+/g," ").trim().slice(0,n):"";
const date=v=>typeof v==="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(v)&&!isNaN(Date.parse(v))?v:null;
const initial=()=>({schema:1,enabled:true,trackRecent:false,favorites:[],resume:null,goals:[],progress:[],recent:[]});
function catalogOf(input){
 const resources=new Map(),families=new Map();
 if(input&&input.schema===1&&input.families&&typeof input.families==="object"){
  for(const [id,label] of Object.entries(input.families))if(/^[a-z-]+$/.test(id)&&clean(label))families.set(id,clean(label));
  for(const row of Array.isArray(input.resources)?input.resources:[]){
   if(!row||typeof row.url!=="string"||!/^\/[A-Za-z0-9_./~-]+\/?$/.test(row.url)||row.url.includes("//")||row.url.includes("..")||!families.has(row.family)||!clean(row.title,240))continue;
   resources.set(row.url,{url:row.url,title:clean(row.title,240),family:row.family,keywords:clean(row.keywords,1200),
    pathId:typeof row.pathId==="string"&&/^[a-z0-9-]+$/.test(row.pathId)&&row.url==="/learning-paths/"+row.pathId+"/"?row.pathId:null});
  }
 }
 return {resources,families};
}
function normalize(data,catalog){
 if(!data||data.schema!==1||data.enabled!==true)return null;
 const s=initial(),valid=u=>typeof u==="string"&&catalog.resources.has(u);
 s.trackRecent=data.trackRecent===true;
 s.favorites=Array.from(new Set((Array.isArray(data.favorites)?data.favorites:[]).filter(valid))).slice(0,catalog.resources.size);
 const point=x=>x&&valid(x.url)&&date(x.at)?{url:x.url,at:x.at}:null;
 s.resume=point(data.resume);
 const ids=new Set();
 for(const g of Array.isArray(data.goals)?data.goals:[]){
  if(!g||typeof g.id!=="string"||!/^[a-z0-9-]{1,64}$/.test(g.id)||ids.has(g.id)||!clean(g.title)||!catalog.families.has(g.family)||!Object.hasOwn(STATUSES,g.status)||!date(g.created)||!date(g.updated))continue;
  ids.add(g.id);s.goals.push({id:g.id,title:clean(g.title),family:g.family,status:g.status,created:g.created,updated:g.updated});if(s.goals.length>=LIMITS.goals)break;
 }
 const paths=new Set();
 for(const p of Array.isArray(data.progress)?data.progress:[]){
  if(!p||!valid(p.url)||!catalog.resources.get(p.url).pathId||paths.has(p.url)||!date(p.at))continue;
  paths.add(p.url);s.progress.push({url:p.url,steps:STAGES.filter(x=>Array.isArray(p.steps)&&p.steps.includes(x)),at:p.at});
 }
 if(s.trackRecent){
  const seen=new Set();
  for(const v of Array.isArray(data.recent)?data.recent:[]){const x=point(v);if(!x||seen.has(x.url))continue;seen.add(x.url);s.recent.push(x);if(s.recent.length>=LIMITS.recent)break}
 }
 return s;
}
function reduce(state,cmd,catalog,now){
 if(!state)return null;
 const s=normalize(state,catalog),has=u=>catalog.resources.has(u);
 if(!s||!cmd||!date(now))return null;
 switch(cmd.type){
 case "favorite":
  if(!has(cmd.url))return null;
  if(s.favorites.includes(cmd.url)){if(cmd.toggle)s.favorites=s.favorites.filter(x=>x!==cmd.url)}
  else s.favorites.push(cmd.url);
  break;
 case "remove-favorite":s.favorites=s.favorites.filter(x=>x!==cmd.url);break;
 case "resume":if(!has(cmd.url))return null;s.resume={url:cmd.url,at:now};break;
 case "clear-resume":s.resume=null;break;
 case "history":s.trackRecent=cmd.enabled===true;if(!s.trackRecent)s.recent=[];break;
 case "clear-history":s.recent=[];break;
 case "visit":
  if(!s.trackRecent||!has(cmd.url))return null;
  s.recent=[{url:cmd.url,at:now},...s.recent.filter(x=>x.url!==cmd.url)].slice(0,LIMITS.recent);break;
 case "goal":{
  if(!clean(cmd.title)||!catalog.families.has(cmd.family)||!Object.hasOwn(STATUSES,cmd.status)||typeof cmd.id!=="string"||!/^[a-z0-9-]{1,64}$/.test(cmd.id))return null;
  const prior=s.goals.find(g=>g.id===cmd.id);
  if(cmd.edit&&!prior||!cmd.edit&&prior||!prior&&s.goals.length>=LIMITS.goals)return null;
  const goal={id:cmd.id,title:clean(cmd.title),family:cmd.family,status:cmd.status,created:prior?.created||now,updated:now};
  s.goals=prior?s.goals.map(g=>g.id===goal.id?goal:g):[...s.goals,goal];break;
 }
 case "remove-goal":s.goals=s.goals.filter(g=>g.id!==cmd.id);break;
 case "progress":
  if(!has(cmd.url)||!catalog.resources.get(cmd.url).pathId||!Array.isArray(cmd.steps))return null;
  s.progress=[{url:cmd.url,steps:STAGES.filter(x=>cmd.steps.includes(x)),at:now},...s.progress.filter(p=>p.url!==cmd.url)];break;
 case "remove-progress":s.progress=s.progress.filter(p=>p.url!==cmd.url);break;
 default:return null;
 }
 return s;
}
function storeOf(storage,catalog,clock=()=>new Date().toISOString()){
 function read(){
  if(!storage)return {state:null,error:"Browser Storage Is Unavailable.",present:false};
  try{
   const raw=storage.getItem(KEY);if(raw===null)return {state:null,error:"",present:false};
   if(typeof raw!=="string"||raw.length>250000)return {state:null,error:"Saved My Learning Data Could Not Be Read. Delete It Before Enabling Again.",present:true};
   let state;try{state=normalize(JSON.parse(raw),catalog)}catch(e){}
   if(!state)return {state:null,error:"Saved My Learning Data Could Not Be Read. Delete It Before Enabling Again.",present:true};
   return {state,error:"",present:true};
  }catch(e){return {state:null,error:"Browser Storage Is Unavailable.",present:false}}
 }
 function write(state){
  try{storage.setItem(KEY,JSON.stringify(state));return {state,error:"",present:true}}
  catch(e){return {...read(),error:"Could Not Save My Learning Data. Check Browser Storage or Available Space."}}
 }
 function enable(){const r=read();if(r.state||r.error||r.present)return r;return write(initial())}
 function update(cmd){const r=read();if(!r.state)return {...r,error:r.error||"Enable My Learning First."};
  const next=reduce(r.state,cmd,catalog,clock());if(!next)return {...r,error:"This Change Could Not Be Saved. Check the Selected Resource or Goal Limit."};
  return write(next);
 }
 function remove(){
  try{storage.removeItem(KEY);return {state:null,error:"",present:false}}
  catch(e){return {...read(),error:"Could Not Delete My Learning Data. Check Browser Storage Settings."}}
 }
 return {read,enable,update,remove};
}
function exportModel(state,catalog,now){
 const ids=new Set([...state.favorites,...state.recent.map(x=>x.url),...state.progress.map(x=>x.url),...(state.resume?[state.resume.url]:[])]);
 return {format:"Herbal Rancher My Learning Export",exportedAt:now,state,resources:Array.from(ids).map(id=>{const {url,title,family}=catalog.resources.get(id);return {url,title,family}})};
}
function csvCell(value){
 let s=String(value??"").replace(/[\r\n\t]/g," ");
 if(/^\s*[=+\-@]/.test(s)||/^[\u0000-\u001f]/.test(s))s="'"+s;
 return '"'+s.replace(/"/g,'""')+'"';
}
function toCSV(state,catalog){
 const rows=[["Record Type","Journey","Title","Public Resource","Status","Completed Steps","Date (UTC)"]];
 const resource=(kind,url,status,steps,at)=>{const r=catalog.resources.get(url);if(r)rows.push([kind,catalog.families.get(r.family),r.title,r.url,status,steps,at])};
 for(const url of state.favorites)resource("Favorite",url,"Saved","","");
 if(state.resume)resource("Resume Point",state.resume.url,"Saved","",state.resume.at);
 for(const g of state.goals)rows.push(["Goal",catalog.families.get(g.family),g.title,"",STATUSES[g.status],"",g.updated]);
 for(const p of state.progress)resource("Guided Path",p.url,p.steps.length+" of 6",p.steps.join("; "),p.at);
 for(const v of state.recent)resource("Recent Resource",v.url,"Visited","",v.at);
 return "\ufeff"+rows.map(r=>r.map(csvCell).join(",")).join("\r\n")+"\r\n";
}
if(typeof module!=="undefined"&&module.exports){module.exports={KEY,STAGES,STATUSES,initial,catalogOf,normalize,reduce,storeOf,exportModel,csvCell,toCSV};return}
const doc=root.document;
function mount(){
 const catalog=catalogOf(root.HR_PUBLIC_LEARNING_CATALOG);
 if(!catalog.resources.size)return;
 const dash=doc.querySelector("[data-hr-dashboard]");let storage=null;
 const preview=root.HRLearningPreview;
 try{storage=preview?.storage||root.localStorage}catch(e){}
 const store=storeOf(storage,catalog),q=(s,el=doc)=>el.querySelector(s),qa=(s,el=doc)=>Array.from(el.querySelectorAll(s)),by=id=>doc.getElementById(id);
 let result=store.read(),lastRoute=null;
 const route=()=>doc.body.dataset.hrLearningRoute||"";
 const base=()=>String(doc.body.dataset.hrLearningBase||"").replace(/\/$/,"");
 const href=url=>preview?.href?.(url)||base()+url;
 const e=(tag,txt,cls)=>{const n=doc.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
 const fmt=at=>{try{return new Date(at).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"})}catch(e){return at}};
 const label=id=>catalog.families.get(id)||"";
 const link=(url,txt,cls)=>{const n=e("a",txt,cls);n.href=href(url);if(preview&&/^https:\/\//.test(n.href)){n.target="_blank";n.rel="noopener noreferrer"}return n};
 const button=(action,txt,attrs={})=>{const n=e("button",txt,"hr-ml-mini");n.type="button";n.dataset.mlAction=action;for(const [k,v] of Object.entries(attrs))n.dataset[k]=v;return n};
 function notify(msg,local){
  const node=local||((route()==="/my-learning/"&&dash)?q("[data-ml-status]",dash):q("[data-ml-global-status]"));
  if(node)node.textContent=msg;
 }
 function run(cmd,msg,local){
  result=store.update(cmd);render();
  notify(result.error||msg,local);return !result.error;
 }
 function empty(host,msg){host.replaceChildren(e("p",msg,"hr-ml-muted"))}
 function item(title,subtitle,actions=[],url=null){
  const row=e("article",undefined,"hr-ml-item"),body=e("div",undefined,"hr-ml-item-body"),h=e("h3");
  h.append(url?link(url,title):doc.createTextNode(title));body.append(h,e("p",subtitle));
  row.append(body);if(actions.length){const box=e("div",undefined,"hr-ml-actions");box.append(...actions);row.append(box)}return {row,body};
 }
 function picker(){
  if(!dash)return;
  const query=by("ml-resource-query"),family=by("ml-resource-family"),select=by("ml-resource-picker"),current=select.value;
  const words=clean(query.value).toLowerCase().split(" ").filter(Boolean);
  const matches=Array.from(catalog.resources.values()).filter(r=>(!family.value||family.value===r.family)&&words.every(w=>(r.title+" "+r.keywords+" "+label(r.family)).toLowerCase().includes(w)));
  select.replaceChildren();for(const r of matches){const opt=e("option",r.title+" — "+label(r.family));opt.value=r.url;select.append(opt)}
  if(matches.some(r=>r.url===current))select.value=current;
  select.disabled=!matches.length;
  const submit=q('button[type="submit"]',by("ml-favorite-form")),resume=q('[data-ml-action="picker-resume"]',dash);
  submit.disabled=!matches.length;resume.disabled=!matches.length;
  by("ml-resource-match").textContent=matches.length+" Matching Resource"+(matches.length===1?"":"s");
 }
 function resetGoal(){
  const form=by("ml-goal-form");if(!form)return;form.reset();by("ml-goal-id").value="";by("ml-goal-submit").textContent="Add Goal";q('[data-ml-action="cancel-goal"]').hidden=true;
 }
 function render(){
  const s=result.state,active=!!s,url=route(),resource=catalog.resources.get(url);
  qa("[data-hr-learning-actions]").forEach(host=>{
   host.hidden=!active||!resource;
   if(!host.hidden){const fav=q('[data-ml-action="current-favorite"]',host),resume=q('[data-ml-action="current-resume"]',host);const saved=s.favorites.includes(url);fav.textContent=saved?"Remove Favorite":"Save Favorite";fav.setAttribute("aria-pressed",String(saved));resume.textContent=s.resume?.url===url?"Resume Point Saved":"Set Resume Point";}
  });
  qa("[data-ml-path-actions]").forEach(host=>{
   const p=host.closest("[data-hr-path]"),pathUrl=p?"/learning-paths/"+p.dataset.hrPath+"/":"";
   host.hidden=!active||!catalog.resources.get(pathUrl)?.pathId;
   if(!host.hidden){q('[data-ml-action="restore-path"]',host).disabled=!s.progress.some(v=>v.url===pathUrl)}
  });
  if(!dash)return;
  q("[data-ml-disabled]",dash).hidden=active;q("[data-ml-enabled]",dash).hidden=!active;
  q('[data-ml-action="enable"]',dash).disabled=!!result.error||active;
  q('[data-ml-history]',dash).disabled=!active;q('[data-ml-history]',dash).checked=!!s?.trackRecent;
  for(const a of ["export-json","export-csv"])q('[data-ml-action="'+a+'"]',dash).disabled=!active;
  q('[data-ml-action="delete-all"]',dash).disabled=!active&&!result.present;
  q("[data-ml-storage-message]",dash).textContent=result.error|| (active?(preview?"Preview Mode: Temporary Demonstration Records Only.":"My Learning Is Enabled. Records Are Stored Only in This Browser."):"My Learning Is Disabled. No Dashboard Records Are Saved.");
  if(!active)return;
  q('[data-ml-count="favorites"]',dash).textContent=s.favorites.length;
  q('[data-ml-count="goals"]',dash).textContent=s.goals.filter(g=>g.status!=="completed").length;
  q('[data-ml-count="steps"]',dash).textContent=s.progress.reduce((n,p)=>n+p.steps.length,0);
  const resume=q("[data-ml-resume]",dash),point=s.resume||s.recent[0];
  if(point){const r=catalog.resources.get(point.url),i=item(r.title,(s.resume?"Saved Resume Point":"Most Recent Resource")+" · "+label(r.family)+" · "+fmt(point.at),s.resume?[button("clear-resume","Clear Resume Point")]:[],r.url);resume.replaceChildren(i.row,link(r.url,"Continue Learning","hr-action"))}
  else empty(resume,"Set a resume point from a resource page or the resource picker below.");
  const favorites=q("[data-ml-favorites]",dash);favorites.replaceChildren();
  if(!s.favorites.length)empty(favorites,"No Favorites Yet.");
  for(const url of s.favorites){const r=catalog.resources.get(url);favorites.append(item(r.title,label(r.family),[button("favorite-resume","Resume Here",{mlUrl:url}),button("remove-favorite","Remove",{mlUrl:url})],url).row)}
  const goals=q("[data-ml-goals]",dash);goals.replaceChildren();
  if(!s.goals.length)empty(goals,"No Goals Yet. Add One Learning Goal to Begin.");
  for(const g of s.goals){goals.append(item(g.title,label(g.family)+" · "+STATUSES[g.status]+" · Updated "+fmt(g.updated),[button("edit-goal","Edit",{mlId:g.id}),button("remove-goal","Remove",{mlId:g.id})]).row)}
  const progress=q("[data-ml-progress]",dash);progress.replaceChildren();
  if(!s.progress.length)empty(progress,"No Saved Path Checkmarks. Open a Guided Path and Choose Save Progress to My Learning.");
  for(const p of s.progress){const r=catalog.resources.get(p.url),i=item(r.title,p.steps.length+" of 6 Activities Marked Complete · "+fmt(p.at),[button("remove-progress","Remove Snapshot",{mlUrl:p.url})],p.url);const bar=e("progress");bar.max=6;bar.value=p.steps.length;bar.setAttribute("aria-label",r.title+": "+p.steps.length+" of 6 activities");i.body.append(bar);progress.append(i.row)}
  const recent=q("[data-ml-recent]",dash);recent.replaceChildren();
  q("[data-ml-history-message]",dash).textContent=s.trackRecent?"Recent Resource History Is On. Up to 20 Supported Public Pages.":"Recent Resource History Is Off. Enable It Under My Learning Data & Privacy If You Choose.";
  q('[data-ml-action="clear-history"]',dash).disabled=!s.recent.length;
  if(!s.recent.length)empty(recent,"No Recent Resources Saved.");
  for(const v of s.recent){const r=catalog.resources.get(v.url);recent.append(item(r.title,label(r.family)+" · "+fmt(v.at),[button("favorite-resume","Resume Here",{mlUrl:r.url})],r.url).row)}
 }
 function visit(next){
  result=store.read();
  if(next!==lastRoute&&result.state?.trackRecent&&catalog.resources.has(next)){
   result=store.update({type:"visit",url:next});
  }
  lastRoute=next;render();
 }
 function exportFile(format){
  result=store.read();if(!result.state){notify(result.error||"Enable My Learning First.");return}
  try{
   const now=new Date().toISOString(),content=format==="json"?JSON.stringify(exportModel(result.state,catalog,now),null,2):toCSV(result.state,catalog);
   const blob=new Blob([content],{type:format==="json"?"application/json":"text/csv;charset=utf-8"}),url=root.URL.createObjectURL(blob),a=e("a");
   a.href=url;a.download="Herbal-Rancher-My-Learning-"+now.slice(0,10)+"."+format;doc.body.append(a);a.click();a.remove();root.setTimeout(()=>root.URL.revokeObjectURL(url),1500);notify("My Learning Download Started.");
  }catch(e){notify("Download Is Unavailable in This Browser.")}
 }
 if(dash){
  for(const [id,name] of catalog.families){for(const select of [by("ml-goal-family"),by("ml-resource-family")]){const o=e("option",name);o.value=id;select.append(o)}}
  picker();by("ml-resource-query").addEventListener("input",picker);by("ml-resource-family").addEventListener("change",picker);
  by("ml-goal-form").addEventListener("submit",ev=>{
   ev.preventDefault();const edit=by("ml-goal-id").value,id=edit||(root.crypto?.randomUUID?.()||"goal-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9));
   if(run({type:"goal",id,edit:!!edit,title:by("ml-goal-title").value,family:by("ml-goal-family").value,status:by("ml-goal-status").value},edit?"Learning Goal Updated.":"Learning Goal Added."))resetGoal()
  });
  by("ml-favorite-form").addEventListener("submit",ev=>{ev.preventDefault();run({type:"favorite",url:by("ml-resource-picker").value},"Favorite Saved.")});
  q("[data-ml-history]",dash).addEventListener("change",ev=>run({type:"history",enabled:ev.target.checked},ev.target.checked?"Recent Resource History Enabled.":"Recent Resource History Disabled and Cleared."));
 }
 doc.addEventListener("click",ev=>{
  const b=ev.target.closest("button[data-ml-action]");if(!b||b.disabled)return;
  const a=b.dataset.mlAction,url=b.dataset.mlUrl||route(),id=b.dataset.mlId;
  switch(a){
   case "enable":result=store.enable();render();notify(result.error||"My Learning Enabled. Recent History Remains Off.");if(result.state)by("ml-continue-title")?.focus();break;
   case "current-favorite":run({type:"favorite",url,toggle:true},"Favorite Updated.");break;
   case "current-resume":case "favorite-resume":run({type:"resume",url},"Resume Point Saved.");if(a==="favorite-resume")by("ml-continue-title")?.focus();break;
   case "picker-resume":run({type:"resume",url:by("ml-resource-picker").value},"Resume Point Saved.");break;
   case "remove-favorite":if(run({type:"remove-favorite",url},"Favorite Removed."))by("ml-favorites-title")?.focus();break;
   case "clear-resume":run({type:"clear-resume"},"Resume Point Cleared.");by("ml-continue-title")?.focus();break;
   case "clear-history":run({type:"clear-history"},"Recent Resources Cleared.");break;
   case "edit-goal":{
    const g=store.read().state?.goals.find(x=>x.id===id);if(!g)break;
    by("ml-goal-id").value=g.id;by("ml-goal-title").value=g.title;by("ml-goal-family").value=g.family;by("ml-goal-status").value=g.status;by("ml-goal-submit").textContent="Save Goal";q('[data-ml-action="cancel-goal"]').hidden=false;by("ml-goal-title").focus();break;
   }
   case "cancel-goal":resetGoal();by("ml-goal-title").focus();break;
   case "remove-goal":if(root.confirm("Remove this learning goal?")&&run({type:"remove-goal",id},"Goal Removed.")){if(by("ml-goal-id").value===id)resetGoal();by("ml-goals-title")?.focus()}break;
   case "remove-progress":if(root.confirm("Remove this saved checkmark snapshot? Existing tab checkmarks will not change.")&&run({type:"remove-progress",url},"Saved Snapshot Removed."))by("ml-progress-title")?.focus();break;
   case "save-path":case "restore-path":{
    const path=b.closest("[data-hr-path]"),host=b.closest("[data-ml-path-actions]");if(!path||!host)break;
    const pathUrl="/learning-paths/"+path.dataset.hrPath+"/",checks=qa("[data-hr-check]",path);
    let status=q("[data-ml-path-status]",host);if(!status){status=e("p");status.dataset.mlPathStatus="";status.setAttribute("role","status");host.append(status)}
    if(!catalog.resources.get(pathUrl)?.pathId||checks.length!==6)break;
    if(a==="save-path")run({type:"progress",url:pathUrl,steps:checks.filter(c=>c.checked).map(c=>c.dataset.hrCheck)},"Checkmarks Saved to My Learning.",status);
    else{
     const p=store.read().state?.progress.find(r=>r.url===pathUrl);if(!p){notify("No Saved Snapshot.",status);break}
     if(checks.some(c=>c.checked!==p.steps.includes(c.dataset.hrCheck))&&!root.confirm("Replace current visible checkmarks with this saved snapshot?"))break;
     for(const c of checks){const checked=p.steps.includes(c.dataset.hrCheck);if(c.checked!==checked){c.checked=checked;c.dispatchEvent(new Event("change",{bubbles:true}))}}
     notify("Saved Checkmarks Loaded.",status);
    }break;
   }
   case "export-json":exportFile("json");break;
   case "export-csv":exportFile("csv");break;
   case "delete-all":
    if(root.confirm("Delete all My Learning favorites, goals, resume point, saved path snapshots and recent resources, and disable My Learning? This will not delete other journey records.")){
     result=store.remove();render();notify(result.error||"My Learning Data Deleted and Disabled.");if(!result.error){resetGoal();q('[data-ml-action="enable"]',dash)?.focus()}
    }break;
  }
 });
 root.addEventListener("storage",ev=>{if(ev.key===KEY||ev.key===null){result=store.read();render()}});
 root.hrMyLearning={refresh:()=>visit(route())};
 visit(route());
}
if(doc.readyState==="loading")doc.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})(typeof window!=="undefined"?window:globalThis);
