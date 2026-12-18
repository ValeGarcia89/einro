(()=>{
'use strict';
const $=id=>document.getElementById(id),W=480,H=720,Q=Math.min(2,window.devicePixelRatio||1),cv=$('cv'),x=cv.getContext('2d');
cv.width=W*Q;cv.height=H*Q;
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
/* ---------- BOARD DATA: unique templates ---------- */
const B=[
{n:'CANDY WORLD',th:'candy',c:['#3d0b45','#ff5fa8','#ffe066'],d:'Round bumpers and bouncy rails.',bu:[[170,230,26],[260,185,22],[350,250,26],[230,330,24],[120,340,20],[340,380,18]],sg:[[60,430,130,480],[390,430,330,480],[50,250,140,290]],tg:[[90,200],[380,330],[250,120]],ex:[90,110]},
{n:'CRYSTAL CAVE',th:'crystal',c:['#06203a','#27e8ff','#c8f6ff'],d:'Glowing shards and narrow slanted passages.',bu:[[130,200,16],[330,190,16],[240,300,18],[240,470,14]],sg:[[60,160,170,230],[390,150,300,230],[90,330,210,380],[380,330,260,400],[50,450,120,490],[400,450,340,490]],tg:[[60,260],[390,260],[240,120]],ex:[240,70]},
{n:'CYBER CITY',th:'cyber',c:['#0a0a2a','#8a5cff','#27ff9a'],d:'Moving platforms and neon switches.',bu:[[130,260,18],[350,300,18],[240,110,16]],mv:[[240,200,20,110,.03],[240,380,18,120,.045]],sg:[[40,450,120,480],[400,450,340,480],[60,330,130,350]],tg:[[70,160],[400,160],[240,300]],ex:[380,100]},
{n:'COSMIC SPACE',th:'cosmic',c:['#0b0420','#ff3fb4','#27e8ff'],d:'Orbiting planet bumpers around a central star.',bu:[[240,260,30],[110,420,14],[370,420,14]],orb:[[240,260,95,.02,16],[240,260,150,-.015,13]],sg:[[50,400,130,450],[400,400,330,450]],tg:[[60,150],[420,150],[240,450]],ex:[240,90]},
{n:'ENCHANTED FOREST',th:'forest',c:['#06220f','#4ade80','#ffd23f'],d:'Organic obstacles and winding routes.',bu:[[110,180,20],[200,240,18],[300,180,20],[370,300,22],[140,340,22],[260,400,16]],sg:[[40,260,160,300],[430,230,330,270],[60,430,150,400]],tg:[[200,110],[70,300],[400,370]],ex:[70,100]},
{n:'LAVA CORE',th:'lava',c:['#2a0600','#ff5a1f','#ffd23f'],d:'Volcanic rock and fast moving platforms.',bu:[[240,330,22],[130,270,18],[350,270,18],[240,110,14]],mv:[[240,180,20,120,.05],[240,450,16,100,.06]],sg:[[40,430,120,480],[410,430,340,480]],tg:[[70,160],[410,160],[240,260]],ex:[240,80]}];
const WALLS=[[470,700,470,150],[470,150,430,70],[430,70,350,30],[350,30,240,15],[240,15,130,30],[130,30,50,70],[50,70,20,150],[20,150,20,520],[20,520,135,625],[424,700,424,200],[424,520,315,625],[424,700,470,700],[424,200,424,150]];
/* ---------- RENDERING: themed backgrounds, cached per board ---------- */
const seg=(g,a,b,c,d)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const rg=(g,px,py,r0,r1,st)=>{const o=g.createRadialGradient(px,py,r0,px,py,r1);st.forEach(s=>o.addColorStop(s[0],s[1]));return o};
const TH={
candy(g,r,c){for(let k=0;k<11;k++){g.strokeStyle=k%2?c[1]+'22':c[2]+'18';g.lineWidth=20;g.beginPath();g.arc(240,340,30+k*42,0,7);g.stroke()}
 for(let k=0;k<7;k++){const px=40+r()*400,py=60+r()*600,s=14+r()*22;g.fillStyle=rg(g,px-s*.3,py-s*.3,1,s,[[0,'#fff9'],[.4,['#ff8fc4','#8fe9ff','#ffe066'][k%3]+'88'],[1,'#ffffff00']]);g.beginPath();g.arc(px,py,s,0,7);g.fill()}},
crystal(g,r,c){for(let k=0;k<30;k++){const px=r()*W,py=r()*H,s=20+r()*70;g.fillStyle=`rgba(${120+r()*80|0},240,255,${.03+r()*.1})`;g.strokeStyle='rgba(190,250,255,.14)';g.beginPath();g.moveTo(px,py-s);g.lineTo(px+s*.6,py+s*.5);g.lineTo(px-s*.6,py+s*.5);g.closePath();g.fill();g.stroke()}
 g.fillStyle=rg(g,240,360,10,300,[[0,c[1]+'33'],[1,'#0000']]);g.fillRect(0,0,W,H)},
cyber(g,r,c){g.fillStyle='#0b0b2e';for(let px=0;px<W;px+=0){const w=26+r()*24,h=90+r()*240;g.fillStyle='#0b0b30';g.fillRect(px,430-h,w,h);g.strokeStyle=c[1]+'66';g.strokeRect(px+.5,430.5-h,w,h);for(let wy=430-h+8;wy<420;wy+=12)for(let wx=px+4;wx<px+w-4;wx+=8)if(r()>.55){g.fillStyle=r()>.5?c[2]+'aa':c[1]+'88';g.fillRect(wx,wy,3,5)}px+=w+3}
 g.strokeStyle=c[1]+'55';g.lineWidth=1;for(let j=0;j<12;j++){const y=430+j*j*2.6;seg(g,0,y,W,y)}for(let i=-9;i<=9;i++)seg(g,240,430,240+i*90,H)},
cosmic(g,r,c){[[100,150,'#ff3fb4'],[380,420,'#27e8ff'],[240,620,'#8a5cff']].forEach(n=>{g.fillStyle=rg(g,n[0],n[1],5,230,[[0,n[2]+'44'],[1,'#0000']]);g.fillRect(0,0,W,H)});
 for(let k=0;k<110;k++){g.fillStyle=`rgba(255,255,255,${.2+r()*.7})`;const s=r()*2+.5;g.fillRect(r()*W,r()*H,s,s)}
 g.fillStyle=rg(g,330,190,5,62,[[0,'#ffd0f0'],[.5,c[1]],[1,'#2a0a40']]);g.beginPath();g.arc(350,200,60,0,7);g.fill();g.strokeStyle='#ffffff55';g.lineWidth=3;g.beginPath();g.ellipse(350,200,100,22,-.4,0,7);g.stroke();
 g.fillStyle=rg(g,90,470,3,36,[[0,'#d0f8ff'],[.6,c[2]],[1,'#05304a']]);g.beginPath();g.arc(100,480,34,0,7);g.fill()},
forest(g,r,c){for(let L=0;L<3;L++){const by=330+L*150;g.fillStyle=`rgba(${8+L*6},${50+L*34},${28+L*10},${.55})`;for(let k=0;k<11;k++){const px=k*48+r()*20-10,h=120+r()*90;g.beginPath();g.moveTo(px,by-h);g.lineTo(px+34,by);g.lineTo(px-34,by);g.fill()}}
 g.fillStyle=rg(g,240,640,10,360,[[0,'#7dffb644'],[1,'#0000']]);g.fillRect(0,0,W,H);
 for(let k=0;k<36;k++){const px=r()*W,py=r()*H;g.fillStyle=rg(g,px,py,0,7,[[0,c[2]],[1,'#0000']]);g.beginPath();g.arc(px,py,7,0,7);g.fill()}},
lava(g,r,c){g.fillStyle=rg(g,240,H,10,460,[[0,'#ff5a1fdd'],[.5,'#a21c0099'],[1,'#0000']]);g.fillRect(0,0,W,H);
 g.lineWidth=2;for(let k=0;k<8;k++){let px=r()*W,py=H;g.strokeStyle='rgba(255,150,60,.55)';g.beginPath();g.moveTo(px,py);for(let s=0;s<9;s++){px+=(r()-.5)*60;py-=40+r()*30;g.lineTo(px,py)}g.stroke()}
 g.fillStyle='#14080688';for(let k=0;k<6;k++){g.beginPath();g.ellipse(r()*W,100+r()*500,30+r()*40,14+r()*20,r(),0,7);g.fill()}
 for(let k=0;k<50;k++){g.fillStyle=`rgba(255,${120+r()*100|0},40,${r()*.8})`;g.fillRect(r()*W,r()*H,2,2)}}};
function rail(g,a,b,d,e,col){g.lineCap='round';g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=11;seg(g,a+1,b+3,d+1,e+3);g.strokeStyle=col;g.shadowColor=col;g.shadowBlur=10;g.lineWidth=6;seg(g,a,b,d,e);g.shadowBlur=0;g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.6;seg(g,a,b,d,e)}
function bump(g,px,py,r,c1,c2,f){f=f||0;g.save();g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.arc(px+3,py+5,r+5,0,7);g.fill();g.shadowColor=c1;g.shadowBlur=12+f*24;g.strokeStyle=c2;g.lineWidth=3;g.beginPath();g.arc(px,py,r+4+f*4,0,7);g.stroke();g.shadowBlur=0;g.fillStyle=rg(g,px-r*.35,py-r*.35,r*.1,r,[[0,'#fff'],[.3,c1],[1,'#000b']]);g.beginPath();g.arc(px,py,r,0,7);g.fill();g.fillStyle=c2;g.globalAlpha=.9;g.beginPath();g.arc(px,py,r*.38,0,7);g.fill();g.restore()}
function portal(g,px,py,r,col,t,on){g.save();g.translate(px,py);g.fillStyle=rg(g,0,0,1,r*1.9,[[0,on?'#fff':'#777'],[.35,on?col:'#333'],[1,'#0000']]);g.beginPath();g.arc(0,0,r*1.9,0,7);g.fill();g.strokeStyle=on?col:'#555';g.lineWidth=2;g.beginPath();g.arc(0,0,r*1.25+Math.sin(t*4)*2,0,7);g.stroke();g.rotate(t);g.fillStyle=on?'#fff':'#888';g.shadowColor=col;g.shadowBlur=on?20:0;g.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.3:r;g.lineTo(Math.cos(i*.7854)*q,Math.sin(i*.7854)*q)}g.fill();g.restore()}
function flip(g,f,c1,c2){const tx=f.px+f.s*70*Math.cos(f.a),ty=f.py+70*Math.sin(f.a);g.save();g.lineCap='round';g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=18;seg(g,f.px+2,f.py+5,tx+2,ty+5);g.strokeStyle='#e8eaff';g.lineWidth=15;seg(g,f.px,f.py,tx,ty);g.strokeStyle=c2;g.shadowColor=c2;g.shadowBlur=8;g.lineWidth=8;seg(g,f.px,f.py,tx,ty);g.fillStyle=c1;g.beginPath();g.arc(f.px,f.py,5,0,7);g.fill();g.restore()}
/* ---------- LAYERS (cached) ---------- */
function renderBG(g,i){const b=B[i],c=b.c,gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,c[0]);gr.addColorStop(1,'#020204');g.fillStyle=gr;g.fillRect(0,0,W,H);TH[b.th](g,rnd(i*97+13),c);g.fillStyle=rg(g,240,360,200,520,[[0,'#0000'],[1,'#000c']]);g.fillRect(0,0,W,H)}
function renderFG(g,i){const c=B[i].c;g.fillStyle='#ffffff10';g.fillRect(424,200,46,500);g.strokeStyle='#ffffff33';g.lineWidth=2;for(let y=640;y<700;y+=7)seg(g,436,y,458,y);WALLS.forEach(w=>rail(g,w[0],w[1],w[2],w[3],c[1]))}
const layer=fn=>B.map((b,i)=>{const o=document.createElement('canvas');o.width=W*Q;o.height=H*Q;const g=o.getContext('2d');g.scale(Q,Q);fn(g,i);return o});
const BGc=layer(renderBG),FGc=layer(renderFG);
/* ---------- STATE & PREFS ---------- */
let S={st:'menu',score:0,lives:3,bi:0,loop:0,cross:0,balls:[],fl:[],combo:1,ct:-999,pw:{},tgH:[],unl:false,t:0,tr:0,pts:[],msgs:[],best:0,shake:0,hit:{}};
let clock=0,pref={music:true,sfx:true};
try{S.best=+localStorage.getItem('einroBest')||0;Object.assign(pref,JSON.parse(localStorage.getItem('einroPrefs')||'{}'))}catch(e){}
const savePref=()=>{try{localStorage.setItem('einroPrefs',JSON.stringify(pref))}catch(e){}};
const keys={L:0,R:0},bd=()=>B[S.bi],show=a=>a.forEach(i=>$(i).classList.remove('hidden')),hide=a=>a.forEach(i=>$(i).classList.add('hidden'));
const mkFl=()=>{S.fl=[{px:150,py:640,s:1,a:.5,da:0},{px:310,py:640,s:-1,a:.5,da:0}]};
const loadBoard=()=>{S.tgH=bd().tg.map(()=>0);S.unl=false;S.t=0;S.ct=-999;S.pw.slow=0;S.hit={}};
const newBall=lane=>({x:lane?447:240,y:lane?670:150,vx:0,vy:lane?0:2,r:8,tr:[]});
/* ---------- MUSIC-REACTIVE COLOR ENGINE ---------- */
const HB={candy:330,crystal:190,cyber:265,cosmic:305,forest:135,lava:18};
const FX={kick:0,level:0,acc:0,avg:.3,last:0,base:200,real:false};
const mc=(k,l,a)=>`hsl(${Math.round((FX.base+FX.acc+k*47)%360)} 92% ${l||62}% / ${a==null?1:a})`;
let AC=null,an=null,fd=new Uint8Array(64),started=false;
const mus=new Audio('assets/audio/music.mp3');mus.loop=true;mus.preload='auto';mus.volume=.6;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function syncMusic(){if(!started)return;if(pref.music&&S.st!=='paused')mus.play().catch(()=>{});else mus.pause()}
function startAudio(){if(started)return;started=true;const a=ac();
 if(a&&location.protocol.indexOf('http')===0){try{const s=a.createMediaElementSource(mus);an=a.createAnalyser();an.fftSize=128;an.smoothingTimeConstant=.7;s.connect(an);an.connect(a.destination);fd=new Uint8Array(an.frequencyBinCount)}catch(e){an=null}}
 syncMusic()}
