(()=>{'use strict';
const root=document.getElementById('hr-fitness-video-library');
if(!root)return;
// Publisher links only. No video/audio downloads, embedded sound or autoplay.
const videos=[
{title:'15-Minute Fast Walk',creator:'growwithjo',type:'cardio',impact:'low',effort:'moderate',duration:'15 min',gear:'None',desc:'Fast walking and standing moves; no jumping required.',url:'https://www.youtube.com/watch?v=out05p3_t5k'},
{title:'African Dance Workout: Let’s Shine',creator:'Kukuwa Fitness',type:'cardio',impact:'medium',effort:'moderate',duration:'15 min',gear:'None',desc:'Lively dance footwork. Use step-touch instead of any hops; impact varies with your movement.',url:'https://www.youtube.com/watch?v=q7ytBN8eaiM'},
{title:'Sweaty Cardio & Abs',creator:'Sydney Cummings Houdyshell',type:'cardio',impact:'high',effort:'high',duration:'Session',gear:'None; towel optional',desc:'Includes rotating jumping jacks, high knees and floor work. For experienced exercisers.',url:'https://www.youtube.com/watch?v=V9Xt3mZebTk'},
{title:'Beginner Step: No Jumping',creator:'AngieFitnessTV',type:'step',impact:'low',effort:'light',duration:'22 min',gear:'Floor / no bench',desc:'Learn basic footwork on the floor before using a platform.',url:'https://www.youtube.com/watch?v=Un7zOjgo1Rg'},
{title:'Beginner Hip-Hop Step With Kebrina',creator:'Steppin’ On Business',type:'step',impact:'medium',effort:'moderate',duration:'14 min',gear:'Aerobic step',desc:'Beginner choreography with group energy. Use a low step or practice on the floor; exact impact not verified.',url:'https://www.youtube.com/watch?v=1txsO6wWzIs'},
{title:'Basic to Intermediate Step',creator:'Jenny Ford Fitness',type:'step',impact:'medium',effort:'moderate',duration:'43 min',gear:'Aerobic step',desc:'Includes combinations and a power section with hop kicks; choose grounded modifications.',url:'https://www.youtube.com/watch?v=2FBL92VJqJM'},
{title:'Power Step Aerobics',creator:'Kathy Smith',type:'step',impact:'high',effort:'high',duration:'Session',gear:'Aerobic step',desc:'Progressive patterns with optional leaps, runs and jumps. Publisher’s page.',url:'https://www.kathysmith.com/power-step-aerobics/'},
{title:'15-Minute Beginner Rebounder',creator:'Earth & Owl',type:'rebound',impact:'low',effort:'light',duration:'15 min',gear:'Rebounder',desc:'Gentle grounded movement, no jumping required.',url:'https://www.youtube.com/watch?v=eOBXJZNa9zw'},
{title:'Intermediate Rebounder Cardio',creator:'Michelle Briehler',type:'rebound',impact:'medium',effort:'moderate',duration:'20 min',gear:'Rebounder',desc:'Basic trampoline cardio patterns with a faster pace. Adjust bounce height and tempo.',url:'https://www.youtube.com/watch?v=QunNg_SIopw'},
{title:'Advanced Rebounder Cardio HIIT',creator:'Michelle Briehler',type:'rebound',impact:'high',effort:'high',duration:'15 min',gear:'Rebounder',desc:'Advanced cardio intervals. High bounce/effort selection; not a measure of floor impact.',url:'https://www.youtube.com/watch?v=Ktd8jMDq7es'}
];
const $=s=>root.querySelector(s);
const state={type:'all',impact:'all',effort:'all'};
const names={cardio:'Cardio',step:'Step',rebound:'Rebound',low:'Low',medium:'Medium',high:'High',light:'Light',moderate:'Moderate'};
const create=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
function render(){
 const chosen=videos.filter(v=>Object.keys(state).every(k=>state[k]==='all'||state[k]===v[k]));
 const out=$('[data-results]');out.replaceChildren();
 $('[data-count]').textContent=chosen.length+' video'+(chosen.length===1?'':'s');
 $('[data-impact-help]').textContent=state.type==='rebound'?'Rebound choices mean grounded / moderate bounce / advanced bounce, not measured joint impact.':'Impact guides movement: low = grounded, medium = mixed or modified, high = jumping/power. Rebound cards instead indicate bounce level. These are approximate catalog labels, not measured joint forces or an exercise prescription.';
 chosen.forEach(v=>{
   const card=create('article',null,'hrfv-card'),pills=create('div',null,'hrfv-pills');
   pills.append(create('span',names[v.type]),create('span',names[v.impact]+(v.type==='rebound'?' Bounce':' Impact')),create('span',names[v.effort]+' Effort'));
   const h=create('h4',v.title),creator=create('p',v.creator+' · '+v.duration,'hrfv-sub'),desc=create('p',v.desc),gear=create('p','Equipment: '+v.gear,'hrfv-sub');
   const a=create('a','Open Video ↗','hrfv-link');a.href=v.url;a.target='_blank';a.rel='noopener noreferrer';
   a.addEventListener('click',()=>{
      // Use the existing pause control when a guided workout is running.
      const pause=document.getElementById('pause');
      if(pause&&!pause.hidden&&!pause.disabled&&pause.textContent.trim()==='Pause')pause.click();
   });
   card.append(pills,h,creator,desc,gear,a);out.append(card);
 });
 if(!chosen.length)out.append(create('p','No videos match these filters. Try All Efforts or another impact.','hrfv-empty'));
}
for(const k of Object.keys(state))$('[data-filter="'+k+'"]').addEventListener('change',e=>{state[k]=e.target.value;render()});
$('[data-reset]').addEventListener('click',()=>{for(const k of Object.keys(state)){state[k]='all';$('[data-filter="'+k+'"]').value='all'}render()});
render();
})();
