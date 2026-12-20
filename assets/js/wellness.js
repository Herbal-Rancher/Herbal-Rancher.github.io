(()=>{'use strict';
const $=id=>document.getElementById(id);
const titleName=name=>name.replace(/(^|[ -])([a-z])/g,(_,space,letter)=>space+letter.toUpperCase());
const routines={'Full body':['Squat','Wall push-up','Cross-body knee lift','Calf raise','March'],'Legs & glutes':['Squat','Supported reverse lunge','Calf raise','Standing hip extension','March'],'Arms & back':['Wall push-up','Shoulder blade squeeze','Arm circles','Wall shoulder tap','March'],'Core & waist':['Cross-body knee lift','Standing abdominal brace','Wall shoulder tap','Standing knee lift','March'],'Aerobic':['March','Step jack','Shadowboxing','Side step','Standing knee lift'],'Rebounding':['Health bounce','Rebounder march','Heel dig','Side step','Health bounce']};
const cues={'Squat':'Sit hips back, knees track toes; stand and exhale.','Wall push-up':'Hands on wall, bend elbows, press away.','Cross-body knee lift':'Lift opposite knee toward elbow without pulling neck.','Calf raise':'Rise onto toes with support, lower slowly.','Supported reverse lunge':'Hold a stable support, step back and bend gently.','Standing hip extension':'Hold support, extend leg back without arching.','Shoulder blade squeeze':'Draw shoulder blades gently together.','Arm circles':'Small controlled circles, shoulders relaxed.','Wall shoulder tap':'Hands on wall, alternate lifting one hand.','Standing abdominal brace':'Gently brace abdomen while breathing normally.','Standing knee lift':'Alternate lifting knees with control.','March':'Alternate steps at a comfortable pace.','Step jack':'Step sideways and raise arms as comfortable.','Shadowboxing':'Alternate gentle forward punches, elbows soft.','Side step':'Step side to side with control.','Health bounce':'Feet stay on mat, soft knees, light handlebar grip.','Rebounder march':'Alternate small steps on mat, use support.','Heel dig':'Tap alternate heels forward gently.'};Object.keys(routines).forEach(n=>$('routine').add(new Option(titleName(n),n)));
const tracks=window.wellnessTracks;
const settings=['showFav','quickFav','routine','minutes','seconds','openBuilder','openPrograms','editSequence','light','moderate','high'].map($);
const pad=n=>String(n).padStart(2,'0');
const fmt=n=>pad(Math.floor(n/60))+':'+pad(n%60);
const readings=[{"ref": "Philippians 4:13", "parts": [["I can do all things", 0.27, 1.2875], ["through Christ which strengtheneth me.", 1.8275, 2.20429]]}, {"ref": "Psalm 118:24", "parts": [["This is the day which the LORD hath made;", 4.30179, 1.96004], ["we will rejoice and be glad in it.", 6.53183, 1.95083]]}, {"ref": "Psalm 150:6", "parts": [["Let every thing that hath breath praise the LORD.", 8.75267, 2.21729], ["Praise ye the LORD.", 11.23996, 0.88767]]}, {"ref": "Psalm 56:3", "parts": [["What time I am afraid,", 12.39762, 1.29563], ["I will trust in thee.", 13.96325, 1.18921]]}, {"ref": "1 Thessalonians 5:16", "parts": [["Rejoice evermore.", 15.42246, 1.17433]]}, {"ref": "Psalm 23:1", "parts": [["The LORD is my shepherd;", 16.86679, 1.54142], ["I shall not want.", 18.67821, 1.03025]]}, {"ref": "Psalm 119:105", "parts": [["Thy word is a lamp unto my feet,", 19.97846, 1.85504], ["and a light unto my path.", 22.1035, 1.57958]]}, {"ref": "1 John 4:19", "parts": [["We love him,", 23.95308, 0.77442], ["because he first loved us.", 24.9975, 1.90329]]}, {"ref": "Psalm 46:1", "parts": [["God is our refuge and strength,", 27.17079, 1.93467], ["a very present help in trouble.", 29.37546, 1.86213]]}, {"ref": "Psalm 121:2", "parts": [["My help cometh from the LORD,", 31.50758, 1.53921], ["which made heaven and earth.", 33.31679, 1.43333]]}, {"ref": "1 Thessalonians 5:17", "parts": [["Pray without ceasing.", 35.02013, 1.27633]]}, {"ref": "Psalm 37:5", "parts": [["Commit thy way unto the LORD;", 36.56646, 1.33387], ["trust also in him;", 38.17033, 1.24362], ["and he shall bring it to pass.", 39.68396, 1.68779]]}, {"ref": "Psalm 100:2", "parts": [["Serve the LORD with gladness:", 41.64175, 1.50533], ["come before his presence with singing.", 43.41708, 1.94258]]}, {"ref": "Psalm 34:1", "parts": [["I will bless the LORD at all times:", 45.62967, 1.93325], ["his praise shall continually be in my mouth.", 47.83292, 2.63121]]}, {"ref": "Psalm 136:1", "parts": [["O give thanks unto the LORD;", 50.73412, 1.41683], ["for he is good:", 52.42096, 0.80858], ["for his mercy endureth for ever.", 53.49954, 2.13683]]}, {"ref": "Psalm 150:2", "parts": [["Praise him for his mighty acts:", 55.90637, 1.61158], ["praise him according to his excellent greatness.", 57.78796, 2.4725]]}];
let state='ready',plan=[],total=0,index=0,elapsed=0,origin=0,timer,last=-1,frame,walk=0,prev;
const draw=window.createWellnessWalker($('walker'));
const tips={
 'Squat':['Floor','Sit back with your feet planted. Use a shallow bend if needed.'],
 'Wall push-up':['Wall','Keep your body in one line. Step closer to make it easier.'],
 'Cross-body knee lift':['Floor','Alternate sides. Bring the opposite elbow toward the knee without forcing contact.'],
 'Calf raise':['Stable Support','Keep the balls of your feet planted and lower both heels slowly.'],
 'March':['Floor','Swing the opposite arm as each foot lifts.'],
 'Supported reverse lunge':['Stable Support','Alternate legs. Keep your front foot planted and use a short step.'],
 'Standing hip extension':['Stable Support','Move from your hip. Keep the movement small and alternate legs.'],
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
  const gear=tips[n][0],extra=['Wall','Stable Support'].includes(gear)?' · '+gear:'';
  library.add(new Option(titleName(n+extra),n));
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
 cancelAnimationFrame(previewFrame);previewFrame=null;previewLast=null;$('preview').textContent='Play Demo';
}
function previewTick(now){
 if(previewLast!=null)previewTime+=Math.min(now-previewLast,100)/1000*rate(library.value)*Number($('demoRate').value);
 previewLast=now;renderDemo();previewFrame=requestAnimationFrame(previewTick);
}
function pick(n){
 stopPreview();library.value=n;previewTime=still(n);
 $('practiceTitle').textContent=titleName(n);const gear=tips[n][0];
 $('gear').textContent=(surface.value+(['Wall','Stable Support'].includes(gear)?' · '+gear:''));
 $('practiceTip').textContent=n==='Side step'?(matMove()?'Keep steps small and centered on the mat.':'Step to one side and return, then switch sides.'):tips[n][1];$('practiceCue').textContent=cues[n];
 $('practice').setAttribute('aria-label',n+' movement illustration');renderDemo();
}
$('preview').onclick=()=>{
 if(state==='running')return;
 pauseVideo();
 if(previewFrame!=null){stopPreview();return}
 $('preview').textContent='Pause Demo';previewFrame=requestAnimationFrame(previewTick);
};
library.onchange=()=>pick(library.value);
$('nextMove').onclick=()=>pick(names[(library.selectedIndex+1)%names.length]);
$('prevMove').onclick=()=>pick(names[(library.selectedIndex+names.length-1)%names.length]);
$('return').onclick=stopPreview;
$('motion').checked=!matchMedia('(prefers-reduced-motion: reduce)').matches;
$('motion').onchange=motion;$('instructor').onchange=()=>{paint();renderDemo();coachLabel()};
$('displayMode').onchange=()=>{walk=0;paint()};
const synth=window.speechSynthesis;
const coaching={"Squat": [[0.3, 0.4104583333333333], [0.977125, 3.457625]], "Wall push-up": [[4.701416666666667, 0.8358333333333333], [5.803916666666667, 2.841625]], "Cross-body knee lift": [[8.912208333333334, 1.2875], [10.466375, 3.143666666666667]], "Calf raise": [[13.876708333333333, 0.8623333333333333], [15.005708333333333, 2.9585833333333333]], "Supported reverse lunge": [[18.230958333333334, 1.81225], [20.309875, 3.4676666666666667]], "Standing hip extension": [[24.044208333333334, 1.7505833333333334], [26.061458333333334, 3.0801666666666665]], "Shoulder blade squeeze": [[29.408291666666667, 1.34175], [31.016708333333334, 2.017375]], "Arm circles": [[33.30075, 0.93475], [34.50216666666667, 3.170541666666667]], "Wall shoulder tap": [[37.939375, 1.3034166666666667], [39.509458333333335, 3.052625]], "Standing abdominal brace": [[42.82875, 1.6822083333333333], [44.777625, 2.5905833333333335]], "Standing knee lift": [[47.634875, 1.0504583333333333], [48.952, 2.2915]], "March": [[51.51016666666667, 0.5303333333333333], [52.30716666666667, 2.6827083333333333]], "Step jack": [[55.256541666666664, 0.8700416666666667], [56.39325, 2.83075]], "Shadowboxing": [[59.49066666666667, 1.27575], [61.03308333333333, 3.0855]], "Side step": [[64.38525, 0.9198333333333333], [65.57175, 2.2133333333333334]], "Health bounce": [[68.05175, 0.89225], [69.21066666666667, 3.493916666666667]], "Rebounder march": [[72.97125, 1.2235416666666667], [74.46145833333334, 2.96725]], "Heel dig": [[77.695375, 0.6404166666666666], [78.60245833333333, 2.327625]], "warm-up1": [[81.19675, 0.70775], [82.17116666666666, 2.5633333333333335]], "warm-up0": [[85.00116666666666, 0.70775], [85.97558333333333, 2.2765833333333334]], "recovery1": [[88.51883333333333, 0.6530833333333333], [89.43858333333333, 1.955375]], "recovery0": [[91.660625, 0.6530833333333333], [92.580375, 1.8954166666666667]], "cool-down1": [[94.74245833333333, 0.803125], [95.81225, 1.7082916666666668]], "cool-down0": [[97.78720833333334, 0.803125], [98.857, 2.6319166666666667]]};
$('coachVolume').oninput=()=>{
 $('coachLevel').textContent=$('coachVolume').value+'%';
 if(!+$('coachVolume').value)synth?.cancel();
 muted=false;updateGains();resetDucking(playback);soundPhase();
};
function speak(msg){
 captionSpeech(msg);
 if(state==='running'||muted)return;
 if(!synth||!$('voice').checked||Number($('coachVolume').value)===0)return;
 synth.cancel();const u=new SpeechSynthesisUtterance(msg);u.lang='en-US';u.volume=Number($('coachVolume').value)/100;
 const english=synth.getVoices().filter(v=>/^en[-_]|^en$/i.test(v.lang));
 if(english.length)u.voice=english[$('instructor').selectedIndex%english.length];
 const token=captionToken;
 u.onboundary=e=>{if(e.name==='word'&&token===captionToken)markSpoken(e.charIndex)};
 u.onend=()=>{if(token===captionToken)releaseSpoken()};
 synth.speak(u);
}
$('voice').onchange=()=>{
 if(!$('voice').checked){synth?.cancel();releaseSpoken()}
 saveListening();updateGains();resetDucking(playback);
};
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
 $('coachLabel').textContent=$('instructor').value;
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
 if(id!=='home'){favoritesVisible(false);if(playback?.preview)pauseAudio(true);pauseVideo()}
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
 $('nowLabel').textContent=finished?'Active Calories':'Burned So Far';
 $('finishLabel').textContent=finished?'Total Incl. Rest':'Projected Finish';
 $('burned').textContent=kg?kcal(burned.active):'—';
 $('forecast').textContent=kg?kcal(finished?burned.gross:end.active):'—';
 $('addWeight').hidden=!!kg||largeBox===$('session');
 $('energyHint').textContent=!kg?'Weight is optional.':finished?'Estimated kcal. Total includes resting energy for the elapsed workout.':'Estimated active kcal above rest';
 $('recap').hidden=!finished;
 if(finished){
  $('summaryTitle').textContent=early?'Workout Ended Early':'Workout Complete';
  $('summaryDetails').textContent=fmt(Math.floor(sec))+' elapsed · '+fmt(Math.floor(burned.work))+' exercise · '+fmt(Math.floor(sec)-Math.floor(burned.work))+' warm-up, recovery & cool-down';
 }
 $('weightNote').textContent=(!kg&&($('mass').value||$('mass').validity.badInput))?'Enter a valid positive weight in the selected unit.':'Weight stays on this page and isn’t saved.';
 $('weightLabel').textContent=kg?'On':'Add Weight';
 $('energy').hidden=!kg;
 $('session').classList.toggle('isReady',state==='ready');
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
 $('vEndLabel').textContent=v.ended?'Final Active':'Projected Finish';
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
  if(captionsOn&&videoFrame===null&&node.requestVideoFrameCallback)
   videoFrame=node.requestVideoFrameCallback(frame);
 }
 v.watch=watch;
 node.addEventListener('playing',()=>{sample();watch()});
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
const orderOf=f=>Number.isInteger(f.order)&&f.order>0&&f.order<=9999?f.order:null;
const normalize=f=>({name:f.name||'',order:orderOf(f),rounds:Number.isInteger(f.rounds)&&f.rounds>=1&&f.rounds<=99?f.rounds:1,edges:f.edges!==false,sound:f.sound||'inherit'});
function customSeconds(rows,opts){return durationOf(rows)*opts.rounds+(opts.edges?120:0)}
const sortKey='hr.wellness.favoriteSort.v10';
let sortMode='name';
try{const saved=localStorage.getItem(sortKey);if(['name','reverse','order','new','old'].includes(saved))sortMode=saved}catch{}
const collator=new Intl.Collator('en',{numeric:true,sensitivity:'base'});
function orderedFavorites(){
 return favorites.map((f,i)=>({f,i})).sort((x,y)=>{
  if(sortMode==='order'){
   const diff=(orderOf(x.f)??Infinity)-(orderOf(y.f)??Infinity);
   if(diff)return diff;
  }
  if(sortMode==='old')return x.i-y.i;
  if(sortMode==='new')return y.i-x.i;
  return (sortMode==='reverse'?-1:1)*collator.compare(x.f.name.trim(),y.f.name.trim())||x.i-y.i;
 });
}
for(const id of ['quickSort','favSort'])$(id).onchange=()=>{
 sortMode=$(id).value;
 try{localStorage.setItem(sortKey,sortMode)}catch{}
 refreshFavorites(Number($('favorites').value));
};
function favoritesVisible(open){
 $('quickBox').hidden=!open;
 $('showFav').setAttribute('aria-expanded',String(open));
}
$('showFav').onclick=()=>{favoritesVisible($('quickBox').hidden);if(!$('quickBox').hidden&&favorites.length)$('quickFav').focus()};
function refreshFavorites(pos=null){
 $('quickSort').value=$('favSort').value=sortMode;
 const picker=$('quickFav');
 $('favBox').hidden=$('pickFav').hidden=$('sortFavLine').hidden=!favorites.length;
 $('emptyFav').hidden=!!favorites.length;
 if(!favorites.length)favoritesVisible(false);
 $('favorites').replaceChildren();picker.replaceChildren();
 picker.add(new Option('Choose a Saved Workout…',''));
 orderedFavorites().forEach(({f,i})=>{
  const text=(sortMode==='order'&&orderOf(f)?orderOf(f)+' · ':'')+f.name+' · '+fmt(customSeconds(f.rows,normalize(f)));
  $('favorites').add(new Option(text,String(i)));picker.add(new Option(text,String(i)));
 });
 if(favorites.length){if(pos!=null&&favorites[pos])$('favorites').value=String(pos)}
 else $('favorites').add(new Option('No Favorites Yet',''));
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
 for(const name of groups[s])$('buildMove').add(new Option(titleName(name),name));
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
 return {order:$('favOrder').value===''?null:$('favOrder').valueAsNumber,rounds:$('rounds').valueAsNumber,edges:$('edges').checked,name:$('favName').value.trim(),sound:$('builderSound').value};
}
function setOptions(opts){
 $('favOrder').value=opts.order??'';$('rounds').value=opts.rounds;$('edges').checked=opts.edges;$('favName').value=opts.name;
 $('builderSound').value=opts.sound;if(!$('builderSound').value)$('builderSound').value='inherit';
}
function info(){
 const opt=draftOptions(),rows=workingRows(),sum=customSeconds(rows,opt);
 const valid=Number.isInteger(opt.rounds)&&opt.rounds>=1&&opt.rounds<=99;
 const validRows=rows.every(completeRow);
 const badOrder=!$('favOrder').validity.valid;
 const bad=badOrder||!valid||!rows.length||!validRows||sum>5999;
 $('listInfo').textContent=badOrder?'Enter a sort number from 1 to 9999 or leave it blank.':!rows.length?'Add a movement to begin.':!valid?'Choose 1 to 99 whole rounds.':!validRows?'Use whole seconds, 1–600 for work, 0–300 for recovery and 70–160 BPM.':sum>5999?'Reduce rounds or exercise times to fit 99:59.':
 fmt(sum)+' total · '+fmt(durationOf(rows))+' × '+opt.rounds+(opt.rounds===1?' round':' rounds')+(opt.edges?' + 02:00 warm-up and cool-down':'');
 $('commitRows').disabled=bad||pendingBulk();
 if(pendingBulk())$('listInfo').textContent='Apply the selected fields or clear them before finishing.';
 $('saveFav').disabled=$('saveCopy').disabled=$('applyList').disabled=bad||!!editBackup;
 $('editAll').disabled=!rows.length;
 return !bad;
}
const completeRow=r=>validRow(r)&&levels.includes(r.level)&&Number.isInteger(r.bpm)&&r.bpm>=70&&r.bpm<=160;
function rowText(r){
 return titleName(r.name)+' · '+(r.surface?'Rebounder':'Floor')+' · '+profile[r.level].label+' · '+r.work+'s work / '+r.rest+'s recovery · '+bpmFor(r)+' BPM';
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
 const move=pickField(a,'Exercise',groups[r.surface].map(n=>[n,titleName(n)]),r.name,i);
 const level=pickField(b,'Effort',levels.map(n=>[n,profile[n].label]),r.level,i);
 const work=numberField(b,'Work (sec)',r.work,1,600,i);
 const rest=numberField(b,'Recovery (sec)',r.rest,0,300,i);
 const bpm=numberField(b,'Beat (BPM)',r.bpm,70,160,i);
 const preset=document.createElement('button');preset.textContent='Use Preset Times';panel.append(preset);
 preset.setAttribute('aria-label','Use Preset Times for exercise '+(i+1));
 surf.onchange=()=>{
  const keep=move.value,items=groups[Number(surf.value)];
  move.replaceChildren();items.forEach(n=>move.add(new Option(titleName(n),n)));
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
 editors[i]={surf,move,work,rest,bpm,level,setLevel:v=>{before=level.value=v}};
}
function workingRows(){
 return draft.map((r,i)=>{
  const e=editors[i];if(!e)return r;
  return {surface:Number(e.surf.value),name:e.move.value,level:e.level.value,work:e.work.valueAsNumber,
   rest:e.rest.value===''&&!e.rest.validity.badInput?0:e.rest.valueAsNumber,bpm:e.bpm.valueAsNumber};
 });
}
// The bulk form edits only the visible draft. Saved rows remain unchanged until Save.
const bulkIds=['allSurface','allMove','allEffort','allWork','allRest','allBpm'];
const bulkNumbers=[['allWork','work',1,600],['allRest','rest',0,300],['allBpm','bpm',70,160]];
let lastBulk=null;
function bulkMoves(){
 const el=$('allMove'),keep=el.value,s=$('allSurface').value;
 const replace=$('allReplace');replace.replaceChildren();
 if(s!==''){
  for(const n of groups[Number(s)])replace.add(new Option(titleName(n),n));
  replace.value=s==='1'?'Rebounder march':'March';
 }
 el.replaceChildren(new Option('Keep Current',''));
 for(const n of s===''?Object.keys(cues):groups[Number(s)])el.add(new Option(titleName(n),n));
 if([...el.options].some(o=>o.value===keep))el.value=keep;
}
function pendingBulk(){
 return editBackup?.which===-1&&bulkIds.some(k=>$(k).value!==''||$(k).validity?.badInput);
}
function resetBulk(message=''){
 for(const id of bulkIds)$(id).value='';
 $('allPreset').checked=false;bulkMoves();bulkCheck(message);
}
function bulkPlan(){
 const rows=workingRows(),s=$('allSurface').value,name=$('allMove').value,level=$('allEffort').value;
 const overrides={};
 for(const [id,key,min,max] of bulkNumbers){
  const field=$(id),v=field.valueAsNumber;
  if(field.value===''&&!field.validity.badInput)continue;
  if(!Number.isInteger(v)||v<min||v>max)return {error:'Enter a whole number from '+min+' to '+max+' for '+({work:'work',rest:'recovery',bpm:'BPM'})[key]+'.'};
  overrides[key]=v;
 }
 let swapped=0,moved=0;const incompatible=new Set();
 const next=rows.map(row=>{
  const r={...row};
  if(s!=='')r.surface=Number(s);
  if(name){
   r.name=name;
   if(!groups[r.surface].includes(name))r.surface=1-r.surface;
  }
  if(!groups[r.surface].includes(r.name)){
   incompatible.add(r.name);r.name=$('allReplace').value;swapped++;
  }
  if(r.surface!==row.surface)moved++;
  if(level){
   r.level=level;
   if($('allPreset').checked){
    const {work,rest,bpm}=profile[level];Object.assign(r,{work,rest,bpm});
   }
  }
  return Object.assign(r,overrides);
 });
 let note='';
 if(swapped)note='Replace '+swapped+(swapped===1?' exercise':' exercises')+' ('+[...incompatible].join(', ')+') with '+$('allReplace').value+'. Compatible moves stay the same. ';
 if(name&&s===''&&moved)note=moved+(moved===1?' exercise switches':' exercises switch')+' to '+(groups[0].includes(name)?'Floor':'Rebounder')+' for '+name+'. ';
 const duration=customSeconds(next,draftOptions());
 if(next.every(completeRow)&&Number.isInteger(duration))note+='New total · '+fmt(duration)+(duration>5999?' (over 99:59)':'');
 return {rows:next,note,swapped};
}
function bulkCheck(message=''){
 if(editBackup?.which!==-1)return;
 const p=profile[$('allEffort').value];
 $('presetLine').hidden=!p;
 if(!p)$('allPreset').checked=false;
 else $('presetText').textContent='Also use '+p.work+'s work, '+p.rest+'s recovery and '+p.bpm+' BPM. Typed values take priority.';
 const pending=pendingBulk(),proposal=bulkPlan();
 $('replaceLine').hidden=!proposal.swapped;
 $('bulkHint').textContent=message||proposal.error||(pending?proposal.note:'');
 $('bulkApply').disabled=!pending||!!proposal.error;
 $('bulkApply').textContent='Apply to All ('+draft.length+')';
 $('bulkClear').disabled=!pending;$('bulkUndo').hidden=!lastBulk;
 info();
}
function writeEditors(rows){
 rows.forEach((r,i)=>{
  const e=editors[i];
  e.surf.value=String(r.surface);e.move.replaceChildren();
  for(const n of groups[r.surface])e.move.add(new Option(titleName(n),n));
  e.move.value=r.name;e.setLevel(r.level);
  for(const k of ['work','rest','bpm'])e[k].value=Number.isFinite(r[k])?r[k]:'';
 });
}
for(const id of bulkIds){
 const check=()=>{if(id==='allSurface')bulkMoves();bulkCheck()};
 $(id).onchange=check;if($(id).tagName==='INPUT')$(id).oninput=check;
}
$('allReplace').onchange=$('allPreset').onchange=()=>bulkCheck();
$('bulkClear').onclick=()=>resetBulk();
$('bulkApply').onclick=()=>{
 if(!pendingBulk())return;
 const proposal=bulkPlan();if(proposal.error){bulkCheck();return}
 lastBulk=workingRows();writeEditors(proposal.rows);resetBulk('Applied to '+draft.length+(draft.length===1?' exercise.':' exercises.')+' Review below, then choose Done Editing.');
};
$('bulkUndo').onclick=()=>{
 if(!lastBulk)return;
 writeEditors(lastBulk);lastBulk=null;resetBulk('Restored the rows from before the last change.');
};
$('sequence').addEventListener('input',()=>{if(pendingBulk())bulkCheck()});
$('sequence').addEventListener('change',()=>{if(pendingBulk())bulkCheck()});
function editRows(which){
 if(!draft.length||editBackup)return;
 editBackup={which,opts:draftOptions()};renderDraft();
 if(which>=0){editors[which].surf.focus();editors[which].surf.scrollIntoView({block:'center'})}else go('seqTitle');
}
function renderDraft(){
 const seq=$('sequence'),editing=!!editBackup;seq.replaceChildren();editors=[];$('buildNote').textContent='';
 lastBulk=null;$('bulk').hidden=editBackup?.which!==-1;
 $('editTip').hidden=$('editTools').hidden=!editing;
 $('editAll').hidden=$('saveActions').hidden=$('composeBox').hidden=editing;
 $('favBox').hidden=editing||!favorites.length;
 $('seqTitle').textContent=editing?'Edit Your Sequence':'Your Sequence';
 $('saveFav').textContent=draftSource?'Update Favorite':'Save Favorite';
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
 if(!$('bulk').hidden)resetBulk();
 info();
}
$('editAll').onclick=()=>editRows(-1);
$('cancelEdit').onclick=()=>{
 if(!editBackup)return;
 setOptions(editBackup.opts);editBackup=null;renderDraft();go('seqTitle');
};
$('commitRows').onclick=()=>{
 if(!editBackup||pendingBulk()||!info())return;
 draft=workingRows();editBackup=null;renderDraft();go('seqTitle');
 $('buildNote').textContent='Edits applied. Use This Sequence now or save it to favorites.';
};
function loadDraft(rows,opts,source=null){
 draft=copyRows(rows);editBackup=null;draftSource=source;
 setOptions(normalize(opts));renderDraft();
}
function openBuilder(edit){
 if(locked())return;
 if(edit&&applied.length){
  loadDraft(applied,appliedOptions,liveFavorite);
  if(liveFavorite)$('favorites').value=String(favorites.indexOf(liveFavorite));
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
  $('favorites').value=String(idx);favoritesVisible(false);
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
$('favOrder').oninput=$('rounds').oninput=$('edges').onchange=()=>pendingBulk()?bulkCheck():info();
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
 $('buildNote').textContent=kept?'Saved and loaded in Today’s Workout. Return to start, or keep editing.':'Loaded for this visit. Browser storage is unavailable.';
}
$('saveFav').onclick=()=>saveDraft(false);
$('saveCopy').onclick=()=>saveDraft(true);
$('loadFav').onclick=()=>{
 const f=favorites[Number($('favorites').value)];if(!f)return;
 loadDraft(f.rows,f,f);editRows(-1);
};
$('deleteFav').onclick=()=>{
 const i=Number($('favorites').value),removed=favorites[i];
 if(removed&&confirm('Remove the saved favorite “'+removed.name+'”?')){
  if(removed===draftSource)draftSource=null;
  if(removed===liveFavorite)liveFavorite=null;
  favorites.splice(i,1);refreshFavorites();renderDraft();$('buildNote').textContent=persist()?'Favorite removed.':'Browser storage unavailable.';
 }
};

const cycle=['Legs & glutes','Aerobic','Core & waist','Arms & back','Rebounding','Full body','Rest'];
function dayView(){
 const length=Number($('program').value),d=challenge[length],finished=d>=length;
 $('dayInfo').textContent=finished?'Program complete!':('Day '+(d+1)+' of '+length+' · '+titleName(cycle[d%7]));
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
 $('outlineLabel').textContent=mixed?'Your Sequence · '+rounds+(rounds===1?' round':' rounds'):'View Workout Order';
 $('outline').hidden=!plan.length;
 if(edge)line(fmt(edge)+' · Warm-Up');
 if(mixed){
  rows.forEach(r=>line(rowText(r)));
  if(rounds>1)line('Repeat exercises for '+rounds+' rounds in total.');
 }else{
  for(let i=0;i<plan.length;i++){
   const s=plan[i];if(s.kind!=='work')continue;
   const r=plan[i+1];
   line(titleName(s.name)+' · '+s.n+'s work'+(r?.kind==='recovery'?' / '+r.n+'s recovery':''));
  }
 }
 if(edge)line(fmt(edge)+' · Cool-Down');
}
function build(){
 stopPreview();if(playback?.preview)pauseAudio(true);early=false;switching=false;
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
 $('timeError').hidden=!$('start').disabled||mixed;
 $('timeError').textContent=bad?'Use whole minutes (0–99) and seconds (0–59).':total===0?'Enter at least one second.':'';
 for(const id of ['minutes','seconds'])$(id).setAttribute('aria-invalid',String(!$(id).validity.valid));
 if(appliedOptions)$('routine').querySelector('option[value="Custom Workout"]').textContent=appliedOptions.name||custom;
 $('planTitle').textContent=mixed&&appliedOptions.name?custom+' · '+appliedOptions.name:titleName(name);
 $('start').textContent='Start Workout';
 refreshMusicPlan();
 if($('start').disabled){
  total=0;$('phaseDetail').textContent='';$('phase').textContent='Ready';$('movement').textContent=bad?'Check Duration':'Set a Duration';$('clock').textContent='00:00';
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
 setOutline(rows,mixed,edge);showSound();update();motion();updateEnergy(true);
}

function update(){
 const finished=state==='done',s=plan[index],next=plan[index+1],seconds=Math.floor(elapsed/1000);
 const key=state+'-'+index;
 if(key!==last){
  if(last===-1||String(last).split('-').pop()!==String(index))walk=0;
  paint();
  $('phase').textContent=state==='ready'?'Ready':finished?'Finished':state==='paused'?'Paused':titleName(s.kind);
  $('phaseDetail').textContent=!finished&&!switching&&s.kind==='work'?' · '+profile[s.level].label:'';
  $('movement').textContent=finished?(early?'Workout Ended':'Workout Complete'):switching?(s.mat?'Switch to Rebounder':'Switch to Floor'):titleName(s.name);
  $('instruction').textContent=finished?'Well done. Take a moment to rest.':switching?'Get into position, then press Resume.':s.cue;
  $('next').textContent=finished?'':next?'Up Next · '+(s.mat!==next.mat?(next.mat?'Rebounder · ':'Floor · '):'')+titleName(next.name)+' · '+fmt(next.n):'Final Interval';
  $('previewNote').textContent=state==='running'?'Pause your workout to play a demo.':'';
  if(state==='running')speak(s.name+'. '+s.cue);
  if(finished)speak(early?'Workout Ended. Well done.':'Workout Complete. Well done.');
  last=key;
 }
 $('clock').textContent=fmt(finished?0:s.end-seconds);
 $('remaining').textContent=early?'Ended early':fmt(total-seconds)+' left';
 $('status').textContent=fmt(seconds)+' / '+fmt(total)+(state==='paused'?' · Paused':'');
 $('progress').value=elapsed/(total*1000);scripture();updateEnergy();soundPhase();paintCaptions();
}
function lock(on){
 $('preview').disabled=on;$('end').disabled=!on;dayView();
 settings.forEach(e=>e.disabled=on);
 $('start').disabled=on;$('start').hidden=on;$('pause').disabled=!on;
 $('end').hidden=$('pause').hidden=!on;
 $('pause').textContent='Pause';
 if(state==='done')$('start').textContent='Start Again';
}
function finish(endedEarly){
 unmountMix();
 clearInterval(timer);stopPreview();early=endedEarly;switching=false;state='done';
 pauseAudio(true);lock(false);motion();update();updateEnergy(true);
}
function tick(){
 if(state!=='running')return;
 elapsed=Math.min(total*1000,sessionTime());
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
 switching=false;synth?.cancel();pauseVideo();stopPreview();mountMix();
 state='running';origin=performance.now()-elapsed;lock(true);playAudio();tick();
 if(state!=='running')return;
 motion();timer=setInterval(tick,60);
}
$('start').onclick=()=>{
 if(locked())return;
 pauseAudio(true);muted=false;rotation=nextRotation;
 state='ready';build();
 if(!plan.length)return;
 favoritesVisible(false);$('outline').open=false;run();advanceReadingStart();go('session');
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
$('reset').onclick=()=>{unmountMix();rotation=nextRotation;clearInterval(timer);synth?.cancel();pauseAudio(true);state='ready';lock(false);build()};
$('routine').onchange=()=>{
 favoritesVisible(false);if(!isCustom()&&lastRoutine===custom)restoreTime();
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
  {id:'joy',title:'Move with Joy',type:'video',info:'Floor · 2:00',captions:true},
  {id:'walk',title:'Strength for Today',type:'video',info:'Floor · 2:00',captions:true}
 ],
 pace:[
  {id:'light',title:'Light Walk',bpm:90},
  {id:'medium',title:'Moderate Walk',bpm:110},
  {id:'fast',title:'Fast Walk',bpm:130},
  {id:'run',title:'Running',bpm:160}
 ],
 originals:[
  {id:'original',title:'Strength for Today',bpm:112},
  {id:'rejoice',title:'Rejoice & Rebound',bpm:112}
 ],
 christian:youtubeChoices(tracks[0]),
 dance:youtubeChoices(tracks[1])
};

// A selection always identifies the soundtrack. Browsing videos never changes it.
const localAudio=[...catalog.pace,...catalog.originals];
const byTrack=id=>localAudio.find(x=>x.id===id);
const plannedBpm=()=>isCustom()&&applied.length?bpmFor(applied[0]):profile[effort].bpm;
const nearestBeat=bpm=>catalog.pace.reduce((a,b)=>Math.abs(b.bpm-bpm)<Math.abs(a.bpm-bpm)?b:a);
const multiEffort=()=>isCustom()&&applied.some(r=>bpmFor(r)!==plannedBpm());
const soundtrackKey='hr.wellness.favoriteSound.v9';
const streams=[...catalog.christian,...catalog.dance];
const streamFor=(id=mode)=>streams.find(t=>t.id===id);
const soundOptions=[['auto','Auto · Match Each Exercise'],['mix','Studio Mix · Both Originals'],
 ...localAudio.map(t=>[t.id,t.title+' · '+t.bpm+' BPM']),...streams.map(t=>[t.id,t.title]),['silent','No Music']];
const validSound=item=>soundOptions.some(([key])=>key===item);
let mode='auto',match=true,sharedChoice='auto',followingGroup=false,muted=false;
const preferencesKey='hr.wellness.listening.v10';
const verseStartKey='hr.wellness.verseStart.v10';
let rotation=0,nextRotation=0;
try{
 const offset=Number(localStorage.getItem(verseStartKey));
 if(Number.isInteger(offset)&&offset>=0&&offset<readings.length)rotation=nextRotation=offset;
}catch{}
function advanceReadingStart(){
 if($('scripture').value==='off'||!currentScore().verses.length)return;
 nextRotation=(rotation+1)%readings.length;
 try{localStorage.setItem(verseStartKey,String(nextRotation))}catch{}
}
function saveListening(){
 try{localStorage.setItem(preferencesKey,JSON.stringify({coach:$('voice').checked,scripture:$('scripture').value,spacing:$('spacing').value}))}catch{}
}
function initMusicOptions(){
 try{
  const pref=localStorage.getItem(soundtrackKey);if(validSound(pref))sharedChoice=pref;
  const prefs=JSON.parse(localStorage.getItem(preferencesKey)||'{}');
  if(typeof prefs.coach==='boolean')$('voice').checked=prefs.coach;
  if(['read','show','off'].includes(prefs.scripture))$('scripture').value=prefs.scripture;
  if(['24','48','96'].includes(prefs.spacing))$('spacing').value=prefs.spacing;
 }catch{}
 $('builderSound').add(new Option('Use Favorites Default','inherit'));
 for(const id of ['sound','groupSound','builderSound']){
  const options=$(id);
  for(const [title,keys] of [['',['auto']],['Walking & Running',['light','medium','fast','run']],['Studio Originals',['original','rejoice','mix']],['YouTube Mixes',streams.map(t=>t.id)],['',['silent']]]){
   const group=title?document.createElement('optgroup'):options;
   if(title){group.label=title;options.append(group)}
   for(const key of keys)group.append(new Option(soundOptions.find(x=>x[0]===key)[1],key));
  }
 }
 $('groupSound').value=sharedChoice;
}
function selection(){
 if(mode==='auto')return nearestBeat(plannedBpm());
 if(mode==='mix')return catalog.originals[0];
 return byTrack(mode)||streamFor()||{title:'No Music'};
}
function showSound(){
 const p=selection(),silent=mode==='silent',yt=!!streamFor(),preview=playback?.preview;
 $('sound').value=mode;$('syncBeat').checked=match;
 $('verseVolume').disabled=$('scripture').value!=='read';
 $('musicVolume').disabled=silent||yt;
 $('toMix').hidden=!yt;
 $('spacing').disabled=$('scripture').value==='off';
 $('syncControl').hidden=mode==='auto'||silent||yt;
 $('listen').hidden=locked()||silent||yt;
 $('listen').textContent=preview?'■ Stop':'▶ Preview';
 $('listen').setAttribute('aria-label',preview?'Stop Preview':'Preview Soundtrack');
 const ease=plan.some(r=>r.kind!=='work')&&plannedBpm()!==90;
 const tempo=multiEffort()?'BPM changes with each exercise.':plannedBpm()+' BPM for work.'+(ease?' 90 BPM for easier intervals.':'');
 $('musicPlan').textContent=(followingGroup?'Favorites default. ':'')+
  (yt?'Press Play in YouTube. The workout keeps its own pace.':silent?'Music off. Instructions and Scripture use their own controls.':
  (locked()?'':preview?(match?'Preview at '+plannedBpm()+' BPM. ':'Preview. '): 'Starts with your workout. ')+(match?(preview?'':tempo):'Fixed at '+p.bpm+' BPM.'));
 $('musicStatus').textContent=audioIssue;
 const desc=yt?'YouTube':silent?'No Music':mode==='auto'?'Auto':mode==='mix'?'Mix':p.bpm+' BPM';
 $('soundLabel').textContent=preview?'Preview':desc+' · '+(({read:'Voice',show:'Text',off:'Off'})[$('scripture').value]);
}
function refreshMusicPlan(){
 if(videoSession&&!$('trackFilm').checked)$('filmEffort').value=plannedLevel();
 score=null;showSound();soundPhase();
}
let lastStudio='auto';
function unmountMix(){
 $('mixFrame').replaceChildren();$('mixDeck').hidden=true;
}
function mountMix(){
 const item=streamFor();
 if(!item){unmountMix();return}
 if($('mixFrame').firstElementChild?.dataset.id===item.id)return;
 pauseVideo();
 const node=document.createElement('iframe');
 node.dataset.id=item.id;node.title=item.title;
 node.referrerPolicy='strict-origin-when-cross-origin';
 node.allow='encrypted-media; picture-in-picture; fullscreen';node.allowFullscreen=true;
 node.src='https://www.youtube-nocookie.com/embed/'+item.id;
 $('mixName').textContent=item.title;
 $('mixLink').href='https://www.youtube.com/watch?v='+item.id;
 $('mixFrame').replaceChildren(node);$('mixDeck').hidden=false;
}
$('closeMix').onclick=()=>{setSound(lastStudio);go('session')};
$('toMix').onclick=()=>mountMix();
function musicIds(id,grid){
 if(streamFor(id)||id==='silent')return [];
 if(id==='auto')return [...new Set(grid.marks.map(m=>nearestBeat(m.bpm).id))];
 return id==='mix'?['original','rejoice']:[id];
}
async function swapMusic(p){
 const token=p.swap=Symbol(),id=mode,track=selection(),grid=makeScore();
 for(const key of ['verses','first','speech','coach'])grid[key]=p.grid[key];
 p.mode='loading';audioIssue='';
 for(const node of p.sources)if(node.isMusic){node.stop();node.disconnect()}
 try{
  await Promise.all(musicIds(id,grid).map(async key=>p.audio[key]=await getBuffer(key)));
  if(playback!==p||p.swap!==token)return;
  p.position=secondsFor(p);p.mode=id;p.track=track;p.grid=score=grid;
  scheduleSong(p);
 }catch{
  if(playback!==p||p.swap!==token)return;
  p.mode='silent';audioIssue='Track unavailable. Choose another or retry.';
 }
 showSound();soundPhase();
}
function setSound(choice,follow=false,followTempo=true){
 const preview=!!playback?.preview;
 if(state==='running')tick();
 const active=state==='running'&&playback?.started&&!preview;
 if(!active)pauseAudio(true);
 if(!streamFor())lastStudio=mode;
 mode=validSound(choice)?choice:'auto';
 followingGroup=follow;match=mode==='auto'||followTempo;
 mountMix();
 if(active)swapMusic(playback);
 else{
  muted=false;score=null;
  if(state==='running')playAudio();
  else if(preview&&mode!=='silent'&&!streamFor())playAudio(true);
 }
 showSound();soundPhase();scripture();
}

function adoptSound(value){
 const shared=!validSound(value);setSound(shared?sharedChoice:value,shared);
}
function leaveFavorite(){
 if(followingGroup){followingGroup=false;showSound()}
}

// Integrate the tempo changes once. The count, poses, phrase onsets, loops and
// music all use this continuous, invertible map between seconds and beats.
function atOrBefore(rows,t,key){
 let lo=0,hi=rows.length;
 while(lo+1<hi){const mid=(lo+hi)>>1;if(rows[mid][key]<=t)lo=mid;else hi=mid}
 return rows[lo];
}
function makeScore(preview=false){
 const track=selection(),fixed=track&&!match?track.bpm:null;
 const rows=preview||!plan.length?[{n:preview?60:1,bpm:plannedBpm()}]:plan;
 const marks=[];let time=0,beats=0;
 for(const row of rows){
  const bpm=fixed||row.bpm;
  if(marks.at(-1)?.bpm!==bpm)marks.push({time,beats,bpm});
  time+=row.n;beats+=row.n*bpm/60;
 }
 const beatAt=t=>{const m=atOrBefore(marks,t,'time');return m.beats+(t-m.time)*m.bpm/60};
 const timeAt=b=>{const m=atOrBefore(marks,b,'beats');return m.time+(b-m.beats)*60/m.bpm};
 const tempo=t=>atOrBefore(marks,t,'time').bpm;
 const offset=['auto','light','medium','fast','run','original','rejoice','mix'].indexOf(mode);
 const first=(rotation+Math.max(0,offset)*3)%readings.length;
 const gap=preview?20:Number($('spacing').value);
 const verses=[],coach=[];
 for(const row of preview?[]:plan){
  const cue=coaching[row.kind==='work'?row.name:row.kind+Number(row.mat)];
  if(!cue)continue;
  let from=row.end-row.n+.045;
  const parts=[];
  for(const [offset,duration] of cue){
   const end=from+duration;
   if(end>row.end-.05)break;
   parts.push({offset,duration,from,end});from=end+.2;
  }
  if(parts.length)coach.push({coach:true,from:parts[0].from,end:parts.at(-1).end,parts});
 }
 let ci=0;
 for(let beat=4;beat<beats;){
  const v=readings[(first+verses.length)%readings.length],parts=[];
  const from=timeAt(beat);
  let at=from;
  for(const [text,offset,duration] of v.parts){
   parts.push({text,offset,duration,from:at,end:at+duration});at+=duration+.19;
  }
  const end=parts.at(-1).end;
  if(end>time)break;
  while(ci<coach.length&&coach[ci].end+.45<=from)ci++;
  if(ci<coach.length&&end+.45>coach[ci].from){
   beat=Math.max(beat+1,Math.ceil(beatAt(coach[ci].end+.46)));continue;
  }
  verses.push({v,from,end,parts});
  beat=Math.max(beat+gap,Math.ceil(beatAt(end+.5)));
 }
 const speech=[...coach,...verses].sort((a,b)=>a.from-b.from);
 return {time,beats,marks,beatAt,timeAt,tempo,verses,coach,speech,first};
}

let score=null,ctx=null,playback=null,audioIssue='',pulseFrame=null;
const buffers=new Map();
const currentScore=()=>playback?.grid||(score??=makeScore());
function secondsFor(p){
 if(!p.started)return p.position;
 return Math.min(p.grid.time,Math.max(p.position,ctx.currentTime-p.zero));
}
function sessionTime(){
 return playback&&!playback.preview?secondsFor(playback)*1000:Math.max(elapsed,performance.now()-origin);
}
const nowInSong=()=>playback?secondsFor(playback):state==='running'?sessionTime()/1000:elapsed/1000;
const currentBeat=()=>currentScore().beatAt(nowInSong());
function advancePose(n){
 const natural=n?rate(n):.76;
 const stride=natural>.64?2:natural>.36?4:8;
 walk=currentBeat()*Number($('demoRate').value)/stride;
}
function verseAt(t,grid=currentScore()){
 if(!grid.verses.length)return null;
 return atOrBefore(grid.verses,t,'from');
}
function verseSpeaking(){
 const p=playback;
 if(!p||!p.read||!p.voice||muted||!+$('verseVolume').value)return false;
 const t=nowInSong(),v=verseAt(t);
 return v&&t>=v.from-.09&&t<v.end;
}
function scripture(){
 const preview=!!playback?.preview,t=nowInSong(),grid=currentScore();
 const active=verseAt(t,grid),v=active?.v||readings[grid.first];
 const live=state==='running'||preview;
 const highlight=live&&active?active.parts.findIndex(x=>x.from<=t&&t<x.end):-1;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const speaking=verseSpeaking();
 if(speaking&&synth?.speaking){synth.cancel();releaseSpoken()}
 for(const id of ['verse','previewVerse']){
  const box=$(id);
  box.hidden=$('scripture').value==='off'||(id==='previewVerse'&&!preview);
  if(box.hidden)continue;
  const line=box.children[0],ref=box.children[1];
  if(box.dataset.ref!==v.ref){
   box.dataset.ref=v.ref;line.replaceChildren();
   v.parts.forEach(([text],i)=>{
    const span=document.createElement('span');span.textContent=(i?' ':'')+text;line.append(span);
   });
   ref.textContent=v.ref+' · KJV';
  }
  for(let k=0;k<line.children.length;k++)line.children[k].classList.toggle('reading',!reduced&&k===highlight);
  box.classList.toggle('voiced',!!speaking);
 }
}

// Decode on demand, once per recording. The output mixer shares a single
// context, resumed synchronously from Start, Resume, Preview or Retry.
function getBuffer(id){
 if(buffers.has(id))return buffers.get(id);
 const task=(async()=>{
  const url=paths[id];
  const res=await fetch(url);
  if(!res.ok)throw Error('Audio unavailable');
  const data=await res.arrayBuffer();
  const Decoder=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  let decoder=ctx;
  if(Decoder)try{decoder=new Decoder(2,1,24000)}catch{}
  const buffer=await decoder.decodeAudioData(data);
  if(!buffer||!buffer.duration)throw Error('Empty audio');
  return buffer;
 })();
 buffers.set(id,task);task.catch(()=>{if(buffers.get(id)===task)buffers.delete(id)});
 return task;
}
function makeGain(dest,value=1){
 const gain=ctx.createGain();gain.gain.value=value;gain.connect(dest);return gain;
}
function updateGains(){
 const p=playback;if(!p?.master)return;
 const t=ctx.currentTime;
 p.coachGain.gain.setTargetAtTime($('voice').checked?+$('coachVolume').value/100:0,t,.01);
 p.master.gain.setTargetAtTime(muted?0:1,t,.008);
 p.music.gain.setTargetAtTime(Number($('musicVolume').value)/100,t,.015);
 p.narration.gain.setTargetAtTime(Number($('verseVolume').value)/100,t,.015);
}
function halt(p){
 if(!p)return;
 clearTimeout(p.unlockCheck);clearTimeout(p.timeout);clearInterval(p.watch);
 if(p.master)p.master.disconnect();
 for(const node of p.sources){try{node.stop();node.disconnect()}catch{}}
 p.sources.clear();
}
function pauseAudio(clear){
 const p=playback;playback=null;halt(p);
 cancelAnimationFrame(pulseFrame);pulseFrame=null;
 if(clear)audioIssue='';
 if(state==='running')origin=performance.now()-elapsed;
 $('previewVerse').hidden=$('beatBar').hidden=$('retryPlay').hidden=true;
 $('beatDots').removeAttribute('data-index');
 if(clear)$('playing').hidden=true;
 showSound();
}
function audioFailure(p,msg){
 if(playback!==p)return;
 if(!p.preview&&p.started)elapsed=secondsFor(p)*1000;
 if(ctx&&ctx.state!=='running'&&ctx.state!=='closed'){
  const previous=ctx;ctx=null;try{previous.close().catch(()=>{})}catch{}
 }
 pauseAudio(false);audioIssue=msg;
 showSound();soundPhase();scripture();
}
function sourceFor(p,key,dest){
 const s=ctx.createBufferSource();s.isMusic=key!=='readings'&&key!=='coaching';s.buffer=p.audio[key];s.connect(dest);p.sources.add(s);
 s.onended=()=>{p.sources.delete(s);s.disconnect()};
 return s;
}
const trackBeats=t=>t.id==='original'?224:t.id==='rejoice'?448:128;
// Auto mode uses a native groove at 90, 110, 130 and 160 BPM. At a custom
// tempo, choose the closest loop. Preserve the beat position through changes.
function scheduleAuto(p){
 const g=p.grid,now=secondsFor(p);
 while(p.nextMark<g.marks.length){
  const i=p.nextMark,m=g.marks[i],end=g.marks[i+1]?.time??g.time;
  if(end<=now){p.nextMark++;continue}
  if(m.time>now+75)break;
  const start=Math.max(now,m.time),item=nearestBeat(m.bpm),when=p.zero+start;
  const fade=makeGain(p.duck,0),s=sourceFor(p,item.id,fade);
  const secondsPerBeat=Math.min(60/item.bpm,s.buffer.duration/128);
  s.loop=true;s.loopEnd=128*secondsPerBeat;
  s.playbackRate.value=m.bpm*secondsPerBeat/60;
  const ramp=Math.min(.015,(end-start)/4);
  fade.gain.setValueAtTime(0,when);
  fade.gain.linearRampToValueAtTime(1,when+ramp);
  fade.gain.setValueAtTime(1,p.zero+end-ramp);
  fade.gain.linearRampToValueAtTime(0,p.zero+end);
  s.start(when,(g.beatAt(start)%128)*secondsPerBeat);s.stop(p.zero+end);
  const cleanup=s.onended;
  s.onended=()=>{cleanup();fade.disconnect()};
  p.nextMark++;
 }
}
function scheduleSong(p){
 if(p.mode==='silent'||streamFor(p.mode))return;
 if(p.mode==='auto'){p.nextMark=0;scheduleAuto(p);return}
 const g=p.grid,b=g.beatAt(p.position),mix=p.mode==='mix';
 let base=mix?Math.floor(b/672)*672:0;
 let item=p.track;
 if(mix&&b-base>=224){base+=224;item=byTrack('rejoice')}
 while(base<g.beats-1e-6){
  const start=Math.max(p.position,g.timeAt(base)),limit=mix?Math.min(g.time,g.timeAt(base+trackBeats(item))):g.time;
  if(start>=limit-1e-6)break;
  const s=sourceFor(p,item.id,p.duck);
  const duration=trackBeats(item)*60/item.bpm;
  // Use the musical length, excluding any MP3 padding, for every loop.
  s.loop=true;s.loopEnd=Math.min(s.buffer.duration,duration);
  const ratio=duration>s.buffer.duration?s.buffer.duration/duration:1;
  const relative=ratio/item.bpm;
  s.playbackRate.setValueAtTime(g.tempo(start)*relative,p.zero+start);
  for(const mark of g.marks)if(mark.time>start&&mark.time<limit)
   s.playbackRate.setValueAtTime(mark.bpm*relative,p.zero+mark.time);
  const offset=(Math.max(0,g.beatAt(start)-base)%trackBeats(item))*60*relative;
  s.start(p.zero+start,offset);s.stop(p.zero+limit);
  if(!mix)break;
  base+=trackBeats(item);item=byTrack(item.id==='original'?'rejoice':'original');
 }
}
function resetDucking(p){
 if(!p?.started)return;
 const now=ctx.currentTime;
 p.duck.gain.cancelScheduledValues(now);
 p.duck.gain.setValueAtTime(1,now);
 p.duckNext=0;
 queueDucking(p);
}
function queueDucking(p){
 if(!p.started)return;
 const t=secondsFor(p),list=p.grid.speech,level=p.duck.gain;
 p.duckNext??=0;
 while(p.duckNext<list.length&&list[p.duckNext].from<t+75){
  const v=list[p.duckNext++];
  if(v.coach?(!p.audio.coaching||!$('voice').checked||!+$('coachVolume').value):(!p.voice||!+$('verseVolume').value))continue;
  if(v.end<=t)continue;
  const down=Math.max(t,v.from-.13);
  if(t>=v.from)level.setValueAtTime(.32,p.zero+t);
  else{
   level.setValueAtTime(1,p.zero+down);
   level.linearRampToValueAtTime(.32,p.zero+v.from);
  }
  level.setValueAtTime(.32,p.zero+v.end);
  level.linearRampToValueAtTime(1,p.zero+v.end+.28);
 }
}
function queueReadings(p){
 if(!p.started)return;
 queueDucking(p);
 const t=secondsFor(p),g=p.grid;
 while(p.next<g.speech.length&&g.speech[p.next].from<t+75){
  const v=g.speech[p.next++];
  if(v.coach?!p.audio.coaching:!p.voice)continue;
  if(v.end<=t)continue;
  for(const part of v.parts){
   if(part.end<=t)continue;
   const from=Math.max(part.from,t),skip=from-part.from;
   const s=v.coach?sourceFor(p,'coaching',p.coachGain):sourceFor(p,'readings',p.narration);
   s.playbackRate.value=1;
   s.start(p.zero+from,part.offset+skip,part.duration-skip);
  }
 }
}
function watchAudio(p){
 if(playback!==p||!p.started)return;
 const t=secondsFor(p);
 if(p.preview&&t>=p.grid.time){pauseAudio(true);scripture();return}
 if(ctx.state!=='running'||ctx.currentTime===p.lastTime){
  if(performance.now()-p.lastWall>1800){
   audioFailure(p,p.preview?'Preview interrupted. Tap Preview to restart.':'Sound interrupted. Tap Retry Audio.');return;
  }
 }else{p.lastTime=ctx.currentTime;p.lastWall=performance.now()}
 if(p.mode==='auto')scheduleAuto(p);
 queueReadings(p);
 if(p.preview){scripture();soundPhase()}
}
function pulseAudio(p){
 if(playback!==p||!p.started)return;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  if(p.preview)$('beatDots').dataset.index=String(Math.floor(currentBeat())%4);
  else beatWords();
  scripture();
  pulseFrame=requestAnimationFrame(()=>pulseAudio(p));
 }
}
function playAudio(preview=false,previewPosition=0){

 if(preview)pauseVideo();
 if(playback)pauseAudio(true);
 audioIssue='';
 const grid=preview?makeScore(true):currentScore();
 const p=playback={preview,position:preview?previewPosition:elapsed/1000,grid,mode,track:selection(),
  sources:new Set(),audio:{},read:$('scripture').value==='read',started:false,next:0};
 showSound();soundPhase();
 p.timeout=setTimeout(()=>{
  if(playback===p&&!p.started){
   buffers.clear();audioFailure(p,p.preview?'Slow connection. Tap Preview to try again.':'Music is taking too long to load. Tap Retry Audio.');
  }
 },10000);
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!ctx||ctx.state==='closed')ctx=new Audio({latencyHint:'interactive'});
  // Prime playback on the originating tap, before network or decoder work.
  const resume=ctx.resume();
  p.unlockCheck=setTimeout(()=>{
   if(playback===p&&!p.started&&ctx?.state!=='running'){
    audioFailure(p,p.preview?'Sound is paused by your browser. Tap Preview to enable it.':'Sound is paused by your browser. Tap Retry Audio to enable it.');
   }
  },850);
  const prime=ctx.createBufferSource();
  prime.buffer=ctx.createBuffer(1,1,ctx.sampleRate);prime.connect(ctx.destination);
  prime.onended=()=>prime.disconnect();prime.start();
  const ids=musicIds(mode,grid);
  const tasks=ids.map(async id=>{p.audio[id]=await getBuffer(id)});
  if(!preview)tasks.push(getBuffer('coaching').then(b=>p.audio.coaching=b,()=>p.audio.coaching=null));
  if(p.read)tasks.push(getBuffer('readings').then(b=>{p.voice=p.audio.readings=b},()=>{p.voice=null}));
  Promise.all([resume,...tasks]).then(()=>{
   if(playback!==p)return;
   if(ctx.state!=='running')throw Error('Audio suspended');
   clearTimeout(p.unlockCheck);clearTimeout(p.timeout);
   if(p.read&&!p.voice)audioIssue='Readings unavailable. Showing text only.';
   if(!preview&&!p.audio.coaching)audioIssue+=' Instructions unavailable. Use captions or retry.';
   p.master=makeGain(ctx.destination,muted?0:1);
   p.music=makeGain(p.master,Number($('musicVolume').value)/100);
   p.narration=makeGain(p.master,Number($('verseVolume').value)/100);
   p.coachGain=makeGain(p.master,$('voice').checked?+$('coachVolume').value/100:0);
   p.duck=makeGain(p.music);
   p.zero=ctx.currentTime+.045-p.position;
   p.lastTime=ctx.currentTime;p.lastWall=performance.now();
   scheduleSong(p);p.started=true;queueReadings(p);
   p.watch=setInterval(()=>{try{watchAudio(p)}catch{audioFailure(p,'Sound stopped. Try again.')}},100);
   showSound();soundPhase();pulseAudio(p);
  }).catch(()=>audioFailure(p,p.preview?'Audio didn’t load. Tap Preview to try again.':'Audio didn’t load. Tap Retry Audio.'));
 }catch{audioFailure(p,'Audio unavailable. Open in a browser and retry.')}
}
function soundPhase(){
 const p=playback,pre=!!p?.preview;
 $('playing').hidden=!locked();
 $('beatBar').hidden=!pre;
 if(!locked()&&!pre)return;
 const g=currentScore(),t=nowInSong();
 const item=mode==='auto'?nearestBeat(g.tempo(t)):mode==='mix'?catalog.originals[Number(g.beatAt(t)%672>=224)]:selection();
 const label=item.title+(streamFor()?' · Workout ':' · ')+g.tempo(t)+' BPM';
 const status=state==='paused'?'Paused · '+label:audioIssue?audioIssue:
  p&&!p.started?'Preparing '+item.title+'…':label+(muted?' · Muted':(!+$('musicVolume').value?' · Music volume 0%':'')+(p?.read&&!+$('verseVolume').value?' · Readings 0%':''));
 const output=$(pre?'beatLabel':'soundStatus');
 if(output.textContent!==status)output.textContent=status;
 $('retryPlay').hidden=!audioIssue||state!=='running';
 $('muteBeat').hidden=!p?.started||pre;
 $('muteBeat').textContent=(muted?'Unmute':'Mute')+(streamFor()||mode==='silent'?' Voices':'');
}
$('listen').onclick=()=>{
 if(locked()||mode==='silent')return;
 if(playback?.preview){pauseAudio(true);scripture();return}
 muted=false;playAudio(true);
};
$('sound').onchange=()=>setSound($('sound').value);
$('syncBeat').onchange=()=>setSound(mode,false,$('syncBeat').checked);
$('groupSound').onchange=()=>{
 sharedChoice=$('groupSound').value;
 let saved=false;
 try{localStorage.setItem(soundtrackKey,sharedChoice);saved=true}catch{}
 $('groupNote').textContent=(saved?'Saved in this browser. ':'For this visit only. ')+'Applies to workouts saved with “Use Favorites Default”.';
 if(isCustom()&&followingGroup)setSound(sharedChoice,true);
};
$('retryPlay').onclick=()=>{if(state==='running'){tick();if(state==='running'){muted=false;playAudio()}}};
$('muteBeat').onclick=()=>{muted=!muted;updateGains();soundPhase()};
for(const key of ['music','verse'])$(key+'Volume').oninput=()=>{
 $(key+'Level').textContent=$(key+'Volume').value+'%';
 muted=false;updateGains();if(key==='verse')resetDucking(playback);soundPhase();
};
$('scripture').onchange=$('spacing').onchange=()=>{
 saveListening();
 const preview=!!playback?.preview;
 if(state==='running')tick();
 const pos=preview?secondsFor(playback):0;
 pauseAudio(true);score=null;
 if(state==='running'||preview){
  playAudio(preview,pos);
 }
 scripture();soundPhase();
};

// A video has its own player. Opening or closing it never replaces the soundtrack.
let film=null,filmItem=null;
const selected=()=>catalog[collection.value][track.selectedIndex];
function pauseVideo(){
 if(film?.tagName==='IFRAME')closeFilm();
 else if(film&&!film.paused)film.pause();
}
function closeFilm(){
 if(largeBox===$('theater'))exitLarge();
 const old=film;videoSession=film=filmItem=null;
 if(old&&old.tagName!=='IFRAME'){old.pause();old.removeAttribute('src');old.load()}
 player.replaceChildren();
 for(const id of ['theater','filmCaptions','vidOpt','vidReadout','stopMusic'])$(id).hidden=true;
 $('trackFilm').checked=false;$('loadMusic').hidden=false;$('mediaNote').textContent='';
}
function videoChoice(){
 closeFilm();
 const item=selected(),link=$('external');
 const published=(window.herbalRancherVideos||[]).find(v=>item.type==='video'&&v.title===item.title);
 const yt=item.type==='youtube'?item.id:published?.id;
 link.hidden=!yt||!/^[A-Za-z0-9_-]{11}$/.test(yt);
 if(!link.hidden)link.href='https://www.youtube.com/watch?v='+yt;
 else link.removeAttribute('href');
 $('loadMusic').textContent=item.type==='youtube'?'Use Mix in Workout':'▶ Play Video';
 $('mediaNote').textContent=item.type==='youtube'?'Use this mix, then press Play in YouTube. Your workout continues.':'Includes spoken Scripture and English captions.';
}
function videoList(preferred){
 const group=collection.value;
 $('selectionLabel').textContent=group==='praise'?'Studio Video':'YouTube Mix';
 track.replaceChildren();
 for(const item of catalog[group])track.add(new Option(item.title+(item.info?' · '+item.info:''),item.id));
 if(catalog[group].some(item=>item.id===preferred))track.value=preferred;
 videoChoice();
}
function giveVideoFocus(){
 unmountMix();
 if(state==='running')$('pause').onclick();
 if(playback?.preview)pauseAudio(true);
 stopPreview();synth?.cancel();
}
function openFilm(play){
 const item=selected();
 if(item.type==='youtube'){
  closeFilm();page('home');setSound(item.id);go('mixDeck');return;
 }
 closeFilm();filmItem=item;
 const node=film=document.createElement('video');
 node.setAttribute('aria-label',item.title);
 $('theater').hidden=$('filmBar').hidden=$('stopMusic').hidden=false;
 $('filmName').textContent=item.title;$('loadMusic').hidden=true;
 {
  node.controls=true;node.preload='metadata';node.playsInline=true;
  node.poster=paths['poster'+item.id];node.src=paths[item.id];
  attachFilm(node,item.id);filmWords(node,item.id);
  const cc=document.createElement('track');
  cc.kind='captions';cc.srclang='en';cc.label='English';cc.src=paths[item.id==='rebound'?'captions':item.id+'cc'];node.append(cc);
  node.onerror=()=>{if(film===node){$('mediaNote').textContent='Video unavailable. Check the Studio media and try again.';$('loadMusic').hidden=false}};
  node.onplaying=()=>{
   if(film!==node||node.paused)return;
   if(videoSession?.ended){videoSession.ended=false;videoSession.seconds=0;videoSession.mark=null;showFilmEnergy()}
   giveVideoFocus();
  };
 }
 player.append(node);
 if(play&&item.type==='video'){
  node.play()?.catch(()=>{if(film===node)$('mediaNote').textContent='Press Play in the video to start.'});
 }
 $('theater').scrollIntoView({block:'nearest'});
}
collection.onchange=()=>videoList();
track.onchange=videoChoice;
$('external').onclick=()=>{if(selected().type==='youtube'){setSound(selected().id);unmountMix()}else giveVideoFocus()};
$('loadMusic').onclick=()=>openFilm(true);
$('stopMusic').onclick=()=>{closeFilm();videoChoice()};
function initialSelection(){
 const id=new URLSearchParams(location.search).get('track');
 const key=Object.keys(catalog).find(k=>catalog[k].some(t=>t.id===id));
 const movie=key&&['praise','christian','dance'].includes(key);
 collection.value=movie?key:'praise';videoList(id);
 if(movie){openPanel('videos');if(key==='praise')openFilm(false)}
 else if(key){setSound(id,false,true);openPanel('music')}
 else if(['#library','#music','#videos'].includes(location.hash))openPanel(location.hash.slice(1));
}

let largeBox=null,returnButton=null;
function setLarge(box,button){
 largeBox=box;returnButton=button;$('addWeight').hidden=true;
 box.classList.add('is-large');document.documentElement.classList.add('studio-wide');
 button.textContent='Exit';button.setAttribute('aria-label','Exit Large View');
 button.title='Exit Large View';button.focus();
}
function cleanLarge(){
 if(!largeBox)return;
 const b=returnButton;
 if(b===$('stageLarge')){b.innerHTML=expandIcon;b.setAttribute('aria-label','Enlarge Workout');b.title='Enlarge Workout'}
 else {b.textContent='Full Screen';b.setAttribute('aria-label','Full Screen');b.title='Full Screen'}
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
 for(const key of ['goWorkout','goMusic','goVideos','goLibrary']){
  if(key===id)$(key).setAttribute('aria-current','location');else $(key).removeAttribute('aria-current');
 }
}
function openPanel(id){
 if(id==='music'){page('home');$('music').open=true;nav('goMusic');go('music');return}
 const lib=id==='library';
 if(lib){
  const item=plan.slice(index).find(s=>s.kind==='work');
  if(item)listSurface(Number(item.mat),item.name);
 }
 $(id).open=true;nav(lib?'goLibrary':'goVideos');
 $(id).scrollIntoView({block:'start'});
}
$('music').ontoggle=()=>{
 if($('music').open)nav('goMusic');
 else{
  if(playback?.preview){pauseAudio(true);scripture()}
  if($('goMusic').hasAttribute('aria-current'))nav('goWorkout');
 }
};
$('goWorkout').onclick=()=>{$('music').open=false;nav('goWorkout');page('home')};
$('goLibrary').onclick=()=>openPanel('library');
$('goMusic').onclick=()=>openPanel('music');
$('goVideos').onclick=()=>openPanel('videos');
$('library').ontoggle=()=>{
 if(!$('library').open)stopPreview();
 nav($('library').open?'goLibrary':'goWorkout');
};
$('videos').ontoggle=()=>{if(!$('videos').open)pauseVideo();nav($('videos').open?'goVideos':'goWorkout')};
$('return').onclick=()=>{stopPreview();page('home');nav('goWorkout')};
$('toTimer').onclick=()=>{$('music').open=false;nav('goWorkout');go('session')};
$('backToTimer').onclick=()=>{pauseVideo();page('home');nav('goWorkout')};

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
 const seg=plan[index],beat=currentBeat();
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
const videoLines={rebound:filmCues,...{"walk": [[4.286, 9.691, "God is our refuge and strength, a very present help in trouble. — Psalm 46:1 KJV"], [17.143, 22.637, "This is the day which the LORD hath made; we will rejoice and be glad in it. — Psalm 118:24 KJV"], [47.143, 51.716, "The LORD is my shepherd; I shall not want. — Psalm 23:1 KJV"], [68.571, 73.783, "I can do all things through Christ which strengtheneth me. — Philippians 4:13 KJV"], [90.0, 95.485, "Serve the LORD with gladness: come before his presence with singing. — Psalm 100:2 KJV"], [107.143, 111.518, "We love him, because he first loved us. — 1 John 4:19 KJV"]], "joy": [[4.286, 6.86, "Rejoice evermore. — 1 Thessalonians 5:16 KJV"], [25.714, 30.837, "Thy word is a lamp unto my feet, and a light unto my path. — Psalm 119:105 KJV"], [47.143, 53.317, "I will bless the LORD at all times: his praise shall continually be in my mouth. — Psalm 34:1 KJV"], [68.571, 73.548, "My help cometh from the LORD, which made heaven and earth. — Psalm 121:2 KJV"], [87.857, 92.823, "Let every thing that hath breath praise the LORD. Praise ye the LORD. — Psalm 150:6 KJV"], [107.143, 109.819, "Pray without ceasing. — 1 Thessalonians 5:17 KJV"]]}};
function filmWords(node,id,frameTime){
 if(!node)return;
 const show=!!videoLines[id];
 $('filmCaptions').hidden=!show;
 $('filmText').hidden=!captionsOn;
 if(!show||!captionsOn)return;
 const time=frameTime??(node.currentTime||0);
 const cue=videoLines[id].find(parts=>parts[0]<=time&&parts[1]>time);
 const line=cue?cue[2]:node.ended?'Video complete':node.paused?'Press Play for captions':'♪ Instrumental ♪';
 if($('filmText').textContent!==line)$('filmText').textContent=line;
}
function syncCC(){
 for(const id of ['captions','filmCC'])$(id).setAttribute('aria-pressed',String(captionsOn));
 if(videoSession){filmWords(videoSession.node,filmItem?.id);videoSession.watch?.()}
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