['pointerdown','keydown'].forEach(e=>addEventListener(e,startAudio,{once:true}));
function beep(f,d,t,v){if(!pref.sfx)return;const a=ac();if(!a)return;try{const o=a.createOscillator(),g=a.createGain();o.type=t||'square';o.frequency.value=f;g.gain.value=v||.04;g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+(d||.08));o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+(d||.08))}catch(e){}}
function fxUpdate(){if(S.st==='paused')return;let bass=0,tot=0;FX.real=false;
 if(an&&!mus.paused){an.getByteFrequencyData(fd);for(let i=1;i<8;i++)bass+=fd[i];bass/=7*255;for(let i=0;i<fd.length;i++)tot+=fd[i];FX.real=tot>0}
 if(!FX.real)bass=.35+.5*Math.max(0,1-((clock*2)%1)*3);
 FX.avg=FX.avg*.96+bass*.04;FX.level+=(bass-FX.level)*.35;
 if(bass>FX.avg*1.15&&bass>.35&&clock-FX.last>.22){FX.kick=1;FX.acc+=34;FX.last=clock}
 FX.kick*=.9;FX.acc+=.3}
const eq=$('eq'),eg=eq.getContext('2d');
function drawEq(){const w=eq.width,h=eq.height,n=16;eg.clearRect(0,0,w,h);for(let i=0;i<n;i++){const v=FX.real?fd[i*2+1]/255:.2+.5*Math.abs(Math.sin(clock*3+i*.7))*(.5+FX.kick*.5),bh=Math.max(3,v*h);eg.fillStyle=`hsl(${(FX.base+FX.acc+i*9)%360} 92% 62%)`;eg.fillRect(i*(w/n)+1,h-bh,w/n-3,bh)}}
/* ---------- ANIMATED BACKGROUNDS ---------- */
const wrap=(v,m)=>((v%m)+m)%m;
const SD=B.map((b,i)=>{const r=rnd(i*53+11);return Array.from({length:40},()=>[r(),r(),r(),r()])});
const ANIM={
candy(g,t,c,s){s.slice(0,18).forEach((p,k)=>{const y=H+30-wrap(t*(16+p[2]*34)+p[1]*H,H+60),px=p[0]*W+Math.sin(t*.8+k)*14,r=6+p[3]*16;g.fillStyle=rg(g,px-r*.3,y-r*.3,1,r,[[0,'#fffb'],[.55,mc(k,72,.35)],[1,'#fff0']]);g.beginPath();g.arc(px,y,r,0,7);g.fill()})},
crystal(g,t,c,s){const sx=wrap(t*90,W+500)-250;g.save();g.translate(sx,0);g.transform(1,0,-.5,1,0,0);g.fillStyle=g.createLinearGradient(0,0,140,0);const l=g.createLinearGradient(0,0,140,0);l.addColorStop(0,'#fff0');l.addColorStop(.5,'#ffffff2e');l.addColorStop(1,'#fff0');g.fillStyle=l;g.fillRect(0,0,140,H);g.restore();
 s.slice(0,16).forEach((p,k)=>{const a=Math.max(0,Math.sin(t*1.6+p[2]*9)),px=p[0]*W,py=p[1]*H,L=4+a*12;if(a<.05)return;g.strokeStyle=mc(k,85,a);g.lineWidth=1.5;seg(g,px-L,py,px+L,py);seg(g,px,py-L,px,py+L)})},
cyber(g,t,c,s){const sy=wrap(t*120,H+120)-60,l=g.createLinearGradient(0,sy-30,0,sy+30);l.addColorStop(0,'#fff0');l.addColorStop(.5,mc(0,65,.22));l.addColorStop(1,'#fff0');g.fillStyle=l;g.fillRect(0,sy-30,W,60);
 s.slice(0,26).forEach((p,k)=>{if(Math.sin(t*3+p[2]*20)>.2){g.fillStyle=mc(k,70,.8);g.fillRect(p[0]*W,120+p[1]*300,3,5)}});
 s.slice(26,38).forEach((p,k)=>{const y=wrap(t*(120+p[2]*120)+p[1]*H,H+80)-40;g.fillStyle=mc(k+2,65,.55);g.fillRect(p[0]*W,y-34,2,34)})},
cosmic(g,t,c,s){const nx=240+Math.sin(t*.3)*90,ny=360+Math.cos(t*.25)*110;g.fillStyle=rg(g,nx,ny,5,220,[[0,mc(0,55,.16)],[1,'#0000']]);g.fillRect(0,0,W,H);
 s.slice(0,36).forEach(p=>{g.globalAlpha=.25+.75*Math.abs(Math.sin(t*1.3+p[2]*20));g.fillStyle='#fff';g.fillRect(p[0]*W,p[1]*H,p[3]*2+1,p[3]*2+1)});g.globalAlpha=1;
 const ph=wrap(t,7)/.7;if(ph<1){const px=420-ph*380,py=50+ph*150;g.strokeStyle=`rgba(255,255,255,${1-ph})`;g.lineWidth=2;seg(g,px,py,px+46,py-14)}},
forest(g,t,c,s){for(let k=0;k<3;k++){const cx=wrap(t*10*(k+1)+k*220,W+400)-200,cy=400+k*110+Math.sin(t*.4+k)*14;g.fillStyle=rg(g,cx,cy,0,190,[[0,'#d6ffe630'],[1,'#fff0']]);g.fillRect(0,cy-100,W,200)}
 s.slice(0,24).forEach((p,k)=>{const px=p[0]*W+Math.sin(t*.6+p[2]*9)*30,py=p[1]*H+Math.cos(t*.5+p[3]*9)*24,a=.35+.65*Math.abs(Math.sin(t*1.8+k));g.fillStyle=rg(g,px,py,0,10,[[0,`rgba(255,230,120,${a})`],[1,'#fff0']]);g.beginPath();g.arc(px,py,10,0,7);g.fill()})},
lava(g,t,c,s){g.fillStyle=rg(g,240,H,10,430,[[0,`rgba(255,90,30,${.3+.2*Math.sin(t*2)})`],[1,'#0000']]);g.fillRect(0,0,W,H);
 s.slice(0,36).forEach((p,k)=>{const py=H-wrap(t*(30+p[2]*60)+p[1]*H,H),px=p[0]*W+Math.sin(t*.9+k)*18;g.fillStyle=`rgba(255,${120+p[3]*100|0},40,${Math.max(0,py/H)})`;g.fillRect(px,py,1.5+p[3]*2,1.5+p[3]*2)})}};
