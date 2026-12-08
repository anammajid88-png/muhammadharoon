const SERVICES=[['Professional video editing','Clean cuts, pacing and sound that keep viewers watching.'],['Cinematic videography','Gimbal and camera work shot for the edit.'],['Promotional films','Short films that put a brand or event in motion.'],['Commercial ads','Tight, product-first ads for screens of every size.'],['Documentary production','Story-led filming and editing for NGO and field work.'],['Social media content','Vertical and square cuts built for each platform.'],['Color grading','Consistent, graded looks across a whole project.'],['Motion graphics','Titles, lower thirds and animated accents.']];
const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ytId=u=>{if(!u)return'';const m=u.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:(/^[\w-]{11}$/.test(u)?u:'')};
$('#idph').src=PHOTOS[0];$('#abp').src=PHOTOS[0];
/* intro */
function endIntro(){const i=$('#intro');if(i.classList.contains('gone'))return;i.classList.add('gone');setTimeout(()=>i.remove(),1000);heroIn()}
$('#skip').onclick=endIntro;
if(reduce)$('#intro').remove(),setTimeout(heroIn,50);else setTimeout(endIntro,5200);
/* hero text */
function heroIn(){if(window._h)return;window._h=1;const h=$('#h1');h.querySelectorAll('.x,.ch').forEach(n=>n);
 if(!window.gsap||reduce)return;gsap.from('.hero-in > *',{y:40,opacity:0,stagger:.12,duration:1,ease:'power3.out'});
 gsap.registerPlugin(ScrollTrigger);gsap.utils.toArray('.s,.pc').forEach(e=>{});}
/* nav */
$('#burger').onclick=()=>{const o=$('#menu').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
document.querySelectorAll('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
const links=[...document.querySelectorAll('a.l')];
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id==='feat'?'portfolio':e.target.id;links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+id))}}),{threshold:.35}).observe&&document.querySelectorAll('section').forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=s.id==='feat'?'portfolio':s.id;links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+id))}}),{threshold:.35}).observe(s));
/* videos: lazy, play only while visible */
[['vh','HERO_VIDEO'],['va','ABOUT_VIDEO'],['vs','CINEMATIC_STUDIO_VIDEO'],['vf','FEATURED_VIDEO']].forEach(([id,k])=>{const v=$('#'+id),src=CONFIG.videos[k];if(!src||reduce||(navigator.connection&&navigator.connection.saveData))return;
 v.muted=true;v.defaultMuted=true;v.preload='auto';v.src=src;let inView=false;const go=()=>{if(inView)v.play().catch(()=>{})};
 v.addEventListener('canplay',go);new IntersectionObserver(es=>es.forEach(e=>{inView=e.isIntersecting;inView?go():v.pause()})).observe(v)});
/* services */
$('#svc').innerHTML=SERVICES.map(s=>`<div class="s"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
document.querySelectorAll('.s').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg)`};c.onmouseleave=()=>c.style.transform=''});
/* projects */
const lb=$('#lb'),lc=$('#lc');let cat='Films',term='',shown=12;
const isShort=p=>p.type==='short'||/\/shorts\//.test(p.youtube||'');
const TITLES=(()=>{try{return JSON.parse(sessionStorage.getItem('yt-titles')||'{}')}catch(e){return{}}})();
const ttl=p=>p.title||TITLES[ytId(p.youtube)]||('Film '+p.order);
function card(p,i){const id=ytId(p.youtube),s=isShort(p);
 const th=id?`<img class="th" src="${p.thumb||'https://i.ytimg.com/vi/'+id+(s?'/hqdefault.jpg':'/maxresdefault.jpg')}" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/${s?'hqdefault':'mqdefault'}.jpg'">`:'';
 const badge=!id?'COMING SOON':p.featured&&!s?'FEATURED':s?'SHORT':'';
 return `<button class="pc rv ${id?'':'soon'}" style="--d:${(i%6)*80}ms" data-o="${p.order}" aria-label="${id?'Play ':'Placeholder: '}${ttl(p)}">${th}${badge?`<span class="fl">${badge}</span>`:''}<span class="pl"></span><span class="t"><small>${p.category}</small><b data-t="${id}">${ttl(p)}</b></span></button>`}
