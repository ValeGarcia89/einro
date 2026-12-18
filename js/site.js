(()=>{
'use strict';
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const sky=document.getElementById('sky'),g=sky.getContext('2d');let w=0,h=0,st=[],mx=0,my=0,t=0;
function rs(){w=sky.width=innerWidth;h=sky.height=innerHeight;st=Array.from({length:Math.min(150,w/8|0)},()=>({x:Math.random()*w,y:Math.random()*h,z:Math.random()*.9+.1,p:Math.random()*6}))}
function paint(){g.clearRect(0,0,w,h);st.forEach(s=>{const y=(((s.y-scrollY*s.z*.25-my*30*s.z)%h)+h)%h,x=(((s.x-mx*40*s.z)%w)+w)%w;g.globalAlpha=(.3+.7*Math.abs(Math.sin(t*s.z*2+s.p)))*s.z;g.fillStyle=s.z>.7?'#9fefff':'#fff';g.fillRect(x,y,s.z*2.2,s.z*2.2)})}
function f(){requestAnimationFrame(f);if(document.hidden)return;t+=.016;paint()}
rs();addEventListener('resize',()=>{rs();paint()});if(rm)paint();else f();
const hero=document.querySelector('.portal3d');
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(!rm&&hero){hero.style.setProperty('--px',mx);hero.style.setProperty('--py',my)}});
if(!rm&&matchMedia('(pointer:fine)').matches){
 document.querySelectorAll('.tilt').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*10+'deg');el.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*10+'deg')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})});
 document.querySelectorAll('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left-r.width/2)*.12+'px');b.style.setProperty('--my',(e.clientY-r.top-r.height/2)*.18+'px')});b.addEventListener('pointerleave',()=>{b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')})})}
})();