/* ---------- PAINT ONE BOARD (game + site previews) ---------- */
const dynAt=(i,fr,loop)=>{const b=B[i],k=1+.15*loop,o=[];(b.mv||[]).forEach(m=>o.push([m[0]+Math.sin(fr*m[4]*k)*m[3],m[1],m[2]]));(b.orb||[]).forEach(m=>o.push([m[0]+Math.cos(fr*m[3]*k)*m[2],m[1]+Math.sin(fr*m[3]*k)*m[2]*.6,m[4]]));return o};
function paintBoard(g,i,t,live){const b=B[i],c=b.c;FX.base=HB[b.th];
 g.drawImage(BGc[i],0,0,W,H);ANIM[b.th](g,t,c,SD[i]);
 g.globalAlpha=.05+FX.kick*.09;g.fillStyle=mc(0,50);g.fillRect(0,0,W,H);g.globalAlpha=1;
 g.drawImage(FGc[i],0,0,W,H);
 b.sg.forEach(w=>rail(g,w[0],w[1],w[2],w[3],mc(1)));
 b.bu.forEach((u,k)=>bump(g,u[0],u[1],u[2],mc(k),mc(k+2),(live&&S.hit[k])||FX.kick*.25));
 dynAt(i,live?S.t:t*60,live?S.loop:0).forEach((u,k)=>bump(g,u[0],u[1],u[2],mc(k+3),mc(k+1),FX.kick*.3));
 b.tg.forEach((u,k)=>{const off=live&&S.tgH[k];g.save();g.translate(u[0],u[1]);g.rotate(.785);g.shadowColor=mc(k+2);g.shadowBlur=off?0:14;g.fillStyle=off?'#3a3a4a':'#fff';g.fillRect(-8,-8,16,16);g.strokeStyle=mc(k+2);g.lineWidth=2;g.strokeRect(-10,-10,20,20);g.restore()});
 const on=live?S.unl:true;portal(g,b.ex[0],b.ex[1],on?22:14,on?mc(3):'#666',t*2.4,on)}
