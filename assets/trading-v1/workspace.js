(()=>{
"use strict";
const root=document.querySelector("#tj"); if(!root)return;
const $=id=>document.getElementById("tj-"+id), C=window.TJ_CONTENT;
const K="hr-trading-journey-v1", base=()=>({analysis:{},analysisByTicker:{},plan:{fees:"0",mode:"Paper",order:"Limit"},watch:[],journal:[],ready:Array(10).fill(false),quiz:{correct:0,attempted:0},favorites:[],lab:{latest:{}},workflow:{active:null,history:[]}});
let state=base(), persistent=true;
try{const raw=localStorage.getItem(K);if(raw) state={...base(),...JSON.parse(raw)};}catch(e){persistent=false;}
if(!Array.isArray(state.favorites)) state.favorites=[];
if(!state.lab||!state.lab.latest||typeof state.lab.latest!=="object")state.lab={latest:{}};
if(!state.workflow||typeof state.workflow!=="object"||!Array.isArray(state.workflow.history))state.workflow={active:null,history:[]};
if(state.workflow.active&&(!state.workflow.active.checkpoints||!state.workflow.active.id))state.workflow.active=null;
let watchEdit=null,journalEdit=null,workflowJournalId=null;
const status=(msg="")=>{$("status").textContent=msg+(persistent?"":" (Local storage unavailable; download before leaving.)");};
const save=()=>{try{localStorage.setItem(K,JSON.stringify(state));}catch(e){persistent=false;status("Unable to save in this browser.");}};
const esc=x=>String(x??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const tc=x=>{const small=new Set(["a","an","the","and","or","but","for","of","to","in","on","at","by","with","as","vs"]);let i=0;return String(x??"").replace(/[A-Za-z][A-Za-z']*/g,w=>{const first=i++===0;if(w.toUpperCase()===w&&w.length>1)return w;if(!first&&small.has(w.toLowerCase()))return w.toLowerCase();return w[0].toUpperCase()+w.slice(1);}).replace(/Trade-Cyclopedia/g,"Trade-cyclopedia");};
const money=x=>Number.isFinite(x)?x.toLocaleString("en-US",{style:"currency",currency:"USD"}):"—";
const fmt=x=>Number.isFinite(x)?x.toLocaleString("en-US",{maximumFractionDigits:2}):"—";
const n=x=>x!==""&&x!==null&&x!==undefined?Number(x):NaN;
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");};
const ticker=x=>String(x??"").trim().toUpperCase();
const validTicker=x=>/^[A-Z0-9.\-]{1,12}$/.test(ticker(x));
if(!state.analysisByTicker||typeof state.analysisByTicker!=="object"||Array.isArray(state.analysisByTicker))state.analysisByTicker={};
if(validTicker(state.analysis.ticker))state.analysisByTicker[ticker(state.analysis.ticker)]={...state.analysis};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
const fields=f=>Object.fromEntries(new FormData(f).entries());
function fill(f,obj){for(const e of f.elements){if(e.name&&Object.prototype.hasOwnProperty.call(obj,e.name)){if(e.type==="checkbox")e.checked=Boolean(obj[e.name]);else e.value=obj[e.name]??"";}}f._tjTickerSync?.();}
const stat=(k,v)=>'<div class="tj-stat"><small>'+esc(tc(k))+'</small><strong>'+esc(v)+'</strong></div>';
const empty=t=>'<div class="tj-empty">'+esc(t)+'</div>';
const workspaces=[
 ["Learn & Practice","Learn the language, study patterns, test and practice orders.",[
  ["knowledge","A–Z","Trade-cyclopedia","Learn key vocabulary, concepts and order types."],
  ["patterns","⌁","Pattern Recognition Lab","Study chart examples, then test your recognition."],
  ["simulator","⇄","Trading Simulator","Practice fictional stock order mechanics before planning a case."]
 ]],
 ["Research & Prepare","Research candidates, save a plan, then check readiness.",[
  ["analysis","▥","Stock Analysis Center","Document market, company, chart and risk evidence."],
  ["watchlist","☷","Top 10 Watchlist","Organize and compare your researched candidates."],
  ["planner","±","Trade Planner","Use your saved research to define entry, exit and planned risk."],
  ["readiness","✓","Trade Readiness","After saving matching research and a trade plan, review the ten preparation checks."]
 ]],
 ["Record & Improve","Document your decisions, review results and improve.",[
  ["journal","✎","Trading Journal & Labs","Record decisions, paper observations, outcomes and lessons."],
  ["performance","↗","Performance Dashboard","Review outcomes and process adherence."]
 ]]
];
const nav=workspaces.flatMap(g=>g[2]);
const foldKey="hr-trading-workspace-folds-v1";
let folds={};try{const raw=JSON.parse(localStorage.getItem(foldKey)||"{}");if(raw&&typeof raw==="object"&&!Array.isArray(raw))folds=raw;}catch(e){}
const toolFoldKey="hr-trading-tool-folds-v1";
let toolFolds={};try{const raw=JSON.parse(localStorage.getItem(toolFoldKey)||"{}");if(raw&&typeof raw==="object"&&!Array.isArray(raw))toolFolds=raw;}catch(e){}
const tile=([id,icon,title,desc])=>'<article class="hr-launch-card"><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p><button class="hr-launch-action" data-go="'+esc(id)+'" type="button">Open '+esc(title)+'</button></article>';
$("tiles").innerHTML=workspaces.map(([title,desc,items],i)=>'<details class="hr-launch-group" id="tj-group-'+i+'" data-workspace-fold="'+i+'"'+(folds[i]!==false?" open":"")+'><summary>'+esc(title)+'</summary><p>'+esc(desc)+'</p><div class="hr-launch-grid">'+items.map(tile).join("")+'</div></details>').join("");
$("tiles").querySelectorAll("details[data-workspace-fold]").forEach(el=>el.addEventListener("toggle",()=>{folds[el.dataset.workspaceFold]=el.open;try{localStorage.setItem(foldKey,JSON.stringify(folds));}catch(e){}}));
$("landing-nav").innerHTML='<button type="button" data-go="home" aria-current="page">Trading</button>'+workspaces.map(([title],i)=>'<a href="#tj-group-'+i+'">'+esc(title)+'</a>').join("")+'<button type="button" data-go="workflow">Guided Workflow</button><a href="'+esc($("landing-nav").dataset.paths)+'">Guided Paths</a>';
$("landing-nav").querySelectorAll('a[href^="#tj-group-"]').forEach(a=>a.addEventListener("click",()=>{const group=document.getElementById(a.hash.slice(1));if(group)group.open=true;}));
const homeFlow=$("home-workflow");homeFlow.open=Boolean(toolFolds.workflow);
homeFlow.addEventListener("toggle",()=>{toolFolds.workflow=homeFlow.open;try{localStorage.setItem(toolFoldKey,JSON.stringify(toolFolds));}catch(e){}});
const navItems=items=>items.map(([id,_,label])=>'<button type="button" data-go="'+esc(id)+'">'+esc(label)+'</button>').join("");
$("nav").innerHTML='<button type="button" data-go="home">← Workspace</button><button type="button" data-go="workflow">Guided Workflow</button>'+workspaces.map(([title,_,items])=>'<details class="tj-desktop-tools" data-tj-menu><summary>'+esc(title)+'</summary><div class="tj-nav-list">'+navItems(items)+'</div></details>').join("")+'<details class="tj-mobile-tools" data-tj-menu><summary>Tools</summary><div class="tj-nav-list tj-mobile-tool-list">'+workspaces.map(([title,_,items])=>'<div class="tj-mobile-tool-group"><p class="tj-mobile-tool-heading">'+esc(title)+'</p>'+navItems(items)+'</div>').join("")+'</div></details>';
let current="home";
function go(id,changeHash=true,focus=true){
 if(id==="help"){if(changeHash){try{history.replaceState(null,"","#help");}catch(e){location.hash="help";}}document.dispatchEvent(new Event("hr:routechange"));document.getElementById("help").scrollIntoView({block:"start"});return;}
 if(!["home","workflow",...nav.map(v=>v[0])].includes(id))id="home";
 current=id; $("home").hidden=id!=="home"; $("nav").hidden=id==="home";
 root.querySelectorAll("[data-view]").forEach(e=>e.hidden=e.dataset.view!==id);
 $("nav").querySelectorAll("button").forEach(e=>{if(e.dataset.go===id)e.setAttribute("aria-current","page");else e.removeAttribute("aria-current");});
 $("nav").querySelectorAll("details[data-tj-menu]").forEach(m=>{m.dataset.active=String(Boolean(m.querySelector('[aria-current="page"]')));m.open=false;});
 if(changeHash){const hash=id==="home"?"#workspace":"#"+id;if(location.hash!==hash){try{history.replaceState(null,"",hash);}catch(e){location.hash=hash;}}}
 document.dispatchEvent(new Event("hr:routechange"));
 if(id==="home")renderWorkflowHome();if(id==="workflow")renderWorkflow();if(id==="watchlist")renderWatch();if(id==="planner")renderPlan();if(id==="readiness")renderReady();if(id==="journal")renderJournal();if(id==="performance")renderPerf();if(id==="patterns")renderPattern();if(id==="simulator")renderSim();if(id==="knowledge")renderTerms();if(id==="analysis"){renderSavedResearch();renderTickerLink();renderAnalysisMetrics();if(af.elements.closes.value)renderAnalysisChart();}
 renderWorkflowBar();
 if(focus){const h=id==="home"?$("home").querySelector("h2"):root.querySelector('[data-view="'+id+'"] h2');if(h){if(!h.hasAttribute("tabindex"))h.tabIndex=-1;h.focus({preventScroll:true});root.scrollIntoView({behavior:"auto",block:"start"});}}
}
root.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){e.preventDefault();go(b.dataset.go);}});
function syncWorkspaceHash(){
 const id=location.hash.slice(1);
 if(!id||id==="workspace"||id==="home")go("home",false,false);
 else if(id==="workflow"||nav.some(([view])=>view===id))go(id,false,false);
 else if(id==="help"||id==="tj-help"){requestAnimationFrame(()=>document.getElementById("help").scrollIntoView({block:"start"}));}
 // Leave site anchors (e.g. Back to Top and Skip to Content) to the browser.
}
window.addEventListener("hashchange",syncWorkspaceHash);
function resetReady(){state.ready=Array(10).fill(false);}
function plot(canvas,values,opts={}){
 const ctx=canvas.getContext("2d"), w=canvas.width,h=canvas.height,style=getComputedStyle(root);
 const ink=style.getPropertyValue("--tj-muted").trim()||"#706657",grid=style.getPropertyValue("--tj-line").trim(),accent=style.getPropertyValue("--tj-accent").trim();
 ctx.clearRect(0,0,w,h);const vals=values.map(Number).filter(Number.isFinite); if(!vals.length){ctx.fillStyle=ink;ctx.font="16px Arial";ctx.textAlign="center";ctx.fillText("No data yet",w/2,h/2);return;}
 const bounds=[...vals,...(opts.levels||[]),...(opts.bounds||[])], mn=Math.min(...bounds),mx=Math.max(...bounds),padding=Math.max((mx-mn)*.14,Math.abs(mx)*.005,0.1),min=mn-padding,max=mx+padding;
 const left=76,right=w-18,top=17,bottom=h-34;
 const X=i=>left+i/Math.max(1,(opts.total||vals.length)-1)*(right-left),Y=v=>bottom-(v-min)/(max-min)*(bottom-top);
 ctx.font="13px Arial";ctx.textAlign="right";ctx.textBaseline="middle";ctx.strokeStyle=grid;ctx.lineWidth=1;ctx.fillStyle=ink;
 for(let i=0;i<=4;i++){const v=min+(max-min)*i/4,y=Y(v);ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(right,y);ctx.stroke();ctx.fillText(opts.currency?money(v):fmt(v),left-8,y);}
 ctx.save();ctx.setLineDash([7,5]);ctx.strokeStyle="#bb9257";ctx.lineWidth=1.8;for(const v of opts.levels||[]){ctx.beginPath();ctx.moveTo(left,Y(v));ctx.lineTo(right,Y(v));ctx.stroke();}ctx.restore();
 ctx.strokeStyle=accent;ctx.lineWidth=3;ctx.lineJoin="round";ctx.beginPath();vals.forEach((v,i)=>i===0?ctx.moveTo(X(i),Y(v)):ctx.lineTo(X(i),Y(v)));ctx.stroke();
 ctx.fillStyle=accent;vals.forEach((v,i)=>{ctx.beginPath();ctx.arc(X(i),Y(v),3,0,Math.PI*2);ctx.fill();});
 ctx.fillStyle=ink;ctx.textAlign="left";ctx.fillText(opts.leftLabel||"Earlier",left,h-15);ctx.textAlign="right";ctx.fillText(opts.rightLabel||"Later",right,h-15);
}
function notifyInvalid(msg){status(msg);}
const af=$("analysis-form");
const groups=[...new Set(C.patterns.map(p=>p.group))];
const indicesByGroup=g=>C.patterns.map((p,i)=>[p,i]).filter(([p])=>p.group===g).sort(([a],[b])=>a.name.localeCompare(b.name)).map(([_,i])=>i);
function groupedPatternOptions(group="",byName=false){return groups.filter(g=>!group||g===group).map(g=>'<optgroup label="'+esc(tc(g))+'">'+indicesByGroup(g).map(i=>'<option value="'+esc(byName?C.patterns[i].name:i)+'">'+esc(tc(C.patterns[i].name))+'</option>').join("")+'</optgroup>').join("");}
af.elements.pattern.innerHTML='<option value="">Not Evaluated</option>'+groupedPatternOptions("",true)+'<option value="Unclear / other">Unclear / Other</option>';
af.elements.date.max=today();
fill(af,{date:today(),...state.analysis});
const analysisOK=d=>validTicker(d.ticker)&&d.date&&d.date<=today()&&String(d.source||"").trim();
const equalFields=(draft,saved)=>Object.entries(draft).every(([k,v])=>String(v??"")===String(saved[k]??""));
function readAnalysis(){
 if(!af.reportValidity())return null;
 const d=fields(af);d.ticker=ticker(d.ticker);if(!analysisOK(d)){notifyInvalid("Enter a ticker, review date and source.");return null;}
 if(n(d.support)>=n(d.resistance)&&d.support&&d.resistance){notifyInvalid("Support must be below resistance, or leave a level blank.");return null;}return d;
}
function saveAnalysis(){const d=readAnalysis();if(!d)return null;if(validTicker(state.analysis.ticker)&&ticker(state.analysis.ticker)!==d.ticker&&!confirm("You changed the ticker. Confirm that all entered evidence belongs to "+d.ticker+", or use New Research to start a blank form."))return null;if(!equalFields(d,state.analysis)) resetReady();state.analysis=d;state.analysisByTicker[d.ticker]={...d};save();renderSavedResearch(d.ticker);status("Research saved for "+d.ticker+".");return d;}
af.addEventListener("submit",e=>{e.preventDefault();saveAnalysis();});
af.addEventListener("input",()=>{renderTickerLink();renderAnalysisMetrics();if(af.elements.closes.value||af.elements.volumes.value){$("chart-results").textContent="Inputs changed. Calculate the chart summary to refresh."; $("analysis-chart").hidden=true;}else{$("chart-results").textContent="";$("analysis-chart").hidden=true;}if(state.ready.some(Boolean)){resetReady();save();status("Research changed; readiness checklist reset. Save research before continuing.");}});
function renderSavedResearch(preferred=""){
 const sel=$("saved-research"),prior=preferred||sel.value;
 const keys=Object.keys(state.analysisByTicker).filter(validTicker).sort();
 sel.innerHTML='<option value="">Choose Saved Research</option>'+keys.map(key=>'<option value="'+esc(key)+'">'+esc(key+" · "+(state.analysisByTicker[key].date||"Date Not Recorded"))+'</option>').join("");
 sel.value=keys.includes(prior)?prior:keys.includes(ticker(state.analysis.ticker))?ticker(state.analysis.ticker):"";
 $("open-research").disabled=!sel.value;
}
function maybeDiscardAnalysis(){
 const draft=fields(af);draft.ticker=ticker(draft.ticker);
 const meaningful=Object.entries(draft).some(([k,v])=>!["date","horizon","decision"].includes(k)&&String(v||"").trim());
 return !meaningful||equalFields(draft,state.analysis)||confirm("Discard unsaved research changes? Saved research will be retained.");
}
function loadResearch(symbol="",candidate=null){
 if(!maybeDiscardAnalysis())return false;
 const key=ticker(symbol),record=validTicker(key)?state.analysisByTicker[key]:null;
 if(validTicker(state.analysis.ticker))state.analysisByTicker[ticker(state.analysis.ticker)]={...state.analysis};
 const prior=state.analysis;af.reset();
 state.analysis=record?{...record}:{};
 fill(af,record||{date:today(),...(candidate?{ticker:key,date:candidate.date||today(),source:candidate.source||"",price:candidate.price||"",pattern:candidate.pattern||"",techNotes:candidate.trigger||"",risks:candidate.invalidation||""}:{})});
 if(JSON.stringify(prior)!==JSON.stringify(state.analysis))resetReady();save();renderSavedResearch(key);renderAnalysisMetrics();$("chart-results").textContent="";$("analysis-chart").hidden=true;
 go("analysis");
 status(record?"Opened saved research for "+key+".":candidate?"Review and save this candidate’s research.":"New research form.");
 return true;
}
function openCandidateAnalysis(x){loadResearch(x.ticker,x);}
// Ticker directory: offline SEC snapshot of symbols and company names, not a quote feed.
const tickerData=window.TJ_TICKERS||{};
const tickerEntries=Array.isArray(tickerData.entries)?tickerData.entries:[];
const tickerMap=new Map(tickerEntries.map(row=>[row[0],row]));
const tickerNormalize=x=>String(x??"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]+/g," ").trim();
const tickerIndex=tickerEntries.map(row=>({row,name:tickerNormalize(row[1]),words:tickerNormalize(row[1]).split(" ")}));
const tickerSuggestionLimit=15;
function tickerResults(query){
 const raw=ticker(query),q=tickerNormalize(query);
 if(!raw||!q)return [];
 const words=q.split(" "),alias=raw.replace(/\./g,"-"),ranks=[];
 for(const {row,name,words:companyWords} of tickerIndex){
  const symbol=row[0];let rank=-1;
  if(symbol===raw||symbol===alias)rank=0;
  else if(symbol.startsWith(raw)||symbol.startsWith(alias))rank=1;
  else if(name===q)rank=2;
  else if(name.startsWith(q))rank=3;
  else if(words.every(w=>companyWords.some(c=>c.startsWith(w))))rank=4;
  else if(raw.length>=2&&symbol.includes(raw))rank=5;
  else if(q.length>=2&&words.every(w=>name.includes(w)))rank=6;
  if(rank>=0)ranks.push([rank,row]);
 }
 return ranks.sort((a,b)=>a[0]-b[0]||a[1][0].localeCompare(b[1][0])).map(x=>x[1]);
}
function tickerChoice(query){
 const q=ticker(query),rows=tickerResults(query);
 return {rows,manual:validTicker(q)&&!tickerMap.has(q)?q:""};
}
function renderTickerLink(){
 const symbol=ticker(af.elements.ticker.value),link=$("yahoo-quote"),company=$("ticker-company");
 const alias=symbol.replace(/\./g,"-"),yahooSymbol=!tickerMap.has(symbol)&&tickerMap.has(alias)?alias:symbol;
 link.href=validTicker(symbol)?"https://finance.yahoo.com/quote/"+encodeURIComponent(yahooSymbol)+"/":"https://finance.yahoo.com/";
 link.textContent=validTicker(symbol)?"Research "+symbol+" on Yahoo Finance ↗":"Open Yahoo Finance ↗";
 const row=tickerMap.get(symbol)||tickerMap.get(yahooSymbol);
 company.textContent=row?row[1]+" · "+row[2]:validTicker(symbol)?"Manual symbol — verify the current listing.":"";
}
function useFormTicker(form,symbol){
 const field=form.elements.ticker;
 if(field.readOnly)return false;
 field.value=symbol;
 field.dispatchEvent(new Event("input",{bubbles:true}));
 return true;
}
function attachTickerPicker(prefix,form,onSelect){
 const box=$(prefix+"-picker"),input=$(prefix+"-search"),selected=$(prefix+"-selected"),panel=$(prefix+"-panel"),list=$(prefix+"-options"),count=$(prefix+"-count"),all=$(prefix+"-all"),field=form.elements.ticker;
 let rows=[],choices=[],active=-1,expanded=false,browseAll=false,pending=false;
 const showPanel=open=>{expanded=open;panel.hidden=!open;input.setAttribute("aria-expanded",String(open));if(!open){active=-1;input.removeAttribute("aria-activedescendant");}};
 function sync(){
  const symbol=ticker(field.value),row=tickerMap.get(symbol)||tickerMap.get(symbol.replace(/\./g,"-"));
  input.value=symbol;input.readOnly=Boolean(field.readOnly);pending=false;browseAll=false;
  input.setCustomValidity("");
  selected.textContent=symbol?(row?row[1]+" · "+row[2]:"Manual ticker · Verify the current symbol")+(field.readOnly?" · Linked to Guided Case":""):"Type a symbol or company name.";
  showPanel(false);
 }
 function mark(index,scroll=true){
  active=index;
  const buttons=Array.from(list.querySelectorAll("[role=option]"));
  buttons.forEach((button,i)=>button.setAttribute("aria-selected",String(i===active)));
  if(buttons[active]){input.setAttribute("aria-activedescendant",buttons[active].id);if(scroll)buttons[active].scrollIntoView({block:"nearest"});}
  else input.removeAttribute("aria-activedescendant");
 }
 function render(){
  const raw=input.value.trim(),result=tickerChoice(raw);rows=result.rows;
  const shown=browseAll?rows:rows.slice(0,tickerSuggestionLimit);
  choices=shown.map(([symbol,name,exchange])=>({symbol,name,exchange,manual:false}));
  if(result.manual)choices.push({symbol:result.manual,name:"Not in the directory. Verify the ticker before use.",exchange:"Manual Entry",manual:true});
  list.innerHTML=choices.map((choice,i)=>'<button type="button" role="option" tabindex="-1" aria-selected="false" class="tj-smart-option" id="tj-'+esc(prefix)+'-choice-'+i+'" data-ticker-choice="'+i+'"><strong>'+esc(choice.manual?"Use "+choice.symbol+" as Manual Ticker":choice.symbol)+'</strong><span class="tj-smart-exchange">'+esc(choice.exchange)+'</span><span class="tj-smart-name">'+esc(choice.name)+'</span></button>').join("");
  count.textContent=!raw?"Start typing a ticker or company name.":!tickerEntries.length?"Directory unavailable. Use a manual ticker.":!rows.length?"No directory matches. Try another symbol or company name.":shown.length.toLocaleString("en-US")+" of "+rows.length.toLocaleString("en-US")+" matches. "+(rows.length>shown.length?"Type more letters or browse all matches.":"Select a result.");
  all.hidden=browseAll||rows.length<=shown.length;
  all.textContent="Show All "+rows.length.toLocaleString("en-US")+" Matches";
  showPanel(Boolean(raw));
  const exact=choices.findIndex(c=>!c.manual&&c.symbol===ticker(raw));
  mark(exact>=0?exact:rows.length===0&&result.manual?choices.length-1:-1,false);
 }
 function select(index){
  const choice=choices[index];if(!choice||field.readOnly)return;
  if(onSelect(choice.symbol)===false){sync();return;}
  sync();input.focus({preventScroll:true});
 }
 input.addEventListener("input",e=>{
  e.stopPropagation();if(field.readOnly){sync();return;}
  pending=true;browseAll=false;
  input.setCustomValidity("Select a matching ticker or choose Use as Manual Ticker.");
  selected.textContent="Choose a matching symbol or confirm manual entry.";
  render();
 });
 input.addEventListener("focus",()=>{if(pending&&!field.readOnly)render();});
 input.addEventListener("click",()=>{if(pending&&!expanded&&!field.readOnly)render();});
 input.addEventListener("keydown",e=>{
  if(field.readOnly)return;
  if(e.key==="Escape"&&(expanded||pending)){e.preventDefault();e.stopPropagation();sync();}
  else if(e.key==="ArrowDown"||e.key==="ArrowUp"){
   if(!expanded){if(!pending)return;render();}
   if(!choices.length)return;e.preventDefault();mark(active<0?(e.key==="ArrowDown"?0:choices.length-1):(active+(e.key==="ArrowDown"?1:-1)+choices.length)%choices.length);
  }else if(e.key==="Enter"&&pending){
   e.preventDefault();if(active>=0)select(active);else if(!expanded)render();
  }
 });
 list.addEventListener("mousedown",e=>{if(e.target.closest("[data-ticker-choice]"))e.preventDefault();});
 list.addEventListener("click",e=>{const button=e.target.closest("[data-ticker-choice]");if(button)select(Number(button.dataset.tickerChoice));});
 all.onclick=()=>{browseAll=true;render();input.focus({preventScroll:true});};
 document.addEventListener("pointerdown",e=>{if(expanded&&!box.contains(e.target))showPanel(false);});
 document.addEventListener("focusin",e=>{if(expanded&&!box.contains(e.target))showPanel(false);});
 form.addEventListener("reset",()=>setTimeout(sync,0));
 form._tjTickerSync=sync;sync();
 return {sync,render};
}
// End ticker directory

$("saved-research").onchange=()=>{$("open-research").disabled=!$("saved-research").value;};
$("open-research").onclick=()=>{const key=$("saved-research").value;if(key)loadResearch(key);};
$("new-research").onclick=()=>loadResearch();
$("analysis-watch").onclick=()=>{
 const d=saveAnalysis();if(!d)return;
 const existing=state.watch.find(x=>x.ticker===d.ticker);
 const updates={ticker:d.ticker,date:d.date,price:d.price,source:d.source,pattern:d.pattern||existing?.pattern||"",trigger:existing?.trigger||d.techNotes||"",invalidation:existing?.invalidation||d.risks||""};
 if(existing&&(existing.date!==d.date||existing.source!==d.source||String(existing.price||"")!==String(d.price||"")))watchChecks.forEach((_,i)=>updates["c"+i]=false);
 editWatch(existing,updates);go("watchlist");$("watch-editor").open=true;
 status("Review the transferred observations, monitoring levels and evidence checklist before saving.");
};
$("analysis-plan").onclick=()=>{const d=saveAnalysis();if(!d)return;const pf=$("plan-form");if(ticker(pf.elements.ticker.value)!==d.ticker){pf.reset();fill(pf,{ticker:d.ticker,fees:"0",mode:"Paper",order:"Limit"});}go("planner");status("Define your own entry, stop and target using the evidence.");};
function renderAnalysisMetrics(){
 const d=fields(af),price=n(d.price),eps=n(d.eps),income=n(d.netIncome),equity=n(d.avgEquity),rev=n(d.revenue),prior=n(d.priorRevenue);
 const pe=price>0&&eps>0?price/eps:NaN,roe=equity>0&&Number.isFinite(income)?100*income/equity:NaN,growth=prior>0&&rev>=0?100*(rev/prior-1):NaN;
 const pct=x=>Number.isFinite(x)?fmt(x)+"%":"—", ratio=x=>Number.isFinite(x)?fmt(x)+"×":"—", pp=x=>Number.isFinite(x)?fmt(x)+" pp":"—";
 $("fund-results").innerHTML='<div class="tj-grid tj-three tj-calc-results">'+stat("P/E · Trailing",ratio(pe))+stat("Return on Equity",pct(roe))+stat("Revenue Growth",pct(growth))+'</div><p class="tj-muted">P/E = price ÷ positive EPS. ROE = net income to common shareholders ÷ positive average common equity. Growth = (current ÷ positive prior revenue − 1). ROE and growth expressed as percentages.</p>';
 const stock=n(d.stockChange),market=n(d.marketChange),sector=n(d.sectorChange),period=d.comparePeriod.trim();
 $("comparison-results").innerHTML='<div class="tj-grid tj-two tj-calc-results">'+stat("Stock vs. Market",period?pp(stock-market):"—")+stat("Stock vs. Sector",period?pp(stock-sector):"—")+'</div><p class="tj-muted">Stock percentage change minus benchmark percentage change. Enter the comparison period to show results.</p>';
 const checks=[["Ticker, Date & Source",analysisOK(d)],["Market & Sector",Boolean(d.market&&d.marketNotes.trim())],["Company Fundamentals",Boolean(d.fund&&d.fundNotes.trim())],["Chart Structure",Boolean(d.pattern&&d.techNotes.trim())],["News & Other Risks",Boolean(d.risks.trim())]];
 $("analysis-evidence").innerHTML='<ul class="tj-evidence-list">'+checks.map(([label,ok])=>'<li><strong class="'+(ok?"tj-success":"tj-muted")+'">'+(ok?"Documented":"Needs Review")+'</strong> · '+esc(label)+'</li>').join("")+'</ul>';
}
function parseSeries(str){return str.trim()?str.trim().split(/[\s,]+/).map(Number):[];}
function relativeStrengthIndex(arr,period=14){
 if(arr.length<period+1)return NaN;
 let gain=0,loss=0;
 for(let i=1;i<=period;i++){const delta=arr[i]-arr[i-1];gain+=Math.max(0,delta);loss+=Math.max(0,-delta);}
 gain/=period;loss/=period;
 for(let i=period+1;i<arr.length;i++){const delta=arr[i]-arr[i-1];gain=(gain*(period-1)+Math.max(0,delta))/period;loss=(loss*(period-1)+Math.max(0,-delta))/period;}
 return gain===0&&loss===0?50:loss===0?100:100-100/(1+gain/loss);
}
function renderAnalysisChart(){
 const arr=parseSeries(af.elements.closes.value),vol=parseSeries(af.elements.volumes.value),out=$("chart-results"),chart=$("analysis-chart");chart.hidden=true;
 if(arr.length<10||arr.length>200||arr.some(x=>!Number.isFinite(x)||x<=0)){out.textContent="Enter 10–200 positive, finite closing prices.";return;}
 const avg=k=>arr.length>=k?arr.slice(-k).reduce((a,b)=>a+b,0)/k:NaN;const last=arr.at(-1),first=arr[0],percent=(last/first-1)*100;
 if(![avg(5),avg(10),percent].every(Number.isFinite)){out.textContent="Values are too large.";return;}
 const rsi=relativeStrengthIndex(arr);let volumeRatio=NaN,volumeNote="";
 if(vol.length){
  if(vol.length!==arr.length||vol.some(x=>!Number.isFinite(x)||x<0))volumeNote="Volume needs one nonnegative number per closing price.";
  else if(vol.length<21)volumeNote="At least 21 matching observations are needed for the volume ratio.";
  else{const prev=vol.slice(-21,-1).reduce((a,b)=>a+b,0)/20;if(prev>0&&Number.isFinite(prev))volumeRatio=vol.at(-1)/prev;else volumeNote="The previous 20 volumes must have a positive, finite average.";}
 }
 out.innerHTML='<div class="tj-grid tj-four tj-calc-results">'+stat("Latest Close",money(last))+stat("5-Period SMA",money(avg(5)))+stat("10-Period SMA",money(avg(10)))+stat("20-Period SMA",money(avg(20)))+stat("50-Period SMA",money(avg(50)))+stat("14-Period RSI",fmt(rsi))+stat("Series Change",fmt(percent)+"%")+stat("Volume vs. Prior 20",Number.isFinite(volumeRatio)?fmt(volumeRatio)+"×":"—")+'</div><p class="tj-muted">SMA = average of the last N closes; RSI uses Wilder smoothing, with 50 for a flat series. Volume compares the last observation with the preceding 20. Missing history produces a blank. Closing prices alone cannot establish candlesticks or a trading signal.</p>'+(volumeNote?'<p class="tj-notice">'+esc(volumeNote)+'</p>':"");
 chart.hidden=false;plot(chart,arr,{currency:true});
}
$("calc-chart").onclick=renderAnalysisChart;
// Pattern practice
const psel=$("pattern-select"),pcat=$("pattern-category");
pcat.innerHTML='<option value="">All Patterns</option>'+groups.map(g=>'<option value="'+esc(g)+'">'+esc(tc(g))+'</option>').join("");
const patternIndices=()=>groups.filter(g=>!pcat.value||g===pcat.value).flatMap(indicesByGroup);
function setPatternOptions(preferred=0){let inds=patternIndices();psel.innerHTML=groupedPatternOptions(pcat.value);psel.value=String(inds.includes(preferred)?preferred:inds[0]);}
setPatternOptions();
let quizActive=false;
function plotThumb(canvas,p){
 const ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height,style=getComputedStyle(root);
 const ink=style.getPropertyValue("--tj-accent").trim(),line=style.getPropertyValue("--tj-line").trim();
 ctx.clearRect(0,0,w,h);let lo=Math.min(...p.values),hi=Math.max(...p.values),pad=Math.max((hi-lo)*.15,.1);lo-=pad;hi+=pad;
 const X=i=>8+i/(p.values.length-1)*(w-16),Y=v=>h-8-(v-lo)/(hi-lo)*(h-16);
 ctx.strokeStyle=line;ctx.lineWidth=1;for(let j=1;j<4;j++){ctx.beginPath();ctx.moveTo(6,h*j/4);ctx.lineTo(w-6,h*j/4);ctx.stroke();}
 ctx.save();ctx.setLineDash([4,3]);ctx.strokeStyle="#bb9257";for(const v of p.levels||[]){ctx.beginPath();ctx.moveTo(6,Y(v));ctx.lineTo(w-6,Y(v));ctx.stroke();}ctx.restore();
 ctx.strokeStyle=ink;ctx.lineWidth=2.5;ctx.lineJoin="round";ctx.beginPath();p.values.forEach((v,i)=>i?ctx.lineTo(X(i),Y(v)):ctx.moveTo(X(i),Y(v)));ctx.stroke();
}
function renderGallery(){const ids=patternIndices(),sel=Number(psel.value);$("pattern-count").textContent="("+ids.length+")";
 $("pattern-gallery").innerHTML=ids.map(i=>'<button type="button" class="tj-pattern-card" data-pattern-index="'+i+'" aria-pressed="'+(i===sel)+'"><canvas width="180" height="80" aria-hidden="true"></canvas><strong>'+esc(tc(C.patterns[i].name))+'</strong><small>'+esc(tc(C.patterns[i].group))+'</small></button>').join("");
 $("pattern-gallery").querySelectorAll("[data-pattern-index]").forEach(b=>plotThumb(b.querySelector("canvas"),C.patterns[Number(b.dataset.patternIndex)]));
}
function renderCandles(){
 $("candle-gallery").innerHTML=C.candles.map((p,i)=>'<div class="tj-candle-card"><canvas width="160" height="128" data-candle="'+i+'" aria-hidden="true"></canvas><strong>'+esc(tc(p.name))+'</strong><small>'+esc(p.why)+'</small></div>').join("");
 const style=getComputedStyle(root);
 $("candle-gallery").querySelectorAll("canvas").forEach(canvas=>{
  const p=C.candles[Number(canvas.dataset.candle)],ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height;
  const lo=Math.min(...p.bars.map(b=>b[2]))-1,hi=Math.max(...p.bars.map(b=>b[1]))+1,Y=v=>h-12-(v-lo)/(hi-lo)*(h-24);
  ctx.strokeStyle=style.getPropertyValue("--tj-line").trim();for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(4,h*i/4);ctx.lineTo(w-4,h*i/4);ctx.stroke();}
  p.bars.forEach(([o,hi,lo,c],i)=>{const x=w*(i+1)/(p.bars.length+1),color=style.getPropertyValue(c>=o?"--tj-good":"--tj-bad").trim();ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,Y(hi));ctx.lineTo(x,Y(lo));ctx.stroke();let y=Math.min(Y(o),Y(c)),hh=Math.max(Math.abs(Y(o)-Y(c)),2);ctx.fillRect(x-13,y,26,hh);});
 });
}
function renderPattern(){const p=C.patterns[Number(psel.value)||0];plot($("pattern-chart"),p.values,{levels:p.levels,currency:true});$("pattern-description").innerHTML='<div class="tj-row"><h3>'+esc(tc(p.name))+'</h3><span class="tj-badge">'+esc(tc(p.group))+'</span></div><p><strong>What It Means:</strong> '+esc(p.why)+'</p>'+(p.example?'<div class="tj-notice"><strong>Example from the Practice Chart:</strong> '+esc(p.example)+'</div>':'')+'<p><strong>What to Watch:</strong> '+esc(p.watch)+'</p><p><strong>What Would Change the Pattern (Invalidation):</strong> '+esc(p.invalid)+'</p><small>Patterns describe past or fictional price movement, not guaranteed future outcomes.</small>';renderGallery();renderCandles();if(quizActive)renderLab();}
psel.onchange=renderPattern;pcat.onchange=()=>{setPatternOptions(Number(psel.value));renderPattern();};
function shiftPattern(step){const ids=patternIndices(),pos=ids.indexOf(Number(psel.value));psel.value=String(ids[(pos+step+ids.length)%ids.length]);renderPattern();}
$("pattern-prev").onclick=()=>shiftPattern(-1);$("pattern-next").onclick=()=>shiftPattern(1);
$("pattern-gallery").addEventListener("click",e=>{const b=e.target.closest("[data-pattern-index]");if(!b)return;psel.value=b.dataset.patternIndex;renderPattern();psel.focus();psel.scrollIntoView({block:"nearest"});});
$("pattern-reference").onclick=()=>openTerm(C.patterns[Number(psel.value)].name);
// Advanced practice: original templates, no external/live data.
const labSkills={recognition:"Recognition",evidence:"Chart Evidence",invalidation:"What Would Change the Pattern?"};
const questions=C.patterns.flatMap((p,i)=>Object.keys(labSkills).map(skill=>({id:i+"-"+skill,i,skill,group:p.group})));
const shuffled=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const latest=id=>state.lab.latest[id];
const labMatches=(skill,group,missed)=>questions.filter(q=>(skill==="mixed"||skill===q.skill)&&(!group||q.group===group)&&(!missed||latest(q.id)?.correct===false));
const invalidationAlternatives=[["Another reaction near the lower boundary followed by a return into the range.","Several more swings that stay between the established upper and lower zones.","A brief test of the upper boundary that closes back inside the range."],["A shallow pullback holding above the preceding swing low.","A new high followed by another higher low.","A pause that remains above the last identified support zone."],["Another lower high after a brief rebound.","Price resumes its decline and forms a lower low.","A rally that remains below the prior lower high."],["Price retreats to the old ceiling and rebounds above it.","A new swing high after the break beyond the ceiling.","A brief pause above the old ceiling without falling back through it."],["Two lows remain in the same zone and price recovers.","Price closes above the intervening swing high.","A pullback stays above the two earlier lows."],["The second peak remains near the first peak.","Price moves below the intervening swing low.","A rebound fails beneath the two highs."],["Higher lows continue to form beneath the flat ceiling.","Price breaks through the ceiling and holds above it.","A small retreat stays above rising support."],["Price remains below the failed breakout boundary.","Attempts to reclaim the boundary stall below it.","A lower swing develops after the return into the range."],["The pullback holds above the earlier structural low.","A new higher low forms during the retracement.","Price resumes its advance beyond the prior swing high."],["Price holds the old ceiling and moves away upward.","Another retest stays on the upper side of the boundary.","A brief consolidation above the former ceiling resolves higher."],["Price remains below the former floor.","A rebound stalls at the old floor from below.","The decline continues to a lower low."],["Lower highs continue near the relatively flat floor.","Price moves below the floor and fails to reclaim it.","A short-lived rebound remains below falling resistance."],["The successive swing highs and lows continue to converge.","A move beyond either boundary holds outside the narrowing structure.","Price stays within the converging boundaries before a break."],["A shallow, downward-sloping pause follows the sharp rise.","Price resumes its advance out of the consolidation.","The pause remains small relative to the initial upward movement."],["A shallow upward-sloping pause follows the sharp decline.","Price resumes its decline out of the consolidation.","The pause remains small relative to the initial downward movement."],["The middle peak remains higher than both shoulders.","Price breaks the neckline below the intervening lows.","A rebound fails below the neckline after the break."],["The middle low remains deeper than both shoulders.","Price recovers through the neckline above the intervening highs.","A pullback holds above the reclaimed neckline."],["The base remains rounded and the handle stays shallow.","Price exceeds the prior high near the top of the cup.","The handle remains well above the bottom of the base."]];
function makeCase(q){const p=C.patterns[q.i],scale=.65+Math.random()*1.15,offset=20+Math.random()*70,origin=p.values[0],values=p.values.map(v=>Math.round((offset+(v-origin)*scale+65)*100)/100);
 let answer,choices,prompt;
 if(q.skill==="recognition"){
  prompt="Which Pattern Best Matches This Chart?";
  answer=tc(p.name);choices=shuffled([answer,...shuffled(C.patterns.filter(x=>x!==p)).slice(0,3).map(x=>tc(x.name))]);
 }else if(q.skill==="evidence"){
  prompt="Which Description Best Explains the "+tc(p.name)+" Pattern?";
  answer=p.why;choices=shuffled([answer,...shuffled(C.patterns.filter(x=>x!==p&&x.group!==p.group)).slice(0,3).map(x=>x.why)]);
 }else{
  prompt="Which Price Movement Would Challenge the "+tc(p.name)+" Pattern?";
  answer=p.invalid;choices=shuffled([answer,...invalidationAlternatives[q.i]]);
 }
 return {...q,prompt,answer,choices,values};
}
$("lab-category").innerHTML='<option value="">All Categories</option>'+groups.map(g=>'<option value="'+esc(g)+'">'+esc(tc(g))+'</option>').join("");
let session=null;
function setupStats(){
 const records=questions.map(q=>latest(q.id)).filter(Boolean),correct=records.filter(x=>x.correct).length,missed=records.length-correct;
 $("lab-stats").innerHTML=stat("Questions Attempted",records.length+" / "+questions.length)+stat("Latest Correct",correct)+stat("Needs Review",missed);
 $("lab-breakdown").innerHTML='<div class="tj-tablewrap"><table><thead><tr><th>Skill</th><th>Attempted</th><th>Latest Correct</th><th>Needs Review</th></tr></thead><tbody>'+Object.entries(labSkills).map(([sk,label])=>{const rows=questions.filter(q=>q.skill===sk).map(q=>latest(q.id)).filter(Boolean),good=rows.filter(x=>x.correct).length;return '<tr><td>'+label+'</td><td>'+rows.length+' / '+C.patterns.length+'</td><td>'+good+'</td><td>'+(rows.length-good)+'</td></tr>';}).join("")+'</tbody></table></div>';
 if(state.quiz?.attempted>0)$("lab-breakdown").innerHTML+='<p class="tj-muted">Earlier Recognition Practice (v1.0–1.1): '+esc(state.quiz.correct+" / "+state.quiz.attempted)+' Correct.</p>';
 const pool=labMatches($("lab-skill").value,$("lab-category").value,$("lab-missed").checked);
 $("lab-available").textContent=pool.length+" Matching Questions"+(pool.length?" · Up to the Selected Session Length":" · Change Filters or Complete More Practice");
 $("lab-start").disabled=!pool.length;
}
function showLabSetup(){session=null;$("lab-setup").hidden=false;$("lab-active").hidden=true;$("lab-complete").hidden=true;$("lab-setup-show").hidden=true;setupStats();}
function startLab(pool){if(!pool.length)return;const limit=$("lab-length").value==="all"?pool.length:Number($("lab-length").value);session={items:shuffled(pool).slice(0,limit).map(makeCase),results:[],index:0,step:0,replay:$("lab-replay").checked,done:false};beginLabQuestion();}
function beginLabQuestion(){
 const q=session.items[session.index];session.step=session.replay?Math.min(5,q.values.length):q.values.length;session.selected=null;session.answered=false;
 $("lab-setup").hidden=true;$("lab-active").hidden=false;$("lab-complete").hidden=true;$("lab-setup-show").hidden=false;
 $("lab-options").innerHTML=q.choices.map((choice,i)=>'<label class="tj-lab-option"><input type="radio" name="tj-lab-answer" value="'+i+'"><span>'+esc(choice)+'</span></label>').join("");
 $("lab-feedback").innerHTML="";$("lab-question").textContent=q.prompt;$("lab-next").hidden=true;$("lab-reference").hidden=true;renderLab();$("lab-question").focus({preventScroll:true});
}
function renderLab(){
 if(!quizActive)return;
 if(!session){setupStats();return;}
 if(session.done){return;}
 const q=session.items[session.index],complete=session.step>=q.values.length;
 $("lab-progress").textContent="Question "+(session.index+1)+" of "+session.items.length;$("lab-skill-label").textContent=labSkills[q.skill];$("lab-score").textContent=session.results.filter(r=>r.correct).length+" Correct / "+session.results.length+" Answered";
 $("lab-meter").style.width=(session.results.length/session.items.length*100)+"%";
 plot($("lab-chart"),q.values.slice(0,session.step),{currency:true,total:session.replay?q.values.length:undefined,leftLabel:"Earlier",rightLabel:complete?"Complete Chart":"Unrevealed",bounds:session.replay&&!complete?undefined:q.values});
 $("lab-reveal-controls").hidden=!session.replay;
 $("lab-reveal").disabled=complete||session.answered;$("lab-reveal-all").disabled=complete||session.answered;
 $("lab-reveal-status").textContent=session.step+" / "+q.values.length+" Prices Revealed";
 $("lab-choices").disabled=!complete||session.answered;$("lab-check").disabled=!complete||session.answered||session.selected===null;
}
function finishLab(){
 session.done=true;$("lab-active").hidden=true;$("lab-complete").hidden=false;
 const right=session.results.filter(r=>r.correct).length,wrong=session.results.filter(r=>!r.correct);
 $("lab-summary").innerHTML='<div class="tj-grid tj-three">'+stat("Correct",right+" / "+session.results.length)+stat("Accuracy",Math.round(right/session.results.length*100)+"%")+stat("Needs Review",wrong.length)+'</div><p class="tj-muted">Scores measure recognition of fictional templates, not trading performance.</p>'+(wrong.length?'<h3>Review Missed Questions</h3><ul class="tj-review-list">'+wrong.map(r=>'<li><strong>'+esc(tc(C.patterns[r.i].name))+' · '+labSkills[r.skill]+'</strong><p>'+esc(r.answer)+'</p><button type="button" data-lab-review="'+r.i+'">Review Pattern →</button></li>').join("")+'</ul>':'<p>All questions in this session were answered correctly.</p>');
 $("lab-retry").disabled=!wrong.length;
}
$("lab-options").addEventListener("change",e=>{if(session&&!session.answered&&e.target.name==="tj-lab-answer"){session.selected=Number(e.target.value);renderLab();}});
$("lab-start").onclick=()=>startLab(labMatches($("lab-skill").value,$("lab-category").value,$("lab-missed").checked));
["lab-skill","lab-category","lab-missed","lab-length","lab-replay"].forEach(id=>$(id).onchange=setupStats);
$("lab-reveal").onclick=()=>{if(session){session.step=Math.min(session.step+1,session.items[session.index].values.length);renderLab();}};
$("lab-reveal-all").onclick=()=>{if(session){session.step=session.items[session.index].values.length;renderLab();}};
$("lab-check").onclick=()=>{
 if(!session||session.done||session.answered||session.selected===null)return;
 const q=session.items[session.index];if(session.step<q.values.length)return;
 const chosen=q.choices[session.selected],correct=chosen===q.answer,p=C.patterns[q.i],old=latest(q.id);
 session.answered=true;session.results.push({id:q.id,i:q.i,skill:q.skill,correct,answer:q.answer});
 state.lab.latest[q.id]={correct,attempted:(old?.attempted||0)+1,correctCount:(old?.correctCount||0)+(correct?1:0)};save();
 $("lab-options").querySelectorAll("label").forEach((el,i)=>{if(q.choices[i]===q.answer)el.classList.add("tj-correct-option");else if(i===session.selected&&!correct)el.classList.add("tj-wrong-option");});
 $("lab-feedback").innerHTML='<div class="tj-notice"><strong class="'+(correct?"tj-success":"tj-loss")+'">'+(correct?"Correct":"Review Needed")+'</strong><p><strong>Correct Answer:</strong> '+esc(q.answer)+'</p><p><strong>Pattern:</strong> '+esc(tc(p.name))+' — '+esc(p.why)+'</p>'+(p.example?'<p><strong>Original Practice Chart Example:</strong> '+esc(p.example)+'</p>':'')+'<p><strong>What Would Change the Pattern (Invalidation):</strong> '+esc(p.invalid)+'</p></div>';
 $("lab-next").hidden=false;$("lab-next").textContent=session.index===session.items.length-1?"Review Session":"Next Question →";$("lab-reference").hidden=false;renderLab();
};
$("lab-next").onclick=()=>{if(!session?.answered)return;if(session.index+1>=session.items.length){finishLab();return;}session.index++;beginLabQuestion();};
$("lab-reference").onclick=()=>{if(session)openTerm(C.patterns[session.items[session.index].i].name);};
$("lab-retry").onclick=()=>{if(!session)return;const ids=new Set(session.results.filter(r=>!r.correct).map(r=>r.id));startLab(questions.filter(q=>ids.has(q.id)));};
$("lab-finish").onclick=showLabSetup;
$("lab-setup-show").onclick=()=>{if(!session||session.done||confirm("End This Session? Completed Answers Are Saved."))showLabSetup();};
$("lab-reset").onclick=()=>{if(confirm("Reset Advanced Pattern Lab Progress? Your Trading Journal and Earlier Pattern Scores Stay Unchanged.")){state.lab={latest:{}};save();showLabSetup();}};
$("lab-summary").addEventListener("click",e=>{const b=e.target.closest("[data-lab-review]");if(b)openTerm(C.patterns[Number(b.dataset.labReview)].name);});
function modeQuiz(active){quizActive=active;$("pattern-library").hidden=active;$("quiz").hidden=!active;
 $("pattern-learn").setAttribute("aria-pressed",String(!active));$("pattern-quiz").setAttribute("aria-pressed",String(active));$("pattern-learn").classList.toggle("tj-primary",!active);$("pattern-quiz").classList.toggle("tj-primary",active);
 if(active){if(!session)showLabSetup();else renderLab();}else renderPattern();
}
$("pattern-learn").onclick=()=>modeQuiz(false);$("pattern-quiz").onclick=()=>modeQuiz(true);
// Watchlist
const wf=$("watch-form"), watchChecks=["Market context documented","Company research documented","Chart evidence documented","Entry condition specified","Event and liquidity risks reviewed"];
const watchStages=["Researching","Monitoring","On Hold","Archived"];
const watchSelected=new Set();
$("watch-checks").innerHTML=watchChecks.map((x,i)=>'<label class="tj-check"><input type="checkbox" name="c'+i+'">'+esc(tc(x))+'</label>').join("");
wf.elements.pattern.innerHTML='<option value="">Not Evaluated</option>'+groupedPatternOptions("",true)+'<option value="Unclear / other">Unclear / Other</option>';
wf.elements.date.max=today();
fill(wf,{date:today(),stage:"Researching"});
const wscore=x=>watchChecks.reduce((a,_,i)=>a+(x["c"+i]?1:0),0);
const wstage=x=>watchStages.includes(x.stage)?x.stage:"Researching";
const dateValid=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+"T00:00:00Z"))&&new Date(x+"T00:00:00Z").toISOString().slice(0,10)===x;
const wdue=(x,now=today())=>wstage(x)!=="Archived"&&dateValid(x.nextReview)&&x.nextReview<=now;
const pos=x=>Number.isFinite(n(x))&&n(x)>0;
const validLevels=x=>(!x.lower||pos(x.lower))&&(!x.upper||pos(x.upper))&&(!x.lower||!x.upper||n(x.lower)<n(x.upper));
function watchRange(x){
 if(!x.lower&&!x.upper)return "No Levels Set";
 if(!validLevels(x))return "Review Levels";
 if(!pos(x.price))return "Price Not Entered";
 const p=n(x.price),lo=n(x.lower),hi=n(x.upper);
 if(pos(x.lower)&&p<lo)return "Below Lower Level";
 if(pos(x.upper)&&p>hi)return "Above Upper Level";
 if(pos(x.lower)&&p===lo)return "At Lower Level";
 if(pos(x.upper)&&p===hi)return "At Upper Level";
 if(pos(x.lower)&&pos(x.upper))return "Between Levels";
 return pos(x.lower)?"Above Lower Level":"Below Upper Level";
}
function rankedWatch(rows,{query="",filter="active",sort="evidence"}={},now=today()){
 const q=query.trim().toLowerCase(),norm=x=>String(x??"");
 const dateSort=(a,b)=>norm(b.date).localeCompare(norm(a.date));
 const evidenceSort=(a,b)=>wscore(b)-wscore(a)||dateSort(a,b)||norm(a.ticker).localeCompare(norm(b.ticker));
 const dueSort=(a,b)=>(dateValid(a.nextReview)?a.nextReview:"9999-99-99").localeCompare(dateValid(b.nextReview)?b.nextReview:"9999-99-99")||evidenceSort(a,b);
 return rows.filter(x=>{
  const stage=wstage(x),matchStage=filter==="all"||filter==="active"&&stage!=="Archived"||filter==="due"&&wdue(x,now)||stage===filter;
  return matchStage&&(!q||[x.ticker,x.sector,x.pattern,x.trigger,x.source,x.invalidation].some(v=>norm(v).toLowerCase().includes(q)));
 }).sort(sort==="review"?dueSort:sort==="recent"?(a,b)=>dateSort(a,b)||evidenceSort(a,b):sort==="ticker"?(a,b)=>norm(a.ticker).localeCompare(norm(b.ticker))||evidenceSort(a,b):evidenceSort);
}
function watchReviewText(x){return !dateValid(x.nextReview)?"Not Scheduled":wdue(x)?(x.nextReview===today()?"Due Today":"Overdue"):x.nextReview;}
function getResearch(symbol){const key=ticker(symbol);if(!validTicker(key))return null;return state.analysisByTicker[key]||((ticker(state.analysis.ticker)===key)?state.analysis:null);}
function selectedWatch(){return [...watchSelected].map(id=>state.watch.find(x=>x.id===id)).filter(Boolean);}
const watchedPrice=x=>pos(x.price)?money(n(x.price)):"—";
const watchedLevel=(x,key)=>pos(x[key])?money(n(x[key])):"—";
function renderCompare(){
 const records=selectedWatch(),count=records.length,btn=$("watch-compare");
 btn.textContent="Compare Selected ("+count+")";btn.disabled=count<2;$("watch-compare-clear").disabled=count===0;
 const panel=$("watch-comparison");panel.hidden=count<2;
 if(count<2){panel.open=false;$("watch-compare-results").innerHTML="";return;}
 const snapshot=x=>getResearch(x.ticker)||{};
 const row=(label,fn)=>'<tr><th scope="row">'+esc(label)+'</th>'+records.map(x=>'<td>'+esc(fn(x)??"—")+'</td>').join("")+'</tr>';
 const rs=[
 ["Research Status",wstage],["Sector / Industry",x=>x.sector||"—"],["Chart Pattern",x=>x.pattern?tc(x.pattern):"—"],["Evidence Documented",x=>wscore(x)+"/5"],["Missing Evidence",x=>watchChecks.filter((_,i)=>!x["c"+i]).map(tc).join("; ")||"None Unchecked"],["Reviewed On",x=>x.date||"—"],["Next Review",x=>dateValid(x.nextReview)?x.nextReview+(wdue(x)?" · "+watchReviewText(x):""):"Not Scheduled"],["Observed Price",watchedPrice],["Lower Monitoring Level",x=>watchedLevel(x,"lower")],["Upper Monitoring Level",x=>watchedLevel(x,"upper")],["Price vs. Entered Levels",watchRange],["Conditions to Monitor",x=>x.trigger||"—"],["Invalidation / Risks",x=>x.invalidation||"—"],["Watchlist Data Source",x=>x.source||"—"],["Saved Analysis Date",x=>snapshot(x).date||"Not Saved"],["Analysis Source",x=>snapshot(x).source||"—"],["Reporting Period & Units",x=>snapshot(x).reportPeriod||"—"],["Trailing EPS",x=>{const a=snapshot(x);return Number.isFinite(n(a.eps))?money(n(a.eps)):"—";}],["Trailing P/E",x=>{const a=snapshot(x);return pos(a.price)&&pos(a.eps)?fmt(n(a.price)/n(a.eps))+"×":"—";}],["Return on Common Equity",x=>{const a=snapshot(x);return pos(a.avgEquity)&&Number.isFinite(n(a.netIncome))?fmt(100*n(a.netIncome)/n(a.avgEquity))+"%":"—";}],["Revenue Growth",x=>{const a=snapshot(x);return pos(a.priorRevenue)&&Number.isFinite(n(a.revenue))&&n(a.revenue)>=0?fmt(100*(n(a.revenue)/n(a.priorRevenue)-1))+"%":"—";}]
 ];
 $("watch-compare-results").innerHTML='<div class="tj-tablewrap tj-compare-wrap"><table class="tj-compare-table"><thead><tr><th scope="col">Research Evidence</th>'+records.map(x=>'<th scope="col">'+esc(x.ticker)+'</th>').join("")+'</tr></thead><tbody>'+rs.map(([label,fn])=>row(label,fn)).join("")+'</tbody></table></div>';
}
function renderWatch(){
 const rows=state.watch,active=rows.filter(x=>wstage(x)!=="Archived"),due=active.filter(x=>wdue(x));
 $("watch-stats").innerHTML=stat("Active Candidates",fmt(active.length))+stat("Due for Review",fmt(due.length))+stat("Archived Candidates",fmt(rows.length-active.length));
 const all=rankedWatch(rows,{query:$("watch-search").value,filter:$("watch-filter").value||"active",sort:$("watch-sort").value||"evidence"});
 const shown=$("watch-scope").value==="all"?all:all.slice(0,10);
 $("watch-count").textContent="Showing "+shown.length+" of "+all.length+" Matching Candidates";
 const dateInfo=x=>esc(x.date||"No Review Date")+'<br><small>'+(wdue(x)?esc(x.nextReview)+" · ":"")+'<span class="'+(wdue(x)?"tj-review-due":"")+'">'+esc(watchReviewText(x))+'</span></small>';
 const row=(x,i)=>'<tr><td class="tj-watch-order">'+(i+1)+'</td><td><label class="tj-compare-select"><input type="checkbox" data-watch-select="'+esc(x.id)+'" aria-label="Select '+esc(x.ticker)+' for Comparison"'+(watchSelected.has(x.id)?" checked":"")+'></label></td><td><strong>'+esc(x.ticker)+'</strong><br><small>'+esc(x.sector||"Sector Not Recorded")+'</small><br><small>'+esc(x.pattern?tc(x.pattern):"Pattern Not Recorded")+'</small></td><td><strong>'+esc(watchedPrice(x))+'</strong><br><small>'+esc(watchRange(x))+'</small></td><td><span class="tj-badge">'+esc(wstage(x))+'</span><br><small>'+wscore(x)+'/5 Evidence Items</small></td><td>'+dateInfo(x)+'</td><td><div class="tj-watch-actions"><button type="button" data-watch-analysis="'+esc(x.id)+'">Research</button><button type="button" data-watch-edit="'+esc(x.id)+'">Edit</button><button type="button" data-watch-plan="'+esc(x.id)+'">Plan</button></div><details class="tj-watch-more"><summary>Details</summary><p><strong>Source:</strong> '+esc(x.source||"—")+'</p><p><strong>Conditions:</strong> '+esc(x.trigger||"—")+'</p><p><strong>Invalidation / Risks:</strong> '+esc(x.invalidation||"—")+'</p><p><strong>Levels:</strong> '+esc(watchedLevel(x,"lower"))+' / '+esc(watchedLevel(x,"upper"))+'</p><button type="button" class="tj-danger" data-watch-delete="'+esc(x.id)+'">Delete Candidate</button></details></td></tr>';
 $("watch-results").innerHTML=shown.length?'<div class="tj-tablewrap"><table class="tj-watch-table"><thead><tr><th scope="col">Order</th><th scope="col">Compare</th><th scope="col">Ticker</th><th scope="col">Observed Price</th><th scope="col">Research Status</th><th scope="col">Reviewed / Next Review</th><th scope="col">Actions</th></tr></thead><tbody>'+shown.map(row).join("")+'</tbody></table></div>':empty(rows.length?"No candidates match these filters.":"No candidates yet. Add a candidate or transfer research from Stock Analysis Center.");
 renderCompare();
}
function newWatch(open=false){watchEdit=null;wf.reset();fill(wf,{date:today(),stage:"Researching"});$("watch-editor-title").textContent="Add Candidate";$("watch-editor").open=open;}
function editWatch(x,overrides={}){
 newWatch(true);watchEdit=x?.id||null;fill(wf,{...x,...overrides,stage:wstage(x||{})});
 $("watch-editor-title").textContent=watchEdit?"Edit "+(x?.ticker||"Candidate"):"Add Candidate";
 $("watch-editor").open=true;
}
$("watch-new").onclick=()=>{newWatch(true);$("watch-ticker-search").focus();};
$("watch-cancel").onclick=()=>{newWatch();$("watch-new").focus();};
["watch-filter","watch-sort","watch-scope"].forEach(id=>$(id).addEventListener("change",renderWatch));
$("watch-search").addEventListener("input",renderWatch);
$("watch-filter-reset").onclick=()=>{$("watch-search").value="";$("watch-filter").value="active";$("watch-sort").value="evidence";$("watch-scope").value="10";renderWatch();};
$("watch-compare").onclick=()=>{if(selectedWatch().length<2)return;renderCompare();$("watch-comparison").open=true;$("watch-comparison").scrollIntoView({block:"start"});$("watch-comparison").querySelector("summary").focus({preventScroll:true});};
$("watch-compare-clear").onclick=()=>{watchSelected.clear();renderWatch();};
wf.addEventListener("submit",e=>{
 e.preventDefault();if(!wf.reportValidity())return;
 const d=fields(wf);d.ticker=ticker(d.ticker);d.stage=wstage(d);
 if(!validTicker(d.ticker)||!d.source.trim()||!d.trigger.trim()||!dateValid(d.date)||d.date>today()){status("Complete the ticker, past or current review date, data source and conditions.");return;}
 if(d.nextReview&&!dateValid(d.nextReview)){status("Enter a valid next review date.");return;}
 if(!validLevels(d)){status("Monitoring levels must be positive; lower must be below upper.");return;}
 watchChecks.forEach((_,i)=>d["c"+i]=wf.elements["c"+i].checked);
 const other=state.watch.find(x=>x.ticker===d.ticker&&x.id!==watchEdit);
 if(other&&!confirm("Replace existing candidate for "+d.ticker+"?"))return;
 d.id=watchEdit||other?.id||uid();if(other?.id&&other.id!==d.id)watchSelected.delete(other.id);
 state.watch=state.watch.filter(x=>x.id!==d.id&&x.id!==other?.id);state.watch.push(d);save();renderWatch();newWatch();status("Candidate saved: "+d.ticker);
});
$("watch-results").addEventListener("change",e=>{
 const el=e.target;if(!el.dataset.watchSelect)return;const id=el.dataset.watchSelect;
 if(el.checked){if(watchSelected.size>=4){el.checked=false;status("Compare up to four candidates. Clear a selection first.");return;}watchSelected.add(id);}else watchSelected.delete(id);
 renderCompare();
});
$("watch-results").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const id=b.dataset.watchEdit||b.dataset.watchPlan||b.dataset.watchDelete||b.dataset.watchAnalysis,x=state.watch.find(v=>v.id===id);if(!x)return;
 if(b.dataset.watchEdit){editWatch(x);$("watch-editor").scrollIntoView({block:"start"});$("watch-ticker-search").focus({preventScroll:true});status("Editing "+x.ticker);}
 if(b.dataset.watchDelete&&confirm("Delete "+x.ticker+" from your watchlist? Saved analysis remains available.")){state.watch=state.watch.filter(v=>v.id!==id);watchSelected.delete(id);if(watchEdit===id)newWatch();save();renderWatch();status("Candidate deleted.");}
 if(b.dataset.watchAnalysis)openCandidateAnalysis(x);
 if(b.dataset.watchPlan){const pf=$("plan-form");if(ticker(pf.elements.ticker.value)!==x.ticker){pf.reset();fill(pf,{ticker:x.ticker,fees:"0",mode:"Paper",order:"Limit"});}go("planner");status("Plan this candidate using independently verified levels.");}
});
const pf=$("plan-form");
fill(pf,state.plan);
function planCalc(d){
 const cash=n(d.cash),budget=n(d.budget),entry=n(d.entry),stop=n(d.stop),target=n(d.target),fees=d.fees===""?0:n(d.fees);
 if(![cash,budget,entry,stop,target,fees].every(Number.isFinite)||cash<=0||budget<=0||budget>cash||fees<0||stop<=0||stop>=entry||target<=entry||entry<=0)return null;
 const per=entry-stop,qty=Math.max(0,Math.floor(Math.min((cash-fees)/entry,(budget-fees)/per)+1e-9));
 if(!Number.isSafeInteger(qty))return null;
 const loss=qty*per+fees,gain=qty*(target-entry)-fees,cost=qty*entry+fees;return {qty,loss,gain,cost,per,ratio:(target-entry)/per,lossPct:loss/cash*100};
}
function renderPlan(){const d=fields(pf),r=planCalc(d);if(!r){$("plan-results").innerHTML='<p class="tj-muted">Enter valid amounts: available cash and budget above zero, budget no greater than cash, and stop &lt; entry &lt; target.</p>';return;}
 $("plan-results").innerHTML='<div class="tj-grid tj-four">'+stat("Whole shares",fmt(r.qty))+stat("Estimated capital",money(r.cost))+stat("Planned loss scenario",money(r.loss))+stat("Target gain scenario",money(r.gain))+stat("Risk / share",money(r.per))+stat("Gross reward : risk",fmt(r.ratio)+" : 1")+stat("Planned loss / cash",fmt(r.lossPct)+"%")+stat("Net reward : risk",r.qty&&r.loss?fmt(r.gain/r.loss)+" : 1":"—")+'</div>'+(r.qty===0?'<div class="tj-notice">No whole shares fit the selected cash and risk budget.</div>':'<p class="tj-muted">Actual loss can exceed this scenario, including if a stop gaps or fails to fill.</p>');}
