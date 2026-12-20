(()=>{'use strict';
const $=id=>document.getElementById(id);
const routines={'Full body':['Squat','Wall push-up','Cross-body knee lift','Calf raise','March'],'Legs & glutes':['Squat','Supported reverse lunge','Calf raise','Standing hip extension','March'],'Arms & back':['Wall push-up','Shoulder blade squeeze','Arm circles','Wall shoulder tap','March'],'Core & waist':['Cross-body knee lift','Standing abdominal brace','Wall shoulder tap','Standing knee lift','March'],'Aerobic':['March','Step jack','Shadowboxing','Side step','Standing knee lift'],'Rebounding':['Health bounce','Rebounder march','Heel dig','Side step','Health bounce']};
const cues={'Squat':'Sit hips back, knees track toes; stand and exhale.','Wall push-up':'Hands on wall, bend elbows, press away.','Cross-body knee lift':'Lift opposite knee toward elbow without pulling neck.','Calf raise':'Rise onto toes with support, lower slowly.','Supported reverse lunge':'Hold a stable support, step back and bend gently.','Standing hip extension':'Hold support, extend leg back without arching.','Shoulder blade squeeze':'Draw shoulder blades gently together.','Arm circles':'Small controlled circles, shoulders relaxed.','Wall shoulder tap':'Hands on wall, alternate lifting one hand.','Standing abdominal brace':'Gently brace abdomen while breathing normally.','Standing knee lift':'Alternate lifting knees with control.','March':'Alternate steps at a comfortable pace.','Step jack':'Step sideways and raise arms as comfortable.','Shadowboxing':'Alternate gentle forward punches, elbows soft.','Side step':'Step side to side with control.','Health bounce':'Feet stay on mat, soft knees, light handlebar grip.','Rebounder march':'Alternate small steps on mat, use support.','Heel dig':'Tap alternate heels forward gently.'};Object.keys(routines).forEach(n=>$('routine').add(new Option(n,n)));
const tracks=window.wellnessTracks;
const settings=['quickFav','routine','minutes','seconds','openBuilder','openPrograms','editSequence','light','moderate','high'].map($);
const pad=n=>String(n).padStart(2,'0');
const fmt=n=>pad(Math.floor(n/60))+':'+pad(n%60);
const verses=['I can do all things through Christ which strengtheneth me. — Philippians 4:13 KJV','This is the day which the LORD hath made; we will rejoice and be glad in it. — Psalm 118:24 KJV','Let every thing that hath breath praise the LORD. Praise ye the LORD. — Psalm 150:6 KJV'];
const presets=document.querySelectorAll('#settings [data-min]');
presets.forEach(button=>button.onclick=()=>{
 if(isCustom())return;
 $('minutes').value=button.dataset.min;$('seconds').value='00';state='ready';build();
});
let state='ready',plan=[],total=0,index=0,elapsed=0,origin=0,timer,last=-1,frame,walk=0,prev;
const draw=window.createWellnessWalker($('walker'));
const tips={
 'Squat':['Floor','Sit back with your feet planted. Use a shallow bend if needed.'],
 'Wall push-up':['Wall','Keep your body in one line. Step closer to make it easier.'],
 'Cross-body knee lift':['Floor','Alternate sides. Bring the opposite elbow toward the knee without forcing contact.'],
 'Calf raise':['Stable support','Keep the balls of your feet planted and lower both heels slowly.'],
 'March':['Floor','Swing the opposite arm as each foot lifts.'],
 'Supported reverse lunge':['Stable support','Alternate legs. Keep your front foot planted and use a short step.'],
 'Standing hip extension':['Stable support','Move from your hip. Keep the movement small and alternate legs.'],
 'Shoulder blade squeeze':['Floor','Keep your elbows bent. Release gently after each squeeze.'],
 'Arm circles':['Floor','Make small circles in both directions. Lower your arms if needed.'],
 'Wall shoulder tap':['Wall','Lift one hand toward the opposite shoulder, replace it and switch sides. Keep your hips steady.'],
 'Standing abdominal brace':['Floor','The glow marks your midsection. Keep breathing as you gently tighten and release.'],
 'Standing knee lift':['Floor','Alternate knees. A lower lift is fine.'],
 'Step jack':['Floor','Step out and back, one foot at a time. Raise your arms only as far as comfortable.'],
 'Shadowboxing':['Floor','Reach forward, draw your hand back and switch sides.'],
 'Side step':['Floor or rebounder','Take small steps. On the rebounder, stay near the center.'],
 'Health bounce':['Rebounder','Both feet stay in contact with the mat. Keep the bounce small.'],
 'Rebounder march':['Rebounder','Keep the steps small and centered. Use the stability bar as needed.'],
 'Heel dig':['Rebounder','Tap one heel forward, return to center, then switch.']
};
const library=$('practiceMove'), demo=window.createWellnessWalker($('practice'));
const surface=$('surface');
const groups=['Floor','Rebounder'].map((label,i)=>Object.keys(cues).filter(n=>n==='Side step'||(tips[n][0]==='Rebounder')===Boolean(i)));
let names=[],lastRoutine='';
function listSurface(i,preferred){
 surface.selectedIndex=i;names=groups[i];library.replaceChildren();
 names.forEach(n=>{
  const gear=tips[n][0],extra=['Wall','Stable support'].includes(gear)?' · '+gear:'';
  library.add(new Option(n+extra,n));
 });
 pick(names.includes(preferred)?preferred:names[0]);
}
surface.onchange=()=>listSurface(surface.selectedIndex,library.value);

const matMove=()=>surface.selectedIndex===1;
const rate=n=>({'Squat':.32,'Supported reverse lunge':.18,'Wall push-up':.32,'Wall shoulder tap':.35,'Standing hip extension':.25,'Shoulder blade squeeze':.28,'Standing abdominal brace':.2,'Health bounce':1.24,'Calf raise':.39,'Step jack':.45,'Cross-body knee lift':.4,'Heel dig':.5,'Standing knee lift':.43,'Rebounder march':.68,'March':.88}[n]||.55);
function current(){
 if($('displayMode').selectedIndex===1)return '';
 if(plan[index]?.kind==='work')return plan[index].name;
 return plan[index]?.mat?'Health bounce':'';
}
function paint(){
 const i=$('instructor').selectedIndex,n=current();
 $('coach').textContent=$('instructor').value;
 $('walker').setAttribute('aria-label',$('coach').textContent+' • '+(n||'walking in place'));
 draw($('motion').checked?walk:still(n),i,plan[index]?.kind,n,!!plan[index]?.mat);
}
function still(n){return ['Squat','Calf raise','Wall push-up','Health bounce','Standing abdominal brace','Shoulder blade squeeze'].includes(n)?.5:.25}
function animate(now){
 const n=current();
 advancePose(n,now);
 prev=now;paint();frame=requestAnimationFrame(animate);
}
function motion(){
 cancelAnimationFrame(frame);prev=null;paint();
 if(state==='running'&&$('motion').checked)frame=requestAnimationFrame(animate);
}
let previewFrame,previewTime=0,previewLast;
function renderDemo(){
 const n=library.value;
 demo(previewTime,$('instructor').selectedIndex,'work',n,matMove(n));
}
function stopPreview(){
 cancelAnimationFrame(previewFrame);previewFrame=null;previewLast=null;$('preview').textContent='Play demo';
}
function previewTick(now){
 if(previewLast!=null)previewTime+=Math.min(now-previewLast,100)/1000*rate(library.value)*Number($('demoRate').value);
 previewLast=now;renderDemo();previewFrame=requestAnimationFrame(previewTick);
}
function pick(n){
 stopPreview();library.value=n;previewTime=still(n);
 $('practiceTitle').textContent=n;const gear=tips[n][0];
 $('gear').textContent=(surface.value+(['Wall','Stable support'].includes(gear)?' · '+gear:'')).toUpperCase();
 $('practiceTip').textContent=n==='Side step'?(matMove()?'Keep steps small and centered on the mat.':'Step to one side and return, then switch sides.'):tips[n][1];$('practiceCue').textContent=cues[n];
 $('practice').setAttribute('aria-label',n+' movement illustration');renderDemo();
}
$('preview').onclick=()=>{
 if(state==='running')return;
 pauseVideo();
 if(previewFrame!=null){stopPreview();return}
 $('preview').textContent='Pause demo';previewFrame=requestAnimationFrame(previewTick);
};
library.onchange=()=>pick(library.value);
$('nextMove').onclick=()=>pick(names[(library.selectedIndex+1)%names.length]);
$('prevMove').onclick=()=>pick(names[(library.selectedIndex+names.length-1)%names.length]);
$('return').onclick=stopPreview;
$('motion').checked=!matchMedia('(prefers-reduced-motion: reduce)').matches;
$('motion').onchange=motion;$('instructor').onchange=()=>{paint();renderDemo();coachLabel()};
$('displayMode').onchange=()=>{walk=0;paint()};
const synth=window.speechSynthesis;
$('coachVolume').oninput=()=>{$('coachLevel').textContent=$('coachVolume').value+'%';if(Number($('coachVolume').value)===0)synth?.cancel()};

if(!synth){$('voice').disabled=true;$('voice').parentElement.append(' (unavailable)')}
function speak(msg){
 captionSpeech(msg);
 if(!synth||!$('voice').checked||Number($('coachVolume').value)===0)return;
 synth.cancel();const u=new SpeechSynthesisUtterance(msg);u.lang='en-US';u.volume=Number($('coachVolume').value)/100;
 const english=synth.getVoices().filter(v=>/^en[-_]|^en$/i.test(v.lang));
 if(english.length)u.voice=english[$('instructor').selectedIndex%english.length];
 const token=captionToken;
 u.onboundary=e=>{if(e.name==='word'&&token===captionToken)markSpoken(e.charIndex)};
 u.onend=()=>{if(token===captionToken)releaseSpoken()};
 synth.speak(u);
}
$('voice').onchange=()=>{if(!$('voice').checked){synth?.cancel();releaseSpoken()}else if(state==='running')speak(plan[index].name+'. '+plan[index].cue)};
function scripture(){
 $('verse').hidden=!$('scripture').checked;
 $('verse').textContent=verses[Math.floor(elapsed/60000)%verses.length];
}
$('scripture').onchange=scripture;

// A single work prescription feeds the timer, music, coach and calorie estimate.
const profile={
 light:{label:'Light',work:20,rest:40,bpm:90,id:'light'},
 moderate:{label:'Moderate',work:40,rest:20,bpm:110,id:'medium'},
 high:{label:'High',work:50,rest:10,bpm:130,id:'fast'}
};
const levels=Object.keys(profile);
let effort='moderate',switching=false,programDay=null;
const isCustom=()=>$('routine').value===custom;
const locked=()=>state==='running'||state==='paused';
const plannedLevel=()=>isCustom()&&applied.length?applied[0].level:effort;
const durationOf=rows=>rows.reduce((n,r)=>n+r.work+r.rest,0);
const levelOf=r=>levels.includes(r.level)?r.level:suggest(r.work,r.rest);
function suggest(work,rest){
 const ratio=work/(work+rest);
 return ratio<.5?'light':ratio>.75?'high':'moderate';
}
function coachLabel(){
 $('coachLabel').textContent='Coach & preferences · '+$('instructor').value;
 const options=$('coachChoices').children;
 for(let i=0;i<options.length;i++)options[i].setAttribute('aria-pressed',String(i===$('instructor').selectedIndex));
}
function coachChoices(){
 const source=document.createElement('canvas');source.width=600;source.height=720;
 const render=window.createWellnessWalker(source);
 const options=$('instructor').children;
 for(let i=0;i<options.length;i++){
  const pick=document.createElement('button'),portrait=document.createElement('canvas');
  portrait.width=144;portrait.height=120;portrait.setAttribute('aria-hidden','true');
  render(0,i,'work','Arm circles',false);
  portrait.getContext('2d').drawImage(source,195,25,210,175,0,0,144,120);
  pick.append(portrait);const label=document.createElement('span');
  label.textContent=options[i].value;pick.append(label);
  pick.onclick=()=>{$('instructor').selectedIndex=i;$('instructor').onchange()};
  $('coachChoices').append(pick);
 }
}
function go(id){
 const el=$(id);
 el.focus({preventScroll:true});
 el.scrollIntoView({block:'start'});
}
function page(id){
 for(const k of ['home','builder','challenges'])$(k).hidden=k!==id;
 stopPreview();
 if(id==='home')$('settings').scrollIntoView({block:'start'});
 else go(id==='builder'?'builderTitle':'programTitle');
}
function selectEffort(level){
 if(locked()||isCustom())return;
 effort=level;
 for(const k of levels)$(k).setAttribute('aria-pressed',String(level===k));
 state='ready';build();
}
for(const k of levels)$(k).onclick=()=>selectEffort(k);

let previousUnit='lb',early=false;
function kilograms(){
 const w=$('mass').valueAsNumber;
 const kg=w*($('unit').value==='lb'?.45359237:1);
 return Number.isFinite(kg)&&kg>0&&kg<=650?kg:0;
}
function met(segment){
 if(segment.kind==='recovery')return 2;
 if(segment.kind!=='work')return 2.5;
 const level=levels.indexOf(segment.level);
 if(['Standing abdominal brace','Arm circles','Shoulder blade squeeze','Calf raise'].includes(segment.name))return [2.3,2.8,3.5][level];
 if(segment.name==='Health bounce')return [2.5,3.5,4.5][level];
 if(segment.mat||['Shadowboxing','Step jack','Side step','Standing knee lift','March','Cross-body knee lift'].includes(segment.name))return [2.8,4.8,6.5][level];
 return [2.8,3.8,7.5][level];
}
function energyAt(seconds){
 let active=0,work=0;
 for(const s of plan){
  const portion=Math.max(0,Math.min(s.n,seconds-(s.end-s.n)));
  active+=portion*(met(s)-1);
  if(s.kind==='work')work+=portion;
 }
 const kg=kilograms();
 return {work,active:active*kg/3600,gross:(active+seconds)*kg/3600};
}
function kcal(value){
 if(!value)return '0 kcal';
 if(value<.05)return '<0.1 kcal';
 return '≈ '+value.toFixed(1)+' kcal';
}
let lastEnergy='';
function updateEnergy(force=false){
 const finished=state==='done',kg=kilograms(),sec=Math.min(total,elapsed/1000);
 const key=[state,Math.floor(sec),total,kg,effort].join('/');
 if(!force&&key===lastEnergy)return;
 lastEnergy=key;
 const burned=energyAt(sec),end=energyAt(total);
 $('nowLabel').textContent=finished?'Active calories':'Burned so far';
 $('finishLabel').textContent=finished?'Total incl. rest':'Projected finish';
 $('burned').textContent=kg?kcal(burned.active):'—';
 $('forecast').textContent=kg?kcal(finished?burned.gross:end.active):'—';
 $('addWeight').hidden=!!kg||largeBox===$('session');
 $('energyHint').textContent=!kg?'Weight is optional.':finished?'Estimated kcal. Total includes resting energy for the elapsed workout.':'Estimated active kcal above rest';
 $('recap').hidden=!finished;
 if(finished){
  $('summaryTitle').textContent=early?'Workout ended early':'Workout complete';
  $('summaryDetails').textContent=fmt(Math.floor(sec))+' elapsed · '+fmt(Math.floor(burned.work))+' exercise · '+fmt(Math.floor(sec)-Math.floor(burned.work))+' warm-up, recovery & cool-down';
 }
 $('weightNote').textContent=(!kg&&($('mass').value||$('mass').validity.badInput))?'Enter a valid positive weight in the selected unit.':'Weight stays on this page and isn’t saved.';
 $('weightLabel').textContent=kg?'Calorie estimates on · Edit weight':'Add weight for calorie estimates';
 showFilmEnergy();
}
$('mass').oninput=$('filmEffort').onchange=()=>updateEnergy(true);
$('unit').onchange=()=>{
 const unit=$('unit').value,number=$('mass').valueAsNumber;
 if(unit!==previousUnit&&Number.isFinite(number)&&number>0)$('mass').value=String(+(number*(unit==='kg'?.45359237:1/.45359237)).toFixed(2));
 previousUnit=unit;updateEnergy(true);
};
$('clearMass').onclick=()=>{$('mass').value='';updateEnergy(true)};
let videoSession=null;
function showFilmEnergy(){
 const v=videoSession;
 $('filmEffortField').hidden=!v||!$('trackFilm').checked;
 $('vidReadout').hidden=!v||!$('trackFilm').checked;
 if(!v||!$('trackFilm').checked)return;
 const kg=kilograms(),factor=([2.5,4,6][levels.indexOf($('filmEffort').value)]-1)*kg/3600;
 const finish=v.seconds+(v.ended?0:Math.max(0,v.duration-v.node.currentTime)/(v.node.playbackRate||1));
 $('vNow').textContent=kg?kcal(v.seconds*factor):'—';
 $('vEnd').textContent=kg?kcal(finish*factor):'—';
 $('vEndLabel').textContent=v.ended?'Final active':'Projected finish';
 $('vidNote').textContent=kg?'Estimated active calories for the video only · '+fmt(Math.floor(v.seconds))+' tracked':'Add your weight under Workout to see estimates.';
}
function attachFilm(node,id){
 const v=videoSession={node,seconds:0,duration:id==='rebound'?240:120,ended:false,mark:null,pos:0};
 $('filmEffort').value=plannedLevel();$('vidOpt').hidden=false;$('trackFilm').checked=false;
 node.onloadedmetadata=()=>{if(v===videoSession&&Number.isFinite(node.duration)&&node.duration>0){v.duration=node.duration;showFilmEnergy()}};
 function sample(){
  if(v!==videoSession)return;
  const now=performance.now(),p=node.currentTime||0;
  if(v.mark!=null&&$('trackFilm').checked&&!node.seeking){
   const moved=Math.max(0,p-v.pos)/(node.playbackRate||1);
   v.seconds+=Math.min(moved,Math.max(0,(now-v.mark)/1000)+.05);
  }
  v.pos=p;v.mark=!node.paused&&!node.seeking&&!node.ended?now:null;
  showFilmEnergy();filmWords(node,id);
 }
 node.ontimeupdate=sample;node.onpause=sample;
 // Video frame time keeps even the short spoken counts in step with playback.
 let videoFrame=null;
 function frame(_time,metadata){
  videoFrame=null;
  if(v!==videoSession||node.ended||node.paused)return;
  filmWords(node,id,metadata.mediaTime);
  if(captionsOn)videoFrame=node.requestVideoFrameCallback(frame);
 }
 function watch(){
  if(id==='rebound'&&captionsOn&&videoFrame===null&&node.requestVideoFrameCallback)
   videoFrame=node.requestVideoFrameCallback(frame);
 }
 v.watch=watch;
 node.onplaying=()=>{sample();watch()};
 node.onseeking=()=>{v.mark=null};node.onseeked=sample;
 node.onwaiting=()=>{sample();v.mark=null};
 node.onended=()=>{v.ended=true;sample();v.mark=null};
 $('trackFilm').onchange=()=>{v.mark=null;sample()};
 showFilmEnergy();
}

const custom='Custom Workout';
let draft=[],applied=[],favorites=[],challenge={28:0,90:0};
const storageKey='hr.wellness.programs.v7';
const validRow=r=>r&&[0,1].includes(r.surface)&&groups[r.surface].includes(r.name)&&Number.isInteger(r.work)&&r.work>=1&&r.work<=600&&Number.isInteger(r.rest)&&r.rest>=0&&r.rest<=300;
try{
 const saved=JSON.parse(localStorage.getItem(storageKey)||'{}');
 if(Array.isArray(saved.favorites))favorites=saved.favorites.filter(f=>typeof f?.name==='string'&&Array.isArray(f.rows)&&f.rows.length&&f.rows.every(validRow));
 for(const n of [28,90])if(Number.isInteger(saved.days?.[n])&&saved.days[n]>=0&&saved.days[n]<=n)challenge[n]=saved.days[n];
}catch{}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify({favorites,days:challenge}));return true}
 catch{return false}
}
// Favorites are snapshots. Editing or previewing a workout never mutates a saved row.
let appliedOptions=null,quickTime=['15','00'],draftSource=null,liveFavorite=null;
let editors=[],editBackup=null;
const bpmFor=r=>Number.isInteger(r.bpm)&&r.bpm>=70&&r.bpm<=160?r.bpm:profile[levelOf(r)].bpm;
const copyRows=rows=>rows.map(r=>({...r,level:levelOf(r),bpm:bpmFor(r)}));
const normalize=f=>({name:f.name||'',rounds:Number.isInteger(f.rounds)&&f.rounds>=1&&f.rounds<=99?f.rounds:1,edges:f.edges!==false,sound:f.sound||'inherit'});
function customSeconds(rows,opts){return durationOf(rows)*opts.rounds+(opts.edges?120:0)}
function refreshFavorites(pos=0){
 const picker=$('quickFav');
 $('favBox').hidden=$('quickBox').hidden=!favorites.length;
 $('favorites').replaceChildren();picker.replaceChildren();
 picker.add(new Option('Choose a saved workout…',''));
 favorites.forEach((f,i)=>{
  const text=f.name+' · '+fmt(customSeconds(f.rows,normalize(f)));
  $('favorites').add(new Option(text,String(i)));picker.add(new Option(text,String(i)));
 });
 if(favorites.length)$('favorites').selectedIndex=Math.min(pos,favorites.length-1);
 else $('favorites').add(new Option('No favorites yet',''));
 $('loadFav').disabled=$('deleteFav').disabled=!favorites.length;
 paintFavorite();
}
function paintFavorite(){
 const index=isCustom()?favorites.indexOf(liveFavorite):-1;
 $('quickFav').value=index>=0?String(index):'';
 $('favStatus').textContent=index>=0?'Loaded · '+applied.length+(applied.length===1?' exercise · ':' exercises · ')+appliedOptions.rounds+' round'+(appliedOptions.rounds===1?'':'s'):'';
}
function refillBuild(){
 const s=$('buildSurface').selectedIndex;
 $('buildMove').replaceChildren();
 for(const name of groups[s])$('buildMove').add(new Option(name,name));
}
function setBuildLevel(){
 const p=profile[$('buildEffort').value];
 $('buildWork').value=p.work;$('buildRest').value=p.rest;$('buildBpm').value=p.bpm;
 showTempo();
}
function showTempo(){
 $('buildTempo').textContent='Set your own timing and beat, or use the effort preset.';
}
function draftOptions(){
 return {rounds:$('rounds').valueAsNumber,edges:$('edges').checked,name:$('favName').value.trim(),sound:$('builderSound').value};
}
function setOptions(opts){
 $('rounds').value=opts.rounds;$('edges').checked=opts.edges;$('favName').value=opts.name;
 $('builderSound').value=opts.sound;if(!$('builderSound').value)$('builderSound').value='inherit';
}
function info(){
 const opt=draftOptions(),rows=workingRows(),sum=customSeconds(rows,opt);
 const valid=Number.isInteger(opt.rounds)&&opt.rounds>=1&&opt.rounds<=99;
 const validRows=rows.every(completeRow);
 const bad=!valid||!rows.length||!validRows||sum>5999;
 $('listInfo').textContent=!rows.length?'Add a movement to begin.':!valid?'Choose 1 to 99 whole rounds.':!validRows?'Use whole seconds, 1–600 for work, 0–300 for recovery and 70–160 BPM.':sum>5999?'Reduce rounds or exercise times to fit 99:59.':
 fmt(sum)+' total · '+fmt(durationOf(rows))+' × '+opt.rounds+(opt.rounds===1?' round':' rounds')+(opt.edges?' + 02:00 warm-up and cool-down':'');
 $('commitRows').disabled=bad;
 $('saveFav').disabled=$('saveCopy').disabled=$('applyList').disabled=bad||!!editBackup;
 $('editAll').disabled=!rows.length;
 return !bad;
}
const completeRow=r=>validRow(r)&&levels.includes(r.level)&&Number.isInteger(r.bpm)&&r.bpm>=70&&r.bpm<=160;
function rowText(r){
 return r.name+' · '+(r.surface?'Rebounder':'Floor')+' · '+profile[r.level].label+' · '+r.work+'s work / '+r.rest+'s recovery · '+bpmFor(r)+' BPM';
}
function field(box,title,control,i){
 const label=document.createElement('label');label.textContent=title;
 control.setAttribute('aria-label',title+' for exercise '+(i+1));label.append(control);box.append(label);return control;
}
function pickField(box,label,items,val,i){
 const el=field(box,label,document.createElement('select'),i);
 for(const [value,text] of items)el.add(new Option(text,value));
 el.value=String(val);return el;
}
function numberField(box,label,value,min,max,i){
 const el=field(box,label,document.createElement('input'),i);
 el.type='number';el.inputMode='numeric';el.min=min;el.max=max;el.step=1;el.value=value;el.oninput=info;return el;
}
function editor(li,r,i){
 const panel=document.createElement('fieldset'),title=document.createElement('legend');
 title.textContent='Exercise '+(i+1);panel.append(title);li.append(panel);
 const a=document.createElement('div'),b=document.createElement('div');a.className='w-grid';b.className='builderTiming';
 panel.append(a);panel.append(b);
 const surf=pickField(a,'Surface',[['0','Floor'],['1','Rebounder']],r.surface,i);
 const move=pickField(a,'Exercise',groups[r.surface].map(n=>[n,n]),r.name,i);
 const level=pickField(b,'Effort',levels.map(n=>[n,profile[n].label]),r.level,i);
 const work=numberField(b,'Work (sec)',r.work,1,600,i);
 const rest=numberField(b,'Recovery (sec)',r.rest,0,300,i);
 const bpm=numberField(b,'Beat (BPM)',r.bpm,70,160,i);
 const preset=document.createElement('button');preset.textContent='Use preset times';panel.append(preset);
 preset.setAttribute('aria-label','Use preset times for exercise '+(i+1));
 surf.onchange=()=>{
  const keep=move.value,items=groups[Number(surf.value)];
  move.replaceChildren();items.forEach(n=>move.add(new Option(n,n)));
  if(items.includes(keep))move.value=keep;info();
 };
 move.onchange=info;
 let before=r.level;
 level.onchange=()=>{
  const current=profile[before],next=profile[level.value];
  if(+bpm.value===current.bpm)bpm.value=next.bpm;
  if(+work.value===current.work&&+rest.value===current.rest){work.value=next.work;rest.value=next.rest}
  before=level.value;info();
 };
 preset.onclick=()=>{const p=profile[level.value];work.value=p.work;rest.value=p.rest;bpm.value=p.bpm;info()};
 editors[i]={surf,move,work,rest,bpm,level};
}
function workingRows(){
 return draft.map((r,i)=>{
  const e=editors[i];if(!e)return r;
  return {surface:Number(e.surf.value),name:e.move.value,level:e.level.value,work:e.work.valueAsNumber,
   rest:e.rest.value===''&&!e.rest.validity.badInput?0:e.rest.valueAsNumber,bpm:e.bpm.valueAsNumber};
 });
}
function editRows(which){
 if(!draft.length||editBackup)return;
 editBackup={which,opts:draftOptions()};renderDraft();
 if(which>=0){editors[which].surf.focus();editors[which].surf.scrollIntoView({block:'center'})}else go('seqTitle');
}
function renderDraft(){
 const seq=$('sequence'),editing=!!editBackup;seq.replaceChildren();editors=[];$('buildNote').textContent='';
 $('editTip').hidden=$('editTools').hidden=!editing;
 $('editAll').hidden=$('saveActions').hidden=$('composeBox').hidden=editing;
 $('favBox').hidden=editing||!favorites.length;
 $('seqTitle').textContent=editing?'Edit your sequence':'Your sequence';
 $('saveFav').textContent=draftSource?'Update favorite':'Save favorite';
 $('saveCopy').hidden=!draftSource;
 draft.forEach((r,i)=>{
  const li=document.createElement('li');seq.append(li);
  if(editing&&(editBackup.which===-1||i===editBackup.which)){editor(li,r,i);return}
  const line=document.createElement('span');
  line.textContent=(i+1)+'. '+rowText(r);li.append(line);
  if(editing)return;
  for(const [label,delta] of [['Edit',null],['Up',-1],['Down',1],['Remove',0]]){
   const button=document.createElement('button');button.textContent=label;
   button.setAttribute('aria-label',label+' '+r.name+' at position '+(i+1));
   button.disabled=i+delta<0||i+delta>=draft.length;
   button.onclick=()=>{
    if(delta===null){editRows(i);return}
    if(!delta)draft.splice(i,1);
    else [draft[i],draft[i+delta]]=[draft[i+delta],draft[i]];
    renderDraft();
   };
   li.append(button);
  }
 });
 info();
}
$('editAll').onclick=()=>editRows(-1);
$('cancelEdit').onclick=()=>{
 if(!editBackup)return;
 setOptions(editBackup.opts);editBackup=null;renderDraft();go('seqTitle');
};
$('commitRows').onclick=()=>{
 if(!editBackup||!info())return;
 draft=workingRows();editBackup=null;renderDraft();go('seqTitle');
 $('buildNote').textContent='Edits applied. Use this sequence now or save it to favorites.';
};
function loadDraft(rows,opts,source=null){
 draft=copyRows(rows);editBackup=null;draftSource=source;
 setOptions(normalize(opts));renderDraft();
}
function openBuilder(edit){
 if(locked())return;
 if(edit&&applied.length){
  loadDraft(applied,appliedOptions,liveFavorite);
  if(liveFavorite)$('favorites').selectedIndex=favorites.indexOf(liveFavorite);
 }
 if(!draft.length){$('buildEffort').value=effort;setBuildLevel()}
 page('builder');
 if(edit)editRows(-1);
}
$('openBuilder').onclick=()=>openBuilder(false);
$('editSequence').onclick=()=>openBuilder(true);
$('cancelBuild').onclick=$('cancelPrograms').onclick=()=>page('home');
function activate(rows,opts,source=null,focusTimer=true){
 const normal=normalize(opts),snapshot=copyRows(rows);
 if(locked()||!snapshot.length||!snapshot.every(completeRow)||customSeconds(snapshot,normal)>5999)return false;
 if(!isCustom())rememberTime();
 if(!appliedOptions)$('routine').add(new Option(custom,custom));
 applied=snapshot;appliedOptions=normal;liveFavorite=source;
 $('routine').value=custom;lastRoutine='';programDay=null;state='ready';
 adoptSound(normal.sound);
 if(focusTimer)page('home');
 build();$('outline').open=focusTimer;
 if(focusTimer)go('session');
 return true;
}
$('quickFav').onchange=()=>{
 if(locked()||$('quickFav').value===''){paintFavorite();return}
 const idx=Number($('quickFav').value),f=favorites[idx];if(!f)return;
 if(activate(f.rows,f,f,false)){
  $('favorites').selectedIndex=idx;
  $('outline').open=false;go('session');
 }else $('favStatus').textContent='Open this favorite in the builder and shorten it to 99:59 or less.';
};
$('applyList').onclick=()=>{
 if(editBackup||!info())return;
 activate(draft,draftOptions(),draftSource);
};
$('addMove').onclick=()=>{
 if(editBackup)return;
 const r={name:$('buildMove').value,surface:$('buildSurface').selectedIndex,work:readTime('buildWork'),rest:readTime('buildRest'),level:$('buildEffort').value,bpm:readTime('buildBpm')};
 if(!completeRow(r)){$('buildNote').textContent='Use whole seconds, 1–600 for work, 0–300 for recovery and 70–160 BPM.';return}
 draft.push(r);renderDraft();
};
$('buildSurface').onchange=refillBuild;
$('buildEffort').onchange=setBuildLevel;
$('rounds').oninput=$('edges').onchange=info;
$('emptyList').onclick=()=>{
 if(draft.length&&!confirm('Clear the current draft and start a new workout? Saved favorites will stay available.'))return;
 loadDraft([],{});go('favName');
};
function saveDraft(asCopy){
 if(editBackup||!info())return;
 const opts=draftOptions();
 if(!opts.name){$('buildNote').textContent='Give this workout a name to save it.';go('favName');return}
 const sameName=name=>favorites.findIndex(f=>f.name.toLowerCase()===name.toLowerCase());
 let idx=asCopy?-1:favorites.indexOf(draftSource);
 if(asCopy&&sameName(opts.name)!==-1){
  const root=opts.name.slice(0,40);let i=1;
  do{opts.name=root+' ('+(++i)+')'}while(sameName(opts.name)!==-1);
 }
 if(sameName(opts.name)>=0&&sameName(opts.name)!==idx){
  $('buildNote').textContent='A workout already has this name. Choose another name.';go('favName');return;
 }
 if(idx<0)idx=favorites.length;
 const saved={...opts,rows:copyRows(draft)};
 favorites[idx]=saved;draftSource=saved;$('favName').value=opts.name;
 const kept=persist();
 refreshFavorites(idx);renderDraft();activate(saved.rows,saved,saved,false);
 $('buildNote').textContent=kept?'Saved and loaded in Today’s workout. Return to start, or keep editing.':'Loaded for this visit. Browser storage is unavailable.';
}
$('saveFav').onclick=()=>saveDraft(false);
$('saveCopy').onclick=()=>saveDraft(true);
$('loadFav').onclick=()=>{
 const f=favorites[$('favorites').selectedIndex];if(!f)return;
 loadDraft(f.rows,f,f);editRows(-1);
};
$('deleteFav').onclick=()=>{
 const i=$('favorites').selectedIndex,removed=favorites[i];
 if(removed&&confirm('Remove the saved favorite “'+removed.name+'”?')){
  if(removed===draftSource)draftSource=null;
  if(removed===liveFavorite)liveFavorite=null;
  favorites.splice(i,1);refreshFavorites();renderDraft();$('buildNote').textContent=persist()?'Favorite removed.':'Browser storage unavailable.';
 }
};