function msg(t,px,py,c){S.msgs.push({t,x:px,y:py,l:55,c:c||'#fff'})}
function burst(px,py,c,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=1+Math.random()*3;S.pts.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:25,c})}}
function addScore(p,px,py){S.combo=S.t-S.ct<150?Math.min(5,S.combo+1):1;S.ct=S.t;const g=Math.round(p*S.combo*(S.pw.boost>0?2:1));S.score+=g;msg('+'+g,px,py,'#ffd23f')}
/* ---------- PHYSICS ---------- */
function col(b,ax,ay,bx,by,th,e,sv){const dx=bx-ax,dy=by-ay;let t=((b.x-ax)*dx+(b.y-ay)*dy)/(dx*dx+dy*dy);t=Math.max(0,Math.min(1,t));const cx=ax+dx*t,cy=ay+dy*t;let ex=b.x-cx,ey=b.y-cy,d=Math.hypot(ex,ey);if(d<b.r+th){if(d<.001){ex=0;ey=-1;d=1}const nx=ex/d,ny=ey/d;b.x=cx+nx*(b.r+th);b.y=cy+ny*(b.r+th);const sx=sv?sv[0]:0,sy=sv?sv[1]:0,rv=(b.vx-sx)*nx+(b.vy-sy)*ny;if(rv<0){b.vx-=(1+e)*rv*nx;b.vy-=(1+e)*rv*ny}}}
function circ(b,cx,cy,r,e){const dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy);if(d<b.r+r){const nx=dx/(d||1),ny=dy/(d||1);b.x=cx+nx*(b.r+r);b.y=cy+ny*(b.r+r);const rv=b.vx*nx+b.vy*ny;if(rv<0){b.vx-=(1+e)*rv*nx;b.vy-=(1+e)*rv*ny}return -rv}return 0}
function dyn(){const b=bd(),k=1+.15*S.loop,o=[];(b.mv||[]).forEach(m=>o.push([m[0]+Math.sin(S.t*m[4]*k)*m[3],m[1],m[2]]));(b.orb||[]).forEach(m=>o.push([m[0]+Math.cos(S.t*m[3]*k)*m[2],m[1]+Math.sin(S.t*m[3]*k)*m[2]*.6,m[4]]));return o}
function step(){S.t++;const b=bd(),slow=S.pw.slow>0?.5:1,ds=dyn();
 S.fl.forEach((f,i)=>{const on=i?keys.R:keys.L,tg=on?-.45:.5,da=Math.max(-.3,Math.min(.3,tg-f.a));f.da=da;f.a+=da});
 for(let k=0;k<4;k++){S.balls.forEach(bl=>{bl.vy+=.07*slow;bl.x+=bl.vx*slow/4;bl.y+=bl.vy*slow/4;
  WALLS.forEach(w=>col(bl,w[0],w[1],w[2],w[3],3,.5));b.sg.forEach(w=>col(bl,w[0],w[1],w[2],w[3],3,.55));
  S.fl.forEach(f=>{const L=70,tx=f.px+f.s*L*Math.cos(f.a),ty=f.py+L*Math.sin(f.a),dx=tx-f.px,dy=ty-f.py,t=Math.max(0,Math.min(1,((bl.x-f.px)*dx+(bl.y-f.py)*dy)/(L*L))),r=t*L;col(bl,f.px,f.py,tx,ty,7,.35,[f.da*r*(-f.s*Math.sin(f.a))*1.1,f.da*r*Math.cos(f.a)*1.1])});
  b.bu.forEach((u,i)=>{if(circ(bl,u[0],u[1],u[2],1.1)>.5){bl.vx*=1.25;bl.vy*=1.25;addScore(100,u[0],u[1]);burst(u[0],u[1],mc(0),6);beep(300+u[2]*8,.06);S.hit[i]=1;if(S.fx!==0)S.shake=4}});
  ds.forEach(u=>{if(circ(bl,u[0],u[1],u[2],1.1)>.5){bl.vx*=1.2;bl.vy*=1.2;addScore(100,u[0],u[1]);burst(u[0],u[1],mc(2),6);beep(420,.06)}});
  b.tg.forEach((u,i)=>{if(!S.tgH[i]&&Math.hypot(bl.x-u[0],bl.y-u[1])<bl.r+11){S.tgH[i]=1;addScore(250,u[0],u[1]);burst(u[0],u[1],'#fff',12);beep(880,.1,'triangle');if(S.tgH.every(v=>v))unlock()}});
  const sp=Math.hypot(bl.vx,bl.vy);if(sp>26){bl.vx*=26/sp;bl.vy*=26/sp}
  if(S.unl&&S.st==='play'&&Math.hypot(bl.x-b.ex[0],bl.y-b.ex[1])<22)enter(bl)})}
 S.balls.forEach(bl=>{bl.tr.push([bl.x,bl.y]);if(bl.tr.length>10)bl.tr.shift()});
 for(const k in S.pw)if(k!=='shield'&&S.pw[k]>0)S.pw[k]--;
 if(S.st!=='play')return;
 S.balls=S.balls.filter(bl=>{if(bl.y>H+20){if(S.balls.length===1&&S.pw.shield){S.pw.shield=0;msg('SHIELD SAVED YOU',240,300,'#27e8ff');bl.x=240;bl.y=300;bl.vx=0;bl.vy=-6;beep(660,.3,'sine');return true}return false}return true});
 if(!S.balls.length){S.lives--;beep(110,.4,'sawtooth');S.combo=1;if(S.lives<=0)over();else S.balls=[newBall(1)]}}