pf.addEventListener("input",()=>{renderPlan();if(state.ready.some(Boolean)){resetReady();save();status("Plan changed; readiness checklist reset.");}});
$("plan-example").onclick=()=>{pf.reset();fill(pf,{ticker:"DEMO",cash:"10000",budget:"100",entry:"100",stop:"97",target:"109",fees:"0",mode:"Paper",order:"Limit",rationale:"Fictional example. Compare planned and actual execution."});resetReady();save();renderPlan();status("Fictional example loaded. Save to use the readiness checklist.");};
pf.addEventListener("submit",e=>{e.preventDefault();const d=fields(pf),r=planCalc(d);d.ticker=ticker(d.ticker);if(!validTicker(d.ticker)||!r||r.qty<1){status("A valid ticker and at least one share within the selected budget are required.");return;}if(JSON.stringify(d)!==JSON.stringify(state.plan))resetReady();state.plan=d;save();status("Plan saved for "+d.ticker+".");go("readiness");});
// Readiness
const readyChecks=["Market and sector context reviewed","Company fundamentals and risks reviewed","Chart structure and timeframe identified","Required entry evidence specified","Earnings, news, liquidity and spread checked","Entry, stop and exit conditions defined","Quantity and loss budget reviewed","Gap, slippage and non-execution risks understood","Order behavior verified with brokerage or simulator","Willing to follow plan or choose no trade"];
$("ready-checks").innerHTML=readyChecks.map((x,i)=>'<label class="tj-check"><input type="checkbox" data-ready="'+i+'">'+esc(tc(x))+'</label>').join("");
function readinessPrerequisites(){
 const p=state.plan,d=state.analysis,r=planCalc(p),planDraft=fields(pf),analysisDraft=fields(af);
 planDraft.ticker=ticker(planDraft.ticker);analysisDraft.ticker=ticker(analysisDraft.ticker);
 const dirtyPlan=!equalFields(planDraft,p)||!equalFields(p,planDraft),dirtyAnalysis=!equalFields(analysisDraft,d)||!equalFields(d,analysisDraft);
 const hasPlan=Boolean(validTicker(p.ticker)&&r&&r.qty>0),researchSaved=Boolean(analysisOK(d)&&d.market&&d.marketNotes?.trim()&&d.fund&&d.fundNotes?.trim()&&d.pattern&&d.techNotes?.trim()&&d.risks?.trim());
 const matching=researchSaved&&hasPlan&&ticker(d.ticker)===ticker(p.ticker),rationale=Boolean(p.rationale?.trim());
 return {p,d,r,dirtyPlan,dirtyAnalysis,hasPlan,researchSaved,matching,rationale,ready:matching&&rationale&&!dirtyPlan&&!dirtyAnalysis};
}
function renderReady(){
 const q=readinessPrerequisites(),{p,d,r,dirtyPlan,dirtyAnalysis,hasPlan,researchSaved,matching,rationale}=q,count=state.ready.filter(Boolean).length;
 $("ready-research-status").textContent=!researchSaved?"Research Needed":dirtyAnalysis?"Save Research Changes":"Saved · "+ticker(d.ticker);
 $("ready-plan-status").textContent=!hasPlan?"Plan Needed":!rationale?"Add Plan Rationale":researchSaved&&!matching?"Match to "+ticker(d.ticker):dirtyPlan?"Save Plan Changes":"Saved · "+ticker(p.ticker);
 $("ready-plan").textContent=hasPlan?p.ticker+" · "+p.mode+" · "+r.qty+" shares · planned loss scenario "+money(r.loss)+" · entry "+money(n(p.entry))+" · stop "+money(n(p.stop))+" · target "+money(n(p.target)):"No valid saved plan.";
 $("ready-score").textContent=count+" / 10 Checked ("+count*10+"%)";$("ready-meter").style.width=count*10+"%";
 $("ready-label").textContent=count===10&&q.ready?"Preparation Documented":q.ready?"Review Needed":"Prerequisites Needed";
 $("ready-checks").querySelectorAll("input").forEach((e,i)=>{e.checked=Boolean(state.ready[i]);e.disabled=!q.ready;});
 $("ready-gate").innerHTML=!researchSaved?'<p class="tj-notice">First save dated market, company, chart and risk evidence in Stock Analysis Center. Then save a matching plan.</p>':dirtyAnalysis?'<p class="tj-notice">Save your current research changes before checking readiness.</p>':!hasPlan?'<p class="tj-notice">Next save a valid matching Trade Planner record.</p>':!matching?'<p class="tj-notice">The saved analysis and plan must use the same ticker. Update the plan or open the matching research.</p>':!rationale?'<p class="tj-notice">Add your entry and exit rationale to the saved plan.</p>':dirtyPlan?'<p class="tj-notice">Save the latest plan before checking readiness.</p>':count!==10?'<p class="tj-muted">Review and mark the ten preparation checks. A no-trade choice is valid.</p>':'<p class="tj-notice">Checklist and records are complete. This is not a trade recommendation or a forecast of success. You may still choose to wait or pass.</p>';
}
$("ready-checks").addEventListener("change",e=>{if(e.target.dataset.ready!==undefined){if(!readinessPrerequisites().ready){renderReady();return;}state.ready[Number(e.target.dataset.ready)]=e.target.checked;save();renderReady();}});
$("ready-reset").onclick=()=>{resetReady();save();renderReady();};
// Simplified deterministic order engine
const scenes={normal:[100,101,99,98,97,99,102,104,103,106],gapdown:[100,101,100,94,92,95,97,99,103],gapup:[100,101,106,109,106,104,102,99,101]};
let sim={index:0,order:null,log:[]};
function simQuotes(){return scenes[$("sim-scenario").value];}
function orderExplain(type){
 return {Market:"Seeks immediate execution. The fill is not guaranteed at the displayed quote.",Limit:"Executes only at the limit or better; it may not fill.",Stop:"When the stop is reached, the order becomes a market order. A gap may cause a much different fill.", "Stop-limit":"When the stop is reached, the order becomes a limit order. A gap beyond the limit may leave it pending."}[type];
}
function simLog(x){sim.log.push("Quote "+(sim.index+1)+": "+x);}
function evaluateSim(){
 const o=sim.order;if(!o||!["Pending","Triggered"].includes(o.status))return;const px=simQuotes()[sim.index],buy=o.side==="Buy";
 if(o.type==="Stop"||o.type==="Stop-limit"){
   if(o.status==="Pending"&&(buy?px>=o.stop:px<=o.stop)){o.status="Triggered";simLog("Stop triggered at "+money(px)+".");}
   if(o.status==="Pending")return;
 }
 let fill=o.type==="Market"||o.type==="Stop"||(o.type==="Limit"||o.type==="Stop-limit")&&(buy?px<=o.limit:px>=o.limit);
 if(fill){o.status="Filled";o.fill=px;simLog(o.side+" "+o.qty+" shares filled at "+money(px)+" (fictional).");}else if(o.status==="Triggered")simLog("Limit not eligible at "+money(px)+"; order remains open.");else simLog("Limit condition not met.");
}
function simulatorExample(type,side,quote){
 const buy=side==="Buy",size=Number(Math.max(0.01,quote*.02).toFixed(2)),stop=Number(Math.max(.01,quote+(buy?size:-size)).toFixed(2));
 const limit=Number(Math.max(.01,type==="Stop-limit"?stop+(buy?size/2:-size/2):quote+(buy?-size:size)).toFixed(2));
 return {qty:10,stop,limit,usesStop:["Stop","Stop-limit"].includes(type),usesLimit:["Limit","Stop-limit"].includes(type)};
}
function simulatorFieldHelp(type,side,quote){
 const buy=side==="Buy",x=simulatorExample(type,side,quote);
 const stop=buy?"Set the trigger above the current quote. If price rises to it, the stop activates.":"Set the trigger below the current quote. If price drops to it, the stop activates.";
 const limit=buy?"Maximum price per share you are willing to pay. The simulated buy can fill at this price or lower.":"Minimum price per share you are willing to accept. The simulated sell can fill at this price or higher.";
 const relation=type==="Stop-limit"?(buy?" In this exercise the buy limit is at or above its stop; even then, a jump above the limit can leave it unfilled.":" In this exercise the sell limit is at or below its stop; a drop below the limit can leave it unfilled."):"";
 const settings=[side+" "+x.qty+" fictional shares",type==="Stop-limit"?"Stop-Limit":type];if(x.usesStop)settings.push("Stop "+money(x.stop));if(x.usesLimit)settings.push("Limit "+money(x.limit));
 return {stop:stop,limit:limit+relation,example:"At a fictional quote of "+money(quote)+", try: "+settings.join(" · ")+". "+(x.usesStop||x.usesLimit?"Advance through quotes to see whether the order triggers or fills.":"No stop or limit fields are required; this model fills a market order at the displayed quote immediately.")};
}
function renderSim(){
 const type=$("sim-type").value,o=sim.order,px=simQuotes()[sim.index],side=$("sim-side").value,active=o&&["Pending","Triggered"].includes(o.status);
 $("sim-stop-label").hidden=!["Stop","Stop-limit"].includes(type);$("sim-limit-label").hidden=!["Limit","Stop-limit"].includes(type);$("sim-explain").textContent=orderExplain(type);
 const help=simulatorFieldHelp(type,side,px);
 $("sim-stop-help").textContent=help.stop;
 $("sim-limit-help").textContent=help.limit;
 $("sim-example").textContent=help.example;
 $("sim-scenario-help").textContent={normal:"Quotes change gradually up and down. Learn basic order triggers.",gapdown:"The quote jumps down, then partly recovers. Compare what happens to sell stop and stop-limit orders.",gapup:"The quote jumps up, then pulls back. Compare what happens to buy stop and stop-limit orders."}[$("sim-scenario").value];
 $("sim-side-help").textContent=side==="Buy"?"Practice purchasing shares; a buy limit sets a maximum price.":"Practice selling shares you hypothetically hold; a sell limit sets a minimum price.";
 $("sim-example-load").disabled=Boolean(o);
 $("sim-price").textContent=money(px);$("sim-status").textContent=o?o.status==="Triggered"?"Triggered / Pending":o.status:"Not Placed";$("sim-fill").textContent=o?.fill!==undefined?money(o.fill):"—";
 $("sim-next").disabled=sim.index>=simQuotes().length-1;$("sim-cancel").disabled=!active;$("sim-place").disabled=Boolean(o);
 ["scenario","side","type","qty","stop","limit"].forEach(k=>$("sim-"+k).disabled=Boolean(o));
 $("sim-log").innerHTML=sim.log.length?sim.log.slice().reverse().map(x=>'<p>'+esc(x)+'</p>').join(""):"Place an order to start the exercise.";
 const levels=[];if(o?.stop)levels.push(o.stop);if(o?.limit)levels.push(o.limit);plot($("sim-chart"),simQuotes().slice(0,sim.index+1),{levels,currency:true,total:simQuotes().length,leftLabel:"Start",rightLabel:"End of scenario"});
}
function simReset(){sim={index:0,order:null,log:[]};renderSim();}
$("sim-type").onchange=renderSim;$("sim-side").onchange=renderSim;$("sim-scenario").onchange=simReset;
$("sim-example-load").onclick=()=>{
 if(sim.order)return;
 const example=simulatorExample($("sim-type").value,$("sim-side").value,simQuotes()[sim.index]);
 $("sim-qty").value=example.qty;
 if(example.usesStop)$("sim-stop").value=example.stop;
 if(example.usesLimit)$("sim-limit").value=example.limit;
 renderSim();$("sim-log").textContent="Fictional example settings loaded. Select Place Simulated Order when ready.";
};
$("sim-place").onclick=()=>{const side=$("sim-side").value,type=$("sim-type").value,qty=n($("sim-qty").value),stop=n($("sim-stop").value),limit=n($("sim-limit").value),px=simQuotes()[sim.index];
 if(!Number.isSafeInteger(qty)||qty<1||(["Stop","Stop-limit"].includes(type)&&(!Number.isFinite(stop)||stop<=0||(side==="Buy"?stop<=px:stop>=px)))||(["Limit","Stop-limit"].includes(type)&&(!Number.isFinite(limit)||limit<=0))){$("sim-log").textContent="Enter a positive whole quantity and valid price levels. A buy stop should be above the current quote; a sell stop below it.";return;}
 sim.order={side,type,qty,stop:["Stop","Stop-limit"].includes(type)?stop:null,limit:["Limit","Stop-limit"].includes(type)?limit:null,status:"Pending"};simLog(type+" order placed. Not a real order.");evaluateSim();renderSim();};
