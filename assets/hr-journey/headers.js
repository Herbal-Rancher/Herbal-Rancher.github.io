/* Progressive enhancement: no page content replacement, dependencies, storage or network calls. */
(function(){
  'use strict';
  if(window.hrJourneyHeaders)return;
  const script=document.currentScript;
  const settings=script?{...script.dataset}:{};
  const labels={home:'Herbal Rancher',bible:'Bible Study',network:'Network Technology','network-lab':'Network Technology',security:'Cybersecurity','security-lab':'Cybersecurity',wellness:'Wellness',fitness:'Wellness',nutrition:'Wellness',trading:'Trading',technology:'Technology Portfolio',career:'Career & Education'};
  const aliases={'network-plus':'network',networking:'network','security-plus':'security',cybersecurity:'security',portfolio:'technology',tech:'technology',finance:'trading',health:'wellness'};
  function normalize(v){const key=String(v||'').trim().toLowerCase();return Object.hasOwn(labels,key)?key:Object.hasOwn(aliases,key)?aliases[key]:'';}
  function routeFamily(path){
    const seg=path.toLowerCase().split('/').filter(Boolean).join('/');
    if(/(^|\/)(bible(?:-study)?|scripture|faith)(\/|$)/.test(seg))return 'bible';
    if(/(^|\/)(security(?:-portfolio|-plus)?|cybersecurity|cyber-security)(\/|$)/.test(seg))return /lab|practice|readiness|projects/.test(seg)?'security-lab':'security';
    if(/(^|\/)(network(?:-portfolio|-plus|-technology)?|networking)(\/|$)/.test(seg))return /lab|practice|readiness|simulator/.test(seg)?'network-lab':'network';
    if(/(^|\/)(fitness|fitness-studio)(\/|$)/.test(seg))return 'fitness';
    if(/(^|\/)(nutrition|nutrition-studio|healthy-eating)(\/|$)/.test(seg))return 'nutrition';
    if(/(^|\/)(wellness|health)(\/|$)/.test(seg))return 'wellness';
    if(/(^|\/)(trading|trading-journey|finance|investing|stock-market)(\/|$)/.test(seg))return 'trading';
    if(/(^|\/)(career|education|calbright|resume|certifications)(\/|$)/.test(seg))return 'career';
    if(/(^|\/)(technology|tech|portfolio|tech-portfolio|projects)(\/|$)/.test(seg))return 'technology';
    return '';
  }
  const descriptions={
    'bible study':'Observe carefully. Interpret in context. Live what you learn.',
    'bible learning and study center':'Observe carefully. Interpret in context. Live what you learn.',
    'network+ certification study center':'Study, practice and master essential networking concepts.',
    'security+ certification study center':'Develop cybersecurity knowledge and apply it through practice.',
    'network readiness lab':'Practice networking skills, review results and strengthen your understanding.',
    'security test readiness lab':'Apply security concepts through practice and review.',
    'fitness studio':'Build your routine, train at your pace and review your progress.',
    'wellness studio':'Build healthy habits with practical tools and guided activities.',
    'nutrition studio':'Explore nourishment, balanced habits and informed choices.',
    'trading journey':'Learn market concepts, practice analysis and manage risk.',
    'technology portfolio':'Explore technical projects, hands-on labs and professional learning.'
  };
  function visible(el){return el&&!el.closest('[hidden],[aria-hidden="true"],[data-hr-journey-skip]')&&getComputedStyle(el).display!=='none';}
  function findHero(){
    const explicit=document.querySelector('[data-hr-journey-header]');
    if(visible(explicit)&&explicit.querySelector('h1')&&!explicit.closest('.site-header,.site-nav'))return explicit;
    const main=document.querySelector('main')||document.querySelector('.page-content');
    if(!main)return null;
    // Prefer one existing page-level H1 container, not an arbitrary content section.
    const candidates=Array.from(main.querySelectorAll('.hr-hero,.journey-hero,.page-hero,.hero,.post-header,.page-header'))
      .filter(el=>visible(el)&&el.querySelector('h1')&&!el.closest('.site-header,.site-nav,aside,nav,details,dialog'));
    if(candidates.length===1)return candidates[0];
    if(candidates.length>1){
      const first=candidates.find(el=>candidates.every(other=>other===el||other.contains(el)));
      return first||null; // Do not make an ambiguous choice.
    }
    const h1=main.querySelector('.home > h1.page-heading');
    if(visible(h1)&&main.querySelectorAll('h1').length===1){
      const holder=document.createElement('header');h1.before(holder);holder.append(h1);return holder;
    }
    return null;
  }
  function mount(){
    const siteHeader=document.querySelector('.site-header');
    if(siteHeader&&getComputedStyle(siteHeader).position==='static')siteHeader.classList.add('hr-position-menu');
    // The v0.9.2 Bible banner is the reference design and is already complete.
    if(document.getElementById('blc-top'))return;
    const hero=findHero();
    if(!hero||hero.classList.contains('hr-journey-hero'))return;
    const title=hero.querySelector('h1');
    if(!visible(title))return;
    const route=routeFamily(location.pathname);
    const pageFamily=normalize(settings.hrJourney);
    const routeTheme=normalize(settings.hrTheme);
    const family=normalize(hero.dataset.hrJourney)||pageFamily||route||routeTheme||'home';
    hero.dataset.hrJourney=family;
    hero.classList.add('hr-journey-hero');
    title.classList.add('hr-journey-title');
    // Existing labels and subtitles are preserved, not replaced.
    const kicker=hero.querySelector('.hr-journey-kicker,.kicker,.eyebrow,[data-hr-kicker],small');
    if(kicker&&!kicker.closest('a,button'))kicker.classList.add('hr-journey-kicker');
    else{
      const p=document.createElement('p');p.className='hr-journey-kicker';
      p.textContent=settings.hrLabel||(family==='home'?'Herbal Rancher':'Herbal Rancher / '+labels[family]);
      title.before(p);
    }
    const subtitle=hero.querySelector('.hr-journey-subtitle,.hero-subtitle,.page-description,.subtitle,[data-hr-subtitle]')||Array.from(hero.querySelectorAll('p')).find(p=>!p.matches('.hr-journey-kicker,.post-meta,.eyebrow,.kicker')&&!p.querySelector('a,button,input')&&p.textContent.trim());
    if(subtitle)subtitle.classList.add('hr-journey-subtitle');
    else{
      const caption=settings.hrSubtitle||descriptions[title.textContent.trim().toLowerCase()];
      if(caption){const p=document.createElement('p');p.className='hr-journey-subtitle';p.textContent=caption;title.after(p);}
    }
  }
  window.hrJourneyHeaders={mount,routeFamily};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