function unlock(){S.unl=true;beep(700,.3,'sine');msg('PORTAL OPEN',240,360,'#27e8ff');const p=['shield','slow','boost','multi'][Math.random()*4|0];
 if(p==='shield'){S.pw.shield=1;msg('STAR SHIELD',240,330,'#27e8ff')}if(p==='slow'){S.pw.slow=600;msg('SLOW MOTION',240,330,'#8a5cff')}if(p==='boost'){S.pw.boost=900;msg('SCORE BOOST x2',240,330,'#ffd23f')}
 if(p==='multi'){for(let i=0;i<2;i++){const n=newBall(0);n.vx=i?3:-3;S.balls.push(n)}msg('MULTIBALL',240,330,'#ff3fb4')}}
function enter(bl){S.st='trans';S.tr=0;S.trBall=bl;S.pn=bd().ex.slice();beep(200,.8,'sine',.08);S.score+=1000;msg('+1000 PORTAL',240,300,'#ffd23f')}
function over(){S.st='over';const nb=S.score>S.best;if(nb){S.best=S.score;try{localStorage.setItem('einroBest',S.best)}catch(e){}}
 $('oTxt').textContent=`SCORE ${S.score} · BEST ${S.best}${nb?' · NEW RECORD!':''} · PORTALS CROSSED ${S.cross}`;hide(['pauseBtn']);show(['over'])}
