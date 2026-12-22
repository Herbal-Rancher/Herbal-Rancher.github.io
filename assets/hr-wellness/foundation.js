/* Herbal Rancher Wellness foundation. No fetch, telemetry, accounts or upload.
   Changes are descriptive; reference intervals are supplied by the visitor. */
(()=>{
"use strict";
const health=document.getElementById("hf-health"), nutrition=document.getElementById("hf-nutrition"),root=health||nutrition;if(!root)return;
const $=id=>document.getElementById("hf-"+id), key=health?"hr-wellness-health-v1":"hr-wellness-food-v1";
const byId=id=>document.getElementById(id), today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")};
const fresh=()=>({labs:[],measure:[],food:[]});
let state=fresh(), editing=null, remember=false;
const fmt=v=>Number.isFinite(v)?Number(v.toFixed(2)).toLocaleString("en-US"):"—";
const signed=v=>Number.isFinite(v)?(v>0?"+":"")+fmt(v):"—";
const pct=(a,b)=>a!==0&&Number.isFinite(a)&&Number.isFinite(b)?100*(b-a)/a:NaN;
const pctLabel=(a,b)=>Number.isFinite(pct(a,b))?signed(pct(a,b))+"%":"Not Calculable";
const num=v=>v===""||v===null||v===undefined?null:Number(v);
const id=()=>globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2)+Date.now();
const text=(tag,s,cl)=>{const e=document.createElement(tag);e.textContent=s;if(cl)e.className=cl;return e;};
const status=s=>{$("status").textContent=s;};
try{const raw=localStorage.getItem(key);if(raw){const obj=JSON.parse(raw);if(obj&&["labs","measure","food"].every(k=>Array.isArray(obj[k]))){state=obj;remember=true;}}}catch(e){status("Saved records could not be opened; this session is temporary.");}
$("remember").checked=remember;
function save(msg){
 if(remember){try{localStorage.setItem(key,JSON.stringify(state));}catch(e){remember=false;$("remember").checked=false;try{localStorage.removeItem(key)}catch(_){}status("Unable to save on this device. Download before closing.");return;}}
 status(msg+(remember?" Saved on this device.":" Temporary session; download before closing."));
}
$("remember").addEventListener("change",()=>{remember=$("remember").checked;if(!remember){try{localStorage.removeItem(key)}catch(e){status("Could not remove stored records. Clear this site's browser data to remove them.");return;}}save(remember?"Device storage enabled.":"Device storage disabled; open-page records retained.");});
function download(filename,content,mime){const blob=new Blob([content],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
$("export").onclick=()=>download(health?"herbal-rancher-health.json":"herbal-rancher-meals.json",JSON.stringify({version:1,...state},null,2),"application/json");
const csvEscape=v=>{let s=String(v??"");if(/^[\t\r\n ]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
const csv=(rows,keys)=>[keys.join(","),...rows.map(row=>keys.map(k=>csvEscape(row[k])).join(","))].join("\r\n");
$("csv").onclick=()=>{const keys=health?["date","test","value","unit","lower","upper","lab","fasted"]:["date","meal","food","servings","calories","protein","carbs","fat","fiber","sat","sugar","sodium"];download(health?"herbal-rancher-labs.csv":"herbal-rancher-meals.csv",csv(health?state.labs:state.food,keys),"text/csv;charset=utf-8");};
$("clear").onclick=()=>{if(!confirm("Delete all records for this tool on this device and in the current page?"))return;state=fresh();remember=false;$("remember").checked=false;try{localStorage.removeItem(key)}catch(e){status("Unable to clear browser storage; use browser settings.");cancel();if(health)reset($("measure"));render();return;}cancel();if(health)reset($("measure"));render();status("Local records deleted.");};
const formData=f=>Object.fromEntries(new FormData(f));
function table(host,headers,rows){host.replaceChildren();if(!rows.length){host.append(text("p","No records yet.","hf-muted"));return;}const t=document.createElement("table"),head=t.createTHead().insertRow();headers.forEach(v=>{const th=text("th",v);th.scope="col";head.append(th)});const body=t.createTBody();for(const row of rows){const tr=body.insertRow();for(const val of row){const td=tr.insertCell();if(val instanceof Node)td.append(val);else td.textContent=val;}}host.append(t);}
const stats=(host,items)=>{host.replaceChildren();const grid=text("div","","hf-stats");items.forEach(([label,value])=>{const box=text("div","","hf-stat");box.append(text("span",label),text("strong",value));grid.append(box)});host.append(grid)};
function actions(edit,del){const box=text("div","","hf-row");if(edit){const b=text("button","Edit","hf-secondary");b.type="button";b.onclick=edit;box.append(b);}const b=text("button","Delete","hf-secondary");b.type="button";b.onclick=del;box.append(b);return box;}
function dateInit(f){f.elements.date.value=today()}
function reset(f){f.reset();dateInit(f);}
let render=()=>{},cancel=()=>{};
if(health){
const catalog={
"Lipid Panel":{"Total Cholesterol":["mg/dL","mmol/L"],"LDL Cholesterol":["mg/dL","mmol/L"],"HDL Cholesterol":["mg/dL","mmol/L"],"Triglycerides":["mg/dL","mmol/L"],"Non-HDL Cholesterol":["mg/dL","mmol/L"],"ApoB":["mg/dL","g/L"],"Lp(a)":["mg/dL","nmol/L"],"hs-CRP":["mg/L"]},
"Metabolic":{"Glucose":["mg/dL","mmol/L"],"HbA1c":["%","mmol/mol"],"Insulin":["µIU/mL","pmol/L"]},
"Liver":{"ALT":["U/L"],"AST":["U/L"],"ALP":["U/L"],"GGT":["U/L"],"Bilirubin":["mg/dL","µmol/L"],"Albumin":["g/dL","g/L"]},
"Kidney & Electrolytes":{"Creatinine":["mg/dL","µmol/L"],"BUN":["mg/dL"],"eGFR":["mL/min/1.73 m²"],"Urine ACR":["mg/g","mg/mmol"],"Sodium":["mmol/L"],"Potassium":["mmol/L"],"Calcium":["mg/dL","mmol/L"]},
"Thyroid":{"TSH":["mIU/L"],"Free T4":["ng/dL","pmol/L"],"Free T3":["pg/mL","pmol/L"]},
"Blood Count & Nutrition":{"Hemoglobin":["g/dL","g/L"],"WBC":["10³/µL","10⁹/L"],"Platelets":["10³/µL","10⁹/L"],"Ferritin":["ng/mL","µg/L"],"Vitamin D (25-OH)":["ng/mL","nmol/L"],"Vitamin B12":["pg/mL","pmol/L"],"Magnesium":["mg/dL","mmol/L"]}
};
const units=Object.assign({},...Object.values(catalog)), f=$("lab"), m=$("measure"), select=$("series"), canvas=$("chart");
for(const [cat,tests] of Object.entries(catalog)){const g=document.createElement("optgroup");g.label=cat;Object.keys(tests).forEach(t=>g.append(new Option(t,t)));$("test").append(g);}
function setUnits(){const t=$("test").value;$("unit").replaceChildren(...(units[t]||[]).map(u=>new Option(u,u)));}
$("test").onchange=setUnits;setUnits();dateInit(f);dateInit(m);
$("print").onclick=()=>window.print();
const seriesKey=r=>JSON.stringify([r.test,r.unit,r.lab||""]);
const compare=(a,b)=>a.date.localeCompare(b.date)||String(a.id).localeCompare(String(b.id));
const current=()=>state.labs.filter(r=>seriesKey(r)===select.value).sort(compare);
const ref=r=>r.lower===null&&r.upper===null?"Not Entered":r.lower!==null&&r.value<r.lower?"Below Entered Limit":r.upper!==null&&r.value>r.upper?"Above Entered Limit":"Within Entered Limits";
cancel=()=>{editing=null;reset(f);setUnits();$("lab-save").textContent="Save Lab Result";$("cancel").hidden=true;};
$("cancel").onclick=cancel;
f.onsubmit=e=>{e.preventDefault();const d=formData(f),value=num(d.value),lower=num(d.lower),upper=num(d.upper);if(lower!==null&&upper!==null&&lower>upper){status("Lower reference limit cannot exceed upper limit.");return;}
 if(value===null||!Number.isFinite(value)||!units[d.test]?.includes(d.unit)){status("Enter a valid laboratory result and unit.");return;}
 const row={id:editing||id(),date:d.date,test:d.test,value,unit:d.unit,lower,upper,lab:d.lab.trim(),fasted:d.fasted};const idx=state.labs.findIndex(r=>r.id===editing);
 if(state.labs.some(r=>r.id!==editing&&r.date===row.date&&seriesKey(r)===seriesKey(row))){status("A result already exists for this date, biomarker, unit and lab. Edit the existing row instead.");return;}
 if(idx>=0)state.labs[idx]=row;else state.labs.push(row);const k=seriesKey(row);cancel();render(k);save("Lab result recorded.");};
m.onsubmit=e=>{e.preventDefault();const d=formData(m);state.measure.push({id:id(),date:d.date,age:num(d.age),height:num(d.height),weight:num(d.weight)});reset(m);renderMeasurements();save("Measurement recorded.");};
function renderMeasurements(){const rows=[...state.measure].sort(compare),last=rows.at(-1),host=$("measure-results");host.replaceChildren();if(!last){host.append(text("p","No measurements entered.","hf-muted"));return;}
 const st=document.createElement("div");stats(st,[["Latest Weight",fmt(last.weight)+" lb"],["BMI (Adult Screening)",fmt(703*last.weight/(last.height**2))],["Weight Change From First",signed(last.weight-rows[0].weight)+" lb"]]);host.append(st);const wrap=text("div","","hf-table");table(wrap,["Date","Height (in)","Weight (lb)","BMI","Action"],rows.map(r=>[r.date,fmt(r.height),fmt(r.weight),fmt(703*r.weight/r.height**2),actions(null,()=>{state.measure=state.measure.filter(x=>x.id!==r.id);renderMeasurements();save("Measurement removed.");})]));host.append(wrap);}
function plot(rows){const c=canvas.getContext("2d"),w=canvas.width,h=canvas.height,L=88,R=w-30,T=30,B=h-55;c.clearRect(0,0,w,h);const dark=document.documentElement.dataset.hrTheme==="dark", ink=dark?"#f0dce8":"#30232a",grid=dark?"#624a60":"#e4d4dc",line=dark?"#efb8d2":"#782446";c.font="16px Arial";c.fillStyle=ink;c.textAlign="center";if(!rows.length){c.fillText("Enter a result to see its trend.",w/2,h/2);return;}
 const values=rows.map(r=>r.value),lo=Math.min(...values),hi=Math.max(...values),pad=Math.max((hi-lo)*.15,Math.abs(hi)*.06,.01),min=Math.max(0,lo-pad),max=hi+pad;const times=rows.map(r=>Date.parse(r.date+"T00:00:00Z")),start=Math.min(...times),end=Math.max(...times);const X=t=>start===end?(L+R)/2:L+(t-start)/(end-start)*(R-L),Y=v=>B-(v-min)/(max-min)*(B-T);
 c.textAlign="right";c.textBaseline="middle";for(let i=0;i<=4;i++){const v=min+(max-min)*i/4,y=Y(v);c.strokeStyle=grid;c.beginPath();c.moveTo(L,y);c.lineTo(R,y);c.stroke();c.fillStyle=ink;c.fillText(fmt(v),L-9,y);}
 c.strokeStyle=line;c.lineWidth=3;c.beginPath();rows.forEach((r,i)=>{const x=X(times[i]),y=Y(r.value);i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();rows.forEach((r,i)=>{c.fillStyle=line;c.beginPath();c.arc(X(times[i]),Y(r.value),5,0,Math.PI*2);c.fill()});
 c.textAlign="left";c.fillStyle=ink;c.fillText(rows[0].date,L,B+26);if(rows.length>1&&start!==end){c.textAlign="right";c.fillText(rows.at(-1).date,R,B+26);}
}
function draw(){const rows=current(),st=$("lab-stats");$("ai-text").value="";$("ai-copy").disabled=true;plot(rows);if(!rows.length){st.replaceChildren(text("p","No comparable records yet.","hf-muted"));table($("history"),[],[]);return;}
 const last=rows.at(-1),first=rows[0],prev=rows.at(-2);stats(st,[["Latest Result",fmt(last.value)+" "+last.unit],["Change From Baseline",rows.length>1?signed(last.value-first.value)+" ("+pctLabel(first.value,last.value)+")":"—"],["Change From Previous",prev?signed(last.value-prev.value)+" ("+pctLabel(prev.value,last.value)+")":"—"]]);
 table($("history"),["Date","Result","Entered Limits","Reference Status","Δ From Previous","% From Previous","Fasting","Action"],rows.map((r,i)=>[r.date,fmt(r.value)+" "+r.unit,(r.lower===null?"—":fmt(r.lower))+" to "+(r.upper===null?"—":fmt(r.upper)),ref(r),i?signed(r.value-rows[i-1].value):"—",i&&rows[i-1].value!==0?signed(pct(rows[i-1].value,r.value))+"%":"—",r.fasted,actions(()=>{editing=r.id;for(const k of ["date","test","value","lower","upper","lab","fasted"])f.elements[k].value=r[k]??"";setUnits();f.elements.unit.value=r.unit;$("lab-save").textContent="Update Lab Result";$("cancel").hidden=false;f.scrollIntoView({block:"center"});},()=>{if(!confirm("Delete this result?"))return;state.labs=state.labs.filter(x=>x.id!==r.id);if(editing===r.id)cancel();render();save("Result deleted.");})]));
}
render=(preferred=select.value)=>{const keys=[...new Set(state.labs.map(seriesKey))].sort();select.replaceChildren(...(keys.length?keys.map(k=>{const [test,unit,lab]=JSON.parse(k);return new Option(test+" · "+unit+" · "+(lab||"Lab Not Specified"),k)}):[new Option("No Lab Results","")]));if(keys.includes(preferred))select.value=preferred;draw();renderMeasurements();};
select.onchange=draw;new MutationObserver(()=>plot(current())).observe(document.documentElement,{attributes:true,attributeFilter:["data-hr-theme"]});
$("ai-preview").onclick=()=>{const rows=current();if(!rows.length){status("Select a biomarker with saved results first.");return;}$("ai-text").value="Please explain these "+rows[0].test+" measurements ("+rows[0].unit+") in educational terms, including limitations, trend interpretation and questions to discuss with a clinician. Measurements from earliest to latest: "+rows.map((r,i)=>"Test "+(i+1)+": "+r.value).join("; ")+". Do not diagnose or prescribe medication. No direct identifiers are included; the values may still be sensitive."; $("ai-copy").disabled=false;};
$("ai-copy").onclick=async()=>{try{await navigator.clipboard.writeText($("ai-text").value);status("Preview copied. Nothing sent to an AI service.");}catch(e){$("ai-text").select();status("Clipboard unavailable; copy the selected text manually.");}};
}else{
 const f=$("food"),day=$("food-day"),metrics=["calories","protein","carbs","fat","fiber","sat","sugar","sodium"];dateInit(f);day.value=today();
 cancel=()=>{editing=null;reset(f);$("food-save").textContent="Save Food";$("cancel").hidden=true;};
 $("cancel").onclick=cancel;day.onchange=()=>render();
 f.onsubmit=e=>{e.preventDefault();const d=formData(f);for(const k of ["servings",...metrics])d[k]=num(d[k]);if(d.fiber!==null&&d.fiber>d.carbs||d.sat!==null&&d.sat>d.fat||d.sugar!==null&&d.sugar>d.carbs){status("Fiber and sugar cannot exceed total carbs; saturated fat cannot exceed total fat. Check serving values.");return;}const row={...d,id:editing||id()};const idx=state.food.findIndex(r=>r.id===editing);if(idx>=0)state.food[idx]=row;else state.food.push(row);day.value=d.date;cancel();render();save("Food recorded.");};
 render=()=>{const rows=state.food.filter(r=>r.date===day.value),sum=k=>rows.reduce((v,r)=>v+(r[k]??0)*r.servings,0),total=(k,u)=>!rows.length?"—":rows.some(r=>r[k]===null)?fmt(sum(k))+" "+u+" (Partial)":fmt(sum(k))+" "+u;
 stats($("food-stats"),[["Energy",total("calories","kcal")],["Protein",total("protein","g")],["Total Carbohydrates",total("carbs","g")],["Total Fat",total("fat","g")],["Fiber",total("fiber","g")],["Saturated Fat",total("sat","g")],["Added Sugar",total("sugar","g")],["Sodium",total("sodium","mg")]]);
 table($("food-list"),["Meal","Food","Servings","Calories","Protein (g)","Carbs (g)","Fat (g)","Action"],rows.map(r=>[r.meal,r.food,fmt(r.servings),fmt(r.calories*r.servings),fmt(r.protein*r.servings),fmt(r.carbs*r.servings),fmt(r.fat*r.servings),actions(()=>{editing=r.id;for(const k of ["date","meal","food","servings",...metrics])f.elements[k].value=r[k]??"";$("food-save").textContent="Update Food";$("cancel").hidden=false;f.scrollIntoView({block:"center"});},()=>{if(!confirm("Delete this food?"))return;state.food=state.food.filter(x=>x.id!==r.id);if(editing===r.id)cancel();render();save("Food removed.");})]));};
}
render();
})();