$("sim-next").onclick=()=>{if(sim.index<simQuotes().length-1){sim.index++;evaluateSim();if(sim.index===simQuotes().length-1&&["Pending","Triggered"].includes(sim.order?.status))simLog("End of example: order remains unfilled.");renderSim();}};
$("sim-cancel").onclick=()=>{if(["Pending","Triggered"].includes(sim.order?.status)){sim.order.status="Canceled";simLog("Pending order canceled.");renderSim();}};
$("sim-reset").onclick=simReset;
// Journal and performance
const jf=$("journal-form");
const pnl=x=>x.status==="Closed"?n(x.qty)*(n(x.exit)-n(x.entry))-(x.fees===""?0:n(x.fees)):NaN;
function journalValid(d){if(!validTicker(d.ticker)||!d.date||!d.objective?.trim()||!d.actual?.trim()||!d.next?.trim())return false;if(d.status==="No trade")return true;return Number.isSafeInteger(n(d.qty))&&n(d.qty)>0&&Number.isFinite(n(d.entry))&&n(d.entry)>0&&(d.fees===""||Number.isFinite(n(d.fees))&&n(d.fees)>=0)&&(d.status!=="Closed"||Number.isFinite(n(d.exit))&&n(d.exit)>0&&Number.isFinite(pnl(d)));}
function previewJournal(){const d=fields(jf),v=pnl(d);$("journal-preview").textContent=d.status==="Closed"&&Number.isFinite(v)&&n(d.qty)>0&&n(d.entry)>0&&n(d.exit)>0?"Recorded net result: "+money(v)+(n(d.plannedRisk)>0?" ("+fmt(v/n(d.plannedRisk))+" × planned risk)":""):"Closed records require actual shares, entry and exit prices. No-trade records require only the reflective fields.";}
function showJournalWorkflow(){
 const note=$("journal-workflow-note"),c=state.workflow.active;
 note.hidden=!workflowJournalId;
 note.textContent=workflowJournalId?(c?.id===workflowJournalId?"Linked to Guided Case · "+c.ticker+" · "+(c.route==="pass"?"No-Trade Review":"Paper Practice"):"Linked to a Saved Guided Case")+". Use New Lab to choose a different ticker.":"";
 jf.elements.ticker.readOnly=Boolean(workflowJournalId);jf._tjTickerSync?.();
}
function newJournal(){journalEdit=null;workflowJournalId=null;jf.reset();fill(jf,{date:today(),fees:"0"});showJournalWorkflow();previewJournal();}
function openJournalRecord(x){newJournal();journalEdit=x.id;workflowJournalId=x.workflowId||null;fill(jf,x);showJournalWorkflow();previewJournal();}
newJournal();jf.addEventListener("input",previewJournal);$("journal-new").onclick=newJournal;
$("journal-use-plan").onclick=()=>{if(workflowJournalId&&state.workflow.active?.id===workflowJournalId){flowOpenJournal(state.workflow.active,"journal");return;}const p=state.plan,r=planCalc(p);if(!r||r.qty<1||!validTicker(p.ticker)){status("Save a valid trade plan first.");return;}newJournal();fill(jf,{ticker:p.ticker,mode:p.mode==="Paper"?"Paper":"Real money (manual record)",status:"Open",qty:r.qty,plannedRisk:r.loss.toFixed(2),objective:p.rationale||"",evidence:state.analysis.ticker===p.ticker?[state.analysis.marketNotes,state.analysis.fundNotes,state.analysis.techNotes,state.analysis.risks].filter(Boolean).join("\n"):""});previewJournal();status("Planned quantity and risk copied. Enter actual fill prices and fees; no trade was placed.");};
jf.addEventListener("submit",e=>{e.preventDefault();const d=fields(jf);d.ticker=ticker(d.ticker);if(workflowJournalId){
 const c=state.workflow.active?.id===workflowJournalId?state.workflow.active:state.workflow.history.find(x=>x.id===workflowJournalId);
 const old=state.journal.find(x=>x.id===journalEdit);
 if(!dateValid(d.date)||d.date>today()||d.mode!=="Paper"||d.ticker!==(c?.ticker||old?.ticker)||(c?.route==="pass"&&d.status!=="No trade"&&(!old||old.status==="No trade"))){status("A guided lab must match the case ticker and paper/no-trade path. Use New Lab for an independent record.");return;}
 d.workflowId=workflowJournalId;
 }if(!journalValid(d)){status("Complete the required reflection fields and actual entry/exit information for the selected status.");return;}if(d.status==="No trade"){d.qty="";d.entry="";d.exit="";d.fees="0";}if(d.status==="Open")d.exit="";d.id=journalEdit||uid();state.journal=state.journal.filter(x=>x.id!==d.id);state.journal.push(d);save();renderJournal();newJournal();status("Trading lab saved for "+d.ticker+".");});
