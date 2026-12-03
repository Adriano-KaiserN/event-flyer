// ===== Sidebar (injected on every page) =====
const NAV=[
 {t:'Home',i:'🏠',h:'index.html'},{t:'Dashboard',i:'📊',h:'dashboard.html'},
 {t:'Our Work',i:'🖼️',k:[['Gallery','gallery.html'],['Testimonials','gallery.html#reviews']]},
 {t:'Services',i:'🎁',k:[['Packages','packages.html'],['Occasions','packages.html#occasions']]},
 {t:'Bookings',i:'📝',k:[['Book an Event','book.html'],['My Requests','dashboard.html#requests']]},
 {t:'Contact',i:'📞',h:'contact.html'}];
const cur=location.pathname.split('/').pop()||'index.html';
let html='<aside class="side"><div class="top"><div class="logo">AP</div><b>Adriano Photography</b><button id="col" title="Collapse">‹</button></div><nav>';
NAV.forEach(n=>{
  if(n.h) html+=`<a class="it ${n.h===cur?'act':''}" href="${n.h}"><span>${n.i}</span><span class="lbl">${n.t}</span></a>`;
  else{const o=n.k.some(k=>k[1].split('#')[0]===cur);
    html+=`<div class="grp ${o?'open':''}"><button class="gh"><span>${n.i}</span><span class="lbl">${n.t}</span><span class="ar">⌃</span></button><div class="sub">`+
    n.k.map(k=>`<a class="${k[1]===cur?'act':''}" href="${k[1]}">${k[0]}</a>`).join('')+'</div></div>';}
});
html+='</nav><div class="out"><button class="gh" id="reset"><span>🧹</span><span class="lbl">Reset my data</span></button></div></aside>';
const wrap=document.createElement('div');wrap.className='shell';
const c=document.createElement('div');c.className='content';
[...document.body.children].forEach(e=>{if(e.tagName!=='SCRIPT')c.appendChild(e)});
const ft=document.createElement('footer');ft.className='foot';
ft.innerHTML='© '+new Date().getFullYear()+' <b>ADRIANO PHOTOGRAPHY</b>. ENGINEERED BY ADRIANO TECHIES. <a href="tel:0742794551">0742794551</a>';
c.appendChild(ft);
wrap.innerHTML=html;wrap.appendChild(c);document.body.prepend(wrap);
const bg=document.createElement('button');bg.className='burger';bg.textContent='☰';document.body.appendChild(bg);
bg.onclick=()=>document.body.classList.toggle('open-m');
document.getElementById('col').onclick=()=>document.body.classList.toggle('mini');
document.querySelectorAll('.gh:not(#reset)').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));
document.getElementById('reset').onclick=()=>{if(confirm('Delete all saved requests on this device?')){localStorage.removeItem('ap_req');location.reload()}};

// ===== Requests storage =====
const get=()=>JSON.parse(localStorage.getItem('ap_req')||'[]');
const put=a=>localStorage.setItem('ap_req',JSON.stringify(a));

// Dashboard
if(document.getElementById('rows')){
  const r=get();
  sTotal.textContent=r.length;
  empty.style.display=r.length?'none':'block';
  rows.innerHTML=r.map((x,i)=>`<tr><td>${x.type}</td><td>${x.date}</td><td>${x.pkg}</td><td>${x.place||'—'}</td><td><button data-i="${i}">✕</button></td></tr>`).join('');
  rows.onclick=e=>{const i=e.target.dataset.i;if(i!==undefined){const a=get();a.splice(i,1);put(a);location.reload()}};
}
// Gallery
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.chips button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  document.querySelectorAll('.gal .slot').forEach(s=>s.classList.toggle('hide',b.dataset.f!=='all'&&s.dataset.cat!==b.dataset.f));
});
document.querySelectorAll('.page .slot').forEach(s=>{const i=s.querySelector('img');
  if(!i)return;const m=()=>s.classList.add('missing');i.onerror=m;i.onload=()=>s.classList.remove('missing');if(i.complete&&!i.naturalWidth)m();});
// Booking
const bf=document.getElementById('bf');
if(bf){
  const p=new URLSearchParams(location.search).get('pkg');if(p)bf.pkg.value=p;
  bf.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(bf));const a=get();a.push(d);put(a);location.href='dashboard.html#requests'};
  document.getElementById('wa').onclick=()=>{const d=Object.fromEntries(new FormData(bf));
    const t=`Hello Adriano Photography! I'm ${d.name}. I'd like to book a ${d.type} (${d.pkg} package) on ${d.date||'—'} at ${d.place||'—'}. ${d.msg||''}`;
    open('https://wa.me/254742794551?text='+encodeURIComponent(t))};
}

// ===== Confetti: on load + whenever ADRIANO PHOTOGRAPHY is clicked (all pages) =====
function apConfetti(n=50){
  const cols=['#f5b82e','#fff3b0','#ff7a59','#ffffff','#4f7cff'];
  for(let i=0;i<n;i++){const c=document.createElement('div');c.className='confetti';
    c.style.left=Math.random()*100+'vw';c.style.background=cols[Math.floor(Math.random()*cols.length)];
    c.style.animationDuration=2+Math.random()*2.5+'s';c.style.animationDelay=Math.random()*.6+'s';
    document.body.appendChild(c);setTimeout(()=>c.remove(),5500);}
}
window.addEventListener('load',()=>apConfetti(50));
document.querySelectorAll('.brand').forEach(b=>{b.style.cursor='pointer';b.title='Click for a surprise 🎉';b.addEventListener('click',()=>apConfetti(60))});
// Sparkles on the inner pages (home already has its own)
const pg=document.querySelector('.page');
if(pg){for(let i=0;i<14;i++){const s=document.createElement('i');s.className='sparkle';s.textContent=i%2?'✧':'✦';
  s.style.cssText=`top:${Math.random()*100}%;left:${Math.random()*100}%;font-size:${12+Math.random()*16}px;animation-delay:${(Math.random()*3).toFixed(2)}s;font-style:normal`;
  pg.appendChild(s);}}