const cycle=['Legs & glutes','Aerobic','Core & waist','Arms & back','Rebounding','Full body','Rest'];
function dayView(){
 const length=Number($('program').value),d=challenge[length],finished=d>=length;
 $('dayInfo').textContent=finished?'Program complete!':('Day '+(d+1)+' of '+length+' · '+cycle[d%7]);
 $('daysBar').max=length;$('daysBar').value=d;
 $('chooseDay').hidden=finished||cycle[d%7]==='Rest';$('chooseDay').disabled=locked();
 $('markDay').disabled=finished;$('undoDay').disabled=!d;
}
$('program').onchange=()=>{$('programNote').textContent='';dayView()};
$('openPrograms').onclick=()=>{if(!locked()){dayView();page('challenges')}};
$('chooseDay').onclick=()=>{
 if(locked())return;
 const len=Number($('program').value),d=challenge[len];
 if(d>=len||cycle[d%7]==='Rest')return;
 if(isCustom())restoreTime();
 leaveFavorite();$('routine').value=cycle[d%7];state='ready';programDay={len,day:d+1};
 $('outline').open=false;page('home');build();
};
for(const [id,delta] of [['markDay',1],['undoDay',-1]])$(id).onclick=()=>{
 const k=Number($('program').value);
 challenge[k]=Math.min(k,Math.max(0,challenge[k]+delta));
 if(programDay?.len===k){programDay=null;$('programFlag').hidden=true}
 $('programNote').textContent=persist()?'Progress saved in this browser.':'Progress will reset when the page closes.';dayView();
};

