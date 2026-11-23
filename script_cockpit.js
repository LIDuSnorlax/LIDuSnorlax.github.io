/* PSD-driven cockpit. Coordinate system = 1920 x 1080, exactly as exported. */
const STAGE_WIDTH=1920, STAGE_HEIGHT=1080;
const stage=document.getElementById('cockpit-stage');
function resizeStage(){
  const scale=Math.min(window.innerWidth/STAGE_WIDTH,window.innerHeight/STAGE_HEIGHT);
  stage.style.setProperty('--stage-scale',String(scale));
}
window.addEventListener('resize',resizeStage,{passive:true});resizeStage();

const moduleButtons=[...document.querySelectorAll('.module-button')];
let currentTarget=null;
function activateScreen(target){
  if(!document.getElementById(`screen-${target}`))return;
  currentTarget=target;
  document.querySelectorAll('.crt-screen').forEach(s=>s.classList.toggle('active',s.id===`screen-${target}`));
  moduleButtons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.target===target)));
}
moduleButtons.forEach(btn=>btn.addEventListener('click',()=>activateScreen(btn.dataset.target)));
activateScreen('about');

/* The existing five-category project filter is kept. */
const projectFilters=[...document.querySelectorAll('.crt-pf')];
function filterProjects(category){
  projectFilters.forEach(b=>{const on=b.dataset.pf===category;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
  document.querySelectorAll('.crt-proj-item').forEach(item=>{item.hidden=item.dataset.pcat!==category;});
}
projectFilters.forEach(b=>b.addEventListener('click',()=>filterProjects(b.dataset.pf)));
filterProjects('graphics');

const crtLayer=document.getElementById('crt-layer');
const expandBtn=document.getElementById('btn-expand');
let expanded=false;
function setExpanded(on){
  expanded=on;crtLayer.classList.toggle('expanded',on);
  expandBtn.textContent=on?'⤡':'⤢';
  expandBtn.setAttribute('aria-label',on?'Collapse screen':'Expand screen');
  expandBtn.setAttribute('title',on?'Collapse screen':'Expand screen');
}
expandBtn.addEventListener('click',()=>setExpanded(!expanded));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded)setExpanded(false)});

const exitBtn=document.getElementById('btn-exit-cockpit');
exitBtn.addEventListener('click',()=>{
  try{localStorage.setItem('portfolio-mode','resume');localStorage.setItem('from-cockpit','1');}catch(e){}
  stage.style.transition='opacity .35s';stage.style.opacity='0';
  setTimeout(()=>{location.href='resume.html'},350);
});

/* Particle effect stays completely inside the real PSD picture guide (249x248). */
(function initPortraitParticles(){
 const canvas=document.getElementById('pi-particle-canvas');const ctx=canvas.getContext('2d');
 const W=249,H=248;let dpr=1;
 function resize(){dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}resize();
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const particles=Array.from({length:35},()=>({x:Math.random()*W,y:Math.random()*H,size:1+Math.random()*2,speed:.25+Math.random()*.55,alpha:.2+Math.random()*.5}));
 function draw(){ctx.clearRect(0,0,W,H);for(const p of particles){ctx.fillStyle=`rgba(138,255,207,${p.alpha})`;ctx.fillRect(p.x,p.y,p.size,p.size);if(!reduced){p.y-=p.speed;if(p.y<0){p.y=H;p.x=Math.random()*W;}}}if(!reduced)requestAnimationFrame(draw)}draw();
})();

/* Signal effect (145x65) is overlaid on the PSD 'signal' rectangle. */
(function initScope(){
 const canvas=document.getElementById('osc-canvas');const ctx=canvas.getContext('2d');const W=145,H=65;
 let dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let t=0;
 function draw(){ctx.clearRect(0,0,W,H);ctx.strokeStyle='#17462d';ctx.lineWidth=.6;
 for(let y=H/4;y<H;y+=H/4){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 ctx.strokeStyle='#72ec9a';ctx.lineWidth=1.8;ctx.shadowColor='#5cf4a3';ctx.shadowBlur=5;ctx.beginPath();
 for(let x=0;x<=W;x++){let v=Math.sin(x*.16+t)*.28+Math.sin(x*.47-t*1.4)*.12;let y=H/2+v*H*.7;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();ctx.shadowBlur=0;
 if(!reduced){t+=.045;requestAnimationFrame(draw)}
 }draw();
})();


