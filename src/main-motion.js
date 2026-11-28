import './motion-en.css';
import {initOrderForm} from './order-form.js';
import {translations, formLabels} from './motion-locales.js';
export function initMotion({packages,addons,faqs,process}, language='en') {
const t = key => translations[language]?.[key] ?? key;
const locale = {en:'en-IE',pl:'pl-PL',de:'de-DE',fr:'fr-FR',no:'nb-NO'}[language];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=x=>Math.max(0,Math.min(1,x));const frames=new Map(),c=$('#canvas'),ctx=c.getContext('2d'),stage=$('.stage'),film=$('.film');let p=0,target=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,drawn=-1;function load(n){if(n<0||n>216||frames.has(n))return;let im=new Image();frames.set(n,im);im.src='/motion/frames/'+String(n+1).padStart(3,'0')+'.webp'}for(let n=0;n<217;n+=6)load(n);function draw(){let n=Math.round(p*216);for(let i=-8;i<=8;i++)load(n+i);let best=-1,d=999;for(let [k,v] of frames)if(v.complete&&v.naturalWidth&&Math.abs(k-n)<d){best=k;d=Math.abs(k-n)}if(best>=0&&best!==drawn){ctx.drawImage(frames.get(best),0,0,1280,720);drawn=best}stage.style.setProperty('--p',p);const scenes=$$('.scene');const count=scenes.length||1;let a=count===1?0:(p<.34?0:p<.69?1:2);scenes.forEach((s,i)=>{const visible=matchMedia('(prefers-reduced-motion: reduce)').matches||i===a;s.classList.toggle('active',visible);s.inert=!visible});$('#bar').style.width=p*100+'%';$('#chapter').textContent=String(a+1).padStart(2,'0')+' / '+String(count).padStart(2,'0')}function tick(){if(!paused){target=clamp(-film.getBoundingClientRect().top/Math.max(1,film.offsetHeight-stage.offsetHeight));p+=(target-p)*.14;if(Math.abs(target-p)<.0008)p=target}draw();requestAnimationFrame(tick)}tick();$('#pause').onclick=()=>{paused=!paused;$('#pause').textContent=paused?t('Resume motion'):t('Pause motion')};
const englishSteps=[{title:'Direction.',desc:'We clarify the offer, audience and next step before anything gets designed.',tag:'Clarity first',bullets:['Offer focus','Audience fit','Primary CTA'],image:'/motion/process2/guide.webp'},{title:'Structure.',desc:'We shape the content and user flow so every section has a job to do.',tag:'Message architecture',bullets:['Page outline','Content hierarchy','Conversion path'],image:'/motion/process2/architect.webp'},{title:'Production.',desc:'We design and build the site, adding motion only where it strengthens the experience.',tag:'Craft and build',bullets:['Responsive design','Frontend build','Purposeful motion'],image:'/motion/process2/guardian.webp'},{title:'Launch.',desc:'We test, publish and hand everything over cleanly, with support after go-live.',tag:'Go live well',bullets:['Testing and QA','Launch and handoff','2 hours consultation'],image:'/motion/process2/launch.webp'}];
const processDetails={
 pl:[['Ustalamy cel','Analiza odbiorców i oferty','Główne wezwanie do działania','Cele strony'],['Struktura treści','Hierarchia informacji','Plan sekcji','Ścieżka do kontaktu'],['Projekt i realizacja','Responsywny design','Wdrożenie frontendu','Animacje i interakcje'],['Publikacja','Testy i kontrola jakości','Publikacja i przekazanie dostępu','2 godziny konsultacji']],
 de:[['Klare Ziele','Zielgruppe und Angebot','Primärer Handlungsaufruf','Ziele der Website'],['Inhaltsstruktur','Informationshierarchie','Abschnittsplanung','Nutzerführung'],['Design und Umsetzung','Responsives Design','Frontend-Entwicklung','Animationen und Interaktionen'],['Veröffentlichung','Tests und Qualitätssicherung','Launch und Übergabe','2 Stunden Beratung']],
 fr:[['Objectifs clairs','Public et offre','Appel à l’action principal','Objectifs du site'],['Structure du contenu','Hiérarchie de l’information','Plan des sections','Parcours utilisateur'],['Design et réalisation','Design responsive','Développement frontend','Animations et interactions'],['Mise en ligne','Tests et contrôle qualité','Publication et remise des accès','2 heures de consultation']],
 no:[['Klare mål','Målgruppe og tilbud','Primær handlingsoppfordring','Mål for nettsiden'],['Innholdsstruktur','Informasjonshierarki','Plan for seksjoner','Brukerreise'],['Design og utvikling','Responsivt design','Frontend-utvikling','Animasjoner og interaksjoner'],['Lansering','Testing og kvalitetssikring','Publisering og overlevering','2 timer konsultasjon']]
};
const steps=englishSteps.map((item,i)=>language==='en'?item:{...item,title:process?.[i]?.[1]||item.title,desc:i===3?({pl:'Testujemy, publikujemy i przekazujemy stronę wraz z 2 godzinami konsultacji.',de:'Wir testen, veröffentlichen und übergeben die Website inklusive zwei Stunden Beratung.',fr:'Nous testons, publions et remettons le site avec deux heures de consultation.',no:'Vi tester, publiserer og overleverer nettsiden med to timer rådgivning.'}[language]||item.desc):(process?.[i]?.[2]||item.desc),tag:processDetails[language]?.[i]?.[0]||item.tag,bullets:processDetails[language]?.[i]?.slice(1)||item.bullets});
const work=$('.work');let step=-1;
const processAssets=steps.map(({image})=>{const img=new Image();img.src=image;return img;});
$('#worknav').innerHTML=steps.map((x,i)=>`<button type="button" class="process-tab" data-step="${i}" aria-pressed="false"><span class="tab-no">0${i+1}</span><span class="tab-text"><strong>${x.title.replace(/\.$/,'')}</strong><small>${x.tag}</small></span></button>`).join('');
function showStep(i){if(step===i)return;const direction=i>step?1:-1;step=i;const current=steps[i];$('#stepno').textContent=`0${i+1} / 04`;$('#stepname').textContent=current.title;$('#stepdesc').textContent=current.desc;const img=$('#processimg'); if(img){img.src=current.image; img.alt=current.title; img.classList.remove("step-in"); void img.offsetWidth; if(!paused)img.classList.add("step-in");} if(!paused&& !matchMedia('(prefers-reduced-motion: reduce)').matches){$('.process-info')?.animate([{opacity:.25,transform:`translateX(${direction*16}px)`},{opacity:1,transform:'translateX(0)'}],{duration:330,easing:'cubic-bezier(.2,.75,.25,1)'})} const tag=$('#steptag'); if(tag) tag.textContent=current.tag; const list=$('#stepbullets'); if(list) list.innerHTML=(current.bullets||[]).map(item=>`<li>${item}</li>`).join('');$$('[data-step]').forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',String(i===j))})}
// Horizontal process timeline with bounded previous/next navigation and swipe.
const prevStep=$('#processprev'),nextStep=$('#processnext');
function syncProcessControls(){prevStep.disabled=step<=0;nextStep.disabled=step>=steps.length-1;}
prevStep.onclick=()=>{showStep(Math.max(0,step-1));syncProcessControls()};
nextStep.onclick=()=>{showStep(Math.min(steps.length-1,step+1));syncProcessControls()};
let swipeStart=null;const processVisual=$('.work-visual');
processVisual.addEventListener('touchstart',e=>{swipeStart=e.changedTouches[0].clientX},{passive:true});
processVisual.addEventListener('touchend',e=>{if(swipeStart===null)return;const dx=e.changedTouches[0].clientX-swipeStart;swipeStart=null;if(Math.abs(dx)>65){showStep(Math.max(0,Math.min(steps.length-1,step+(dx<0?1:-1))));syncProcessControls()}},{passive:true});
showStep(0);
syncProcessControls();$('#worknav').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=e.key==='Home'?0:e.key==='End'?steps.length-1:Math.max(0,Math.min(steps.length-1,step+(e.key==='ArrowRight'?1:-1)));showStep(i);syncProcessControls();$(`[data-step="${i}"]`).focus()});$$('[data-step]').forEach(b=>b.onclick=()=>{showStep(+b.dataset.step);syncProcessControls()});
const processImage=$('#processimg');
const plaque=$('.process-frame');
plaque.addEventListener('pointermove',e=>{if(paused||e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=plaque.getBoundingClientRect();plaque.style.setProperty('--process-tilt',((e.clientX-r.left)/r.width-.5)*18+'deg');plaque.style.setProperty('--process-pitch',((e.clientY-r.top)/r.height-.5)*-12+'deg')});
plaque.addEventListener('pointerleave',()=>{plaque.style.setProperty('--process-tilt','0deg');plaque.style.setProperty('--process-pitch','0deg')});
const revealTargets=$$('.intro h2,.audience-heading h2,.lab-head h2,.work-top h2,.builder-heading h2,.motion-faq h2,.close .final-copy h2');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:.4,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:450,easing:'ease-out'});observer.unobserve(e.target)}}),{threshold:.15});
 revealTargets.forEach(el=>observer.observe(el));
}
const pk=packages.map(x=>[x.id,x.name,x.price,x.desc]);
const ex=[...addons.map(x=>[x.id,x.name,x.price]),['rush',t('Express delivery'),0]];
const maps={landing:[['01',t('Landing'),t('Offer / contact')]],business:[['01',t('Home'),t('Introduction')],['02',t('Services'),t('Your offer')],['03',t('About'),t('Your business')],['04',t('FAQ'),t('Key questions')],['05',t('Contact'),t('Get in touch')]],shop:[['01',t('Storefront'),t('Collections')],['02',t('Product'),t('Product details')],['03',t('Cart'),t('Order review')],['04',t('Checkout'),t('Payment')]]};
let chosen='landing',cost=packages[0].price,exploded=false,selectedPage=0;
const money=n=>new Intl.NumberFormat(locale,{style:'currency',currency:language==='pl'?'PLN':'EUR',minimumFractionDigits:0,maximumFractionDigits:2}).format(n);
$('#choices').innerHTML=pk.map(x=>`<button type="button" class="choice" data-id="${x[0]}" aria-pressed="false"><strong>${x[1]}</strong><small>${t('From')} ${money(x[2])}</small></button>`).join('');
$('#extras').innerHTML=ex.map(x=>`<label><input type="checkbox" value="${x[0]}"><span>${x[1]}</span><b>${x[0]==='rush'?'+50%':'+'+money(x[2])}</b></label>`).join('');
function updateMap(){let pages=maps[chosen],page=pages[selectedPage]||pages[0],motion=$('#extras input[value=motion]').checked,booking=$('#extras input[value=booking]').checked;$('#quotevisual').dataset.format=chosen;$('#quotevisual').classList.toggle('exploded',exploded);$('#quotevisual').innerHTML=`<div class="map-stage"><div class="map-index">${page[0]}<span> / ${String(pages.length).padStart(2,'0')}</span></div><div class="map-screen"><div class="map-window"><span>${t('Website outline')}</span><span>${page[1]}</span></div><div class="map-content"><div class="map-layer layer-message"><small>${t('Content')}</small><strong>${page[1]}<i>.</i></strong><span>${page[2]}</span></div><div class="map-layer layer-layout"><small>${t('Layout')}</small><span>${t('Responsive design')}</span><span>${t('Desktop / mobile')}</span></div><div class="map-layer layer-action"><small>${t('Interaction')}</small><span>${booking?t('Booking integration'):chosen==='shop'?t('Commerce flow'):t('Clear call to action')}</span><span>${motion?t('Motion enabled'):t('Standard')}</span></div></div></div><div class="map-pages" role="group" aria-label="${t('Preview a page')}">${pages.map((v,i)=>`<button type="button" data-page="${i}" aria-pressed="${selectedPage===i}"><span>${v[0]}</span>${v[1]}</button>`).join('')}</div></div>`;$('#mapcaption').textContent=chosen==='landing'?t('Single-page structure'):chosen==='business'?t('Multi-page structure'):t('Commerce journey');$$('[data-page]').forEach(b=>b.onclick=()=>{selectedPage=+b.dataset.page;updateMap();$(`[data-page="${selectedPage}"]`).focus()})}
function update(){let a=pk.find(x=>x[0]===chosen),e=$$('#extras input:checked').map(b=>ex.find(x=>x[0]===b.value));cost=(a[2]+e.reduce((s,x)=>s+x[2],0))*(e.some(x=>x[0]==='rush')?1.5:1);$('#total').textContent=money(cost);$('#summary').textContent=[a[1],...e.map(x=>x[1])].join(' / ');$$('.choice').forEach(b=>{b.classList.toggle('active',b.dataset.id===chosen);b.setAttribute('aria-pressed',String(b.dataset.id===chosen))});updateMap()}
$$('.choice').forEach(b=>b.onclick=()=>{chosen=b.dataset.id;selectedPage=0;update()});$$('#extras input').forEach(b=>b.onchange=update);$$('[data-pick]').forEach(b=>b.onclick=e=>{e.preventDefault();chosen=b.dataset.pick==='motion'?'business':b.dataset.pick;selectedPage=0;$('#extras input[value=motion]').checked=b.dataset.pick==='motion';update();$('#builder').scrollIntoView({behavior:paused?'auto':'smooth'})});$('#viewtoggle').onclick=()=>{exploded=!exploded;$('#viewtoggle').setAttribute('aria-pressed',String(exploded));$('#viewtoggle').textContent=exploded?t('Flat view'):t('Explode view');$('#quotevisual').classList.toggle('exploded',exploded)};const initialService=new URLSearchParams(location.search).get("service");if(["landing","business","shop","motion"].includes(initialService)){chosen=initialService==="motion"?"business":initialService;$("#extras input[value=motion]").checked=initialService==="motion";}update();initOrderForm({labels:formLabels[language],language,getSelection:()=>({selected:packages.find(x=>x.id===chosen),selectedExtras:addons.filter(x=>$('#extras input[value='+x.id+']').checked),total:cost,rush:$('#extras input[value=rush]').checked}),money});