function readTime(id){
 const field=$(id);
 return field.validity.badInput?NaN:field.value.trim()===''?0:field.valueAsNumber;
}
function rememberTime(){quickTime=[$('minutes').value,$('seconds').value]}
function restoreTime(){[$('minutes').value,$('seconds').value]=quickTime}
function setOutline(rows,mixed,edge){
 const list=$('intervalList');list.replaceChildren();
 const line=txt=>{const li=document.createElement('li');li.textContent=txt;list.append(li)};
 const rounds=mixed?appliedOptions.rounds:1;
 $('outlineLabel').textContent=mixed?'Your sequence · '+rounds+(rounds===1?' round':' rounds'):'View workout order';
 $('outline').hidden=!plan.length;
 if(edge)line(fmt(edge)+' · Warm-up');
 if(mixed){
  rows.forEach(r=>line(rowText(r)));
  if(rounds>1)line('Repeat exercises for '+rounds+' rounds in total.');
 }else{
  for(let i=0;i<plan.length;i++){
   const s=plan[i];if(s.kind!=='work')continue;
   const r=plan[i+1];
   line(s.name+' · '+s.n+'s work'+(r?.kind==='recovery'?' / '+r.n+'s recovery':''));
  }
 }
 if(edge)line(fmt(edge)+' · Cool-down');
}
function build(){
 stopPreview();early=false;switching=false;
 const mixed=isCustom(),level=profile[effort],name=$('routine').value;
 $('session').classList.toggle('hasCustom',mixed);
 $('standardSetup').hidden=mixed;$('customSetup').hidden=!mixed;
 paintFavorite();
 $('programFlag').hidden=!programDay;
 if(programDay)$('programFlag').textContent='Day '+programDay.day+' of '+programDay.len;
 if(mixed){
  const n=customSeconds(applied,appliedOptions);
  $('minutes').value=pad(Math.floor(n/60));$('seconds').value=pad(n%60);
 }else rememberTime();
 const mins=readTime('minutes'),sec=readTime('seconds');
 total=mins*60+sec;plan=[];index=0;elapsed=0;last=-1;walk=0;
 const bad=!Number.isInteger(mins)||!Number.isInteger(sec)||mins<0||mins>99||sec<0||sec>59;
 $('start').disabled=bad||total===0;
 $('planTitle').textContent=mixed&&appliedOptions.name?custom+' · '+appliedOptions.name:name;
 $('start').textContent='Start workout';
 presets.forEach(b=>b.setAttribute('aria-pressed',String(!mixed&&Number(b.dataset.min)*60===total)));
 refreshMusicPlan();
 if($('start').disabled){
  total=0;$('phaseDetail').textContent='';$('phase').textContent='READY';$('movement').textContent=bad?'Check duration':'Set a duration';$('clock').textContent='00:00';
  $('instruction').textContent=bad?'Use whole minutes from 0 to 99 and seconds from 0 to 59.':'Enter minutes or seconds. A blank field counts as zero.';
  $('status').textContent='00:00 / 00:00';$('next').textContent='';$('remaining').textContent='';$('progress').value=0;
  $('planStats').textContent='00:00';$('outline').hidden=true;updateEnergy(true);paintCaptions();motion();return;
 }
 const rows=mixed?applied:routines[name].map(move=>({name:move,surface:Number(name==='Rebounding'),work:level.work,rest:level.rest,level:effort}));
 if(lastRoutine!==name){lastRoutine=name;listSurface(rows[0].surface,rows[0].name)}
 const same=rows.every(r=>r.work===rows[0].work&&r.rest===rows[0].rest&&r.level===rows[0].level);
 const split=same?profile[rows[0].level].label+' · '+rows[0].work+'s work / '+rows[0].rest+'s recovery':'Effort and timing vary by exercise';
 $('planStats').textContent=fmt(total)+' · '+split;
 if(mixed){
  $('customDuration').textContent=fmt(total)+' total · '+appliedOptions.rounds+(appliedOptions.rounds===1?' round':' rounds');
  $('customTiming').textContent=split+'. See your sequence below.';
 }
 let end=0,round=0,mat=!!rows[0].surface;
 function add(kind,name,cue,n,level='light',bpm=profile[level].bpm){
  if(!n)return;
  end+=n;plan.push({kind,name,cue,n,end,mat,level,bpm});
 }
 const edge=mixed?(appliedOptions.edges?60:0):Math.min(120,Math.floor(total/5));
 add('warm-up','Warm-up',mat?'Start with a gentle bounce, feet on the mat.':'Walk in place at an easy pace.',edge);
 let left=total-2*edge;
 while(left>0){
  const row=rows[round++%rows.length],span=Math.min(left,row.work+row.rest);
  const active=mixed?row.work:Math.max(1,Math.round(span*row.work/60));
  mat=!!row.surface;add('work',row.name,cues[row.name],active,row.level,row.bpm);
  add('recovery','Recovery',mat?'Slow to an easy bounce on the mat.':'Ease your pace and breathe naturally.',span-active);
  left-=span;
 }
 add('cool-down','Cool-down',mat?'Slow your bounce gradually.':'Slow your steps and relax your shoulders.',edge);
 setOutline(rows,mixed,edge);update();motion();updateEnergy(true);
}