function renderJournal(){const a=[...state.journal].sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));if(!a.length){$("journal-list").innerHTML=empty("No trading labs saved. Record a paper trade or no-trade decision.");return;}
 $("journal-list").innerHTML=a.map(x=>'<details><summary>'+esc(x.date)+' · '+esc(x.ticker)+' · '+esc(tc(x.mode))+' · '+esc(tc(x.status))+(x.status==="Closed"?' · '+esc(money(pnl(x))):"")+'</summary>'+(x.workflowId?'<p class="tj-muted">Linked Guided Case</p>':'')+'<p><strong>Process Adherence:</strong> '+esc(x.discipline)+'</p>'+[["Objective",x.objective],["Evidence",x.evidence],["Actual",x.actual],["Worked well",x.well],["What went wrong",x.wrong],["Next improvement",x.next]].filter(([,v])=>v).map(([k,v])=>'<p><strong>'+esc(tc(k))+':</strong> '+esc(v)+'</p>').join("")+'<div class="tj-btnrow"><button type="button" data-journal-edit="'+esc(x.id)+'">Edit Lab</button><button type="button" class="tj-danger" data-journal-delete="'+esc(x.id)+'">Delete</button></div></details>').join("");
}
$("journal-list").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const id=b.dataset.journalEdit||b.dataset.journalDelete,x=state.journal.find(q=>q.id===id);if(!x)return;if(b.dataset.journalEdit){openJournalRecord(x);jf.scrollIntoView({block:"start"});status("Editing "+x.ticker+" lab.");}if(b.dataset.journalDelete&&confirm("Delete the selected trading lab?")){state.journal=state.journal.filter(q=>q.id!==id);if(journalEdit===id)newJournal();save();renderJournal();status("Lab deleted.");}});
function renderPerf(){
 const all=state.journal.filter(x=>x.mode===$("perf-mode").value), closed=all.filter(x=>x.status==="Closed"&&Number.isFinite(pnl(x))).sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id)), wins=closed.filter(x=>pnl(x)>0),losses=closed.filter(x=>pnl(x)<0),flat=closed.length-wins.length-losses.length,net=closed.reduce((s,x)=>s+pnl(x),0),assessed=all.filter(x=>["Yes","Partly","No"].includes(x.discipline)),yes=assessed.filter(x=>x.discipline==="Yes"),avg=a=>a.length?a.reduce((s,x)=>s+pnl(x),0)/a.length:NaN;
 $("perf-stats").innerHTML=stat("Closed trades",closed.length)+stat("Net realized P/L",money(net))+stat("Wins / losses / flat",wins.length+" / "+losses.length+" / "+flat)+stat("Win rate",closed.length?fmt(wins.length/closed.length*100)+"%":"—")+stat("Average win",money(avg(wins)))+stat("Average loss",money(avg(losses)))+stat("Plan adherence",assessed.length?fmt(yes.length/assessed.length*100)+"%":"—")+stat("No-trade decisions",all.filter(x=>x.status==="No trade").length);
 let total=0;plot($("perf-chart"),closed.length?[0,...closed.map(x=>total+=pnl(x))]:[],{currency:true,levels:[0],leftLabel:"Start",rightLabel:"Latest record"});
 const notes=[...all].sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id)).filter(x=>x.next?.trim()).slice(0,5);$("perf-notes").innerHTML='<h3>Recent Improvements</h3>'+(notes.length?notes.map(x=>'<p><strong>'+esc(x.date+" · "+x.ticker)+':</strong> '+esc(x.next)+'</p>').join(""):empty("No reviewed labs yet."))+'<p class="tj-muted">'+(closed.length<10?"Small or empty sample; avoid treating these statistics as evidence of an edge. ":"Historical records do not predict future returns. ")+esc(yes.length+" of "+assessed.length+" assessed records marked fully followed.")+'</p>';
}
$("perf-mode").onchange=renderPerf;
// Guided workflow — explicitly captured, dated paper/no-trade checkpoints.
const flowSteps=[
 ["analysis","Stock Analysis Center","analysis","Save ticker research with a date, source, market, company, chart and risk evidence."],
 ["watchlist","Top 10 Watchlist","watchlist","Save the candidate and its monitoring conditions. This is a research record, not a recommendation."],
 ["plan","Trade Planner","planner","Save a paper plan for this ticker with a valid quantity, loss budget, entry, exit and rationale."],
 ["ready","Trade Readiness","readiness","Complete all ten preparation checks against the saved research and plan. Completion documents preparation only."],
 ["sim","Trading Simulator","simulator","Rehearse order mechanics with a fictional exercise and observe its fill, cancellation or unfilled outcome. The standalone simulator is also available during Learn & Practice."],
 ["journal","Trading Journal","journal","Save a linked paper or no-trade journal entry with what happened. Enter actual paper observations yourself."],
 ["aar","After Action Review","journal","In the linked journal, record what went well, what did not, your next improvement and plan adherence."],
 ["review","Performance Review","performance","Review the paper dashboard, return here, and document what you learned."]
];
const flowSkipped=(c,key)=>c.route==="pass"&&["watchlist","plan","ready","sim"].includes(key);
const flowNext=c=>flowSteps.find(([key])=>!flowSkipped(c,key)&&!c.checkpoints[key]);
const flowCopy=x=>JSON.parse(JSON.stringify(x));
const flowMatch=(a,b)=>Boolean(a&&b)&&equalFields(a,b)&&equalFields(b,a);
const flowResearchFull=d=>Boolean(d&&analysisOK(d)&&d.market&&d.marketNotes?.trim()&&d.fund&&d.fundNotes?.trim()&&d.pattern&&d.techNotes?.trim()&&d.risks?.trim());
const flowPlanValid=(p,c)=>{const r=planCalc(p);return Boolean(r&&r.qty>0&&ticker(p.ticker)===c.ticker&&p.mode==="Paper"&&p.rationale?.trim());};
const flowJournal=c=>{
 const eligible=x=>x.workflowId===c.id&&ticker(x.ticker)===c.ticker&&x.mode==="Paper"&&(c.route!=="pass"||x.status==="No trade");
 return state.journal.find(x=>x.id===c.checkpoints.journal?.data?.id&&eligible(x))||state.journal.filter(eligible).at(-1)||null;
};
const flowJournalValid=(j,c)=>Boolean(j&&j.workflowId===c.id&&ticker(j.ticker)===c.ticker&&j.mode==="Paper"&&journalValid(j)&&dateValid(j.date)&&j.date<=today()&&(c.route!=="pass"||j.status==="No trade"));
let simWorkflowId=null,reviewWorkflowId=null;
let flowReviewDraft="";
function flowEvidence(c,key){
 const fail=message=>({ok:false,message}),pass=(message,data)=>({ok:true,message,data});
 if(key==="analysis"){
  const d=getResearch(c.ticker);
  if(!d||!analysisOK(d)||(c.route!=="pass"&&!flowResearchFull(d)))return fail(c.route==="pass"?"Save dated research with a ticker and source, even if evidence is incomplete.":"Save complete market, company, chart and risk evidence for "+c.ticker+".");
  return pass("Saved research · "+d.date,d);
 }
 if(key==="watchlist"){
  const x=state.watch.find(v=>ticker(v.ticker)===c.ticker&&wstage(v)!=="Archived"&&v.source?.trim()&&v.trigger?.trim()&&dateValid(v.date)&&v.date<=today());
  return x?pass("Active candidate · "+wscore(x)+"/5 evidence items documented",x):fail("Save an active candidate with a dated source and monitoring conditions.");
 }
 if(key==="plan"){
  const p=state.plan;
  return flowPlanValid(p,c)?pass("Saved paper plan · "+planCalc(p).qty+" planned shares",{plan:p,calculation:planCalc(p)}):fail("Save a valid paper plan for "+c.ticker+" with an entry/exit rationale.");
 }
 if(key==="ready"){
  const p=state.plan,d=getResearch(c.ticker),a=c.checkpoints.analysis?.data,b=c.checkpoints.plan?.data?.plan;
  if(!flowResearchFull(d)||!flowPlanValid(p,c)||!flowMatch(a,d)||!flowMatch(b,p))return fail("Saved research or plan differs from the recorded checkpoints. Reopen the affected earlier checkpoint and record it again.");
  const ad=fields(af),pd=fields(pf);ad.ticker=ticker(ad.ticker);pd.ticker=ticker(pd.ticker);
  if(!flowMatch(state.analysis,d)||!equalFields(ad,d)||!equalFields(pd,p))return fail("Open the matching saved analysis and plan; save any draft changes before checking readiness.");
  if(state.ready.length!==10||!state.ready.every(Boolean))return fail("Complete all ten readiness checks.");
  return pass("10 / 10 preparation checks documented",{checks:state.ready.slice(),ticker:c.ticker,analysisDate:d.date,plan:flowCopy(p)});
 }
 if(key==="sim"){
  const o=sim.order,end=sim.index>=simQuotes().length-1;
  if(simWorkflowId!==c.id||!o||(!["Filled","Canceled"].includes(o.status)&&!end))return fail("Open the guided simulator and finish a fictional order exercise.");
  return pass(o.type+" · "+(o.status==="Filled"?"Fictional Fill":o.status==="Canceled"?"Canceled":"Unfilled at End"),{scenario:$("sim-scenario").value,order:flowCopy(o),index:sim.index,log:sim.log.slice(),fictional:true});
 }
 if(key==="journal"||key==="aar"){
  const j=flowJournal(c);
  if(!flowJournalValid(j,c))return fail(c.route==="pass"?"Save a linked No Trade journal entry from this guided case.":"Save a linked paper journal entry from this guided case.");
  if(key==="aar"){
   if(!j.well?.trim()||!j.wrong?.trim()||!j.next?.trim()||!["Yes","Partly","No","Not applicable"].includes(j.discipline))return fail("Open the linked journal and complete both reflection fields, next improvement and plan adherence.");
   return pass("After Action Review Documented",{id:j.id,well:j.well,wrong:j.wrong,next:j.next,discipline:j.discipline,status:j.status});
  }
  return pass("Paper Journal · "+tc(j.status),j);
 }
 if(key==="review"){
  const note=$("workflow-review").value.trim();
  if(!c.dashboardViewedAt)return fail("Open the paper performance dashboard and return here.");
  if(!note)return fail("Enter your review and one next improvement.");
  const j=flowJournal(c);
  if(!flowJournalValid(j,c))return fail("The linked journal is missing or no longer matches. Reopen the journal checkpoint.");
  if(!flowMatch(c.checkpoints.journal?.data,j))return fail("The linked journal changed since the recorded review. Reopen the After Action Review checkpoint.");
  if(!flowMatch(c.checkpoints.aar?.data,{id:j.id,well:j.well,wrong:j.wrong,next:j.next,discipline:j.discipline,status:j.status}))return fail("The After Action Review has changed. Reopen that checkpoint.");
  return pass("Review and Next Improvement Recorded",{note,journalId:j.id,mode:"Paper"});
 }
 return fail("Unknown checkpoint.");
}
function flowStageText(c,key){
 const cp=c.checkpoints[key];if(!cp)return "";
 const d=cp.data;
 if(key==="analysis")return d.date+" · "+d.source;
 if(key==="watchlist")return d.ticker+" · "+wscore(d)+"/5 Evidence Items";
 if(key==="plan")return d.calculation.qty+" Planned Shares · "+money(d.calculation.loss)+" Planned Loss Scenario";
 if(key==="ready")return "10 / 10 Checks · Preparation Documented";
 if(key==="sim")return d.order.type+" · "+d.order.status+" · Fictional Scenario";
 if(key==="journal")return tc(d.status)+" · "+d.date;
 if(key==="aar")return d.next;
 if(key==="review")return d.note;
 return "";
}
function renderWorkflowHome(){
 const c=state.workflow.active;
 $("home-workflow-status").textContent=c?c.ticker+" · "+(flowNext(c)?.[1]||"Complete"):"Start a Paper Practice or No-Trade Review";
 $("home-workflow-open").textContent=c?"Resume Guided Workflow":"Open Guided Workflow";
}
function renderWorkflowBar(){
 const c=state.workflow.active,next=c&&flowNext(c),visible=Boolean(c&&next&&!["home","workflow"].includes(current));
 $("workflow-bar").hidden=!visible;
 if(!visible)return;
 $("workflow-bar-title").textContent="Guided Case · "+c.ticker;
 $("workflow-bar-next").textContent="Next: "+next[1];
 $("workflow-bar-record").hidden=next[0]==="review";
}
function renderWorkflow(){
 const c=state.workflow.active;
 $("workflow-start").hidden=Boolean(c);$("workflow-active").hidden=!c;
 if(c){
  const next=flowNext(c),required=flowSteps.filter(([k])=>!flowSkipped(c,k)),complete=required.filter(([k])=>c.checkpoints[k]).length,pct=Math.round(100*complete/required.length);
  $("workflow-case-title").textContent=c.ticker+" · "+(c.route==="pass"?"No-Trade Review":"Paper Practice");
  $("workflow-case-objective").textContent=c.objective;
  $("workflow-progress-label").textContent=complete+" / "+required.length+" Checkpoints";
  $("workflow-progress").setAttribute("aria-valuenow",String(pct));$("workflow-progress-fill").style.width=pct+"%";
  $("workflow-pass").hidden=c.route==="pass";
  $("workflow-next-title").textContent=next?"Next: "+next[1]:"All Checkpoints Recorded";
  $("workflow-next-hint").textContent=next?next[3]:"Your case is ready to be archived.";
  $("workflow-review-label").hidden=next?.[0]!=="review";
  $("workflow-review").value=c.reviewDraft||"";
  const evidence=next?flowEvidence(c,next[0]):{ok:true,message:"Review complete."};
  $("workflow-next-status").textContent=evidence.message;
  $("workflow-open").hidden=!next;$("workflow-open").textContent=next?.[0]==="review"?"Open Paper Dashboard":"Open "+(next?.[1]||"Tool");
  $("workflow-record").textContent=next?"Record Checkpoint":"Archive Completed Case";$("workflow-record").disabled=Boolean(next&&!evidence.ok&&next[0]!=="review");
  $("workflow-steps").innerHTML=flowSteps.map(([key,title],i)=>{
   const skipped=flowSkipped(c,key),record=c.checkpoints[key],active=next?.[0]===key;
   const badge=skipped?"Not Required":record?"Recorded":active?"Current":"Pending";
   return '<div class="tj-flow-step'+(active?' tj-flow-current':'')+'"><div class="tj-flow-number" aria-hidden="true">'+(skipped?'—':record?'✓':i+1)+'</div><div class="tj-flow-step-main"><strong>'+esc(title)+'</strong><small>'+esc(skipped?"Skipped for No-Trade Review":record?flowStageText(c,key):badge)+'</small></div><div class="tj-flow-step-action">'+(record&&!skipped?'<button type="button" data-flow-reopen="'+esc(key)+'">Reopen</button>':'<span class="tj-badge">'+esc(badge)+'</span>')+'</div></div>';
  }).join("");
 }
 const history=state.workflow.history;
 $("workflow-history-summary").textContent="Saved Guided Cases ("+history.length+")";
 $("workflow-history-list").innerHTML=history.length?history.slice().reverse().map(x=>'<details class="tj-flow-history-item"><summary>'+esc(x.ticker)+' · '+esc(x.finished.slice(0,10))+' · '+esc(x.status)+'</summary><p><strong>Objective:</strong> '+esc(x.objective)+'</p><p><strong>Path:</strong> '+esc(x.route==="pass"?"No-Trade Review":"Paper Practice")+'</p><ul>'+flowSteps.filter(([key])=>x.checkpoints[key]&&!flowSkipped(x,key)).map(([key,title])=>'<li><strong>'+esc(title)+':</strong> '+esc(flowStageText(x,key))+'</li>').join("")+'</ul><div class="tj-btnrow"><button type="button" class="tj-danger" data-flow-delete="'+esc(x.id)+'">Delete Case</button></div></details>').join(""):empty("No guided cases archived yet.");
 renderWorkflowHome();renderWorkflowBar();
}
function flowArchive(statusName){
 const c=state.workflow.active;if(!c)return;
 state.workflow.history.push({...flowCopy(c),status:statusName,finished:new Date().toISOString()});state.workflow.active=null;flowReviewDraft="";simWorkflowId=null;reviewWorkflowId=null;workflowJournalId=null;showJournalWorkflow();save();$("workflow-history").open=true;renderWorkflow();status(statusName==="Completed"?"Guided case completed and saved.":"Incomplete case archived. Existing tool records retained.");
}
// Remove only the requested guided case; retain the underlying tool records.
function flowDelete(id){
 const active=state.workflow.active?.id===id;
 const record=active?state.workflow.active:state.workflow.history.find(x=>x.id===id);
 if(!record)return false;
 if(!confirm("Permanently delete "+record.ticker+" "+(active?"active":record.status.toLowerCase())+" guided case? Saved research, watchlist, plan and journal records remain; linked journal entries become independent. This cannot be undone."))return false;
 if(active){state.workflow.active=null;flowReviewDraft="";}
 else state.workflow.history=state.workflow.history.filter(x=>x.id!==id);
 if(simWorkflowId===id)simWorkflowId=null;
 if(reviewWorkflowId===id)reviewWorkflowId=null;
 for(const entry of state.journal)if(entry.workflowId===id)delete entry.workflowId;
 if(workflowJournalId===id){workflowJournalId=null;showJournalWorkflow();}
 save();renderJournal();renderWorkflow();
 status("Guided case deleted. Saved tool and journal records retained.");
 return true;
}
function flowRecord(){
 const c=state.workflow.active;if(!c)return;
 const step=flowNext(c);if(!step){flowArchive("Completed");return;}
 const key=step[0],result=flowEvidence(c,key);
 if(!result.ok){status(result.message);go("workflow");return;}
 c.checkpoints[key]={at:new Date().toISOString(),data:flowCopy(result.data)};
 if(key==="aar"&&flowJournal(c))c.checkpoints.journal={at:new Date().toISOString(),data:flowCopy(flowJournal(c))};
 save();status(step[1]+" checkpoint recorded.");
 if(key==="review"){flowArchive("Completed");go("workflow");return;}
 go("workflow");
}
function flowOpen(){
 const c=state.workflow.active,next=c&&flowNext(c);if(!next)return;
 const key=next[0],symbol=c.ticker;
 if(key==="analysis"){
  if(ticker(af.elements.ticker.value)===symbol){go("analysis");return;}
  loadResearch(symbol,state.watch.find(x=>x.ticker===symbol)||{ticker:symbol,date:today()});return;
 }
 if(key==="watchlist"){
  const existing=state.watch.find(x=>x.ticker===symbol),d=c.checkpoints.analysis?.data||getResearch(symbol)||{};
  if($("watch-editor").open&&ticker(wf.elements.ticker.value)===symbol){go("watchlist");return;}
  if(existing){editWatch(existing);}else editWatch(null,{ticker:symbol,date:d.date||today(),source:d.source||"",price:d.price||"",pattern:d.pattern||"",trigger:d.techNotes||"",invalidation:d.risks||""});
  go("watchlist");return;
 }
 if(key==="plan"){
  if(ticker(pf.elements.ticker.value)!==symbol){const draft=fields(pf);if(draft.ticker&&!equalFields(draft,state.plan)&&!confirm("Discard unsaved planner changes? The saved plan is retained."))return;pf.reset();fill(pf,ticker(state.plan.ticker)===symbol?state.plan:{ticker:symbol,fees:"0",mode:"Paper",order:"Limit"});}
  go("planner");return;
 }
 if(key==="ready"){
  if(ticker(state.analysis.ticker)!==symbol){if(!loadResearch(symbol))return;}
  go("readiness");return;
 }
 if(key==="sim"){
  if(simWorkflowId!==c.id){simWorkflowId=c.id;simReset();}
  go("simulator");return;
 }
 if(key==="journal"||key==="aar"){flowOpenJournal(c,key);return;}
 if(key==="review"){$("perf-mode").value="Paper";reviewWorkflowId=c.id;c.dashboardViewedAt=new Date().toISOString();save();go("performance");return;}
}
function flowOpenJournal(c,key){
 const j=flowJournal(c);
 if(workflowJournalId===c.id&&ticker(jf.elements.ticker.value)===c.ticker&&(!j||journalEdit===j.id)){go("journal");return;}
 if(j){openJournalRecord(j);}
 else{
  newJournal();workflowJournalId=c.id;
  const d=c.checkpoints.analysis?.data||{},p=c.checkpoints.plan?.data;
  fill(jf,{ticker:c.ticker,mode:"Paper",status:c.route==="pass"?"No trade":"Open",objective:c.objective,evidence:[d.marketNotes,d.fundNotes,d.techNotes,d.risks].filter(Boolean).join("\n"),plannedRisk:c.route==="paper"&&p?String(p.calculation.loss.toFixed(2)):""});
  showJournalWorkflow();previewJournal();
 }
 go("journal");
}
$("workflow-start").addEventListener("submit",e=>{
 e.preventDefault();if(state.workflow.active)return;const f=$("workflow-start");if(!f.reportValidity())return;const d=fields(f),symbol=ticker(d.ticker);
 if(!validTicker(symbol)||!d.objective.trim())return;
 state.workflow.active={id:uid(),ticker:symbol,route:d.route==="pass"?"pass":"paper",objective:d.objective.trim(),started:new Date().toISOString(),checkpoints:{}};
 f.reset();flowReviewDraft="";simWorkflowId=null;reviewWorkflowId=null;save();renderWorkflow();
});
$("workflow-open").onclick=flowOpen;
$("workflow-record").onclick=$("workflow-bar-record").onclick=flowRecord;
$("workflow-review").addEventListener("input",()=>{flowReviewDraft=$("workflow-review").value;if(state.workflow.active){state.workflow.active.reviewDraft=flowReviewDraft;save();}});
$("workflow-pass").onclick=()=>{
 const c=state.workflow.active;if(!c||c.route==="pass"||!confirm("Switch this case to No-Trade Review? Original paper checkpoints are retained as a prior attempt; a linked no-trade journal entry is required."))return;
 c.priorPaper=flowCopy(c.checkpoints);c.route="pass";delete c.dashboardViewedAt;delete c.reviewDraft;for(const k of ["watchlist","plan","ready","sim","journal","aar","review"])delete c.checkpoints[k];
 // A new linked journal is required for the no-trade path.
 flowReviewDraft="";simWorkflowId=null;reviewWorkflowId=null;workflowJournalId=null;showJournalWorkflow();
 save();renderWorkflow();status("No-Trade Review selected.");
};
$("workflow-archive").onclick=()=>{if(confirm("Archive this incomplete case? Saved tool records remain available."))flowArchive("Incomplete");};
$("workflow-delete-active").onclick=()=>{const c=state.workflow.active;if(c&&flowDelete(c.id))$("workflow-history-summary").focus?.();};
$("workflow-history-list").addEventListener("click",e=>{const b=e.target.closest("[data-flow-delete]");if(b&&flowDelete(b.dataset.flowDelete))$("workflow-history-summary").focus?.();});
$("workflow-steps").addEventListener("click",e=>{
 const b=e.target.closest("[data-flow-reopen]"),c=state.workflow.active;if(!b||!c)return;
 const i=flowSteps.findIndex(([key])=>key===b.dataset.flowReopen);if(i<0||!c.checkpoints[b.dataset.flowReopen]||!confirm("Reopen this checkpoint? Later checkpoints must be recorded again; underlying tool records are retained."))return;
 for(const [key] of flowSteps.slice(i))delete c.checkpoints[key];if(i<=4)simWorkflowId=null;if(i<=7){reviewWorkflowId=null;delete c.dashboardViewedAt;delete c.reviewDraft;}flowReviewDraft="";save();renderWorkflow();
});