function openP(o){const p=PROJECTS.find(x=>x.order==o),id=ytId(p.youtube),s=isShort(p);
 lc.innerHTML=id?`<div class="vm ${s?'vs':''}"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1" title="${ttl(p)}" allow="encrypted-media;picture-in-picture;fullscreen" allowfullscreen></iframe></div><h3 class="mt">${ttl(p)}</h3><a class="btn ghost" href="https://www.youtube.com/${s?'shorts/':'watch?v='}${id}" target="_blank" rel="noopener">Watch on YouTube</a>`:`<div class="vm" style="display:grid;place-items:center;text-align:center;padding:20px"><div><h3 style="font-size:2.4rem">${ttl(p)}</h3><p style="color:var(--mute)">This project’s video will be added soon.</p></div></div>`;
 $('#lctl').style.display='none';lb.classList.add('on')}
function reveal(root){const els=[...root.querySelectorAll('.rv:not(.in)')];
 if(reduce||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>t.style.setProperty('--d','0ms'),1300)}}),{threshold:.08});els.forEach(e=>io.observe(e))}
function bind(c){c.querySelectorAll('.pc').forEach(b=>b.onclick=()=>openP(b.dataset.o));reveal(c)}
function render(){const list=PROJECTS.filter(p=>term?(ttl(p)+p.category).toLowerCase().includes(term):p.category===cat).sort((a,b)=>a.order-b.order);
 $('#pg').className='pg'+(cat==='Shorts'&&!term?' sg':'');
 $('#pg').innerHTML=list.slice(0,shown).map(card).join('')||'<p>No projects match your search.</p>';$('#more').style.display=list.length>shown?'':'none';bind($('#pg'))}
