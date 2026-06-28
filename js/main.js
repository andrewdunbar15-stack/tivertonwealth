/* ── CURSOR ── */
const dot=document.getElementById('dot'),ring=document.getElementById('ring');
if(dot&&ring){
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx-3.5}px,${my-3.5}px)`});
  (function tick(){rx+=(mx-rx)*.1;ry+=(my-ry)*.1;ring.style.transform=`translate(${rx-15}px,${ry-15}px)`;requestAnimationFrame(tick)})();
  document.querySelectorAll('a,button').forEach(el=>{
    el.addEventListener('mouseenter',()=>{ring.style.width='46px';ring.style.height='46px';ring.style.opacity='.8'});
    el.addEventListener('mouseleave',()=>{ring.style.width='30px';ring.style.height='30px';ring.style.opacity='.5'});
  });
}

/* ── CANVAS PARTICLES ── */
const cv=document.getElementById('bgc');
if(cv){
  const ctx=cv.getContext('2d');
  let W,H,pts=[];
  function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}
  rs();window.addEventListener('resize',rs);
  class P{constructor(){this.reset()}reset(){this.x=Math.random()*W;this.y=Math.random()*H;this.vx=(Math.random()-.5)*.2;this.vy=(Math.random()-.5)*.2;this.r=Math.random()*1+.3;this.a=Math.random()*.25+.04;this.gold=Math.random()>.6}step(){this.x+=this.vx;this.y+=this.vy;if(this.x<0||this.x>W||this.y<0||this.y>H)this.reset()}draw(){ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fillStyle=this.gold?`rgba(232,184,75,${this.a})`:`rgba(37,50,90,${this.a*.6})`;ctx.fill()}}
  for(let i=0;i<80;i++)pts.push(new P);
  function links(){for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<100){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle=`rgba(232,184,75,${.04*(1-d/100)})`;ctx.stroke()}}}
  function loop(){ctx.clearRect(0,0,W,H);pts.forEach(p=>{p.step();p.draw()});links();requestAnimationFrame(loop)}
  loop();
}

/* ── NAV SCROLL ── */
const nav=document.getElementById('nav');
if(nav){
  const isHome=document.body.classList.contains('page-home');
  function updateNav(){
    if(isHome){
      nav.classList.toggle('solid',window.scrollY>80);
      nav.classList.toggle('hero-mode',window.scrollY<=80);
    }else{
      nav.classList.add('solid');
      nav.classList.remove('hero-mode');
    }
  }
  window.addEventListener('scroll',updateNav,{passive:true});
  updateNav();
  // mark active nav link
  const path=window.location.pathname.replace(/\/$/,'').split('/').pop()||'index';
  document.querySelectorAll('.nav-links a').forEach(a=>{
    const href=a.getAttribute('href').replace(/\/$/,'').split('/').pop().replace('.html','');
    if(href===path||(path==='index'&&href==='index')){a.classList.add('active')}
  });
}

/* ── SCROLL REVEAL ── */
const revEls=document.querySelectorAll('.rev');
if(revEls.length){
  const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}})},{threshold:.08});
  revEls.forEach(r=>obs.observe(r));
}

/* ── FAQ ── */
window.toggleFaq=function(btn){
  const a=btn.nextElementSibling;
  const open=btn.classList.contains('open');
  document.querySelectorAll('.faq-q.open').forEach(q=>{q.classList.remove('open');q.nextElementSibling.classList.remove('open')});
  if(!open){btn.classList.add('open');a.classList.add('open')}
}
