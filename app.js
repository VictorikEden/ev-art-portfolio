const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const assetRelease = document.currentScript?.dataset.release;
function siteAsset(url){
  if(!assetRelease || typeof url !== 'string' || !/^(?:\.\/)?assets\//.test(url)) return url;
  const [path, fragment] = url.split('#', 2);
  return path + (path.includes('?') ? '&' : '?') + 'v=' + assetRelease +
    (fragment === undefined ? '' : '#' + fragment);
}
const money=n=>'₦'+n.toLocaleString('en-NG');
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={industries:'M3 21h18M4 21V7h9v14m0-9h7v9M7 10h3m-3 4h3m-3 4h3m6-3h1m-1 3h1',whatsapp:'M21 11.5a9 9 0 0 1-13.4 7.8L3 21l1.6-4.7A9 9 0 1 1 21 11.5ZM8 7.5l1.5-.5 1.2 2.7-1.2 1a8 8 0 0 0 3.3 3.3l1-1.2 2.7 1.2-.5 1.5c-.4 1.1-3.2.8-5.7-1.7S6.9 7.9 8 7.5Z',layers:'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87',trophy:'M8 3h8v5a4 4 0 0 1-8 0V3ZM8 5H4v3a4 4 0 0 0 4 4M16 5h4v3a4 4 0 0 1-4 4M12 12v7M8 21h8',calendar:'M4 5h16v16H4zM8 2v6M16 2v6M4 10h16M8 14h1M15 14h1M8 17h1M15 17h1',mail:'M3 5h18v14H3zM3 5l9 8 9-8',phone:'M5 3h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4c0 3-6 3-11-2S2 3 5 3Z',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z',target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l9-9M17 3h4v4',sliders:'M3 6h18M3 18h18M8 3v6M16 15v6',bag:'M5 7h14l2 15H3L5 7ZM8 8V5a4 4 0 0 1 8 0v3',linkedin:'M5 9v11M5 4v1M10 20V9h4v2c1-4 6-2 6 2v7',instagram:'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5ZM17 7h.01',facebook:'M15 3h-3a4 4 0 0 0-4 4v14M5 11h11',youtube:'M3 5h18v14H3zM10 9l5 3-5 3V9'};
function icon(name){let extra=name==='users'?'<circle cx="9" cy="7" r="4"/>':name==='pin'?'<circle cx="12" cy="10" r="2.5"/>':name==='instagram'?'<circle cx="12" cy="12" r="4"/>':name==='eye'?'<circle cx="12" cy="12" r="3"/>':'';return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]||icons.layers}"/>${extra}</svg>`}
function arrow(direction='right'){return `<svg class="site-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"${direction==='right'?' transform="rotate(180 12 12)"':direction==='down'?' transform="rotate(-90 12 12)"':direction==='up'?' transform="rotate(90 12 12)"':''}/></svg>`}
const logo=()=>'<a class="logo" href="#home" aria-label="EV_ART home"><img src="'+siteAsset('assets/ev-art-logo.png')+'" width="956" height="282" alt=""></a>';
const headerLogo = () => '<a class="logo header-logo" href="#home" aria-label="EV_ART Creative Studio home"><img src="'+siteAsset('assets/ev-art-header.svg')+'" width="318" height="288" alt=""><span class="header-wordmark" aria-hidden="true"><strong>EV_ART</strong><small>Creative Studio</small></span></a>';
const studioServices = [
  ['Brand Identity', 'Distinctive brand identities that define your brand.', 'layers', 'pricing/brand-identity'],
  ['Digital Products', 'Intuitive web and mobile experiences.', 'laptop', 'home/work-2'],
  ['Creative Design', 'Purposeful visuals that communicate and inspire.', 'pen', 'home/work-3'],
  ['Brand Assets', 'Essential resources for brand consistency.', 'folders', 'home/work-4'],
];
function footer(){
  return `<div class="footer site-footer">
    <div class="container">
      <div class="footer-bottom">
        <span class="footer-identity">${logo()}<span>&copy; 2026 EV_ART Creative Studio. All rights reserved.</span></span>
        <div><a href="#privacy">Privacy Policy</a><span aria-hidden="true">|</span><a href="#terms">Terms of Service</a></div>
      </div>
    </div>
  </div>`;
}
const pageIntros = {
  pricing: ['Creative Services', 'Package &amp; <em>Pricing</em>', 'Explore our services, choose a package or request a quote.'],
  contact: ['Get in Touch', "Let's Create <em>Together.</em>", "Tell us what you're working on and what you'd like to achieve.", 'assets/contact-hero.jpg'],
  privacy: ['EV_ART Creative Studio', 'Privacy <em>Policy</em>', 'How this website handles your information.'],
  terms: ['EV_ART Creative Studio', 'Terms of <em>Service</em>', 'What to expect when using this website or enquiring about a project.'],
};
function hero(type){
  const [label, title, description, illustration] = pageIntros[type];
  return `<section class="hero interior-hero ${type}-hero">
    <div class="container">
      <div>
        <div class="drafting-label">${label}</div>
        <h1${type === 'pricing' ? ' tabindex="-1"' : ''}>${title}</h1>
        <p>${description}</p>
      </div>
      ${illustration ? `<img id="${type}-hero-art" class="interior-hero-art" src="${siteAsset(illustration)}" width="1536" height="1024" alt="" loading="lazy" decoding="async">` : ''}
    </div>
  </section>`;
}
function art(p){if(p.image){return `<div class="project-art original-art"><img src="${safe(siteAsset(p.image))}" alt="${safe(p.name)} — ${safe(p.type)}" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy" decoding="async"></div>`}if(p.crop){return `<div class="project-art supplied-art"><svg viewBox="${p.crop.join(' ')}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${safe(p.name)} project artwork"><image href="${siteAsset('assets/portfolio-sheet.webp')}" width="451" height="2047"/></svg></div>`}let body='';const t=(s,x,y,size,color='#fff',font='Arial',weight=600)=>`<text x="${x}" y="${y}" fill="${color}" font-family="${font}" font-size="${size}" font-weight="${weight}">${s}</text>`;switch(p.art){
case'rave':body=`<path d="M190 88q20-60 30 2M222 70l7-12M194 66l-8-10" stroke="#ff7900" stroke-width="4" fill="none"/>${t('RAVE',75,138,65,'#07617b','Arial',400)}`;break;
case'afro':body=`<g stroke="#172024" stroke-width="3">${Array.from({length:26},(_,i)=>`<path d="M200 14v14" transform="rotate(${i*14} 200 110)"/>`).join('')}</g><path d="m200 37 62 36v74l-62 36-62-36V73Z" fill="#f5eee0" stroke="#c68a36" stroke-width="4"/>${t('AFRO',158,106,30,'#151a1b','Arial',900)}${t('RUUM',154,139,30,'#151a1b','Arial',900)}`;break;
case'angels':body=`<rect x="153" y="25" width="95" height="95" rx="13" fill="#138fac" transform="rotate(45 200 72)"/><rect x="191" y="43" width="18" height="52" rx="8" fill="#fff"/><path d="M180 72v15a20 20 0 0 0 40 0V72M200 107v13M184 120h32" fill="none" stroke="#fff" stroke-width="6"/>${t('Angel’s Attic',99,162,33,'#138fac','Georgia',400)}${t('P O D C A S T',143,184,13,'#138fac','Arial',400)}`;break;
case'april':body=`<circle cx="330" cy="20" r="90" fill="#137cff"/><path d="m15 30 18-8m300 130 20-10m-170-80 15-6" stroke="#5efb57" stroke-width="9"/>${t('mcalmonds.',24,35,19)}${t('WELCOME TO',80,100,18)}${t('APRIL',72,168,72)}`;break;
case'brand':body=`<path d="M245-10h160v240H245z" fill="#e88d61"/><circle cx="350" cy="100" r="70" fill="#233e87"/><path d="M270 20q90 15 50 75t80 70" stroke="#fdce9f" stroke-width="40" fill="none"/>${t('BRAND',27,93,26)}${t('EXPERIENCE.',27,125,26)}${t('A new perspective.',28,158,13,'#bfc8ea','Arial',400)}`;break;
case'interior':body=`${t('INTERIOR',25,58,34,'#153752','Arial',400)}${t('Spaces that feel like you.',27,84,11,'#5b666a','Arial',400)}<g stroke="#9b5d2d" stroke-width="7"><path d="M215 120v56m95-56v56M213 137h100M220 75v62h85V75" fill="#c39262"/></g><path d="M342 82v88" stroke="#6b7e45" stroke-width="5"/><ellipse cx="328" cy="105" rx="13" ry="30" fill="#788e4a" transform="rotate(-30 328 105)"/><path d="M325 151h35l-7 35h-20Z" fill="#fff"/>`;break;
case'subcheck':body=`${t('SubCheck',24,34,18)}${t('A Subscription',24,78,27)}${t('Management',24,110,27)}${t('Platform',24,142,27)}${t('Everything in one place.',24,180,12,'#c7d9ff','Arial',400)}<g transform="rotate(22 300 100)"><rect x="260" y="21" width="95" height="170" rx="15" fill="#fff"/><rect x="271" y="40" width="73" height="130" rx="6" fill="#edf0ff"/><rect x="280" y="55" width="54" height="28" rx="5" fill="#5066ed"/><path d="M280 102h50m-50 20h50m-50 20h50" stroke="#c6cbee" stroke-width="7"/></g><circle cx="254" cy="32" r="22" fill="#16c974"/>`;break;
case'hello':body=`<circle cx="345" cy="20" r="100" fill="#c747ab"/><path d="M290 72c-48 15-45 93-80 148h190V80Z" fill="#18c3c7"/><circle cx="302" cy="61" r="29" fill="#965530"/><path d="M276 57q10-57 57-15" stroke="#171419" stroke-width="25" fill="none"/>${t('Hello',25,100,32)}${t('April',23,163,73)}`;break;
case'wedding':body=`<ellipse cx="200" cy="70" rx="180" ry="80" fill="#242729"/>${t('AWD STUDIO',136,44,13,'#d9b97e','Georgia')}${t('Forever begins here',66,98,28,'#f4ead8','Georgia',400)}${t('WEDDING PACKAGE',86,143,23,'#d9b97e','Georgia') }<path d="M100 160h200" stroke="#b28c50"/>`;break;
case'device':body=`<path d="M0 0h400v48L0 200Z" fill="#514376"/>${t('Today',17,32,22)}<ellipse cx="230" cy="155" rx="115" ry="30" fill="#a8a298"/><ellipse cx="230" cy="136" rx="100" ry="35" fill="#efeeeb"/><ellipse cx="230" cy="125" rx="90" ry="29" fill="#fff"/><ellipse cx="230" cy="121" rx="65" ry="20" fill="none" stroke="#d7d5cf" stroke-width="3"/>`;break;
case'beauty':body=`<circle cx="200" cy="110" r="110" fill="#faf8f2"/><circle cx="200" cy="110" r="92" fill="#b66d3c"/><path d="m140 40 95 150m-68-157 65 155M120 90l135 52" stroke="#ead9ba" stroke-width="2"/><path d="M320 190q-90-80 45-170" stroke="#577c40" stroke-width="23" fill="none"/>${t('ARKE',168,117,24,'#fff','Georgia',400)}`;break;
case'alt':body=`<path d="m-10 95 340-115 90 130L65 230Z" fill="#f3f0e9"/><g transform="rotate(-16 200 110)">${t('alt',150,125,90,'#b31d23','Arial',700)}${t('ALT TECHNOLOGIES',119,155,13,'#505255','Arial',400)}</g>`;break;
case'law':body=`<path d="M35 0v220M80 0v220M320 0v220M365 0v220" stroke="#867b68" stroke-width="8"/><path d="M200 24v70m-40-43h80m-65 0-20 30h40l-20-30m50 0-20 30h40l-20-30M185 100h30" stroke="#f8f2e2" stroke-width="3" fill="none"/>${t('OLUWATOYIN OKENI',76,142,22,'#f7efdf','Georgia',400)}${t('& ASSOCIATES',121,168,20,'#f7efdf','Georgia',400)}`;break;
case'building':body=`<path d="M0 186h400v34H0Z" fill="#74974c"/><path d="M35 55 200 20l160 50v120H35Z" fill="#e8eaeb"/><path d="m200 20 160 50v120H200Z" fill="#384346"/><g stroke="#a2b0b4" stroke-width="2">${[65,90,115,140,165].map(y=>`<path d="M35 ${y}h165"/>`).join('')}</g>${t('Eclipse',224,109,21)}${t('Data Foundation',224,131,12)}<path d="M0 200q80-35 130 0m180-5q50-45 100 0" stroke="#315830" stroke-width="25"/>`;break;
case'workspace':body=`<path d="M0 0h400v220H0Z" fill="#d5d0c3"/><path d="M0 120h400v100H0Z" fill="#b0a18a"/><g fill="#263a2b"><rect x="15" y="15" width="85" height="100"/><rect x="115" y="15" width="85" height="100"/><rect x="215" y="15" width="85" height="100"/><rect x="315" y="15" width="70" height="100"/></g><path d="M30 154h132v48H30zM220 154h145v48H220Z" fill="#b78965"/><path d="M20 136h150v30H20zM210 136h160v30H210Z" fill="#d1b497"/><path d="M185 0v185M305 0v185" stroke="#f4f0e7" stroke-width="10"/><path d="M0 20q140 70 250-10t150 20" stroke="#718643" stroke-width="25" fill="none"/>`;break;
}return `<div class="project-art" style="--color:${p.color}"><svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${safe(p.name)} illustrative artwork"><rect width="400" height="220" fill="${p.color}"/>${body}</svg></div>`}
function projectCard(p){return `<button class="project-card" data-project="${p.id}">${art(p)}<h3>${p.name}</h3><p>${p.type}</p></button>`}
const workFilters=[{id:'all',label:'All Work',categories:[0,1,2,3,4,5]},{id:'logos',label:'Logo Design',categories:[0]},{id:'identity',label:'Branding',categories:[1]},{id:'digital',label:'Digital Products',categories:[2]},{id:'campaigns',label:'Social Media Design',categories:[3]},{id:'print',label:'Print & Editorial',categories:[4]},{id:'spaces',label:'Spaces',categories:[5]}];
let workFilter='all';
function frameArt(entry, frame){
  if(frame.ref){
    const original = EV.projects.find(project=>project.id===frame.ref);
    if(!frame.alt || !original.image) return art(original);
    return `<div class="project-art original-art"><img src="${safe(siteAsset(original.image))}" alt="${safe(frame.alt)}" loading="lazy" decoding="async"></div>`;
  }
  const label = frame.alt || frame.title || entry.name;
  return `<div class="project-art original-art"><img src="${safe(siteAsset(frame.image))}" alt="${safe(label)}" loading="lazy" decoding="async"></div>`;
}