function update(){
 const finished=state==='done',s=plan[index],next=plan[index+1],seconds=Math.floor(elapsed/1000);
 const key=state+'-'+index;
 if(key!==last){
  if(last===-1||String(last).split('-').pop()!==String(index))walk=0;
  paint();
  $('phase').textContent=state==='ready'?'READY':finished?'FINISHED':state==='paused'?'PAUSED':s.kind.toUpperCase();
  $('phaseDetail').textContent=!finished&&!switching&&s.kind==='work'?' · '+profile[s.level].label.toUpperCase():'';
  $('movement').textContent=finished?(early?'Workout ended':'Workout complete'):switching?(s.mat?'Switch to rebounder':'Switch to floor'):s.name;
  $('instruction').textContent=finished?'Well done. Take a moment to rest.':switching?'Get into position, then press Resume.':s.cue;
  $('next').textContent=finished?'':next?'Up next · '+(s.mat!==next.mat?(next.mat?'Rebounder · ':'Floor · '):'')+next.name+' · '+fmt(next.n):'Final interval';
  $('previewNote').textContent=state==='running'?'Pause your workout to play a demo.':'';
  if(state==='running')speak(s.name+'. '+s.cue);
  if(finished)speak(early?'Workout ended. Well done.':'Workout complete. Well done.');
  last=key;
 }
 $('clock').textContent=fmt(finished?0:s.end-seconds);
 $('remaining').textContent=early?'Ended early':fmt(total-seconds)+' left';
 $('status').textContent=fmt(seconds)+' / '+fmt(total)+(state==='paused'?' · Paused':'');
 $('progress').value=elapsed/(total*1000);scripture();updateEnergy();soundPhase();paintCaptions();
}
function lock(on){
 $('preview').disabled=on;$('end').disabled=!on;dayView();
 presets.forEach(b=>b.disabled=on);settings.forEach(e=>e.disabled=on);
 $('start').disabled=on;$('start').hidden=on;$('pause').disabled=!on;
 $('end').hidden=$('pause').hidden=!on;
 $('pause').textContent='Pause';
 if(state==='done')$('start').textContent='Start again';
}
function finish(endedEarly){
 clearInterval(timer);stopPreview();early=endedEarly;switching=false;state='done';
 pauseAudio(true);lock(false);motion();update();updateEnergy(true);
}
function tick(){
 if(state!=='running')return;
 elapsed=Math.min(total*1000,performance.now()-origin);
 while(index<plan.length-1&&elapsed>=plan[index].end*1000){
  const old=plan[index++];if(old.mat!==plan[index].mat){
   elapsed=old.end*1000;clearInterval(timer);state='paused';switching=true;
   $('pause').textContent='Resume';$('preview').disabled=false;pauseAudio(false);
   motion();update();speak(plan[index].mat?'Switch to the rebounder. Resume when ready.':'Switch to the floor. Resume when ready.');return;
  }
 }
 if(elapsed>=total*1000){finish(false);return}
 update();
}
function run(){
 switching=false;pauseVideo();stopPreview();
 state='running';origin=performance.now()-elapsed;lock(true);tick();
 if(state!=='running')return;
 playAudio();motion();timer=setInterval(tick,100);
}
$('start').onclick=()=>{
 if(locked())return;
 if(audioNode()?.paused)audioNode().currentTime=0;
 state='ready';build();
 if(!plan.length)return;
 $('outline').open=false;run();go('session');
};
$('pause').onclick=()=>{
 if(state==='paused'){run();return}
 if(state!=='running')return;
 tick();if(state!=='running')return;
 clearInterval(timer);state='paused';pauseAudio(false);$('preview').disabled=false;
 synth?.cancel();$('pause').textContent='Resume';update();motion();
};
$('end').onclick=()=>{
 if(state==='running')tick();
 if(locked())finish(true);
};
$('reset').onclick=()=>{clearInterval(timer);synth?.cancel();pauseAudio(true);state='ready';lock(false);build()};
$('routine').onchange=()=>{
 if(!isCustom()&&lastRoutine===custom)restoreTime();
 programDay=null;state='ready';$('outline').open=isCustom();
 if(isCustom())adoptSound(appliedOptions.sound);else leaveFavorite();build();
};
for(const id of ['minutes','seconds']){
 $(id).oninput=()=>{state='ready';build()};
 $(id).onblur=()=>{
  const n=readTime(id);if(Number.isInteger(n)&&n>=0&&n<=(id==='seconds'?59:99))$(id).value=pad(n);
 };
}