const lab=$('.kinetic-lab'), ls=$('.lab-stage'), lt=$('.lab-track');let labIndex=0;const desktop=()=>innerWidth>760&&innerHeight>650&&!matchMedia('(prefers-reduced-motion: reduce)').matches;function labUpdate(){if(!desktop()){lt.style.setProperty('--lab-x','0px');$$('.lab-panel').forEach(el=>el.inert=false);return}let q=clamp(-lab.getBoundingClientRect().top/Math.max(1,lab.offsetHeight-ls.offsetHeight));lt.style.setProperty('--lab-x',(-q*2*lt.clientWidth)+'px');ls.style.setProperty('--lab-progress',q*100+'%');labIndex=Math.round(q*2);$('#labcount').textContent='0'+(labIndex+1)+' / 03';$('#labprev').disabled=labIndex===0;$('#labnext').disabled=labIndex===2;$$('.lab-panel').forEach((el,i)=>el.inert=i!==labIndex)}function goLab(i){scrollTo({top:lab.offsetTop+(lab.offsetHeight-ls.offsetHeight)*clamp(i/2),behavior:'smooth'})}$('#labprev').onclick=()=>goLab(labIndex-1);$('#labnext').onclick=()=>goLab(labIndex+1);addEventListener('scroll',labUpdate,{passive:true});addEventListener('resize',()=>{$$('.lab-panel').forEach(x=>x.inert=false);labUpdate()});labUpdate();$$('.lab-art').forEach(el=>{el.onpointermove=e=>{if(!desktop()||paused)return;let r=el.getBoundingClientRect();el.style.setProperty('--tilt-y',((e.clientX-r.left)/r.width-.5)*24+'deg');el.style.setProperty('--tilt-x',((e.clientY-r.top)/r.height-.5)*-18+'deg')};el.onpointerleave=()=>{el.style.setProperty('--tilt-x','0deg');el.style.setProperty('--tilt-y','0deg')}});$$('.mock-action').forEach(b=>b.onclick=()=>{b.nextElementSibling.hidden=!b.nextElementSibling.hidden});$('#labscrub').oninput=e=>$('#labframe').src='/motion/frames/'+String(e.target.value).padStart(3,'0')+'.webp';
$('#motion-faq-list').innerHTML=faqs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
// Audience selection uses the existing data-pick handlers and production pricing.
const audienceButtons=$$('.audience-choice'), audiencePanels=$$('.audience-panel');
function showAudience(index){audienceButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));audiencePanels.forEach((panel,i)=>{panel.hidden=i!==index;});}
audienceButtons.forEach((button,i)=>button.addEventListener('click',()=>showAudience(i)));
$$('.audience-art').forEach(el=>{el.addEventListener('pointermove',e=>{if(paused||!desktop())return;const r=el.getBoundingClientRect();el.style.setProperty('--audience-y',((e.clientX-r.left)/r.width-.5)*12+'deg');el.style.setProperty('--audience-offset',((e.clientY-r.top)/r.height-.5)*-12+'px')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--audience-y','0deg');el.style.setProperty('--audience-offset','0px')})});
const aliases={arena:'benefits',metoda:'process',wycena:'pricing',start:'contact',hero:'top'};
function normalizeHash(){const key=location.hash.slice(1);if(aliases[key]){history.replaceState(null,'',location.pathname+location.search+'#'+aliases[key]);document.getElementById(aliases[key])?.scrollIntoView();}}normalizeHash();addEventListener('hashchange',normalizeHash);
function updateLanguageLinks(){const key=({who:'who',services:'services',builder:'builder',pricing:'builder',benefits:'benefits',process:'process',faq:'faq',contact:'contact'})[location.hash.slice(1)];$$('.lang-menu a,.footer-languages a').forEach(a=>{const url=a.getAttribute('href').split('#')[0];a.setAttribute('href',url+(key?'#'+key:''))});}updateLanguageLinks();addEventListener('hashchange',updateLanguageLinks);


const quickForm=document.getElementById('quick-lead-form');
if(quickForm){
  const quickStatus=document.getElementById('quick-status');
  const quickMessages={
    en:{sending:'Sending...',success:'Thanks — we received your message.',failure:'Something went wrong. Please try again or email us directly.'},
    pl:{sending:'Wysyłanie...',success:'Dziękujemy — otrzymaliśmy Twoją wiadomość.',failure:'Coś poszło nie tak. Spróbuj ponownie lub napisz do nas bezpośrednio.'},
    de:{sending:'Wird gesendet...',success:'Danke — wir haben Ihre Nachricht erhalten.',failure:'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt.'},
    fr:{sending:'Envoi...',success:'Merci — nous avons bien reçu votre message.',failure:'Une erreur est survenue. Réessayez ou écrivez-nous directement.'},
    no:{sending:'Sender...',success:'Takk — vi har mottatt meldingen din.',failure:'Noe gikk galt. Prøv igjen eller send oss en e-post direkte.'}
  };
  const qm=quickMessages[language]||quickMessages.en;
  quickForm.addEventListener('submit', async event=>{
    event.preventDefault();
    if(!quickForm.reportValidity()) return;
    quickStatus.textContent=qm.sending;
    const submit=quickForm.querySelector('[type="submit"]');
    if(submit.disabled)return;
    submit.disabled=true;
    const fd=new FormData(quickForm);
    fd.append('_subject','SiteWarrior quick lead');
    fd.append('language',language);
    fd.append('page_url',location.href);
    try{
      const res=await fetch('https://formspree.io/f/mjyyrqal',{method:'POST',body:fd,headers:{Accept:'application/json'}});
      if(!res.ok) throw new Error('HTTP '+res.status);
      quickForm.reset();
      quickStatus.textContent=qm.success;
    }catch(err){
      console.error(err);
      quickStatus.textContent=qm.failure;
    }finally{submit.disabled=false;}
  });
}

}