function portfolioCard(entry){
  const label = entry.kind==='collection' ? 'Collection' : 'Project';
  return `<button type="button" class="portfolio-card" data-project="${entry.id}">
    ${frameArt(entry, workCover(entry))}
    <div class="portfolio-card-info">
      <div><h3>${safe(entry.name)}</h3><p>${label} · ${safe(entry.type)}</p></div>
      <span class="project-open" aria-hidden="true">${arrow()}</span>
    </div>
  </button>`;
}
let homeWorkFilter='all',homeWorkIndex=0,homeSwipe=null,homeSuppressClick=0;
function homeProjects(){
  const categories = workFilters.find(filter=>filter.id===homeWorkFilter).categories;
  return (publishedWorks ? worksEntries : EV.projects).filter(project=>categories.includes(project.category));
}
let homeRowPosition=0;
function carouselCards(){const projects=homeProjects(),pad=Math.min(3,projects.length),list=[...projects.slice(-pad),...projects,...projects.slice(0,pad)];homeRowPosition=pad+homeWorkIndex;return `<div class="home-row-strip" id="home-row-strip" style="--row-index:${homeRowPosition};--available-projects:${projects.length}">${list.map((p,index)=>{const clone=index<pad||index>=pad+projects.length;return `<button type="button" class="home-row-card" data-project="${p.id}" data-row-position="${index}" ${clone?'aria-hidden="true" tabindex="-1"':''} aria-label="View ${safe(p.name)} project">${p.frames ? frameArt(p,workCover(p)) : art(p)}<div class="home-row-caption"><h3>${safe(p.name)}</h3><p>${safe(p.type)}</p></div></button>`}).join('')}</div>`}
function updateHomeCardFocus(){
  const visible = window.matchMedia?.('(max-width:480px)').matches ? 1
    : window.matchMedia?.('(max-width:900px)').matches ? 2 : 3;
  const count = Math.min(visible, homeProjects().length);
  const cards = $$('#home-row-strip .home-row-card');
  const active = document.activeElement;
  for(const card of cards){
    const position = Number(card.dataset.rowPosition);
    const inView = position >= homeRowPosition && position < homeRowPosition + count;
    card.tabIndex = inView ? 0 : -1;
    card.setAttribute('aria-hidden', String(!inView));
  }
  if(cards.includes(active) && active.tabIndex === -1){
    const equivalent = cards.find(card => card.tabIndex === 0 && card.dataset.project === active.dataset.project);
    (equivalent || $('.home-carousel'))?.focus({preventScroll:true});
  }
}

function jumpHomeRow(position){
  const strip = $('#home-row-strip');
  homeRowPosition = position;
  strip.style.transition = 'none';
  strip.style.setProperty('--row-index', String(position));
  strip.getBoundingClientRect?.();
  strip.style.transition = '';
}

function settleHomeRow(){
  const projects = homeProjects();
  const pad = Math.min(3, projects.length);
  if(homeRowPosition < pad || homeRowPosition >= pad + projects.length){
    jumpHomeRow(pad + homeWorkIndex);
  }
  updateHomeCardFocus();
}

let homeScrollFrame;
let homeScrollOffset = 0;
let homeManualUntil = 0;
const homeScrollSpeed = 28; // CSS pixels per second.