const player=$('musicPlayer'), track=$('track'), collection=$('collection');
const paths=$('mediaPaths').dataset;
const youtubeChoices=group=>group.ids.map((id,i)=>({id,title:group.name+' '+(i+1),type:'youtube'}));
const catalog={
 praise:[
  {id:'rebound',title:'Rejoice & Rebound',type:'video',info:'Rebounder · 4:00',captions:true},
  {id:'joy',title:'Move with Joy',type:'video',info:'Floor · 2:00'},
  {id:'walk',title:'Strength for Today',type:'video',info:'Floor · 2:00'}
 ],
 pace:[
  {id:'light',title:'Light walk',bpm:90},
  {id:'medium',title:'Moderate walk',bpm:110},
  {id:'fast',title:'Fast walk',bpm:130},
  {id:'run',title:'Running',bpm:160}
 ],
 originals:[
  {id:'original',title:'Strength for Today',bpm:112},
  {id:'rejoice',title:'Rejoice & Rebound',bpm:112}
 ],
 christian:youtubeChoices(tracks[0]),
 dance:youtubeChoices(tracks[1])
};

// A local track can be queued before starting, or loaded for an immediate preview.
let media=null,loaded=null,mode='auto',beatFrame=null,previousBeat=-1,match=true;
const selected=()=>catalog[collection.value][track.selectedIndex];
const audioNode=()=>media?.tagName==='AUDIO'?media:null;
const paceNow=()=>locked()?(plan[index]?.bpm||90):plannedBpm();
const localAudio=[...catalog.pace,...catalog.originals];
const byTrack=id=>localAudio.find(x=>x.id===id);
const plannedBpm=()=>isCustom()&&applied.length?bpmFor(applied[0]):profile[effort].bpm;
const nearestBeat=bpm=>catalog.pace.slice(0,3).reduce((a,b)=>Math.abs(b.bpm-bpm)<Math.abs(a.bpm-bpm)?b:a);
const multiEffort=()=>isCustom()&&applied.some(r=>bpmFor(r)!==plannedBpm());
const soundtrackKey='hr.wellness.favoriteSound.v9';
const soundOptions=[['auto','Match each exercise'],['mix','Studio mix · both tracks'],['original','Strength for Today'],['rejoice','Rejoice & Rebound'],['silent','No music']];
const validSound=item=>soundOptions.some(([key])=>key===item);
let queued=null,sharedChoice='auto',followingGroup=false;
function initMusicOptions(){
 try{const pref=localStorage.getItem(soundtrackKey);if(validSound(pref))sharedChoice=pref}catch{}
 $('builderSound').add(new Option('Follow favorites','inherit'));
 for(const [key,label] of soundOptions){
  $('groupSound').add(new Option(label,key));$('builderSound').add(new Option(label,key));
 }
 $('groupSound').value=sharedChoice;
}
function showSound(){
 const s=$('sound');
 s.replaceChildren();
 const pace=multiEffort()?'by exercise':plannedBpm()+' BPM';
 for(const [key,label] of soundOptions)s.add(new Option(key==='auto'?'Match effort · '+pace:label,key));
 if(mode==='chosen'&&loaded)s.add(new Option(loaded.title+(loaded.bpm&&match?' · matched':''),'chosen'));
 if(mode==='queued'&&queued)s.add(new Option(queued.title+(match?' · matched':''),'queued'));
 s.add(new Option('More music & videos…','choose'));s.value=mode;
 const video=mode==='chosen'&&loaded?.type;
 $('musicPlan').textContent=video?'Video selected. Press Play under Workout Music.':
  mode==='silent'?'Music off. The visual beat still follows your pace.':
  (followingGroup?'Favorites · ':'')+'Starts with workout'+(match?' · '+(multiEffort()?'follows each exercise':plannedBpm()+' BPM during work'):' · original tempo');
}
function setSound(choice,follow=false){
 followingGroup=follow;
 unload();queued=null;mode=validSound(choice)?choice:'auto';match=mode!=='silent';
 const item=mode==='mix'?catalog.originals[0]:byTrack(mode);
 if(mode!=='silent'){
  collection.value=item?'originals':'pace';
  refresh(item?.id||nearestBeat(plannedBpm()).id);$('syncBeat').checked=true;
 }
 showSound();if(state==='running'&&mode!=='silent')playAudio();
}
function adoptSound(value){
 const shared=!validSound(value);
 setSound(shared?sharedChoice:value,shared);
}
function leaveFavorite(){
 if(followingGroup){followingGroup=false;showSound()}
}
function queueTrack(){
 const item=selected();
 if(!item?.bpm||locked())return;
 const sync=$('syncBeat').checked;
 if(loaded?.id===item.id&&mode==='chosen')return;
 if(media&&!media.paused)return;
 unload();queued=item;match=sync;mode='queued';followingGroup=false;
 $('stopMusic').disabled=false;
 showSound();$('mediaNote').textContent='Ready for Start workout. Load selected to preview.';
}
function ensureSound(){
 if(media)return;
 if(mode==='queued'&&queued){$('syncBeat').checked=match;loadItem(queued,false);return}
 const item=mode==='mix'?catalog.originals[0]:byTrack(mode);
 if(item)loadItem(item,true,mode);
}
function nextMix(node){
 if(node!==media||mode!=='mix'||state==='done')return;
 const next=catalog.originals[loaded.id==='original'?1:0];
 loaded=next;node.src=paths[next.id];node.setAttribute('aria-label',next.title);
 node.currentTime=0;node.playbackRate=paceNow()/next.bpm;
 if(collection.value==='originals'){track.value=next.id;previewChoice()}
 soundPhase();
 if(state!=='paused')playAudio();
}

