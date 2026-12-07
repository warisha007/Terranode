(()=>{
const page=document.body.dataset.page;
const links=[['solutions','Solutions'],['technology','Our tech'],['company','Company'],['resources','Resources']];
const logo='<svg width="26" height="26" viewBox="0 0 32 32"><path d="M16 2l12 7v14l-12 7-12-7V9z" fill="currentColor"/><path d="M16 8c-4 4-5 9-1 16 1-5 4-9 8-11-3 0-5 1-7 3 0-3 0-5 0-8z" fill="#c6f35c"/></svg>Terranode';
document.body.insertAdjacentHTML('afterbegin',
 `<nav><a class="logo" href="index.html">${logo}</a><div class="menu">${links.map(([k,t])=>`<a href="${k}.html"${k===page?' class="cur"':''}>${t}</a>`).join('')}</div><a class="talk" href="#talk">Let's talk <i>›</i></a><button class="burger" aria-label="Menu"><i></i></button></nav>`);
document.body.insertAdjacentHTML('beforeend',
 `<footer><div class="top"><div><a class="logo" href="index.html">${logo}</a><p>Field sensors, AI and transparent data that turn living ecosystems into verifiable climate and biodiversity evidence.</p></div>
 <div class="cols"><div><b>Product</b>${links.map(([k,t])=>`<a href="${k}.html">${t}</a>`).join('')}</div>
 <div><b>Contact</b><a href="mailto:hello@terranode.example">hello@terranode.example</a><a href="company.html">Careers</a><a href="resources.html">Press kit</a></div></div></div>
 <div class="bot">© 2026 Terranode · Nature × Technology</div></footer>`);

/* mobile menu */
const bg=document.querySelector('.burger'),mn=document.querySelector('.menu');
bg.addEventListener('click',()=>{const o=mn.classList.toggle('open');bg.classList.toggle('open',o);document.body.style.overflow=o?'hidden':''});
mn.addEventListener('click',()=>{mn.classList.remove('open');bg.classList.remove('open');document.body.style.overflow=''});

const nv=document.querySelector('nav');addEventListener('scroll',()=>nv.classList.toggle('sc2',scrollY>40),{passive:true});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* card tilt */
document.querySelectorAll('.sc').forEach(c=>{
  c.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(1000px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`});
  c.addEventListener('pointerleave',()=>c.style.transform='');
});

/* counters */
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);
  const els=[...e.target.querySelectorAll('b[data-to]')],t0=performance.now();
  (function step(n){const t=Math.min(1,(n-t0)/1600),k=ease(t);
    els.forEach(b=>{const v=+b.dataset.to*k,d=+b.dataset.d||0;b.textContent=d?v.toFixed(d):Math.round(v).toLocaleString('en-US')});
    if(t<1)requestAnimationFrame(step)})(t0)}),{threshold:.4});
document.querySelectorAll('.stats').forEach(s=>co.observe(s));
})();