function queueHomeScroll(){
  window.cancelAnimationFrame?.(homeScrollFrame);
  const carousel = $('.home-carousel');
  const strip = $('#home-row-strip');
  const count = homeProjects().length;
  if(!window.requestAnimationFrame || !carousel || !strip || count < 2
    || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const pad = Math.min(3, count);
  let previousTime;
  let stride = 0;
  let trackWidth;
  function frame(time){
    const elapsed = Math.min(time - (previousTime ?? time), 48);
    previousTime = time;
    const bounds = carousel.getBoundingClientRect();
    if(!document.hidden && !$('#project-dialog').open && time >= homeManualUntil
      && bounds.bottom > 0 && bounds.top < window.innerHeight
      && !homeSwipe && !carousel.matches(':hover, :focus-within')){
      if(trackWidth !== bounds.width){
        const first = strip.firstElementChild.getBoundingClientRect();
        const second = strip.firstElementChild.nextElementSibling.getBoundingClientRect();
        stride = second.left - first.left;
        trackWidth = bounds.width;
      }
      if(stride > 0){
        homeScrollOffset += elapsed * homeScrollSpeed / (1000 * stride);
        if(homeScrollOffset >= 1){
          const steps = Math.floor(homeScrollOffset);
          homeScrollOffset -= steps;
          homeWorkIndex = (homeWorkIndex + steps) % count;
          homeRowPosition = pad + homeWorkIndex;
          strip.style.setProperty('--row-index', String(homeRowPosition));
          updateHomeCardFocus();
        }
        strip.classList.add('is-gliding');
        strip.style.setProperty('--glide-offset', String(homeScrollOffset));
      }
    }
    homeScrollFrame = window.requestAnimationFrame(frame);
  }
  homeScrollFrame = window.requestAnimationFrame(frame);
}

function homeWorks(){
  return `<section class="home-works home-carousel-section" id="work" aria-labelledby="home-works-title">
    <h2 class="sr-only" id="home-works-title">Featured Works</h2>
    <div class="home-carousel" role="region" aria-roledescription="carousel" aria-label="Project previews" tabindex="0">
      <div class="home-carousel-viewport" id="home-carousel-track" data-carousel-filter="${homeWorkFilter}">${carouselCards()}</div>
    </div>
    <span id="home-carousel-position" class="sr-only" role="status" aria-live="polite"></span>
  </section>`;
}
function renderHomeCarousel(announce = true){
  const projects = homeProjects();
  const count = projects.length;
  const pad = Math.min(3, count);
  const track = $('#home-carousel-track');
  homeWorkIndex = count ? ((homeWorkIndex % count) + count) % count : 0;
  const controls = $('.home-carousel');
  controls.classList.toggle('carousel-empty', !count);
  if(!count){
    track.innerHTML = '<p class="empty">No featured projects in this category yet.</p>';
    track.dataset.carouselFilter = '';
    $('#home-carousel-position').textContent = 'No featured projects.';
    queueHomeScroll();
    return;
  }

  if(track.dataset.carouselFilter !== homeWorkFilter){
    homeScrollOffset = 0;
    track.innerHTML = carouselCards();
    track.dataset.carouselFilter = homeWorkFilter;
  }else{
    const previous = ((homeRowPosition - pad) % count + count) % count;
    let step = homeWorkIndex - previous;
    if(step > count / 2) step -= count;
    if(step < -count / 2) step += count;
    const next = homeRowPosition + step;
    const lastFullView = count + 2 * pad - Math.min(3, count);
    if(next < 0 || next > lastFullView){
      jumpHomeRow(pad + previous);
    }
    homeRowPosition += step;
    $('#home-row-strip').style.setProperty('--row-index', String(homeRowPosition));
  }

  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) settleHomeRow();
  else updateHomeCardFocus();
  if(announce) $('#home-carousel-position').textContent = `Project ${homeWorkIndex+1} of ${count}`;
  queueHomeScroll();
}
function moveHomeCarousel(step){
  if(homeProjects().length < 2) return;
  const strip = $('#home-row-strip');
  strip.classList.remove('is-gliding');
  strip.style.setProperty('--glide-offset', '0');
  homeScrollOffset = 0;
  homeManualUntil = (window.performance?.now() ?? 0) + 700;
  homeWorkIndex += step;
  renderHomeCarousel();
}
function applyHomeWorkRoute(sub){const match=/^work-([0-5])$/.exec(sub||'');if(match){homeWorkFilter=workFilters.find(f=>f.categories.length===1&&f.categories[0]===Number(match[1])).id;homeWorkIndex=0;renderHomeCarousel();}}
function portfolioSection(){return `<section class="portfolio works-portfolio" id="work" aria-label="Project gallery"><div class="works-filter-hero"><div class="work-filters" role="group" aria-label="Filter projects">${workFilters.map(f=>`<button type="button" data-work-filter="${f.id}" aria-pressed="${workFilter===f.id}" aria-controls="portfolio-results">${f.label}</button>`).join('')}</div></div><div id="portfolio-results"></div><div id="portfolio-status" class="sr-only" role="status" aria-live="polite"></div></section>`}
function filteredProjects(){
  const categories = workFilters.find(filter => filter.id === workFilter).categories;
  return worksEntries.filter(project => categories.includes(project.category));
}
let galleryObserver;
function revealGallery(){galleryObserver?.disconnect();if(typeof IntersectionObserver==='undefined'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;galleryObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');galleryObserver.unobserve(entry.target);}}),{threshold:.08});$$('.works-page-content .portfolio-card').forEach(card=>{card.classList.add('gallery-reveal');galleryObserver.observe(card);});}
function workFigure(entry, image){
  return `<figure>${frameArt(entry,image)}
    ${image.title ? `<figcaption>${safe(image.title)}</figcaption>` : ''}
  </figure>`;
}

function workBlock(entry, block){
  if(!block.block) return workFigure(entry,block);
  if(block.block==='grid'){
    return `<div class="work-photo-grid columns-${block.columns}">${block.images.map(image=>workFigure(entry,image)).join('')}</div>`;
  }
  if(block.block==='text'){
    const tag = {paragraph:'p',heading:'h3',quote:'blockquote'}[block.layout];
    return `<${tag} class="work-text-block align-${block.align}">${safe(block.text)}</${tag}>`;
  }
  const url = safe(siteAsset(block.url));
  const title = safe(block.title);
  if(block.block==='embed'){
    return `<div class="work-embed">
      <button type="button" class="btn btn-outline" data-work-embed="${url}" data-embed-name="${title || 'Embedded content'}">Load ${title || 'embedded content'}</button>
      <a href="${url}" target="_blank" rel="noopener noreferrer">Open in a new tab</a>
    </div>`;
  }
  if(block.block==='video' || block.block==='audio'){
    const tag = block.block;
    return `<figure><${tag} controls preload="none" src="${safe(siteAsset(block.data || block.url))}" ${tag==='video'?'playsinline':''} aria-label="${title || tag}"></${tag}>
      ${title || url ? `<figcaption>${title}${url ? ` · <a href="${url}" target="_blank" rel="noopener noreferrer">Open ${tag} file</a>` : ''}</figcaption>` : ''}</figure>`;
  }
  return `<a class="work-link-card" href="${url}" target="_blank" rel="noopener noreferrer">${title || (block.block==='3d'?'Open 3D viewer':'Open prototype')} ${arrow()}</a>`;
}

function projectLink(id){
  const inFilter = workFilter !== 'all' && filteredProjects().some(entry => entry.id === id);
  return `#works${inFilter ? '/' + workFilter : ''}/project/${id}`;
}

function projectToolbar(entry){
  const url = new URL(projectLink(entry.id), location.href).href;
  const encodedUrl = encodeURIComponent(url);
  return `<aside class="project-toolbar" id="project-actions" aria-label="Project actions">
    <button class="project-tool detail-close" type="button"><span>${icon('close')}</span>Close</button>
    <div class="project-share-control">
      <button class="project-tool" type="button" data-native-share aria-controls="project-share-options" aria-expanded="false"><span>${icon('share')}</span>Share</button>
      <div class="project-share-options" id="project-share-options" hidden>
        <a href="https://wa.me/?text=${encodedUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href="mailto:?subject=${encodeURIComponent(entry.name)}&amp;body=${encodedUrl}">Email</a>
      </div>
    </div>
    <button class="project-tool" type="button" data-share-project="${entry.id}"><span>${icon('link')}</span>Copy Link</button>
    <button class="project-tool" type="button" data-project-top><span>${arrow('up')}</span>Back to Top</button>
    <hr>
    <a class="project-tool" href="#contact" data-project-enquiry="${entry.id}"><span>${icon('layers')}</span>Get Similar</a>
    <a class="project-tool project-tool-primary" href="#contact"><span>${icon('launch')}</span>Start a Project</a>
    <div class="project-tool-feedback">
      <input class="project-share-field" type="url" aria-label="Project link" readonly hidden>
      <p class="project-share-status" role="status"></p>
    </div>
  </aside>`;
}

Object.assign(icons, {
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm6 6 12 12M18 6 6 18',
  share: 'M14.5 7.5 9.5 10.5m0 3 5 3M9.5 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM20.5 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm0 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  link: 'm10 13 4-4m-1-3 2-2a4 4 0 0 1 6 6l-2 2M11 18l-2 2a4 4 0 0 1-6-6l2-2',
  launch: 'M6 18 18 6M10 6h8v8',
});

function openProject(id){
  const entry = resolveWorksEntry(id);
  if(!entry) return;
  $('#project-dialog').dataset.projectId = entry.id;
  const onWorksPage = currentPage==='works' || currentPage==='work';
  const entries = onWorksPage ? filteredProjects()
    : [...new Set(homeProjects().map(project=>resolveWorksEntry(project.id)).filter(Boolean))];
  const position = entries.findIndex(item=>item.id===entry.id);
  const collection = entry.kind==='collection';
  const gallery = entry.frames.map(frame=>workBlock(entry,frame)).join('');
  const useGrid = collection && entry.frames.every(frame=>!frame.block);
  const style = entry.style || {theme:'light',width:'wide',gap:'standard'};
  const details = [['Tags',entry.tags],['Tools',entry.tools],['Credits',entry.credits]].filter(([,value])=>value);
  const button = entry.button?.url && entry.button.label
    ? `<a class="btn btn-orange" href="${safe(entry.button.url)}" target="_blank" rel="noopener noreferrer">${safe(entry.button.label)}</a>`
    : `<a class="btn btn-orange" href="#contact" data-project-enquiry="${entry.id}">Discuss a project like this</a>`;
  const dialog = $('#project-dialog');
  const heading = 'project-detail-title';
  dialog.setAttribute('aria-labelledby',heading);
  const navigation = position!==-1 && entries.length>1
    ? `<div class="detail-browse">
        <button type="button" data-browse-project="${entries[(position-1+entries.length)%entries.length].id}">${arrow('left')} Previous</button>
        <button type="button" data-browse-project="${entries[(position+1)%entries.length].id}">Next ${collection ? 'work' : 'project'} ${arrow()}</button>
      </div>` : '';
  $('#project-content').innerHTML = `<article class="project-detail">
    <div class="project-detail-top"><span>EV_ART / ${worksCategories[entry.category]}</span>
      <div class="project-header-actions">
        <button type="button" class="detail-close" aria-label="Close project">Close</button>
        <button type="button" class="project-menu-toggle" aria-label="Open project actions" aria-controls="project-actions" aria-expanded="false">${icon('menu')}</button>
      </div>
    </div>
    <div class="project-detail-title">
      <div><span class="eyebrow">${collection ? 'COLLECTION' : 'PROJECT OVERVIEW'}</span>
      <h2 id="${heading}" tabindex="-1">${safe(entry.name)}</h2></div><span>${safe(entry.type)}</span>
    </div>
    ${entry.copy ? `<p class="work-detail-intro">${safe(entry.copy)}</p>` : ''}
    <div class="project-detail-art work-frames ${useGrid?'work-collection':''} frame-theme-${style.theme} frame-width-${style.width} frame-gap-${style.gap}">${gallery}</div>
    ${details.length ? `<dl class="work-meta">${details.map(([label,value])=>`<div><dt>${label}</dt><dd>${safe(value)}</dd></div>`).join('')}</dl>` : ''}
    ${entry.assets?.length ? `<section class="work-assets"><h3>Project Assets</h3><ul>${entry.assets.map(asset=>`<li><a href="${safe(siteAsset(asset.data || asset.url))}" ${asset.data ? `download="${safe(asset.filename)}"` : 'target="_blank" rel="noopener noreferrer"'}>${safe(asset.label)} ${arrow()}</a></li>`).join('')}</ul></section>` : ''}
    <div class="project-detail-actions">
      ${button}
      <button type="button" class="btn btn-outline" data-share-project="${entry.id}">Copy Project Link</button>
      ${navigation}
    </div>
    <input class="project-share-field" type="url" aria-label="Project link" readonly hidden>
    <p class="project-share-status" role="status"></p>
  </article>${projectToolbar(entry)}`;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $(`#${heading}`)?.focus?.({preventScroll:true});
}
function renderPortfolio(){const projects=filteredProjects();$('#portfolio-results').innerHTML=`<div class="portfolio-grid">${projects.map(portfolioCard).join('') || '<p class="empty">No works in this category yet.</p>'}</div>`;$$('[data-work-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.workFilter===workFilter)));$('#portfolio-status').textContent=`${projects.length} projects. ${workFilters.find(f=>f.id===workFilter).label}.`;revealGallery();}
function applyWorkRoute(sub, force = true){
  const category = /^[0-5]$/.test(sub || '') ? Number(sub) : null;
  const nextFilter = category !== null ? workFilters.find(filter => filter.categories.length === 1 && filter.categories[0] === category).id
    : workFilters.some(filter => filter.id === sub) ? sub : 'all';
  if (!force && nextFilter === workFilter) return;
  workFilter = nextFilter;
  renderPortfolio();
}
function syncProjectRoute(id){
  const dialog = $('#project-dialog');
  if (id && resolveWorksEntry(id)) openProject(id);
  else {
    if (dialog.open) dialog.close();
    if (id) unavailableProject();
  }
}
function unavailableProject(){
  const message = 'This project is no longer available.';
  toast(message);
  const status = $('#portfolio-status');
  if (status) status.textContent = message;
}
document.querySelector('.skip').addEventListener('click',event=>{
  event.preventDefault();
  $('#main').focus({preventScroll:true});
  $('#main').scrollIntoView({block:'start',behavior:'instant'});
});
function serviceIcon(name){
  const drawings = {
    layers: `<path d="M9 79a67 67 0 0 1 134 0" stroke="#c8cbd0"/><path d="M9 79a67 67 0 0 1 123-34"/><path d="m76 44 14 23-6 14-16 0-6-14zM76 44v21"/><circle cx="76" cy="66" r="2.3"/><path d="M68 81h16v9H68zM73 18h6v6h-6zM6 76h5v5H6z" fill="#ff5b00" stroke="#ff5b00"/><circle cx="21" cy="45" r="2.7" stroke="#ff5b00" fill="#fff"/><circle cx="132" cy="45" r="3" fill="#ff5b00" stroke="#ff5b00"/>`,
    laptop: `<path d="m23 78 52-26 55 22-54 27z" stroke="#aeb2b6"/><path d="m22 62 53-27 55 22-54 28z" fill="#ffc08d" stroke="#ff5b00"/><path d="m22 46 53-27 55 22-54 28z" fill="#fff" stroke="#aeb2b6"/><path d="M22 30 75 3l55 22-54 28z" fill="#f9fafb"/>`,
    pen: `<circle cx="96" cy="45" r="35" stroke="#ff5b00"/><circle cx="47" cy="54" r="36"/><circle cx="88" cy="64" r="27"/>`,
    folders: `<path d="m9 68 69-34 65 29-71 35z" fill="#ffc89d" stroke="#ff5b00"/><path d="m9 56 69-34 65 29-71 35z" fill="#fff"/><path d="M9 43 78 9l65 29-71 35z" fill="#fbfbfb"/><path d="m66 57-1-17 34 5z" fill="#fff4ea"/><ellipse cx="76" cy="29" rx="6" ry="4" fill="#ff5b00" stroke="#ff5b00"/>`,
  };
  return `<svg class="minimal-service-icon" viewBox="0 0 153 104" fill="none" stroke="#202b38" stroke-width="1" stroke-linejoin="round" aria-hidden="true">${drawings[name]}</svg>`;
}

function home(){
  const stats = [['layers',700,'+','Designs Created'],['users',100,'+','Happy Clients'],['industries',60,'','Industries Served'],['calendar',5,'+','Years of Experience']];
  return `<section class="hero home-hero">
    <div class="container home-hero-layout">
      <div class="home-hero-copy">
        <div class="drafting-label">Creative Studio</div>
        <h1><span class="hero-title-line">Ideas into</span><em class="hero-title-line">Great Brands</em></h1>
        <p>We help businesses build distinctive brands, create meaningful experiences and tell their stories with purpose.</p>
        <div class="home-hero-actions">
          <a class="btn btn-orange" href="#works">View Our Works <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <img class="home-hero-art" src="${siteAsset('assets/hero-blueprint.png')}" width="1536" height="1024" alt="Geometric A in orange and silver, with technical construction lines" fetchpriority="high">
    </div>
  </section>
  <div class="container home-stats">
    <div class="stats">${stats.map(([symbol,value,suffix,label])=>`<div class="stat">${icon(symbol)}<div><strong><span class="sr-only">${value}${suffix}</span><span aria-hidden="true" data-stat-value="${value}">${value}</span><span aria-hidden="true">${suffix}</span></strong><small>${label}</small></div></div>`).join('')}</div>
  </div>
  ${homeWorks()}
  <section class="services-minimal" id="studio" aria-labelledby="services-title">
    <div class="container">
      <div class="minimal-services-heading"><h2 id="services-title" class="drafting-label">Our Services</h2></div>
      <div class="minimal-services-grid">${studioServices.map(([title,description,symbol,route])=>`<a class="minimal-service" href="#${route}">${serviceIcon(symbol)}<div><h3>${title}</h3><p>${description}</p></div></a>`).join('')}</div>
    </div>
  </section>`;
}

function animateHomeStats(){
  if(typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const stats = $('.stats');
  const observer = new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting) return;
    observer.disconnect();
    const figures = [...stats.querySelectorAll('[data-stat-value]')];
    let start;
    function count(time){
      if(!stats.isConnected) return;
      start ??= time;
      const progress = Math.min((time - start) / 620, 1);
      for(const figure of figures){
        figure.textContent = Math.round(Number(figure.dataset.statValue) * (1 - (1 - progress) ** 3));
      }
      if(progress < 1) requestAnimationFrame(count);
    }
    requestAnimationFrame(count);
  },{threshold:.35});
  observer.observe(stats);
}
const pricingCategories = [
  {
    id:'brand-identity', title:'Brand & Identity',
    description:'Build a recognisable brand with a logo, colour palette, typography and guidelines. Choose a package you can tailor to your launch or refresh.',
  },
  {
    id:'social-media', title:'Social Media Design',
    description:'Keep your posts and campaigns consistent with branded graphics, carousels and reusable templates. Tell us your platforms and posting needs for a quote.',
    enquiry:'I’d like a quote for standalone social media design.\n\nPlatforms:\nDesigns needed per month or campaign:\nFormats and target launch date:',
    groups:['Social Media Design'],
  },
  {
    id:'web-ui-ux', title:'Web & UI/UX',
    description:'We design responsive websites, landing pages and app interfaces that help users find what they need. Tell us your goals and whether you need development.',
    enquiry:'I’d like a quote for a web or UI/UX project.\n\nProject and goals:\nPages, screens or features needed:\nDesign only or design and development:\nTarget launch date:',
    groups:['Website & UI/UX Design', 'Website Development & Digital Solutions'],
  },
];

function pricingIllustration(id){
  const images = {
    'brand-identity': ['assets/pricing-brand-identity.png', 'EV_ART brand guidelines, colour palette, business card and packaging'],
    'social-media': ['assets/pricing-social-media.png', 'Social media post and video cards with orange graphics'],
    'web-ui-ux': ['assets/pricing-web-ui-ux.png', 'Responsive website layouts on a laptop, phone and tablet'],
  };
  const [src, alt] = images[id];
  return `<img class="pricing-art" src="${siteAsset(src)}" width="1536" height="1024" alt="${alt}" decoding="async">`;
}

function pricing(){
  return `<div class="pricing-catalog" id="pricing-section-title" tabindex="-1">
    ${pricingCategories.map(({id,title,description,enquiry})=>`<section class="pricing-service" aria-labelledby="service-${id}">
      <div class="pricing-service-copy"><h2 id="service-${id}">${title}</h2><p>${description}</p>
        <a class="btn btn-orange pricing-service-button" href="#${enquiry ? 'contact' : 'pricing'}/${id}" aria-label="${enquiry ? 'Request a quote for' : 'View packages for'} ${title}">${enquiry ? 'Request a Quote' : 'View Packages'} ${arrow()}</a></div>
      ${pricingIllustration(id)}
    </section>`).join('')}
  </div>`;
}

function brandPricing(){return `<div class="section-heading"><h2 id="pricing-section-title" tabindex="-1">Brand &amp; Identity</h2><p>Choose a package that aligns with your brand goals, or customize one to suit your specific needs. The deliverables and prices listed are exclusive to our branding packages. Individual deliverables requested as standalone services are priced separately based on their scope and requirements.</p></div><div class="pricing-grid">${EV.plans.map((p,i)=>`<article class="price-card ${p.popular?'popular':''} reveal">${p.popular?'<span class="popular-tag">MOST POPULAR</span>':''}<h3 class="serif">${p.name}<br>${p.line}</h3><div class="serif price">${advertisedPrice(p)}</div><ul>${p.items.map(v=>`<li>${v}</li>`).join('')}</ul><div class="price-actions"><button class="btn btn-orange" data-plan="${i}">Select Package ${arrow()}</button><button class="btn btn-outline" data-custom="${i}">${hasPlanDraft(i) ? "Resume Customization" : "Customize Package"}</button>${hasPlanDraft(i) ? `<button class="text-link" data-restart-plan="${i}">Start over</button>` : ""}</div></article>`).join('')}</div><div class="custom-banner">${icon('sliders')}<div><h3 class="serif">Want something specific?</h3><p>Click "Customize Package" on any plan to choose your exact deliverables and get a tailored package for your brand.</p></div></div>`}

function pricingDetail(){
  return `<section class="section pricing-detail"><div class="container">
    <a class="back back-packages" href="#pricing">${arrow('left')}<span>All Services</span></a>
    ${brandPricing()}
  </div></section>`;
}
const allItems=EV.groups.flatMap((g,gi)=>g.items.map(([id,name,price])=>({id,name,price,group:g.name,gi})));
let selection = new Set();
let search = '', group = 'all', starterPlan = null;
try {
  const saved = JSON.parse(localStorage.getItem('ev-art-selection') || '[]');
  const ids = Array.isArray(saved) ? saved : saved?.ids;
  if (Number.isInteger(saved?.plan)) starterPlan = EV.plans[saved.plan] ?? null;
  if (Array.isArray(ids)) {
    selection = new Set(ids.filter(id => allItems.some(item => item.id === id)));
    if (!saved.catalogVersion) {
      // Older drafts stored bundled logo and strategy work under single deliverable IDs.
      const premium = starterPlan === EV.plans[2];
      if (selection.has('logo') && (!starterPlan || premium)) selection.add('secondary-logo');
      if (selection.has('strategy') && starterPlan) {
        selection.add('brand-research').add('brand-voice');
        if (premium) selection.add('competitor-analysis').add('brand-messaging');
      }
    }
  }
} catch {}

let planDrafts = {};
try {
  const savedDrafts = localStorage.getItem('ev-art-plan-drafts');
  if (savedDrafts) planDrafts = JSON.parse(savedDrafts) || {};
  else if (starterPlan) planDrafts[EV.plans.indexOf(starterPlan)] = [...selection];
} catch {}
function hasPlanDraft(index){
  return Array.isArray(planDrafts[index]);
}
function persist(saveDraft = true){
  if (starterPlan) {
    const index = EV.plans.indexOf(starterPlan);
    if (saveDraft) planDrafts[index] = [...selection];
    else delete planDrafts[index];
  }
  try {
    localStorage.setItem('ev-art-plan-drafts', JSON.stringify(planDrafts));
    localStorage.setItem('ev-art-selection', JSON.stringify({
      ids: [...selection], plan: EV.plans.indexOf(starterPlan), catalogVersion: 2
    }));
  } catch {}
}

function clearAddedDeliverables(){
  const included = starterPlan?.selected ?? [];
  selection = new Set(included.filter(id => selection.has(id)));
  persist(false);
}

function clearCustomization(){
  if (starterPlan) delete planDrafts[EV.plans.indexOf(starterPlan)];
  selection.clear();
  starterPlan = null;
  persist();
}

function openCustomizer(index, reset = false){
  starterPlan = EV.plans[index];
  selection = new Set(!reset && Array.isArray(planDrafts[index]) ? planDrafts[index].filter(id=>allItems.some(item=>item.id===id)) : starterPlan.selected);
  persist();
  search = '';
  group = 'all';
  if (location.hash === '#customize/brand-identity') render();
  else location.hash = 'customize/brand-identity';
}

function starterPlanNote(){
  if (!starterPlan) return '';
  return `<p class="starter-note"><strong>${starterPlan.name} ${starterPlan.line}</strong><br>
  Start at ${advertisedPrice(starterPlan)}. Added deliverables increase the estimate and removed deliverables reduce it at their listed prices.</p>`;
}

function selectedQuote(){
  const items = allItems.filter(item => selection.has(item.id));
  const included = new Set(starterPlan?.selected ?? []);
  const added = items.filter(item => !included.has(item.id));
  const removed = allItems.filter(item => included.has(item.id) && !selection.has(item.id));
  const subtotal = entries => entries.reduce((total, item) => total + item.price, 0);
  const additions = subtotal(added);
  const deductions = subtotal(removed);
  const adjustedPrice = (starterPlan?.price ?? 0) + additions - deductions;
  const plan = starterPlan && !added.length && !removed.length ? starterPlan : null;
  const total = plan ? advertisedPrice(plan) : (items.length && adjustedPrice <= 0 ? 'Request a quote' : money(Math.max(0, adjustedPrice)));
  return {items, plan, included, added, removed, additions, deductions, adjustedPrice, total};
}

function advertisedPrice(plan){
  return money(plan.price) + (plan.name === 'Premium' ? '+' : '');
}

function requestPlan(plan){
  const summary = {
    title: `${plan.name} ${plan.line}`,
    total: advertisedPrice(plan),
    deliverables: allItems.filter(item => plan.selected.includes(item.id)).map(item => item.name),
    custom: false,
  };
  storeEnquiry(`I'm interested in the ${plan.name} ${plan.line} package (${advertisedPrice(plan)}).

Included deliverables:
${plan.items.map(item => '• ' + item).join('\n')}

Please share the next steps, timeline and final quotation.`, 'Brand Identity', summary);
}

function requestSelection(){
  const {items, plan, included, added, removed, total} = selectedQuote();
  if (!items.length) return;
  if (plan) {
    requestPlan(plan);
  } else {
    storeEnquiry(`I'd like a quotation for a custom package:

${items.map(item => '• ' + item.name + ' - ' + (included.has(item.id) ? 'Included' : money(item.price))).join('\n')}
${starterPlan ? `
Starting package: ${starterPlan.name} ${starterPlan.line} (${advertisedPrice(starterPlan)})
${added.map(item => '+ ' + item.name + ' (' + money(item.price) + ')').join('\n')}
${removed.map(item => '- ' + item.name + ' (' + money(item.price) + ')').join('\n')}` : ''}

Estimated total: ${total}

Please confirm the scope, timeline and final quotation.`, 'Custom Package', {
      title: starterPlan ? `Customized ${starterPlan.name} ${starterPlan.line}` : 'Custom Package',
      total,
      deliverables: items.map(item => item.name),
      custom: true,
    });
  }
  clearCustomization();
}

function customize(backRoute){return `<div class="container"><div class="custom-intro"><a class="back back-packages" href="#${backRoute}">${arrow('left')}<span>${backRoute === 'pricing' ? 'All Services' : 'Back to Service'}</span></a><h2 id="pricing-section-title" tabindex="-1">Customize Your Package</h2><p>Choose deliverables to estimate your branding package. Standalone Social Media Design and Web &amp; UI/UX projects are quoted separately.</p></div><div class="customizer"><section class="panel" aria-label="Available deliverables"><div class="search-bar"><input id="deliverable-search" type="search" placeholder="Search deliverables…" aria-label="Search deliverables" value="${safe(search)}"><select id="category-filter" aria-label="Filter by category"><option value="all">All Categories</option>${EV.groups.map((g,i)=>`<option value="${i}" ${group===String(i)?'selected':''}>${g.name}</option>`).join('')}</select></div><div id="deliverable-list" class="deliverable-list"></div></section><section class="panel" aria-label="Selected deliverables"><div class="selected-header">${icon('bag')}<h3 class="serif">Selected Deliverables</h3><span class="pill" id="selected-count"></span></div>${starterPlanNote()}<div id="selected-items"></div><div id="quote-adjustments"></div><div class="total"><span class="serif" id="quote-label">Custom Estimate</span><strong class="serif" id="total-price" role="status" aria-live="polite"></strong></div><div class="selected-actions"><button class="btn btn-outline" id="clear-selection">Clear Selection</button><button class="btn btn-orange" id="request-package">Request This Package</button></div><p class="quote-note">Final scope is confirmed before work begins.</p></section></div></div>`}
function renderDeliverables(){
  const term = search.toLowerCase();
  const categories = EV.groups.map((category, index) => {
    if (group !== 'all' && group !== String(index)) return '';
    const items = category.items.filter(([, name]) => name.toLowerCase().includes(term));
    if (!items.length) return '';
    return `<details open><summary>${category.name}</summary>${items.map(([id, name, price]) =>
      `<label class="deliverable"><input type="checkbox" data-item="${id}" ${selection.has(id) ? 'checked' : ''}><span>${name}</span><span class="amount">${money(price)}</span></label>`
    ).join('')}</details>`;
  }).join('');
  $('#deliverable-list').innerHTML = categories || '<p class="empty">No deliverables match your search.</p>';
}
function renderSelected(){
  const {items, plan, included, added, additions, deductions, adjustedPrice, total} = selectedQuote();
  $('#selected-count').textContent = items.length + (items.length === 1 ? ' item' : ' items');
  $('#selected-items').innerHTML = items.map(item => `<div class="selected-row"><div><strong>${item.name}</strong><small>${item.group}</small></div><span class="amount">${included.has(item.id) ? 'Included' : money(item.price)}</span><button class="remove" data-remove="${item.id}" aria-label="Remove ${item.name}">x</button></div>`).join('') ||
    '<p class="empty">Select a deliverable to start building your package.</p>';
  $('#quote-adjustments').innerHTML = starterPlan && !plan ? `<dl class="quote-adjustments">
    <div><dt>Package base</dt><dd>${money(starterPlan.price)}</dd></div>
    ${additions ? `<div><dt>Added deliverables</dt><dd>+${money(additions)}</dd></div>` : ''}
    ${deductions ? `<div><dt>Removed deliverables</dt><dd>−${money(deductions)}</dd></div>` : ''}
    ${items.length && adjustedPrice <= 0 ? '<p>The remaining work needs an individual quote.</p>' : ''}
  </dl>` : '';
  $('#quote-label').textContent = plan ? 'Package Price' : 'Custom Estimate';
  $('#total-price').textContent = total;
  $('#request-package').disabled = !items.length;
  $('#clear-selection').disabled = !added.length && !hasPlanDraft(EV.plans.indexOf(starterPlan));
}

function removeDeliverable(id, button){
  const next = button.closest?.('.selected-row')?.nextElementSibling?.querySelector('[data-remove]')?.dataset.remove;
  const previous = button.closest?.('.selected-row')?.previousElementSibling?.querySelector('[data-remove]')?.dataset.remove;
  selection.delete(id);
  persist();
  renderSelected();
  const check = $(`[data-item="${id}"]`);
  if (check) check.checked = false;
  const neighbor = next || previous;
  (neighbor ? $(`[data-remove="${neighbor}"]`) : $('#deliverable-search'))?.focus?.();
}
const projectTypes = ['Brand Identity', 'Social Media Design', 'Web & UI/UX', 'Digital Products', 'Creative Design', 'Brand Assets', 'Corporate Design', 'Custom Package', 'Other'];
const portfolioEnquiryTypes = ['Brand Identity', 'Brand Identity', 'Digital Products', 'Creative Design', 'Brand Assets', 'Corporate Design'];
const enquiryDraftKey = 'ev-art-enquiry-draft';
let pendingEnquiry = {name:'', email:'', type:'', text:'', prefill:''};
let focusPackageSummary = false;
function readPackageSummary(summary){
  if (typeof summary?.title !== 'string' || typeof summary.total !== 'string' || !Array.isArray(summary.deliverables)) return null;
  return {
    title: summary.title.slice(0, 120),
    total: summary.total.slice(0, 40),
    deliverables: summary.deliverables.filter(name => typeof name === 'string').slice(0, allItems.length).map(name => name.slice(0, 160)),
    custom: summary.custom === true,
  };
}
try {
  const draft = JSON.parse(sessionStorage.getItem(enquiryDraftKey) || 'null');
  if (draft) {
    pendingEnquiry = {
      name: typeof draft.name === 'string' ? draft.name.slice(0, 120) : '',
      email: typeof draft.email === 'string' ? draft.email.slice(0, 254) : '',
      type: draft.type === 'Custom Branding Package' ? 'Custom Package' : projectTypes.includes(draft.type) ? draft.type : '',
      text: typeof draft.text === 'string' ? (!draft.separateNotes && draft.prefill && draft.text.startsWith(draft.prefill) ? draft.text.slice(draft.prefill.length).trim() : draft.text).slice(0,12000) : '',
      separateNotes:true,
      prefill: typeof draft.prefill === 'string' ? draft.prefill.slice(0, 12000) : '',
      packageSummary: readPackageSummary(draft.packageSummary),
    };
  }
} catch {}

function saveEnquiryDraft(){
  try { sessionStorage.setItem(enquiryDraftKey, JSON.stringify(pendingEnquiry)); } catch {}
}

function contactPackageSummary(summary){
  if (!summary) return '';
  const {title, total, deliverables, custom} = summary;
  const visible = deliverables.slice(0, 4);
  const remaining = deliverables.slice(4);
  const list = names => `<ul>${names.map(name => `<li>${safe(name)}</li>`).join('')}</ul>`;
  return `<section class="contact-package-summary" id="contact-package-summary" aria-labelledby="contact-package-title" tabindex="-1">
    <p class="contact-package-label">Requested package</p>
    <div class="contact-package-top">
      <h2 id="contact-package-title">${safe(title)}</h2>
      <div class="contact-package-price"><span>${custom ? 'Estimated total' : 'Package price'}</span><strong>${safe(total)}</strong></div>
    </div>
    <p class="contact-package-count">${deliverables.length} selected ${deliverables.length === 1 ? 'deliverable' : 'deliverables'}</p>
    ${list(visible)}
    ${remaining.length ? `<details><summary>View ${remaining.length} more ${remaining.length === 1 ? 'deliverable' : 'deliverables'}</summary>${list(remaining)}</details>` : ''}
  </section>`;
}

function revealPackageSummary(){
  if (!focusPackageSummary) return;
  focusPackageSummary = false;
  requestAnimationFrame(() => {
    const summary = document.getElementById('contact-package-summary');
    summary?.scrollIntoView({block:'start', behavior:'instant'});
    summary?.focus?.({preventScroll:true});
  });
}

function contact(service){
  const enquiry = pendingEnquiry;
  return hero('contact')+`<section class="section"><div class="container contact-layout"><form class="panel contact-form" id="contact-form">${contactPackageSummary(enquiry.packageSummary)}<h2>${service ? `${safe(service.title)} <em>Enquiry</em>` : 'Send Us a <em>Message</em>'}</h2><p>${service ? 'Share a few details so we can quote for your project.' : 'Fill in the details below and let’s start a conversation.'}</p><div class="fields"><div class="field"><label for="full-name">Full Name <span>*</span></label><input id="full-name" name="name" value="${safe(enquiry.name)}" autocomplete="name" placeholder="Enter your name" required maxlength="120"></div><div class="field"><label for="email">Email Address <span>*</span></label><input id="email" name="email" value="${safe(enquiry.email)}" type="email" autocomplete="email" placeholder="Enter your email" required maxlength="254"></div></div><div class="field"><label for="project-type">Project Type <span>*</span></label><select id="project-type" name="project" required><option value="">Select a project type</option>${projectTypes.map(type => `<option value="${type}" ${enquiry?.type === type ? 'selected' : ''}>${type}</option>`).join('')}</select></div><div class="field">${enquiry.prefill && !enquiry.packageSummary ? '<p class="quote-note">'+safe(enquiry.prefill)+'</p>' : ''}<label for="message">${enquiry.prefill ? 'Additional notes (optional)' : 'Message <span>*</span>'}</label><textarea id="message" name="message" placeholder="Tell us about your project, goals or any specific needs…" ${enquiry.prefill ? '' : 'required'} maxlength="12000">${safe(enquiry?.text || '')}</textarea></div><div class="contact-draft-actions"><button class="btn btn-orange" type="submit">Review Enquiry</button><button class="btn btn-outline" type="button" id="clear-enquiry-draft">Clear Draft</button></div><p class="quote-note">Your draft stays in this browser tab. Review it before sending it in WhatsApp or email.</p><div id="enquiry-review" class="enquiry-review" hidden></div></form><aside class="contact-aside"><section class="talk" aria-labelledby="contact-details-title">
      <h2 id="contact-details-title">Let’s Talk</h2>
      <ul class="contact-methods">${[
        ['mail','Email',EV.contact.email,'mailto:'+EV.contact.email],
        ['whatsapp','WhatsApp',EV.contact.phone,EV.contact.whatsapp],
        ['pin','Location',EV.contact.location,'']
      ].map(([symbol,label,value,link])=>{
        const content = `<span class="contact-method-icon">${icon(symbol)}</span><span class="contact-method-text"><strong>${label}</strong><span>${value}</span></span>`;
        return `<li>${link
          ? `<a class="contact-method" href="${link}" ${symbol==='whatsapp'?'target="_blank" rel="noopener noreferrer"':''}>${content}${arrow()}</a>`
          : `<div class="contact-method">${content}</div>`}</li>`;
      }).join('')}</ul>
    </section></aside></div></section>`}
function legal(type){
  const email = `<a href="mailto:${EV.contact.email}">${EV.contact.email}</a>`;
  const content = type === 'privacy' ? `
    <section>
      <h2>Who we are</h2>
      <p>EV_ART Creative Studio is based in Lagos, Nigeria. This policy explains how we handle information when you browse our portfolio, build a package or contact us. For privacy questions or requests, email ${email}.</p>
    </section>
    <section>
      <h2>Information you share with us</h2>
      <p>When you send a project enquiry, we receive the contact details and project information you choose to include. The website form prepares a message with your name, email address, project type and project details. Reviewing that draft keeps it in the page. Choosing WhatsApp or email opens that service with the message where supported, and you can review it before sending.</p>
      <p>We use enquiries to reply, clarify your requirements and prepare a quote at your request. If you hire us, we use relevant information to deliver and administer the project and meet applicable recordkeeping obligations.</p>
    </section>
    <section>
      <h2>Browser storage and outside services</h2>
      <p>The package builder saves selections in your browser. The contact form keeps an unsent draft in this browser tab so you can return to it after a refresh. Use Clear Draft to remove the draft. You can remove saved selections by clearing this site's data in your browser settings. The online hosting provider may process request information, such as your IP address, to operate the site.</p>
      <p>WhatsApp, your email provider and external portfolio services handle information under their own policies. When you choose to load external media, its provider may receive technical information about your device and connection.</p>
    </section>
    <section>
      <h2>How long we keep information</h2>
      <p>We keep enquiry and project records for as long as needed to handle the enquiry or project, resolve related issues and meet applicable legal or recordkeeping requirements. Saved package selections stay in your browser until they are replaced or cleared.</p>
    </section>
    <section>
      <h2>Your privacy rights</h2>
      <p>You can contact us at ${email} to ask about your personal information or exercise applicable rights, including access, correction, deletion, restriction or objection. You can also lodge a complaint with the <a href="https://ndpc.gov.ng/">Nigeria Data Protection Commission</a>.</p>
    </section>` : `
    <section>
      <h2>Website use and enquiries</h2>
      <p>EV_ART Creative Studio uses this site to present its portfolio and services, show package prices and let you request a quote. Selecting a package or sending a message starts an enquiry. A project is confirmed once you and EV_ART agree to its terms in writing.</p>
    </section>
    <section>
      <h2>Packages, estimates and payment</h2>
      <p>Prices are shown in Nigerian naira (₦). The Premium package and separately priced deliverables show starting prices. Customizer totals are estimates based on your selection. Your written quote confirms the scope, price and payment schedule, including any agreed third-party costs.</p>
    </section>
    <section>
      <h2>Scope, revisions and timelines</h2>
      <p>Your project agreement sets out the deliverables, file formats, milestones and included revision rounds. Provide the materials, feedback and approvals agreed for the project. If either side proposes extra work or a change to the schedule, agree on the change and any additional cost in writing before the affected work proceeds.</p>
    </section>
    <section>
      <h2>Artwork, files and usage rights</h2>
      <p>Only supply material you have permission to use for the project. The project agreement sets out which final files you receive and which ownership or usage rights apply. Fonts, stock assets and other third-party material remain subject to their licences. Ask the relevant rights holder for permission before republishing portfolio artwork.</p>
    </section>
    <section>
      <h2>Cancellations, refunds and concerns</h2>
      <p>Project-specific cancellation and refund terms are set out in the written agreement and are subject to applicable law. Any rights you have under applicable consumer law still apply. If something goes wrong, contact ${email} with the relevant project details so we can review it with you.</p>
    </section>`;
  return hero(type) + `<div class="section"><div class="container"><article class="legal">${content}</article></div></div>`;
}
function workPage(){return `<div class="works-page-content"><h1 class="sr-only">Our Works</h1>${portfolioSection()}</div>`}
function isPricingRoute(page){
  return page === 'pricing' || page === 'customize';
}

let currentPricingSub;
function renderPricingSection(page, sub = '', moveFocus = false){
  const customizing = page === 'customize';
  const isBranding = sub === 'brand-identity';
  const selectedGroup = customizing ? allItems.find(item => item.id === sub) : null;
  const backRoute = isBranding ? 'pricing/brand-identity' : 'pricing';
  if (customizing && (moveFocus || currentPricingSub === undefined)) {
    search = '';
    group = selectedGroup ? String(selectedGroup.gi) : 'all';
  }
  currentPricingSub = sub;
  $('#pricing-content').innerHTML = customizing ? customize(backRoute) : isBranding ? pricingDetail() : pricing();
  if (customizing) {
    renderDeliverables();
    renderSelected();
  }
  if (moveFocus) {
    const overview = !customizing && !isBranding;
    const heading = overview ? $('.pricing-hero h1') : $('#pricing-section-title');
    heading.focus({preventScroll:true});
    if (overview) window.scrollTo({top:0,behavior:'instant'});
    else heading.scrollIntoView({block:'start', behavior:'instant'});
  }
}

let currentPage='';function render(){const hash=(location.hash||'#home').slice(1),[page,sub,projectSegment,projectId]=hash.split('/');const worksRoute=page==='works'||page==='work';const project=sub==='project'?projectSegment:projectSegment==='project'?projectId:null;const filterSegment=sub==='project'?null:sub;if(worksRoute && currentPage===page){applyWorkRoute(filterSegment,false);syncProjectRoute(project);return;}if($('#project-dialog').open)$('#project-dialog').close();if(page==='about'||(page==='home'&&sub==='about')){location.hash='home';render();return;}if(page==='home'&&currentPage==='home'){applyHomeWorkRoute(sub);document.getElementById(sub?.startsWith('work')?'work':sub==='studio'?'studio':'main')?.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return}
const service = pricingCategories.find(category => category.enquiry && category.id === sub);
const legacyGroup = page === 'customize' ? allItems.find(item => item.id === sub)?.group : null;
const legacyService = legacyGroup && pricingCategories.find(category => category.groups?.includes(legacyGroup));
if ((page === 'pricing' && service) || legacyService) {
  location.replace('#contact/' + (legacyService || service).id);
  return;
}
const contactService = page === 'contact' ? service : null;
if (contactService && pendingEnquiry.prefill !== contactService.enquiry) {
  prefillEnquiry(contactService.enquiry, contactService.title);
}
if(isPricingRoute(page) && isPricingRoute(currentPage) && $('#pricing-content')){
  const viewChanged = page !== currentPage || (sub || '') !== currentPricingSub;
  currentPage = page;
  renderPricingSection(page, sub, viewChanged);
  return;
}
window.cancelAnimationFrame?.(homeScrollFrame);homeScrollOffset=0;homeManualUntil=0;currentPage=page;const valid=['home','pricing','customize','contact','privacy','terms','work','works'].includes(page)?page:'home';$('#header').classList.add('site-header');$('#main').classList.toggle('interior-page',valid!=='home');$('#header').classList.toggle('works-header',valid==='work'||valid==='works');renderNavigation(valid);$('#main').innerHTML=valid==='home'?home():isPricingRoute(valid)?hero('pricing')+'<div id="pricing-content"></div>':valid==='contact'?contact(contactService):(valid==='work'||valid==='works')?workPage():legal(valid);$('#footer').innerHTML=footer();document.title=(valid==='home'?'Ideas into great brands':({pricing:'Packages & Pricing',customize:'Packages & Pricing',contact:'Contact',work:'Our Work',works:'Our Works',privacy:'Privacy Policy',terms:'Terms of Service'}[valid]))+' — EV_ART';if(isPricingRoute(valid))renderPricingSection(valid, sub, true);if(worksRoute){applyWorkRoute(filterSegment);syncProjectRoute(project);}if(valid==='home'){applyHomeWorkRoute(sub);renderHomeCarousel();animateHomeStats();}if(!isPricingRoute(valid))window.scrollTo(0,0);if(valid==='contact')revealPackageSummary();if(contactService){$('#contact-form').scrollIntoView({block:'start',behavior:'instant'});$('#full-name').focus({preventScroll:true});}if(valid==='home'&&sub)requestAnimationFrame(()=>document.getElementById(sub.startsWith('work')?'work':sub)?.scrollIntoView());}
function toast(s){$('.toast').textContent=s;$('.toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('.toast').classList.remove('show'),4500)}
function prefillEnquiry(text, type, packageSummary = null){
  pendingEnquiry = {...pendingEnquiry, separateNotes:true, type, prefill:text, packageSummary};
  focusPackageSummary = Boolean(packageSummary);
  saveEnquiryDraft();
}

function storeEnquiry(text, type, packageSummary = null){
  prefillEnquiry(text, type, packageSummary);
  if(location.hash === '#contact') render();
  else location.hash = 'contact';
}
function renderNavigation(page){
  const header = $('#header');
  const activePage = {work:'works', customize:'pricing'}[page] || page;
  if (!header.firstElementChild) {
    const links = [['home','Home'],['works','Works'],['pricing','Package & Pricing'],['contact','Contact']];
    header.innerHTML = `<nav class="container nav" aria-label="Main navigation">${headerLogo()}
      <button type="button" class="menu-toggle" aria-label="Open navigation" aria-controls="nav-links" aria-expanded="false">${icon('menu')}</button>
      <div class="nav-links" id="nav-links">
        ${links.map(([route,label]) => `<a href="#${route}" data-nav-page="${route}">${label}</a>`).join('')}
        <a class="btn nav-project nav-project-mobile" href="#contact">Start a Project</a>
      </div>
      <a class="btn btn-orange nav-project nav-project-desktop" href="#contact">Start a Project</a>
    </nav>`;
  }
  const toggle = $('.menu-toggle');
  if (toggle.getAttribute('aria-expanded') === 'true') setMenuOpen(toggle, false);
  for (const link of $$('[data-nav-page]')) {
    const active = link.dataset.navPage === activePage;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
}

function setMenuOpen(toggle, open){
  const project = toggle.classList.contains('project-menu-toggle');
  const panel = document.getElementById(toggle.getAttribute('aria-controls'));
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', `${open ? 'Close' : 'Open'} ${project ? 'project actions' : 'navigation'}`);
  panel.classList.toggle('open', open);
  if (open && project) panel.querySelector('button').focus({preventScroll:true});
  if (!open && panel.contains(document.activeElement)) toggle.focus({preventScroll:true});
}

document.addEventListener('click', event => {
  const button = event.target.closest('.menu-toggle, .project-menu-toggle');
  if (button) {
    setMenuOpen(button, button.getAttribute('aria-expanded') !== 'true');
    return;
  }
  const navToggle = $('.menu-toggle[aria-expanded="true"]');
  if (navToggle && (!event.target.closest('#nav-links') || event.target.closest('#nav-links a'))) {
    setMenuOpen(navToggle, false);
  }
  const projectToggle = $('.project-menu-toggle[aria-expanded="true"]');
  if (projectToggle && (!event.target.closest('#project-actions') || event.target.closest('[data-project-top]'))) {
    setMenuOpen(projectToggle, false);
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const toggle = $('.project-menu-toggle[aria-expanded="true"], .menu-toggle[aria-expanded="true"]');
  if (!toggle || !toggle.getClientRects().length) return;
  event.preventDefault();
  setMenuOpen(toggle, false);
  toggle.focus();
});

document.addEventListener('click',e=>{if(e.target.closest('.home-carousel')&&Date.now()<homeSuppressClick){e.preventDefault();return}const homeFilter=e.target.closest('[data-home-filter]');if(homeFilter){homeWorkFilter=homeFilter.dataset.homeFilter;homeWorkIndex=0;renderHomeCarousel();}const filter=e.target.closest('[data-work-filter]');if(filter){const id=filter.dataset.workFilter;location.hash=id==='all'?'works':'works/'+id;applyWorkRoute(id,false);window.scrollTo({top:0,behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}const startProject=e.target.closest('.nav-project');if(startProject&&currentPage==='contact'){e.preventDefault();document.getElementById('contact-form')?.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});document.getElementById('full-name')?.focus({preventScroll:true});}const project=e.target.closest('[data-project]');if(project)openProject(project.dataset.project);const browse=e.target.closest('[data-browse-project]');if(browse)openProject(browse.dataset.browseProject);const enquiry=e.target.closest('[data-project-enquiry]');if(enquiry){e.preventDefault();const p=resolveWorksEntry(enquiry.dataset.projectEnquiry);$('#project-dialog').close();storeEnquiry(`I'm interested in a project similar to ${p.name} (${p.type}).\n\nPlease share the next steps and a quotation.`,portfolioEnquiryTypes[p.category]);}if(e.target.closest('.dialog-close')||e.target.closest('.detail-close'))$('#project-dialog').close();if(e.target===$('#project-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}const restart=e.target.closest('[data-restart-plan]');if(restart && window.confirm('Start this package again with its original deliverables?'))openCustomizer(Number(restart.dataset.restartPlan),true);const custom=e.target.closest('[data-custom]');if(custom)openCustomizer(Number(custom.dataset.custom));const plan=e.target.closest('[data-plan]');if(plan)requestPlan(EV.plans[Number(plan.dataset.plan)]);const remove=e.target.closest('[data-remove]');if(remove)removeDeliverable(remove.dataset.remove,remove);if(e.target.closest('#clear-selection')){clearAddedDeliverables();renderPricingSection('customize', currentPricingSub);$('#deliverable-search')?.focus?.();}if(e.target.closest('#request-package'))requestSelection();});
document.addEventListener('change',e=>{if(e.target.matches('[data-item]')){const id=e.target.dataset.item;e.target.checked?selection.add(id):selection.delete(id);persist();renderSelected()}if(e.target.id==='category-filter'){group=e.target.value;renderDeliverables()}});
document.addEventListener('input',e=>{if(e.target.id==='deliverable-search'){search=e.target.value;renderDeliverables()}});
function enquiryChannels(body, project){
  const encoded = encodeURIComponent(body);
  const email = 'mailto:' + EV.contact.email + '?subject=' + encodeURIComponent('Project enquiry: ' + project);
  const draftEmail = email + '&body=' + encoded;
  const whatsapp = EV.contact.whatsapp + '?text=' + encoded;
  return { email: draftEmail.length <= 1800 ? draftEmail : email,
    whatsapp: whatsapp.length <= 1800 ? whatsapp : EV.contact.whatsapp,
    needsCopy: draftEmail.length > 1800 || whatsapp.length > 1800 };
}

document.addEventListener('submit', event => {
  const form = event.target;
  if(form.id !== 'contact-form') return;
  event.preventDefault();
  if(!form.reportValidity()) return;

  const data = new FormData(form);
  const project = data.get('project');
  pendingEnquiry = {...pendingEnquiry, name:data.get('name'), email:data.get('email'), type:project, text:data.get('message')};
  saveEnquiryDraft();
  const body = [
    'Name: ' + data.get('name').trim(),
    'Email: ' + data.get('email').trim(),
    'Project type: ' + project,
    '',
    [pendingEnquiry.prefill, data.get('message').trim()].filter(Boolean).join('\n\n')
  ].join('\n');
  const channels = enquiryChannels(body, project);
  const review = $('#enquiry-review');
  review.innerHTML = `<label for="enquiry-copy"><strong>Your enquiry</strong></label>
    <textarea id="enquiry-copy" rows="5" readonly>${safe(body)}</textarea>
    <p class="quote-note">${channels.needsCopy
      ? 'Copy your enquiry before opening WhatsApp or email. If the message field is empty, paste it there before sending.'
      : 'Send the message in WhatsApp or your email app, or copy it to use elsewhere.'}</p>
    <div class="enquiry-actions">
      ${channels.needsCopy ? '<button class="btn btn-orange" type="button" id="copy-open-chat">Copy enquiry and open WhatsApp</button>' : ''}<a class="${channels.needsCopy ? 'btn btn-outline' : 'btn btn-orange'}" href="${safe(channels.whatsapp)}" target="_blank" rel="noopener noreferrer">${channels.needsCopy ? 'Open WhatsApp after copying' : 'Open WhatsApp'}</a>
      <a class="btn btn-outline" href="${safe(channels.email)}">Open Email App</a>
      <button class="btn btn-outline" type="button" id="copy-enquiry">Copy Enquiry</button>
    </div><p id="enquiry-copy-status" class="quote-note" role="status"></p>`;
  review.hidden = false;
  $('#enquiry-copy').focus();
});

function updateEnquiryDraft(event){
  const field = event.target;
  if (!field.matches('#contact-form [name]')) return;
  const key = {name:'name', email:'email', project:'type', message:'text'}[field.name];
  if (!key) return;
  pendingEnquiry[key] = field.value;
  saveEnquiryDraft();
  $('#enquiry-review').hidden = true;
}
document.addEventListener('input', updateEnquiryDraft);
document.addEventListener('change', updateEnquiryDraft);

document.addEventListener('click', async event => {
  const dialog = $('#project-dialog');
  if (event.target.closest('[data-project-top]')) {
    $('#project-detail-title').focus({preventScroll:true});
    dialog.scrollTo({top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
  const nativeShare = event.target.closest('[data-native-share]');
  if (nativeShare) {
    const options = $('#project-share-options');
    if (!options.hidden) {
      options.hidden = true;
      nativeShare.setAttribute('aria-expanded','false');
      return;
    }
    if (navigator.share) {
      const url = new URL(projectLink(dialog.dataset.projectId), location.href).href;
      try {
        await navigator.share({title:$('#project-detail-title').textContent, url});
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    if (!nativeShare.isConnected || !dialog.open) return;
    options.hidden = false;
    nativeShare.setAttribute('aria-expanded','true');
  }
  const share = event.target.closest('[data-share-project]');
  if (share) {
    const url = new URL(projectLink(share.dataset.shareProject), location.href).href;
    const scope = share.closest('.project-toolbar, .project-detail');
    const status = scope.querySelector('.project-share-status');
    try {
      await navigator.clipboard.writeText(url);
      scope.querySelector('.project-share-field').hidden = true;
      status.textContent = 'Project link copied.';
    } catch {
      if (!share.isConnected || !dialog.open) return;
      const field = scope.querySelector('.project-share-field');
      field.value = url;
      field.hidden = false;
      field.focus();
      field.select();
      status.textContent = 'Project link selected. Use your device’s copy command.';
    }
  }
  if (event.target.closest('#clear-enquiry-draft')) {
    if (location.hash.startsWith('#contact/')) history.replaceState(null, '', '#contact');
    pendingEnquiry = {name:'', email:'', type:'', text:'', prefill:''};
    try { sessionStorage.removeItem(enquiryDraftKey); } catch {}
    render();
    $('#full-name')?.focus?.();
  }
});

$('#project-dialog').addEventListener?.('close', () => {
  if (!/^#works?(?:\/[^/]+)?\/project\//.test(location.hash)) return;
  const id = location.hash.split('/').at(-1);
  const gallery = workFilter === 'all' ? '#works' : '#works/' + workFilter;
  if (window.history?.replaceState) window.history.replaceState(null, '', gallery);
  else location.hash = gallery;
  const card = /^[a-z0-9-]+$/.test(id) ? $(`#portfolio-results [data-project="${id}"]`) : null;
  (card || $('[data-work-filter][aria-pressed="true"]'))?.focus?.();
});

document.addEventListener('click', async event => {
  const openChat = event.target.closest('#copy-open-chat');
  if(!openChat && !event.target.closest('#copy-enquiry')) return;
  const field = $('#enquiry-copy');
  const status = $('#enquiry-copy-status');
  try{
    await navigator.clipboard.writeText(field.value);
    status.textContent = openChat ? 'Enquiry copied. Paste it in WhatsApp.' : 'Enquiry copied.';
    if (openChat) location.assign(EV.contact.whatsapp);
  }catch{
    field.focus();
    field.select();
    status.textContent = 'Message selected. Use your device’s copy command.';
  }
});

document.addEventListener('keydown',e=>{if(e.target.closest('.home-carousel')&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();moveHomeCarousel(e.key==='ArrowRight'?1:-1);}});
window.addEventListener('resize',()=>{if(currentPage==='home') updateHomeCardFocus()});
window.matchMedia?.('(prefers-reduced-motion: reduce)')?.addEventListener?.('change',queueHomeScroll);
function updateHeaderScrollState(){
  $('#header').classList.toggle('scrolled', window.scrollY > 16);
}
let catalogReady = Boolean(globalThis.EV_WORKS_CONTENT);
let catalogRequest;
async function renderRoute(){
  if (!catalogReady && /^(?:#(?:home|works?|$)(?:\/|$)|$)/.test(location.hash)) {
    if (!catalogRequest){
      if (!$('#main').firstElementChild) $('#main').innerHTML = '<p class="container" role="status">Loading projects…</p>';
      catalogRequest = new Promise(resolve=>{
        const script = document.createElement('script');
        script.src = 'portfolio-content.js' + (assetRelease ? '?v=' + assetRelease : '');
        script.onload = ()=>{
          publishedWorks = readWorksContent(globalThis.EV_WORKS_CONTENT);
          worksEntries = publishedWorks || defaultWorks;
          catalogReady = true;
          resolve();
        };
        script.onerror = ()=>{catalogRequest=null;resolve();};
        document.head.append(script);
      });
    }
    const route = location.hash;
    await catalogRequest;
    if (location.hash !== route) return;
  }
  render();
}
window.addEventListener('hashchange',renderRoute);
window.addEventListener('scroll', updateHeaderScrollState, {passive:true});
renderRoute();
updateHeaderScrollState();

document.addEventListener('pointerdown',e=>{if(e.target.closest('.home-carousel-viewport')&&e.pointerType!=='mouse')homeSwipe={x:e.clientX,y:e.clientY,id:e.pointerId};});
document.addEventListener('pointerup',e=>{if(!homeSwipe||homeSwipe.id!==e.pointerId)return;const dx=e.clientX-homeSwipe.x,dy=e.clientY-homeSwipe.y;homeSwipe=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){homeSuppressClick=Date.now()+400;moveHomeCarousel(dx<0?1:-1);}});
document.addEventListener('pointercancel',()=>homeSwipe=null);

document.addEventListener('transitionend',e=>{if(e.target.id==='home-row-strip'&&e.propertyName==='transform')settleHomeRow();});

document.addEventListener('click',event=>{
  const button = event.target.closest('[data-work-embed]');
  if(!button) return;
  const url = worksUrl(button.dataset.workEmbed);
  if(!url) return;
  const frame = document.createElement('iframe');
  frame.src = url;
  frame.title = button.dataset.embedName;
  frame.setAttribute('sandbox','allow-scripts allow-presentation');
  frame.setAttribute('referrerpolicy','no-referrer');
  frame.setAttribute('allowfullscreen','');
  button.replaceWith(frame);
  frame.focus();
});