function refreshMusicPlan(){
 if(mode==='auto'){
  const p=nearestBeat(plannedBpm());
  if(loaded&&loaded.id!==p.id&&!locked()){unload();}
  if(!$('music').open||collection.value==='pace'){collection.value='pace';refresh(p.id)}
  match=true;
 }
 if(videoSession&&!$('trackFilm').checked)$('filmEffort').value=plannedLevel();
 showSound();soundPhase();
}
function pauseVideo(){if(media?.tagName==='VIDEO')media.pause()}
function clearBeat(){
 cancelAnimationFrame(beatFrame);beatFrame=null;previousBeat=-1;
 $('beatDots').removeAttribute('data-index');
}
function pulseBeat(a,bpm){
 if(a===media&&state==='running')beatWords();
 if(media!==a||a.paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const count=Math.floor(a.currentTime*bpm/60)%4;
 if(count!==previousBeat){$('beatDots').dataset.index=String(count);previousBeat=count}
 beatFrame=requestAnimationFrame(()=>pulseBeat(a,bpm));
}
function soundPhase(){
 const a=audioNode();
 $('playing').hidden=!a||!locked();
 if(!a||!loaded)return;
 const bpm=match?paceNow():loaded.bpm,ratio=bpm/loaded.bpm;
 if(Math.abs(a.playbackRate-ratio)>.0001)a.playbackRate=ratio;
 const label=bpm+' BPM'+(match?' · Matched':' · Original');
 $('beatLabel').textContent=loaded.title+' · '+label;
 $('soundStatus').textContent=label;
 $('muteBeat').textContent=a.muted?'Unmute':'Mute';
}
function advancePose(n,now){
 const a=audioNode(),demoSpeed=Number($('demoRate').value);
 const natural=n?rate(n):.76;
 if(a&&!a.paused&&match&&loaded?.bpm){
  // Use the media playhead to avoid drift. One repetition may span several beats.
  const stride=natural>.64?2:natural>.36?4:8;
  walk=(a.currentTime*loaded.bpm/60)*demoSpeed/stride;
 }else if(prev!=null){
  const multiplier=plan[index]?.kind==='work'?paceNow()/110:1;
  walk+=Math.min(100,now-prev)/1000*natural*multiplier*demoSpeed;
 }
}
function pauseAudio(rewind){
 $('retryPlay').hidden=true;
 const a=audioNode();if(!a)return;
 a.pause();if(rewind)a.currentTime=0;
}
function playAudio(){
 ensureSound();
 if(mode==='auto'&&!audioNode()){
  const item=nearestBeat(plannedBpm());
  loadItem(item,true);
 }
 const a=audioNode();if(!a)return;
 soundPhase();
 function blocked(){
  if(media===a&&state==='running'){$('retryPlay').hidden=false;$('mediaNote').textContent='Press Play music by the timer to enable audio.'}
 }
 $('retryPlay').hidden=true;try{a.play()?.catch(blocked)}catch{blocked()}
}
function unload(){
 $('filmCaptions').hidden=$('retryPlay').hidden=true;
 if(largeBox===$('theater'))exitLarge();
 videoSession=null;clearBeat();
 const old=media;media=loaded=null;
 if(old&&old.tagName!=='IFRAME'){
  old.onplay=old.onpause=old.onended=old.onvolumechange=old.onerror=null;
  old.pause();old.removeAttribute('src');old.load();
 }
 player.replaceChildren();
 for(const id of ['theater','filmBar','vidOpt','vidReadout','beatBar','mixControl','playing'])$(id).hidden=true;
 $('trackFilm').checked=false;$('stopMusic').disabled=true;$('loadMusic').disabled=false;
 $('mediaNote').textContent='';
}
function stop(){
 followingGroup=false;queued=null;unload();mode='silent';showSound();$('mediaNote').textContent='Music off.';
}
function previewChoice(){
 const item=selected(),link=$('external');
 const published=(window.herbalRancherVideos||[]).find(v=>item.type==='video'&&v.title===item.title);
 const yt=item.type==='youtube'?item.id:published?.id;
 link.hidden=!yt||!/^[A-Za-z0-9_-]{11}$/.test(yt);
 if(!link.hidden)link.href='https://www.youtube.com/watch?v='+yt;
 else link.removeAttribute('href');
 $('syncControl').hidden=!item.bpm;
 $('loadMusic').disabled=loaded?.id===item.id;
 $('musicStatus').textContent=item.type==='video'?'Follow along at the video’s own pace. Playing it pauses the timer.':
  item.type==='youtube'?'Use the YouTube player for playback. The timer and the mix run independently.':
  $('syncBeat').checked?'The beat follows each effort and eases to 90 BPM between exercises.':'Keep the original '+item.bpm+' BPM. Audio starts and pauses with the timer.';
}
function refresh(preferred){
 const group=collection.value;
 $('selectionLabel').textContent=({praise:'Video',pace:'Beat',originals:'Instrumental',dance:'Mix',christian:'Mix'})[group];
 track.replaceChildren();
 for(const item of catalog[group]){
  const detail=item.info||(item.bpm?item.bpm+' BPM':'');
  track.add(new Option(item.title+(detail?' · '+detail:''),item.id));
 }
 if(catalog[group].some(item=>item.id===preferred))track.value=preferred;
 $('syncBeat').checked=selected().id===loaded?.id?match:selected().id!=='run';
 previewChoice();
}
function loadItem(item,automatic=false,source=null){
 const sync=automatic||$('syncBeat').checked;
 unload();mode=source||(automatic?'auto':'chosen');loaded=item;match=!!item.bpm&&sync;
 const type=item.type||'audio',node=document.createElement(type==='youtube'?'iframe':type);
 media=node;
 node.setAttribute('aria-label',item.title);
 $('theater').hidden=false;
 if(item.type){$('filmBar').hidden=false;$('filmName').textContent=item.title}
 if(type==='youtube'){
  node.src='https://www.youtube-nocookie.com/embed/'+item.id;
  node.title=item.title;node.referrerPolicy='strict-origin-when-cross-origin';
  node.allow='encrypted-media; picture-in-picture; fullscreen';node.allowFullscreen=true;
  $('mediaNote').textContent='If the mix won’t play here, open it on YouTube.';
 }else{
  node.controls=true;node.preload='metadata';node.src=paths[item.id];
  node.onerror=()=>{if(media===node){
   $('mediaNote').textContent='This file could not load. Check the Studio media and try again.';
   $('loadMusic').disabled=false;
  }};
  if(type==='video'){
   attachFilm(node,item.id);filmWords(node,item.id);node.playsInline=true;node.poster=paths['poster'+item.id];
   if(item.captions){
    const cc=document.createElement('track');cc.kind='captions';cc.srclang='en';cc.label='English';cc.src=paths.captions;node.append(cc);
   }
   node.onplay=()=>{
    if(media!==node)return;
    if(videoSession?.ended){videoSession.ended=false;videoSession.seconds=0;videoSession.mark=null;showFilmEnergy()}
    if(state==='running')$('pause').onclick();
    stopPreview();synth?.cancel();
   };
   $('mediaNote').textContent=item.captions?'English coaching, spoken Scripture and optional captions.':'Instrumental with on-screen coaching and Scripture.';
  }else{
   node.loop=mode!=='mix';node.volume=Number($('musicVolume').value)/100;node.preservesPitch=true;
   $('mixControl').hidden=false;$('beatBar').hidden=false;
   node.onvolumechange=()=>{
    if(media!==node)return;
    const level=Math.round(node.volume*100);$('musicLevel').textContent=level+'%';$('musicVolume').value=level;
   };
   node.onplay=()=>{$('retryPlay').hidden=true;clearBeat();pulseBeat(node,loaded.bpm)};
   node.onpause=clearBeat;node.onended=()=>{clearBeat();if(node===media&&mode==='mix')nextMix(node)};
   $('mediaNote').textContent='Press Play to listen now, or start your workout.';
  }
 }
 player.append(node);
 $('stopMusic').disabled=false;previewChoice();showSound();soundPhase();
}
$('sound').onchange=()=>{
 const choice=$('sound').value;
 if(choice==='choose'){$('sound').value=mode;openPanel('music');return}
 if(validSound(choice))setSound(choice);
};
$('groupSound').onchange=()=>{
 sharedChoice=$('groupSound').value;
 let saved=false;
 try{localStorage.setItem(soundtrackKey,sharedChoice);saved=true}catch{}
 $('groupNote').textContent=(saved?'Saved in this browser. ':'For this visit only. ')+'Applies to all workouts set to Follow favorites.';
 if(isCustom()&&followingGroup)setSound(sharedChoice,true);
};
$('retryPlay').onclick=()=>{if(state==='running')playAudio()};

$('syncBeat').onchange=()=>{
 const item=selected();
 if(item.bpm&&item.id===loaded?.id){
  followingGroup=false;
  match=$('syncBeat').checked;mode='chosen';media.loop=true;showSound();soundPhase();
 }else if(item.bpm)queueTrack();
 previewChoice();
};
$('muteBeat').onclick=()=>{if(audioNode()){media.muted=!media.muted;soundPhase()}};
$('musicVolume').oninput=()=>{
 const n=Number($('musicVolume').value);$('musicLevel').textContent=n+'%';
 if(audioNode())media.volume=n/100;
};
collection.onchange=()=>{refresh();queueTrack()};
track.onchange=()=>{$('syncBeat').checked=selected().id===loaded?.id?match:selected().id!=='run';previewChoice();queueTrack()};
$('loadMusic').onclick=()=>{
 const item=selected();followingGroup=false;loadItem(item);
 if(item.bpm&&state==='running')playAudio();
 if(item.type)$('theater').scrollIntoView({block:'nearest'});
};
$('stopMusic').onclick=stop;
function initialSelection(){
 const id=new URLSearchParams(location.search).get('track');
 const key=Object.keys(catalog).find(k=>catalog[k].some(t=>t.id===id));
 collection.value=key||'pace';refresh(id||'medium');
 if(key){loadItem(selected());openPanel('music')}
 else if(location.hash==='#videos'){collection.value='praise';refresh();openPanel('music')}
 else if(['#library','#music'].includes(location.hash))openPanel(location.hash.slice(1));
}

let largeBox=null,returnButton=null;
function setLarge(box,button){
 largeBox=box;returnButton=button;$('addWeight').hidden=true;
 box.classList.add('is-large');document.documentElement.classList.add('studio-wide');
 button.textContent='Exit';button.setAttribute('aria-label','Exit large view');
 button.title='Exit large view';button.focus();
}
function cleanLarge(){
 if(!largeBox)return;
 const b=returnButton;
 if(b===$('stageLarge')){b.innerHTML=expandIcon;b.setAttribute('aria-label','Enlarge workout');b.title='Enlarge workout'}
 else {b.textContent='Full screen';b.setAttribute('aria-label','Full screen');b.title='Full screen'}
 largeBox.classList.remove('is-large');document.documentElement.classList.remove('studio-wide');
 largeBox=null;returnButton=null;$('addWeight').hidden=!!kilograms();b.focus({preventScroll:true});
}
function exitLarge(){
 if(!largeBox)return;
 if(document.fullscreenElement===largeBox)document.exitFullscreen()?.catch(()=>{});
 cleanLarge();
}
function enlarge(box,button){
 if(largeBox){exitLarge();return}
 setLarge(box,button);
 // On browsers that decline fullscreen the same controls remain in a viewport-sized panel.
 try{box.requestFullscreen?.()?.catch(()=>{})}catch{}
}
$('addWeight').onclick=()=>{
 $('energySetup').open=true;go('mass');
};
const expandIcon=$('stageLarge').innerHTML;
$('stageLarge').onclick=()=>enlarge($('session'),$('stageLarge'));
$('filmLarge').onclick=()=>enlarge($('theater'),$('filmLarge'));
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)cleanLarge()});
document.addEventListener('keydown',e=>{
 if(!largeBox)return;
 if(e.key==='Escape'){exitLarge();return}
 if(e.key==='Tab'){
  const items=[...largeBox.querySelectorAll('button,select,input,video,iframe,summary')].filter(el=>!el.disabled&&el.getClientRects().length);
  if(!items.length)return;
  if(e.shiftKey&&document.activeElement===items[0]){items.at(-1).focus();e.preventDefault()}
  else if(!e.shiftKey&&document.activeElement===items.at(-1)){items[0].focus();e.preventDefault()}
 }
});
function nav(id){
 for(const key of ['goWorkout','goMusic','goLibrary']){
  if(key===id)$(key).setAttribute('aria-current','location');else $(key).removeAttribute('aria-current');
 }
}
function openPanel(id){
 const lib=id==='library';
 if(lib){
  const item=plan.slice(index).find(s=>s.kind==='work');
  if(item)listSurface(Number(item.mat),item.name);
 }
 $(id).open=true;nav(lib?'goLibrary':'goMusic');
 $(id).scrollIntoView({block:'start'});
}
$('goWorkout').onclick=()=>{nav('goWorkout');page('home')};
$('goLibrary').onclick=()=>openPanel('library');
$('goMusic').onclick=()=>openPanel('music');
$('library').ontoggle=()=>{
 if(!$('library').open)stopPreview();
 nav($('library').open?'goLibrary':'goWorkout');
};
$('music').ontoggle=()=>{if(!$('music').open)pauseVideo();nav($('music').open?'goMusic':'goWorkout')};
$('return').onclick=()=>{stopPreview();page('home');nav('goWorkout')};
$('backToTimer').onclick=()=>{page('home');nav('goWorkout')};