// Reference library — compact topic cards, A–Z, paged index and single reading pane.
const termCat=$("term-category");
const termCategories=[...new Set(C.terms.map(t=>t[2]))].sort();
termCat.innerHTML='<option value="">All Categories</option>'+termCategories.map(c=>'<option value="'+esc(c)+'">'+esc(tc(c))+'</option>').join("");
const normalize=x=>String(x??"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[–—−-]/g," ").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
const toolsFor={"Trading Simulator":"simulator","Pattern Recognition":"patterns","Trade Planner":"planner","Stock Analysis":"analysis","Trading Journal":"journal"};
let termLetter="",termPage=0,selectedTerm=null;
const PAGE_SIZE=10;
function filteredTerms(ignoreLetter=false){const words=normalize($("term-search").value).split(" ").filter(Boolean);return [...C.terms].sort((a,b)=>a[0].localeCompare(b[0])).filter(t=>(!termCat.value||t[2]===termCat.value)&&(!$("term-favorites").checked||state.favorites.includes(t[0]))&&(ignoreLetter||!termLetter||t[0][0].toUpperCase()===termLetter)&&words.every(w=>normalize(t.join(" ")).includes(w)));}
function renderTerms(){
 const base=filteredTerms(true),letters=new Set(base.map(t=>t[0][0].toUpperCase())),terms=filteredTerms(),pages=Math.max(1,Math.ceil(terms.length/PAGE_SIZE));
 termPage=Math.max(0,Math.min(termPage,pages-1));
 const shown=terms.slice(termPage*PAGE_SIZE,(termPage+1)*PAGE_SIZE);
 if(selectedTerm&&!shown.some(t=>t[0]===selectedTerm))selectedTerm=null;
 if(!selectedTerm&&shown.length)selectedTerm=shown[0][0];
 $("term-topics").innerHTML=[["","All Topics"],...termCategories.map(c=>[c,tc(c)])].map(([c,label])=>'<button type="button" class="tj-topic" data-topic="'+esc(c)+'" aria-pressed="'+(termCat.value===c)+'"><strong>'+esc(label)+'</strong><small>'+(c?C.terms.filter(t=>t[2]===c).length:C.terms.length)+' Terms</small></button>').join("");
 $("term-letters").innerHTML=["",..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(c=>'<button type="button" data-letter="'+c+'" aria-pressed="'+(termLetter===c)+'"'+(c&&!letters.has(c)?" disabled":"")+'>'+(c||"All")+'</button>').join("");
 $("term-count").textContent=terms.length+" of "+C.terms.length+" Matching Terms · "+state.favorites.length+" Favorites";
 $("terms").innerHTML=shown.length?shown.map(t=>'<button type="button" class="tj-index-item" data-term-select="'+esc(t[0])+'" aria-pressed="'+(selectedTerm===t[0])+'"><span>'+esc(tc(t[0]))+'</span>'+(state.favorites.includes(t[0])?'<span aria-label="Saved" class="tj-star">★</span>':'')+'</button>').join(""):empty("No Matching Terms. Try Another Search or Clear Filters.");
 $("term-page").textContent=terms.length?"Page "+(termPage+1)+" of "+pages:"No Results";$("term-prev").disabled=termPage===0;$("term-next").disabled=termPage>=pages-1;$("term-pages").hidden=pages===1;
 const t=shown.find(t=>t[0]===selectedTerm);
 if(!t){$("term-detail").innerHTML='<p class="tj-muted">Select a Term to View Its Definition.</p>';return;}
 const [term,d,cat,example,related,tool]=t,saved=state.favorites.includes(term),pattern=C.patterns.findIndex(p=>p.name.toLowerCase()===term.toLowerCase());
 const actions=(related?'<button type="button" data-term-link="'+esc(related)+'">'+esc(tc(related))+' →</button>':"")+(pattern>=0?'<button type="button" data-open-pattern="'+pattern+'">View Pattern →</button>':toolsFor[tool]?'<button type="button" data-go="'+toolsFor[tool]+'">'+esc(tool)+' →</button>':"");
 $("term-detail").innerHTML='<div class="tj-row tj-between"><span class="tj-badge">'+esc(tc(cat))+'</span><button type="button" data-favorite="'+esc(term)+'" aria-pressed="'+saved+'">'+(saved?"★ Saved":"☆ Save Favorite")+'</button></div><h3 tabindex="-1">'+esc(tc(term))+'</h3><p>'+esc(d)+'</p>'+(example?'<h4>Example &amp; Context</h4><p>'+esc(example)+'</p>':'')+(actions?'<h4>Related Topics &amp; Tools</h4><div class="tj-term-actions">'+actions+'</div>':'');
}
function resetTermView(){termLetter="";termPage=0;selectedTerm=null;}
function openTerm(term){$("term-search").value="";termCat.value="";$("term-favorites").checked=false;resetTermView();const all=filteredTerms();const i=all.findIndex(t=>t[0].toLowerCase()===term.toLowerCase());if(i>=0){termPage=Math.floor(i/PAGE_SIZE);selectedTerm=all[i][0];}else $("term-search").value=term;go("knowledge");focusTermDetail();}
function focusTermDetail(){const h=$("term-detail").querySelector("h3");if(h){h.focus({preventScroll:true});h.scrollIntoView({block:"nearest"});}}
$("term-search").oninput=()=>{resetTermView();renderTerms();};termCat.onchange=()=>{resetTermView();renderTerms();};$("term-favorites").onchange=()=>{resetTermView();renderTerms();};
$("term-reset").onclick=()=>{$("term-search").value="";termCat.value="";$("term-favorites").checked=false;resetTermView();renderTerms();};
$("term-topics").addEventListener("click",e=>{const b=e.target.closest("[data-topic]");if(!b)return;termCat.value=b.dataset.topic;resetTermView();renderTerms();});
$("term-letters").addEventListener("click",e=>{const b=e.target.closest("[data-letter]");if(!b)return;termLetter=b.dataset.letter;termPage=0;selectedTerm=null;renderTerms();});
$("term-prev").onclick=()=>{termPage--;selectedTerm=null;renderTerms();};
$("term-next").onclick=()=>{termPage++;selectedTerm=null;renderTerms();};
$("terms").addEventListener("click",e=>{const b=e.target.closest("[data-term-select]");if(b){selectedTerm=b.dataset.termSelect;renderTerms();focusTermDetail();}});
$("term-detail").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.favorite){const term=b.dataset.favorite;if(state.favorites.includes(term))state.favorites=state.favorites.filter(t=>t!==term);else state.favorites.push(term);save();renderTerms();const next=$("term-detail").querySelector("[data-favorite]");if(next)next.focus();}else if(b.dataset.termLink)openTerm(b.dataset.termLink);else if(b.dataset.openPattern!==undefined){pcat.value="";setPatternOptions(Number(b.dataset.openPattern));modeQuiz(false);go("patterns");}});
const resourceGroups=[["Market Research & Filings",C.resources.filter(([t])=>/EDGAR|Researching investments|Price-earnings|Earnings per share/i.test(t))],["Orders & Brokerage Mechanics",C.resources.filter(([t])=>/order/i.test(t))],["Chart Analysis & Indicators",C.resources.filter(([t])=>/technical|relative strength index/i.test(t))]];
$("source-list").innerHTML=resourceGroups.map(([title,list])=>'<h3>'+esc(title)+'</h3><ul>'+list.map(([t,u])=>'<li><a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(tc(t))+'</a></li>').join("")+'</ul>').join("");
// Exports (protect spreadsheet applications from formula interpretation)
function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status("Download prepared: "+name);}
const csvCell=v=>{let s=String(v??"");if(/^[\s]*[=+\-@\t\r]/.test(s)&&!/^[-+]?[0-9]+(?:\.[0-9]+)?$/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
function csv(rows,cols){return "\uFEFF"+[cols.map(c=>csvCell(c[0])).join(","),...rows.map(r=>cols.map(([_,key])=>csvCell(typeof key==="function"?key(r):r[key])).join(","))].join("\r\n");}
function exportWatch(){download("Trading-Watchlist.csv",csv(state.watch,[["Ticker","ticker"],["Reviewed On","date"],["Source","source"],["Observed Price","price"],["Sector / Industry","sector"],["Chart Pattern","pattern"],["Research Status",wstage],["Next Review","nextReview"],["Lower Monitoring Level","lower"],["Upper Monitoring Level","upper"],["Price vs. Entered Levels",watchRange],["Conditions","trigger"],["Invalidation / Risks","invalidation"],["Evidence Score",wscore],...watchChecks.map((x,i)=>[x,r=>r["c"+i]?"Yes":"No"])]),"text/csv;charset=utf-8");}
function exportJournal(){download("Trading-Journal.csv",csv(state.journal,[["Date","date"],["Ticker","ticker"],["Mode","mode"],["Status","status"],["Guided Case ID","workflowId"],["Shares","qty"],["Entry","entry"],["Exit","exit"],["Fees","fees"],["Net P/L",r=>Number.isFinite(pnl(r))?pnl(r).toFixed(2):""],["Planned risk","plannedRisk"],["Objective","objective"],["Evidence","evidence"],["Actual","actual"],["Worked well","well"],["Wrong","wrong"],["Next improvement","next"],["Plan adherence","discipline"]]),"text/csv;charset=utf-8");}
$("watch-export").onclick=$("export-watch-bottom").onclick=exportWatch;$("journal-export").onclick=$("export-journal-bottom").onclick=exportJournal;
$("export-all").onclick=()=>download("Trading-Journey-Data.json",JSON.stringify({version:"1.6.2",exportedAt:new Date().toISOString(),...state},null,2),"application/json");
$("clear-all").onclick=()=>{if(!confirm("Permanently delete all saved Trading Journey guided cases, research, watchlist, plan, checklist, labs, favorites and practice results from this browser? Download a copy first."))return;try{localStorage.removeItem(K);}catch(e){persistent=false;}state=base();watchSelected.clear();session=null;simWorkflowId=null;reviewWorkflowId=null;flowReviewDraft="";af.reset();fill(af,{date:today()});renderSavedResearch();renderTickerLink();renderAnalysisMetrics();$("chart-results").textContent="";$("analysis-chart").hidden=true;pf.reset();fill(pf,state.plan);newWatch();newJournal();modeQuiz(false);simReset();renderPlan();renderReady();renderWatch();renderJournal();renderPerf();go("home");status("Trading workspace cleared.");};
const obs=new MutationObserver(()=>{if(current==="patterns")renderPattern();if(current==="simulator")renderSim();if(current==="performance")renderPerf();if(current==="analysis"&&$("analysis-form").elements.closes.value)renderAnalysisChart();});
obs.observe(document.documentElement,{attributes:true,attributeFilter:["data-hr-theme"]});
// Independent picker instances; selection fills only the corresponding form's ticker.
attachTickerPicker("ticker",af,symbol=>{if(ticker(af.elements.ticker.value)!==symbol&&!loadResearch(symbol,{ticker:symbol,date:today()}))return false;renderTickerLink();return true;});
attachTickerPicker("watch-ticker",wf,symbol=>useFormTicker(wf,symbol));
attachTickerPicker("plan-ticker",pf,symbol=>useFormTicker(pf,symbol));
attachTickerPicker("workflow-ticker",$("workflow-start"),symbol=>useFormTicker($("workflow-start"),symbol));
attachTickerPicker("journal-ticker",jf,symbol=>useFormTicker(jf,symbol));
renderWorkflowHome();syncWorkspaceHash();if(!persistent)status("Local storage unavailable.");
})();