/* ---------- DRAW ---------- */
function draw(){x.setTransform(Q,0,0,Q,0,0);x.fillStyle='#000';x.fillRect(0,0,W,H);x.save();
 if(S.shake>0&&S.st==='play'){x.translate((Math.random()-.5)*3,(Math.random()-.5)*3);S.shake--}
 if(S.st!=='paused')for(const i in S.hit){S.hit[i]-=.08;if(S.hit[i]<=0)delete S.hit[i]}
 paintBoard(x,S.bi,clock,true);
 S.fl.forEach(f=>flip(x,f,mc(0),mc(2)));
 S.balls.forEach(bl=>{if(bl===S.trBall&&S.st==='trans')return;bl.tr.forEach((p,i)=>{x.fillStyle=mc(1,75,i*.045);x.beginPath();x.arc(p[0],p[1],bl.r*i/12,0,7);x.fill()});x.fillStyle=rg(x,bl.x-2,bl.y-2,1,bl.r,[[0,'#fff'],[1,'#c4ccf0']]);x.shadowColor=mc(1,70);x.shadowBlur=12;x.beginPath();x.arc(bl.x,bl.y,bl.r,0,7);x.fill();x.shadowBlur=0});
 S.pts=S.pts.filter(p=>{if(S.st!=='paused'){p.x+=p.vx;p.y+=p.vy;p.l--}x.globalAlpha=Math.max(0,p.l/25);x.fillStyle=p.c;x.fillRect(p.x,p.y,3,3);return p.l>0});x.globalAlpha=1;
 x.font='bold 16px ui-monospace,monospace';x.textAlign='center';S.msgs=S.msgs.filter(m=>{if(S.st!=='paused'){m.l--;m.y-=.5}x.globalAlpha=Math.min(1,m.l/20);x.fillStyle=m.c;x.fillText(m.t,m.x,m.y);return m.l>0});x.globalAlpha=1;
 x.fillStyle='#ffffff66';x.font='10px ui-monospace,monospace';x.fillText('LAUNCH',447,714);
 const gl=x.createLinearGradient(0,0,W,H*.6);gl.addColorStop(0,'rgba(255,255,255,.08)');gl.addColorStop(.35,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,W,H);
 if(S.st==='trans'){const t=S.tr/100;x.fillStyle='rgba(0,0,0,'+Math.sin(t*3.14)*.88+')';x.fillRect(0,0,W,H);const cx=S.pn[0],cy=S.pn[1];
  if(t<.5){const k=t*2;x.fillStyle='#fff';x.beginPath();x.arc(S.trBall.x+(cx-S.trBall.x)*k,S.trBall.y+(cy-S.trBall.y)*k,8*(1-k),0,7);x.fill()}
  portal(x,t<.5?cx:240,t<.5?cy:360,30+Math.sin(t*3.14)*150,mc(0),S.tr*.15,true);
  x.fillStyle='#fff';x.font='bold 20px ui-monospace,monospace';x.fillText(t<.5?'CROSSING…':B[(S.bi+1)%B.length].n,240,650)}
 x.restore()}
