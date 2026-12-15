(function(){
  'use strict';
  const data=window.siteData,root=document.documentElement;
  const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
  const link=(label,href,cls)=>{const a=make('a',cls,label);a.href=href;if(!href.startsWith('mailto:')){a.target='_blank';a.rel='noopener noreferrer';}return a;};
  try{if(localStorage.getItem('theme')==='dark')root.dataset.theme='dark';}catch(_){}
  document.title=`${data.name} | CUHK-Shenzhen | Academic Homepage`;
  document.querySelectorAll('[data-field]').forEach(n=>{if(data[n.dataset.field])n.textContent=data[n.dataset.field];});
  document.getElementById('copyright-year').textContent=new Date().getFullYear();
  if(data.previousAffiliation){const n=document.getElementById('previous-affiliation');n.textContent=data.previousAffiliation;n.hidden=false;}
  const portrait=document.getElementById('portrait-image');portrait.addEventListener('error',()=>{portrait.hidden=true;document.querySelector('.portrait span').hidden=false;});portrait.src=data.avatarImage;portrait.alt=`Portrait of ${data.name}`;
  data.interests.forEach(t=>document.getElementById('interests').append(make('span','chip',t)));
  // Brand paths from Simple Icons (CC0); email uses an outlined @ symbol.
  const iconPaths={"Google Scholar":"M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z","GitHub":"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12","X":"M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"};
  data.links.forEach(item=>{
    const a=link(item.text||(item.label==='Email'?data.email:item.label),item.href);
    const icon=make('span','link-icon');icon.setAttribute('aria-hidden','true');
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','20');svg.setAttribute('height','20');svg.setAttribute('focusable','false');
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    if(item.label==='Email'){
      svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
      path.setAttribute('d','M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0');
    }else{svg.setAttribute('fill','currentColor');path.setAttribute('d',iconPaths[item.label]||'M5 12h14m-6-6 6 6-6 6');}
    svg.append(path);icon.append(svg);a.prepend(icon);document.getElementById('links').append(a);
  });
  const scholar=data.links.find(item=>item.label==='Google Scholar');if(scholar)document.getElementById('full-scholar-list').href=scholar.href;
  document.querySelector('[data-contact-link]').href=`mailto:${data.email}`;
  if(data.visitorMapHtml&&data.visitorMapHtml.trim()){
    const map=document.getElementById('visitor-map'),widget=document.getElementById('visitor-map-widget');
    widget.innerHTML=data.visitorMapHtml;
    widget.querySelectorAll('script').forEach(original=>{const script=document.createElement('script');for(const attr of original.attributes)script.setAttribute(attr.name,attr.value);script.textContent=original.textContent;original.replaceWith(script);});
    widget.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer';});map.hidden=false;
  }
  data.about.forEach(t=>{const p=make('p');p.innerHTML=t;document.getElementById('about-content').append(p);});
  const dialog=document.querySelector('.figure-dialog'),preview=document.getElementById('figure-preview');
  document.querySelector('.figure-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();});
  function publication(pub){
    const article=make('article',`publication${pub.image?'':' without-image'}${pub.image&&pub.imageLayout==='large-thumbnail'?' large-thumbnail':''}`);
    if(pub.image){const visual=make('div','publication-visual'),button=make('button','publication-image-button'),im=make('img','publication-image');button.type='button';button.setAttribute('aria-label',`Enlarge framework: ${pub.title}`);im.src=pub.thumbnailImage||pub.image;im.alt=pub.imageAlt||`${pub.title} framework`;im.loading='lazy';im.decoding='async';im.addEventListener('error',()=>{visual.remove();article.classList.add('without-image');});button.append(im);button.addEventListener('click',()=>{preview.src=pub.image;preview.alt=im.alt;document.getElementById('figure-title').textContent=pub.title;dialog.showModal();});visual.append(button,make('span','figure-hint','Click to enlarge ↗'));article.append(visual);}
    const body=make('div','publication-body'),title=make('h3'),authors=make('p','meta');body.append(make('p','venue',pub.venue));if(pub.link)title.append(link(pub.title,pub.link));else title.textContent=pub.title;
    const parts=pub.authors.split(data.name);parts.forEach((p,i)=>{authors.append(document.createTextNode(p));if(i<parts.length-1)authors.append(make('span','author-highlight',data.name));});body.append(title,authors);
    if(pub.description)body.append(make('p','description',pub.description));
    const bottom = make('div', 'publication-bottom');
    const links = make('div', 'publication-links');
    const topics = pub.topics || (pub.topic ? [pub.topic] : []);
    topics.forEach(topic => bottom.append(make('span', 'topic', topic)));
    if (pub.link) links.append(link('Paper ↗', pub.link, 'publication-link'));
    if (pub.project) links.append(link('Project ↗', pub.project, 'publication-link'));
    if (pub.code) links.append(link('Code ↗', pub.code, 'publication-link'));
    if (links.childElementCount) bottom.append(links);
    if (bottom.childElementCount) body.append(bottom);
    article.append(body);
    return article;
  }
  data.publications.filter(p=>p.selected).forEach(p=>document.getElementById('selected-publications').append(publication(p)));
  // Parse existing inline Markdown links; keep remaining news text literal.
  function linkedText(n,text){const pattern=/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;let start=0;for(const m of text.matchAll(pattern)){n.append(document.createTextNode(text.slice(start,m.index)));n.append(link(m[1].replaceAll('&nbsp;',' ').trim(),m[2]));start=m.index+m[0].length;}n.append(document.createTextNode(text.slice(start)));}
  data.news.forEach(item=>{const row=make('div','news-item'),date=make('time','news-date',item.date),text=make('div','news-text');date.dateTime=item.date;if(item.icon)text.append(make('span','news-icon',item.icon));linkedText(text,item.text);row.append(date,text);document.getElementById('news-list').append(row);});
  const newsList=document.getElementById('news-list');
  function sizeNews(){const rows=[...newsList.children];if(rows.length>6){newsList.style.maxHeight=`${rows.slice(0,6).reduce((sum,row)=>sum+row.getBoundingClientRect().height,0)+1}px`;}else newsList.style.removeProperty('max-height');}
  if('ResizeObserver'in window){let newsWidth=0;new ResizeObserver(entries=>{const width=entries[0].contentRect.width;if(width!==newsWidth){newsWidth=width;sizeNews();}}).observe(newsList);}else window.addEventListener('resize',sizeNews);
  sizeNews();if(document.fonts)document.fonts.ready.then(sizeNews);
  data.honors.forEach(item=>{const li=make('li');li.innerHTML=item;document.getElementById('honors-list').append(li);});data.service.forEach(item=>document.getElementById('service-list').append(make('li','',item)));
  data.cv.forEach(item=>{const row=make('article',`cv-item${item.label?'':' no-label'}`);if(item.label)row.append(make('h3','',item.label));row.append(make('p','',item.text));document.getElementById('cv-list').append(row);});
  const theme=document.querySelector('.theme-toggle');function themeLabel(){const dark=root.dataset.theme==='dark',label=dark?'Switch to light mode':'Switch to dark mode';theme.setAttribute('aria-label',label);theme.title=label;theme.querySelector('span').textContent=dark?'☀':'☾';}theme.addEventListener('click',()=>{const dark=root.dataset.theme!=='dark';if(dark)root.dataset.theme='dark';else delete root.dataset.theme;try{if(dark)localStorage.setItem('theme','dark');else localStorage.removeItem('theme');}catch(_){}themeLabel();});themeLabel();
  const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('main-nav');function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)nav.querySelectorAll('a').forEach(a=>{const active=a.hash===`#${e.target.id}`;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}),{rootMargin:'-15% 0px -65% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));}
})();
