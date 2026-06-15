/* ── CURSOR ── */
const cur=document.getElementById('cur'),trail=document.getElementById('cur-trail');
let mx=0,my=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cur.style.left=mx+'px';cur.style.top=my+'px';
});
(function animTrail(){trail.style.left=mx+'px';trail.style.top=my+'px';requestAnimationFrame(animTrail);})();

/* ── GALAXY CANVAS ── */
const cvs=document.getElementById('galaxyCanvas');
const ctx=cvs.getContext('2d');
let W,H;
function resize(){W=cvs.width=innerWidth;H=cvs.height=innerHeight;}
resize();window.addEventListener('resize',resize);

// Stars
const stars=[];
for(let i=0;i<320;i++){
  stars.push({
    x:Math.random()*2,y:Math.random()*2,
    size:Math.pow(Math.random(),3)*2.5+.2,
    opacity:Math.random()*.8+.2,
    twinkle:Math.random()*Math.PI*2,
    speed:Math.random()*.02+.005,
    color:['#ffffff','#ffe9a0','#a0d0ff','#ffc0ff'][Math.floor(Math.random()*4)]
  });
}
// Nebula particles
const nebPts=[];
for(let i=0;i<60;i++){
  nebPts.push({
    x:Math.random(),y:Math.random(),
    r:Math.random()*120+40,
    opacity:Math.random()*.06+.01,
    color:['rgba(245,200,66','rgba(0,207,255','rgba(123,47,255','rgba(255,78,184'][Math.floor(Math.random()*4)],
    phase:Math.random()*Math.PI*2,speed:Math.random()*.003+.001
  });
}
// Shooting stars
const shoots=[];
function addShoot(){
  if(shoots.length<3&&Math.random()<.003){
    shoots.push({x:Math.random()*W,y:Math.random()*H*.3,vx:6+Math.random()*6,vy:2+Math.random()*3,life:1,decay:.012});
  }
}

let scrollY=0;
window.addEventListener('scroll',()=>{scrollY=window.scrollY;});

function drawGalaxy(){
  ctx.clearRect(0,0,W,H);
  const parallax=scrollY*.1;

  // nebulae
  nebPts.forEach(n=>{
    n.phase+=n.speed;
    const ox=Math.sin(n.phase)*.02*W,oy=Math.cos(n.phase)*.015*H;
    const grd=ctx.createRadialGradient(n.x*W+ox,n.y*H-parallax*.3+oy,0,n.x*W+ox,n.y*H-parallax*.3+oy,n.r);
    grd.addColorStop(0,n.color+','+n.opacity+')');
    grd.addColorStop(1,n.color+',0)');
    ctx.beginPath();ctx.arc(n.x*W+ox,n.y*H-parallax*.3+oy,n.r,0,Math.PI*2);
    ctx.fillStyle=grd;ctx.fill();
  });

  // stars
  const now=Date.now()*.001;
  stars.forEach(s=>{
    const tw=Math.sin(now*s.speed*10+s.twinkle)*.3+.7;
    ctx.beginPath();
    ctx.arc(s.x*W,(s.y*H-parallax*s.size*.4)%(H+10),s.size,0,Math.PI*2);
    ctx.fillStyle=s.color;ctx.globalAlpha=s.opacity*tw;ctx.fill();
    ctx.globalAlpha=1;
  });

  // shooting stars
  addShoot();
  for(let i=shoots.length-1;i>=0;i--){
    const s=shoots[i];
    ctx.beginPath();
    const grd=ctx.createLinearGradient(s.x,s.y,s.x-s.vx*8,s.y-s.vy*8);
    grd.addColorStop(0,`rgba(255,240,180,${s.life})`);
    grd.addColorStop(1,'rgba(255,240,180,0)');
    ctx.strokeStyle=grd;ctx.lineWidth=1.5;
    ctx.moveTo(s.x,s.y);ctx.lineTo(s.x-s.vx*10,s.y-s.vy*10);ctx.stroke();
    s.x+=s.vx;s.y+=s.vy;s.life-=s.decay;
    if(s.life<=0)shoots.splice(i,1);
  }

  requestAnimationFrame(drawGalaxy);
}
drawGalaxy();

/* ── NAVBAR ── */
const nav=document.getElementById('navbar');
window.addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>60));

/* ── MOBILE MENU ── */
const ham=document.getElementById('ham'),mob=document.getElementById('mobMenu');
ham.addEventListener('click',()=>mob.classList.toggle('open'));
function closeMob(){mob.classList.remove('open');}

/* ── SCROLL REVEAL ── */
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('rev');});
},{threshold:.1});
document.querySelectorAll('.reveal,.event-card,.tl-item,.speaker-card').forEach(el=>obs.observe(el));

// Showcase panels
const sl=document.getElementById('showcaseLeft'),sr=document.getElementById('showcaseRight');
const sObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){sl.classList.add('rev');sr.classList.add('rev');}});
},{threshold:.2});
if(sl)sObs.observe(sl);

/* ── CARD GLOW FOLLOW ── */
document.querySelectorAll('.event-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    card.style.setProperty('--mx',(e.clientX-r.left)/r.width*100+'%');
    card.style.setProperty('--my',(e.clientY-r.top)/r.height*100+'%');
  });
});

/* ── COUNTDOWN ── */
const target=new Date('2026-01-03T09:00:00');
function updateCD(){
  const diff=target-Date.now();
  if(diff<=0){document.getElementById('cd-d').textContent='00';return;}
  const d=Math.floor(diff/864e5),h=Math.floor(diff%864e5/36e5),m=Math.floor(diff%36e5/6e4),s=Math.floor(diff%6e4/1e3);
  document.getElementById('cd-d').textContent=String(d).padStart(2,'0');
  document.getElementById('cd-h').textContent=String(h).padStart(2,'0');
  document.getElementById('cd-m').textContent=String(m).padStart(2,'0');
  document.getElementById('cd-s').textContent=String(s).padStart(2,'0');
}
updateCD();setInterval(updateCD,1000);

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    const t=document.querySelector(a.getAttribute('href'));
    if(t)t.scrollIntoView({behavior:'smooth'});
  });
});

/* ── 3D TILT on planet ── */
document.querySelector('#home').addEventListener('mousemove',e=>{
  const pw=document.querySelector('.planet-wrap');
  if(!pw)return;
  const rx=(e.clientY/innerHeight-.5)*12;
  const ry=(e.clientX/innerWidth-.5)*-12;
  pw.style.transform=`translateY(-50%) rotateX(${rx}deg) rotateY(${ry}deg)`;
});