const setAll=(k,v)=>document.querySelectorAll('[data-k="'+k+'"]').forEach(e=>{if(e.textContent!==v)e.textContent=v});
function hud(){const pw=[S.pw.shield?'SHIELD':'',S.pw.slow>0?'SLOW '+(S.pw.slow/60|0)+'s':'',S.pw.boost>0?'x2 '+(S.pw.boost/60|0)+'s':''].filter(Boolean).join(' · ')||'—';
 setAll('score',''+S.score);setAll('best',''+Math.max(S.best,S.score));setAll('lives',''+S.lives);setAll('mult','x'+S.combo*(S.pw.boost>0?2:1));setAll('pw',pw);setAll('cross',''+S.cross)}
/* ---------- LOOP ---------- */
let last=0,acc=0,stageVis=true,ringVis=false,fr=0;
const ringEl=$('ring');
ringEl.innerHTML=B.map((b,i)=>`<div class="wc" style="--a:${i*360/B.length}deg;--gl:${b.c[1]}88"><canvas width="240" height="360" data-i="${i}"></canvas><b>${b.n}</b></div>`).join('');
const prev=[...ringEl.querySelectorAll('canvas')].map(c=>({g:c.getContext('2d'),i:+c.dataset.i}));
new IntersectionObserver(e=>ringVis=e[0].isIntersecting).observe(ringEl);
new IntersectionObserver(e=>stageVis=e[0].isIntersecting).observe($('stage'));
function loop(ts){requestAnimationFrame(loop);const dt=Math.min(50,ts-last);last=ts;if(S.st!=='paused')clock+=dt/1000;fxUpdate();
 if(S.st==='menu'){const k=Math.floor(clock/9)%B.length;if(k!==S.bi){S.bi=k;loadBoard()}S.t++}
 if(S.st==='play'){acc+=dt;while(acc>=16.67&&S.st==='play'){acc-=16.67;step()}}
 else if(S.st==='trans'){acc+=dt;while(acc>=16.67){acc-=16.67;S.tr++;
  if(S.tr===50){S.bi=(S.bi+1)%B.length;if(S.bi===0)S.loop++;S.cross++;const tb=S.trBall;loadBoard();tb.x=240;tb.y=120;tb.vx=0;tb.vy=2;tb.tr=[];S.balls=[tb];S.pn=[240,360];beep(500,.4,'sine')}
  if(S.tr>=100){S.st='play';S.trBall=null}}}
 if(stageVis){draw();hud();drawEq()}
 if(ringVis&&(++fr&1))prev.forEach(p=>{p.g.setTransform(.5,0,0,.5,0,0);paintBoard(p.g,p.i,clock+p.i*3,false)})}