// Caption content is the coach's actual text. The changing count is visual only.
let captionToken=0,spokenWords=[],lastBeatKey='',lastCue='',captionsOn=true;
const ccPreference='hr.wellness.captions.v9';
try{captionsOn=localStorage.getItem(ccPreference)!=='off'}catch{}
function captionSpeech(msg){
 captionToken++;lastCue=msg;
 const host=$('cueSentence');
 host.replaceChildren();spokenWords=[];
 for(const part of msg.matchAll(/\S+\s*/g)){
  const word=document.createElement('span');word.textContent=part[0];host.append(word);
  spokenWords.push({el:word,from:part.index,to:part.index+part[0].length});
 }
}
function markSpoken(at){
 if(!captionsOn||state==='paused'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(const w of spokenWords)w.el.classList.toggle('spoken',at>=w.from&&at<w.to);
}
function releaseSpoken(){for(const w of spokenWords)w.el.classList.remove('spoken')}
function beatWords(){
 if(!captionsOn||state!=='running'||!plan[index])return;
 const seg=plan[index],a=audioNode();
 const fromAudio=a&&!a.paused&&!a.ended&&Number.isFinite(a.currentTime)&&loaded?.bpm;
 const seconds=Math.max(0,elapsed/1000-(seg.end-seg.n));
 const beat=fromAudio?a.currentTime*loaded.bpm/60:seconds*seg.bpm/60;
 const pos=Math.floor(beat)%4,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pattern=seg.kind!=='work'?(seg.mat?'Easy|2|Easy|4':'Left|Right|Left|Right'):
  ['March','Rebounder march','Heel dig'].includes(seg.name)?'Left|Right|Left|Right':
  ['Squat','Wall push-up','Calf raise'].includes(seg.name)?'1|2|3|4':
  ['Side step','Step jack','Cross-body knee lift','Standing knee lift'].includes(seg.name)?'Left|2|Right|4':'1|2|3|4';
 const key=pattern+'/'+(still?'-':pos);
 if(lastBeatKey===key)return;
 lastBeatKey=key;
 pattern.split('|').forEach((word,i)=>{
  const cell=$('word'+i);
  if(cell.textContent!==word)cell.textContent=word;
  cell.classList.toggle('on',!still&&i===pos);
 });
}
function paintCaptions(){
 const visible=captionsOn&&state!=='ready'&&plan.length>0;
 $('captionRail').hidden=!visible;$('cueBeats').hidden=state!=='running';
 $('instruction').hidden=!!visible&&state==='running';
 $('movement').setAttribute('aria-live',visible?'off':'polite');
 if(!visible){lastBeatKey='';return}
 if(state==='paused'&&!switching&&lastCue!=='Workout paused.')captionSpeech('Workout paused.');
 if(state==='running')beatWords();
}
const filmCues=[[0.027, 1.627, "Warm-up"], [2.679, 5.042, "Keep both feet on the mat."], [6.964, 10.692, "This is the day which the Lord hath made."], [11.25, 14.341, "We will rejoice and be glad in it."], [17.17, 18.77, "Easy march"], [19.821, 22.003, "Lift one foot at a time."], [23.571, 24.087, "Left"], [24.107, 24.623, "Right"], [24.643, 25.159, "Left"], [25.179, 26.779, "Right"], [27.321, 29.321, "Keep your steps small."], [34.312, 35.912, "Heel taps"], [36.964, 38.873, "Tap one heel forward."], [44.464, 46.646, "Come back to the center."], [48.75, 50.35, "One more!"], [51.455, 53.055, "Side steps"], [54.107, 56.471, "Step to one side and back."], [61.607, 63.88, "Stay close to the center."], [64.821, 66.421, "You got this!"], [68.598, 70.19800000000001, "Gentle bounce"], [71.25, 73.523, "Let your shoulders relax."], [75.536, 79.99, "Let every thing that hath breath praise the Lord."], [80.357, 82.084, "Praise ye the Lord."], [85.741, 87.34100000000001, "March in place"], [88.393, 89.993, "March with me."], [92.143, 92.65899999999999, "Left"], [92.679, 93.194, "Right"], [93.214, 93.72999999999999, "Left"], [93.75, 95.35, "Right"], [95.893, 97.493, "Youve got this!"], [102.884, 104.48400000000001, "Heel taps"], [105.536, 107.136, "Alternate heels."], [113.036, 115.854, "Keep a soft bend in your knees."], [117.321, 118.92099999999999, "One more!"], [120.027, 121.627, "Gentle bounce"], [122.679, 125.133, "Let the mat rise under you."], [126.964, 132.237, "I can do all things through Christ which strengtheneth me."], [137.17000000000002, 138.77, "Side steps"], [139.821, 141.64, "Step out and return."], [147.321, 149.412, "Small steps are enough."], [150.536, 152.136, "You got this!"], [154.312, 155.912, "March in place"], [156.964, 158.564, "Find your rhythm."], [160.714, 161.23, "Left"], [161.25, 161.766, "Right"], [161.786, 162.301, "Left"], [162.321, 163.921, "Right"], [164.464, 166.064, "Keep breathing."], [171.45499999999998, 173.055, "Heel taps"], [174.107, 175.707, "Tap and return."], [181.607, 183.334, "One heel at a time."], [185.893, 187.493, "One more!"], [188.598, 190.198, "Easy march"], [191.25, 192.85, "Ease your pace."], [198.75, 200.35, "Relax your arms."], [205.74099999999999, 207.341, "Slow bounce"], [208.393, 210.666, "Make your bounce smaller."], [212.679, 216.679, "O give thanks unto the Lord, for he is good."], [222.88400000000001, 224.484, "Cool-down"], [225.536, 227.136, "Slow to a stop."], [233.036, 235.308, "Take a moment to breathe."]];
function filmWords(node,id,frameTime){
 if(!node)return;
 const show=id==='rebound';
 $('filmCaptions').hidden=!show;
 $('filmText').hidden=!captionsOn;
 if(!show||!captionsOn)return;
 const time=frameTime??(node.currentTime||0);
 const cue=filmCues.find(parts=>parts[0]<=time&&parts[1]>time);
 const line=cue?cue[2]:node.ended?'Video complete':node.paused?'Press Play for captions':'♪ Instrumental ♪';
 if($('filmText').textContent!==line)$('filmText').textContent=line;
}
function syncCC(){
 for(const id of ['captions','filmCC'])$(id).setAttribute('aria-pressed',String(captionsOn));
 if(videoSession){filmWords(videoSession.node,loaded?.id);videoSession.watch?.()}
 paintCaptions();
}
$('captions').onclick=$('filmCC').onclick=()=>{
 captionsOn=!captionsOn;
 try{localStorage.setItem(ccPreference,captionsOn?'on':'off')}catch{}
 syncCC();
};
syncCC();

initMusicOptions();refillBuild();refreshFavorites();renderDraft();dayView();showTempo();coachChoices();coachLabel();
build();initialSelection();

})();