const CATLIST=[...new Set(PROJECTS.map(p=>p.category))];
$('#chips').innerHTML=CATLIST.map(c=>`<button class="${c===cat?'on':''}">${c}</button>`).join('');
$('#chips').onclick=e=>{if(e.target.tagName!=='BUTTON')return;cat=e.target.textContent;term='';$('#q').value='';shown=12;document.querySelectorAll('#chips button').forEach(b=>b.classList.toggle('on',b===e.target));render()};
$('#q').oninput=e=>{term=e.target.value.toLowerCase();shown=12;render()};$('#more').onclick=()=>{shown+=12;render()};
$('#fg').innerHTML=PROJECTS.filter(p=>p.featured&&!isShort(p)&&ytId(p.youtube)).sort((a,b)=>a.order-b.order).slice(0,6).map(card).join('');bind($('#fg'));render();
PROJECTS.forEach(p=>{const id=ytId(p.youtube);if(!id||p.title||TITLES[id])return;
 fetch('https://noembed.com/embed?url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)).then(r=>r.json()).then(d=>{if(!d.title)return;TITLES[id]=d.title;try{sessionStorage.setItem('yt-titles',JSON.stringify(TITLES))}catch(e){}document.querySelectorAll('[data-t="'+id+'"]').forEach(n=>n.textContent=d.title)}).catch(()=>{})});
/* gallery ring */
const ring=$('#ring'),N=PHOTOS.length;let rot=0,drag=0,sx=0,cur=0;
PHOTOS.forEach((s,i)=>{const b=document.createElement('button');b.className='fr';b.setAttribute('aria-label','Open portrait '+(i+1));b.innerHTML=`<img src="${s}" style="object-position:${POS[i]||'50% 25%'}" alt="Muhammad Haroon portrait ${i+1}" loading="lazy">`;b.onclick=()=>{if(Math.abs(drag)<6)showPhoto(i)};ring.appendChild(b)});
const frs=[...ring.children];
function R(){return innerWidth<860?260:380}
function place(){frs.forEach((f,i)=>f.style.transform=`rotateY(${i*360/N+rot}deg) translateZ(${R()}px)`);ring.style.transform=`translateZ(${-R()}px)`}
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe($('#stage'));
(function loop(){if(vis&&!reduce&&!ring._d)rot-=.12;place();requestAnimationFrame(loop)})();
const st=$('#stage');st.onpointerdown=e=>{ring._d=1;sx=e.clientX;drag=0};
addEventListener('pointermove',e=>{if(!ring._d)return;drag=e.clientX-sx;rot+=(e.clientX-(ring._l||e.clientX))*.4;ring._l=e.clientX});
addEventListener('pointerup',()=>{ring._d=0;ring._l=0;setTimeout(()=>drag=0,50)});
function showPhoto(i){cur=(i+N)%N;lc.innerHTML=`<img src="${PHOTOS[cur]}" style="object-position:${POS[cur]||'50% 25%'}" alt="Muhammad Haroon portrait ${cur+1}">`;$('#lctl').style.display='';lb.classList.add('on');if(window.gsap&&!reduce)gsap.from('#lc img',{scale:.9,opacity:0,duration:.5})}
$('#pv').onclick=()=>showPhoto(cur-1);$('#nx').onclick=()=>showPhoto(cur+1);$('#lx').onclick=()=>{lb.classList.remove('on');lc.innerHTML=''};
let tx=0;lb.ontouchstart=e=>tx=e.touches[0].clientX;lb.ontouchend=e=>{const d=e.changedTouches[0].clientX-tx;if($('#lctl').style.display!=='none'&&Math.abs(d)>50)showPhoto(cur+(d<0?1:-1))};
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')$('#lx').click();if(e.key==='ArrowRight')$('#nx').click();if(e.key==='ArrowLeft')$('#pv').click()});
/* contact */
const IG=CONFIG.instagram||'https://www.instagram.com/iam.m.haroon01';
const sv=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON={wa:sv('<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z"/>'),
 mail:sv('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
 ig:sv('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/>'),
 tel:sv('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>')};
const CONTACTS=[['tel','Call',CONFIG.phoneShow,'tel:+'+CONFIG.phone,'#1fae8a'],['wa','WhatsApp','Chat on '+CONFIG.phoneShow,'https://wa.me/'+CONFIG.phone,'#25d366'],['mail','Gmail',CONFIG.email||'To be added',CONFIG.email?'mailto:'+CONFIG.email:'','#ea4335'],['ig','Instagram','@iam.m.haroon01',IG,'#e1306c']];
$('#ci').innerHTML=CONTACTS.map(c=>`<a ${c[3]?`href="${c[3]}"${c[3].startsWith('http')?' target="_blank" rel="noopener"':''}`:'class="na"'} style="--c:${c[4]}"><span class="ic">${ICON[c[0]]}</span><span>${c[1]}<small>${c[2]}</small></span></a>`).join('');
const soc=document.createElement('div');soc.className='soc';soc.innerHTML=CONTACTS.filter(c=>c[3]&&c[0]!=='tel').map(c=>`<a href="${c[3]}" ${c[3].startsWith('http')?'target="_blank" rel="noopener" ':''}aria-label="${c[1]}" style="--c:${c[4]}">${ICON[c[0]]}</a>`).join('');
$('footer').insertBefore(soc,$('.dev'));
/* floating WhatsApp pop-up */
const wa=document.createElement('div');wa.className='wa';
wa.innerHTML=`<div class="wp" id="wp" hidden role="dialog" aria-label="WhatsApp chat"><div class="wh"><img src="logo.png" alt=""><div><b>Muhammad Haroon</b><small>WhatsApp</small></div><button id="wx" aria-label="Close chat">×</button></div><div class="wbd"><p class="bub">Hi 👋 How can I help you? Tell me about your video project.</p><textarea id="wt" rows="3" placeholder="Type your message" aria-label="Your message"></textarea><button class="btn" id="wg">Start chat on WhatsApp</button></div></div><button class="wf" id="wfab" aria-label="Chat on WhatsApp" aria-expanded="false">${ICON.wa}</button>`;
document.body.appendChild(wa);
const wp=$('#wp'),tog=o=>{wp.hidden=!o;$('#wfab').setAttribute('aria-expanded',o);if(o)$('#wt').focus()};
$('#wfab').onclick=()=>tog(wp.hidden);$('#wx').onclick=()=>tog(false);
$('#wg').onclick=()=>{const t=$('#wt').value.trim()||'Hi Haroon, I saw your portfolio and would like to talk about a video project.';open('https://wa.me/'+CONFIG.phone+'?text='+encodeURIComponent(t),'_blank');tog(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!wp.hidden)tog(false)});
$('#f').onsubmit=e=>{e.preventDefault();const n=$('#fn').value.trim(),m=$('#fe').value.trim(),t=$('#fm').value.trim();
 $('#en').textContent=n?'':'Enter your name.';$('#ee').textContent=/^\S+@\S+\.\S+$/.test(m)?'':'Enter a valid email address.';$('#em').textContent=t.length>9?'':'Write at least 10 characters.';
 if(n&&/^\S+@\S+\.\S+$/.test(m)&&t.length>9)open(`https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(`Hi Haroon, I’m ${n} (${m}). ${t}`)}`,'_blank')};
/* three.js hero */
(function(){const cv=$('#gl');if(reduce||!window.THREE)return cv.remove();let r;try{r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true})}catch(e){return cv.remove()}
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=7;const g=new THREE.Group();sc.add(g);
 const mk=(c,m)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:.3});
 [[1.7,.07,0x1fae8a],[2.1,.05,0x9b1230],[2.5,.03,0xdfe8e4]].forEach(([rad,t,c],i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(rad,t,24,120),mk(c,.9));m.userData.s=(i+1)*.004;g.add(m)});
 const body=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.5,1.2,64,1,true),mk(0x111a17,.8));body.rotation.x=Math.PI/2;g.add(body);
 const glass=new THREE.Mesh(new THREE.SphereGeometry(1.1,48,48),new THREE.MeshPhysicalMaterial({color:0x06231d,metalness:.2,roughness:.05,clearcoat:1}));glass.scale.z=.45;g.add(glass);
 const pts=new Float32Array(900);for(let i=0;i<900;i++)pts[i]=(Math.random()-.5)*14;const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pts,3));const P=new THREE.Points(pg,new THREE.PointsMaterial({size:.03,color:0x1fae8a}));sc.add(P);
 sc.add(new THREE.AmbientLight(0xffffff,.35));const l1=new THREE.PointLight(0x1fae8a,2.2,30);l1.position.set(-4,3,5);const l2=new THREE.PointLight(0x9b1230,2.2,30);l2.position.set(4,-3,5);sc.add(l1,l2);
 let mx=0,my=0,on=true;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
 function size(){const w=cv.parentElement.clientWidth,h=cv.parentElement.clientHeight;r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();g.position.x=w>860?2.8:0;g.position.y=w>860?0:-1.6;g.scale.setScalar(w>860?1:.75)}size();addEventListener('resize',size);
 (function a(){requestAnimationFrame(a);if(!on)return;g.children.forEach(c=>{if(c.userData.s)c.rotation.z+=c.userData.s*(1+Math.abs(mx)*3)});g.rotation.y+=(mx*.8-g.rotation.y)*.05;g.rotation.x+=(my*.6+scrollY*.0006-g.rotation.x)*.05;P.rotation.y+=.0006;r.render(sc,cam)})()})();