function pause(){if(S.st==='play'){S.st='paused';show(['pauseOv']);keys.L=keys.R=0}else if(S.st==='paused'){S.st='play';hide(['pauseOv']);acc=0}syncMusic()}
function launch(){if(S.st!=='play')return;S.balls.forEach(b=>{if(b.x>424&&b.y>560&&Math.abs(b.vy)<2){b.vy=-23;beep(240,.2,'sawtooth')}})}
function start(){S.score=0;S.lives=3;S.bi=0;S.loop=0;S.cross=0;S.combo=1;S.pw={};S.balls=[newBall(1)];S.msgs=[];S.pts=[];mkFl();loadBoard();S.st='play';show(['pauseBtn']);hide(['menu','over','pauseOv','how']);startAudio();syncMusic();beep(520,.2)}
/* ---------- INPUT ---------- */
addEventListener('keydown',e=>{const k=e.key;if(['ArrowLeft','ArrowRight',' '].includes(k)&&S.st!=='menu'&&(S.st!=='over'))e.preventDefault();if(k==='ArrowLeft'||k==='a'||k==='A')keys.L=1;if(k==='ArrowRight'||k==='d'||k==='D')keys.R=1;if(k===' '&&!e.repeat)launch();if(k==='Escape')pause()});
addEventListener('keyup',e=>{const k=e.key;if(k==='ArrowLeft'||k==='a'||k==='A')keys.L=0;if(k==='ArrowRight'||k==='d'||k==='D')keys.R=0});
addEventListener('blur',()=>{keys.L=keys.R=0;if(S.st==='play')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.st==='play')pause()});
function hold(id,k){const e=$(id);e.addEventListener('pointerdown',v=>{v.preventDefault();e.setPointerCapture(v.pointerId);keys[k]=1;e.classList.add('on')});['pointerup','pointercancel'].forEach(t=>e.addEventListener(t,()=>{keys[k]=0;e.classList.remove('on')}))}
hold('tL','L');hold('tR','R');$('tLa').addEventListener('pointerdown',e=>{e.preventDefault();launch()});
/* ---------- FULL SCREEN (CSS fallback for iOS Safari) ---------- */
const stage=$('stage');
function fs(){if(document.fullscreenElement){document.exitFullscreen();return}if(stage.classList.contains('pfs')){stage.classList.remove('pfs');$('fsBtn').textContent='⛶ FULL SCREEN';return}
 const portrait=matchMedia('(max-width:760px)').matches,fallback=()=>{stage.classList.add('pfs');$('fsBtn').textContent='✕ EXIT'};
 if(stage.requestFullscreen)stage.requestFullscreen().then(()=>{try{screen.orientation.lock(portrait?'portrait':'landscape').catch(()=>{})}catch(e){}}).catch(fallback);else fallback()}
document.addEventListener('fullscreenchange',()=>{const on=!!document.fullscreenElement;$('fsBtn').textContent=on?'✕ EXIT':'⛶ FULL SCREEN';if(!on){try{screen.orientation.unlock()}catch(e){}if(S.st==='play')pause()}});
$('fsBtn').onclick=fs;
/* ---------- MENUS ---------- */
const go=()=>{start();stage.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'})};
$('playBtn').onclick=start;$('againBtn').onclick=start;$('heroPlay').onclick=go;$('pauseBtn').onclick=pause;$('resBtn').onclick=pause;
$('howBtn').onclick=()=>show(['how']);$('howBtn2').onclick=()=>show(['how']);$('howClose').onclick=()=>hide(['how']);
function sure(btn,label,fn){let armed=0,tm;btn.onclick=()=>{if(armed){clearTimeout(tm);armed=0;btn.textContent=label;fn()}else{armed=1;btn.textContent='SURE? TAP AGAIN';tm=setTimeout(()=>{armed=0;btn.textContent=label},2500)}}}
const toMenu=()=>{S.st='menu';hide(['pauseBtn','pauseOv','over']);show(['menu']);S.balls=[];syncMusic()};
sure($('rstBtn'),'RESTART',()=>{hide(['pauseOv']);start()});sure($('exitBtn'),'EXIT TO MENU',toMenu);$('menuBtn').onclick=toMenu;
function labels(){document.querySelectorAll('.mbtn').forEach(b=>b.textContent='MUSIC: '+(pref.music?'ON':'OFF'));document.querySelectorAll('.sbtn').forEach(b=>b.textContent='SOUND FX: '+(pref.sfx?'ON':'OFF'))}
document.querySelectorAll('.mbtn').forEach(b=>b.onclick=()=>{pref.music=!pref.music;savePref();labels();startAudio();syncMusic()});
document.querySelectorAll('.sbtn').forEach(b=>b.onclick=()=>{pref.sfx=!pref.sfx;savePref();labels()});
labels();loadBoard();mkFl();requestAnimationFrame(loop);
})();
