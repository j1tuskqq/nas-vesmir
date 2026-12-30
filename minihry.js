/* minihry */
let run=0,cur=0,keys={},ac;
onkeydown=e=>keys[e.key]=1;onkeyup=e=>keys[e.key]=0;
const status=x=>$('gs').textContent=x;
function beep(f,d=.25){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;v.gain.setValueAtTime(.09,ac.currentTime);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
let fx=[],shake=0;
function burst(x,y,c,n=22){for(let i=0;i<n;i++){const a=R()*6.283,v=40+R()*180;fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c,l:1})}}
function play(k){cur=k;const id=++run,g=G[planet*2+k];fx=[];$('game').hidden=false;$('gt').textContent=g[0];$('stage').innerHTML='';status(g[1]);g[2](id)}
function win(id){if(id!==run)return;run++;status('Mise splněna! ❤');[523,659,784,1046].forEach((f,i)=>setTimeout(()=>beep(f,.4),i*120));for(let i=0;i<6;i++)burst(60+R()*280,100+R()*360,['#ff8fc8','#5ff2e6','#ffe28a'][i%3],40);setTimeout(()=>{$('game').hidden=true;complete(cur)},1900)}
function lose(id,msg){if(id!==run)return;run++;beep(130,.6);status(msg+' Zkus to znovu.')}
$('again').onclick=()=>play(cur);$('quit').onclick=()=>{run++;$('game').hidden=true};
const later=(id,ms,f)=>setTimeout(()=>id===run&&f(),ms);

/* kreslení: vše drahé se vykreslí jen jednou do paměti, pak se jen kopíruje */
const disc=(g,x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill()};
function poly(g,p,f,s){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=f;g.fill();if(s){g.strokeStyle=s;g.lineWidth=1;g.stroke()}}
function at(g,x,y,rot,f){g.save();g.translate(x,y);g.rotate(rot);f();g.restore()}
const cache={};
function spr(key,w,h,draw){return cache[key]||(cache[key]=(()=>{const c=document.createElement('canvas');const k=w>200?2:3;c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.scale(k,k);draw(g,w,h);return c})())}
const put=(g,c,x,y,w,h=w)=>g.drawImage(c,x-w/2,y-h/2,w,h);
function grad(g,x,y,r,stops,fx=x,fy=y){const q=g.createRadialGradient(fx,fy,0,x,y,r);stops.forEach((c,i)=>q.addColorStop(i/(stops.length-1),c));return q}
function lin(g,x0,y0,x1,y1,stops){const q=g.createLinearGradient(x0,y0,x1,y1);stops.forEach((c,i)=>q.addColorStop(i/(stops.length-1),c));return q}
const dot=c=>spr('d'+c,64,64,g=>disc(g,32,32,32,grad(g,32,32,32,[c,c+'66',c+'00'])));
function halo(g,x,y,r,c,a=.6){g.globalAlpha=Math.max(0,Math.min(1,a));put(g,dot(c),x,y,r*2);g.globalAlpha=1}
const gemSpr=c=>spr('g'+c,100,130,g=>{const N=8,O=[],I=[];for(let i=0;i<N;i++){const a=i/N*6.283+.39;O.push([50+Math.cos(a)*44,65+Math.sin(a)*60]);I.push([50+Math.cos(a)*23,62+Math.sin(a)*31])}
 for(let i=0;i<N;i++){const j=(i+1)%N,f=[O[i],O[j],I[j],I[i]],s=Math.cos(i/N*6.283+.78+2.36);poly(g,f,c);poly(g,f,s>0?`rgba(255,255,255,${s*.7})`:`rgba(10,0,40,${-s*.65})`,'#ffffff77');poly(g,[I[i],I[j],[50,62]],i%2?'#ffffff30':c)}
 poly(g,I,lin(g,30,30,70,95,['#ffffffcc','#ffffff11','#ffffff55']),'#fff9');disc(g,39,46,7,grad(g,39,46,7,['#fff','#fff0']))});
function gem(g,x,y,r,c,rot=0,lit=0){halo(g,x,y,r*(2+lit),c,.4+lit*.6);at(g,x,y,rot,()=>{put(g,gemSpr(c),0,0,r*2,r*2.6);if(lit){g.globalCompositeOperation='lighter';g.globalAlpha=lit*.7;put(g,gemSpr(c),0,0,r*2,r*2.6);g.globalAlpha=1;g.globalCompositeOperation='source-over'}})}
const rockSpr=n=>spr('r'+n,80,80,g=>{g.beginPath();for(let i=0;i<14;i++){const d=28+R()*10;g.lineTo(40+Math.cos(i*.449)*d,40+Math.sin(i*.449)*d)}g.closePath();g.fillStyle=grad(g,40,40,46,['#b9a89c','#6d5b63','#1c1220'],24,22);g.fill();g.clip();
 for(let i=0;i<260;i++)disc(g,R()*80,R()*80,R()*1.6,R()<.5?'#0004':'#fff2');for(let i=0;i<6;i++){const x=15+R()*50,y=15+R()*50,r=3+R()*7;disc(g,x+1,y+1,r,'#e8d8c855');disc(g,x,y,r,grad(g,x,y,r,['#4a3a46','#22161f'],x-r/2,y-r/2))}});
const shipSpr=()=>spr('ship',80,80,g=>{const metal=lin(g,25,0,55,0,['#5d6480','#f4f8ff','#aab4cf','#3b405c']);
 [-1,1].forEach(s=>{poly(g,[[40+s*7,28],[40+s*36,60],[40+s*34,66],[40+s*8,56]],lin(g,40,30,40+s*36,66,['#d9dff0','#8a2f70']),'#fff8');disc(g,40+s*35,62,2.5,s<0?'#ff5060':'#50ff90')});
 g.fillStyle=metal;g.beginPath();g.moveTo(40,3);g.bezierCurveTo(56,20,54,50,49,66);g.lineTo(31,66);g.bezierCurveTo(26,50,24,20,40,3);g.fill();
 g.fillStyle=grad(g,40,30,13,['#e8ffff','#27b8e8','#062a55'],36,24);g.beginPath();g.ellipse(40,30,6.5,13,0,0,7);g.fill();g.strokeStyle='#0005';[44,55].forEach(y=>{g.beginPath();g.moveTo(32,y);g.lineTo(48,y);g.stroke()});g.fillStyle='#252a40';g.fillRect(33,66,14,6)});
function ship(g,x,y,t){g.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const k=(t*3+i/9)%1;halo(g,x+Math.sin(i*9+t*20)*k*5,y+34+k*55,13*(1-k)+3,k<.3?'#bff8ff':'#3f7bff',1-k)}g.globalCompositeOperation='source-over';put(g,shipSpr(),x,y,78)}
function medusa(g,x,y,r,c,t){const p=Math.sin(t*3+x*.03),w=r*(1+.1*p),h=r*(1-.12*p);halo(g,x,y,r*2,c,.3);g.strokeStyle=c;g.lineCap='round';
 for(let i=-4;i<=4;i++){g.globalAlpha=i%2?.8:.4;g.lineWidth=i%2?1:2.5;const s=Math.sin(t*3+i)*r*.35,a=x+i*w*.2;g.beginPath();g.moveTo(a,y);g.bezierCurveTo(a-s,y+r*.7,a+s,y+r*1.3,a-s*.6,y+r*2.1);g.stroke()}
 g.globalAlpha=.85;g.fillStyle=grad(g,x,y-h*.3,w*1.2,['#ffffff',c,c+'44'],x-w*.3,y-h*.7);g.beginPath();g.moveTo(x-w,y);g.bezierCurveTo(x-w,y-h*1.35,x+w,y-h*1.35,x+w,y);for(let i=3;i>=-4;i--)g.quadraticCurveTo(x+(i+.5)*w/4,y+r*.22,x+i*w/4,y);g.fill();
 g.globalAlpha=.5;for(let i=-1;i<2;i+=2)disc(g,x+i*w*.25,y-h*.45,r*.17,'#fff');g.globalAlpha=1}
const ell=(g,x,y,rx,ry,f,a=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,a,0,7);g.fill()};
function path(g,d,f,s,w=1){const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.lineCap='round';g.stroke(p)}}
const skin=(g,a,b,c,y=-14)=>grad(g,0,0,34,[a,b,c],-8,y);
const eye=(g,x,y,r=3)=>{disc(g,x,y,r,'#fff');disc(g,x+r*.2,y,r*.65,'#07101f');disc(g,x-r*.1,y-r*.35,r*.25,'#fff')};
const beasts=[
 g=>{const f=skin(g,'#ffe9a0','#ff8a1e','#a82c08');path(g,'M14 0L31-17Q24 0 31 17Z',f);path(g,'M-12-13Q2-30 14-10ZM-6 12Q4 26 10 11Z','#e0560f');ell(g,-3,0,23,15,f);g.save();g.clip();path(g,'M-11-18Q-4 0-11 18M5-18Q12 0 5 18',0,'#fff',5);g.restore();path(g,'M-16-10Q-8 0-16 10',0,'#8a2408aa',1.5);eye(g,-19,-3,4)},
 g=>{const f=skin(g,'#ffc2d8','#d8437c','#611344');for(let i=0;i<8;i++){const s=i<4?-1:1,k=i%4,d=`M${s*(3+k*3)} 4C${s*(8+k*7)} ${16+k} ${s*(2+k*9)} ${30-k*3} ${s*(13+k*6)} ${27-k*4}`;path(g,d,0,'#a92a63',6-k*.5);for(let j=0;j<3;j++)disc(g,s*(6+k*5+j*2),13+j*5-k,1,'#ffd3e2')}ell(g,0,-8,17,20,f);for(let i=0;i<14;i++)disc(g,(i*11)%24-12,(i*7)%18-24,1.3,'#ffffff44');eye(g,-7,0,4.5);eye(g,7,0,4.5)},
 g=>{const f=skin(g,'#c8e88a','#4e8a3a','#173a1c');[[-19,-11,-.6],[19,-11,.6],[-17,17,.6],[17,17,-.6]].forEach(([x,y,a],i)=>ell(g,x,y,i<2?13:8,5,f,a));ell(g,0,-25,8,10,f);eye(g,-4,-28,2.2);eye(g,4,-28,2.2);ell(g,0,3,19,23,skin(g,'#e8b96a','#8a5a24','#2e1a08'));
  path(g,'M0-12L9-6V7L0 13L-9 7V-6ZM0-20V-12M9-6L17-11M9 7L18 12M0 13V25M-9 7L-18 12M-9-6L-17-11',0,'#2e1a08',1.6)},
 g=>{const f=skin(g,'#ffb89a','#e0432c','#6d100c');[-1,1].forEach(s=>{for(let i=0;i<3;i++)path(g,`M${s*12} ${7+i*3}Q${s*29} ${6+i*7} ${s*(27-i*3)} ${19+i*6}`,0,'#b52a1c',3.5);path(g,`M${s*13} 0Q${s*27}-3 ${s*22}-17`,0,'#c5331f',5);ell(g,s*21,-21,8,11,f,s*.4);path(g,`M${s*21}-33L${s*19}-21L${s*24}-30Z`,'#0b1d3d');path(g,`M${s*6}-7V-15`,0,'#b52a1c',2);eye(g,s*6,-16)});ell(g,0,6,20,13,f);for(let i=0;i<9;i++)disc(g,i*4-16,2+(i%3)*4,1.2,'#ffd0b8aa')},
 g=>{const f=lin(g,0,-20,0,18,['#2c5578','#6ea8cc','#eef8ff']);path(g,'M22 8L33 0Q29 10 34 19Q27 13 20 14Z','#3d6f94');path(g,'M-32 4Q-22-2-17-9Q-4-22 11-13Q22-4 25 11Q12 4 2 9Q-12 15-22 7Z',f);path(g,'M-3-18Q8-30 12-24Q9-20 10-13ZM-6 8Q-3 22 6 20Q1 15 4 8Z','#35658a');path(g,'M-31 4Q-24 6-19 5',0,'#1c3a55',1);eye(g,-16,-2,2.5)},
 g=>{const f=skin(g,'#fff4ea','#f2a98c','#8c4a5e',10);path(g,'M-6 20L-27-6Q-24-22-13-22Q-8-31 0-27Q8-31 13-22Q24-22 27-6L6 20Z',f,'#8c4a5e',1.2);[-22,-12,0,12,22].forEach(x=>path(g,`M0 20Q${x*.7} 0 ${x} -${24-Math.abs(x)*.35}`,0,'#b4627099',1.5));path(g,'M-12 18H12L8 25H-8Z','#d98b7c');disc(g,0,7,6,grad(g,0,7,6,['#fff','#cfd6f0','#7c84ac'],-2,5))},
 g=>{const f=lin(g,0,-16,0,20,['#16335f','#3f78b0','#dff1ff']);path(g,'M16 2Q27-2 27-13Q20-18 17-22Q27-20 29-15Q31-21 38-20Q36-13 31-12Q33 6 19 13Z','#2a5688');path(g,'M-29 3Q-28-18-6-16Q14-14 24 3Q14 20-6 19Q-24 18-29 3Z',f);path(g,'M-27 7Q-10 11 6 8M-22 11Q-8 15 4 13',0,'#1d4470',.8);ell(g,-4,11,8,4,'#2a5688',.5);eye(g,-18,1,2.5);path(g,'M-14-18Q-18-30-25-27M-14-18Q-10-30-3-27',0,'#bfeaff',2)},
 g=>{const f=skin(g,'#fff0a8','#eaa22a','#7a4008');path(g,'M-2-12Q14 0 6 13Q-4 23 2 28Q10 32 11 24Q9 20 5 23',0,'#c9801c',7);path(g,'M7-6Q18-2 9 8Z','#ffd25a99');ell(g,0,-6,9,14,f,-.25);ell(g,-3,-21,10,8,f);path(g,'M-10-21L-24-15L-22-11L-7-16Z',f);path(g,'M-4-28L0-35L2-27L8-31L7-23',0,'#c9801c',2);for(let i=0;i<5;i++)path(g,`M-7 ${-11+i*5}Q0 ${-9+i*5} 6 ${-12+i*5}`,0,'#8a4a0888',1.2);eye(g,-3,-22)}];
const rnd=(a,b)=>a+R()*(b-a);
function crystal(g,x,y,h,c,a){at(g,x,y,a,()=>{const w=h*.17;halo(g,0,-h*.6,h*.7,c,.3);poly(g,[[-w,0],[-w,-h*.8],[0,-h],[0,0]],lin(g,-w,0,0,0,[c,'#e8f6ff']));poly(g,[[0,0],[0,-h],[w,-h*.8],[w,0]],lin(g,0,0,w,0,[c,'#12082e']));poly(g,[[-w,-h*.8],[0,-h],[w,-h*.8],[0,-h*.72]],'#ffffff55')})}
function ridge(g,y,amp,top,bot){const p=[[0,600]];for(let x=0,v=0;x<=400;x+=8){v=v*.7+rnd(-1,1)*amp;p.push([x,y+v+Math.sin(x*.02+y)*amp])}p.push([400,600]);poly(g,p,lin(g,0,y-amp,0,600,[top,bot]))}
function specks(g,n,y0,y1,c){for(let i=0;i<n;i++)disc(g,R()*400,rnd(y0,y1),R()**2*1.8+.3,c)}
const backdrop=i=>spr('bg'+i,400,600,g=>{const sky=c=>{g.fillStyle=lin(g,0,0,0,600,c);g.fillRect(0,0,400,600)},mist=(n,cs,y0,y1,a)=>{for(let k=0;k<n;k++)halo(g,R()*400,rnd(y0,y1),rnd(35,110),cs[k%cs.length],a)};
 if(i===0){sky(['#070318','#2b1560','#120830']);mist(30,['#7b4cff','#3fb8ff'],60,500,.12);for(let x=0;x<=400;x+=22){const h=rnd(25,110);poly(g,[[x-18,0],[x+18,0],[x+rnd(-6,6),h]],lin(g,x-18,0,x+18,0,['#3a2670','#170d36','#05020f']))}ridge(g,515,14,'#3b2468','#080414');[[18,540,130,-.3],[52,560,80,.25],[375,545,150,.3],[345,570,70,-.2],[10,330,70,1.2],[392,300,85,-1.1]].forEach((a,k)=>crystal(g,a[0],a[1],a[2],['#3fb8ff','#7b5cff','#d0489f'][k%3],a[3]))}
 else if(i===1){sky(['#05021a','#31135e','#a5559a']);specks(g,300,0,400,'#fff');mist(20,['#b26bff','#ff8fc8'],80,350,.1);disc(g,75,95,34,grad(g,75,95,48,['#fff6fd','#c79fe0','#4a2a70'],62,82));ridge(g,400,22,'#6a3a8c','#2a1248');ridge(g,465,18,'#3f1f66','#160a2e');ridge(g,540,9,'#2a1448','#080312');for(let k=0;k<16;k++)crystal(g,(k<8?0:300)+R()*100,rnd(470,590),rnd(18,62),k%3?'#a45bd6':'#5ff2e6',rnd(-.5,.5));specks(g,140,480,600,'#ffffff33')}
 else if(i===2){sky(['#63d4dc','#106a94','#05294c']);mist(25,['#9ffff0','#0d6c94'],0,400,.12);ridge(g,500,20,'#0f4a68','#06263c');ridge(g,548,10,'#d9bd82','#6a5030');specks(g,350,552,600,'#5a402888');const coral=(x,y,l,a,w,c)=>{const nx=x+Math.sin(a)*l,ny=y-Math.cos(a)*l;path(g,`M${x} ${y}L${nx} ${ny}`,0,c,w);if(w>2){coral(nx,ny,l*.75,a-rnd(.25,.7),w*.68,c);coral(nx,ny,l*.75,a+rnd(.25,.7),w*.68,c)}else disc(g,nx,ny,2,'#ffe0d8')};coral(28,568,30,.1,9,'#e2546e');coral(372,565,34,-.15,10,'#f08a3c');coral(330,590,18,0,6,'#b85ad0');for(let k=0;k<14;k++){const x=rnd(0,400),r=rnd(6,16);ell(g,x,rnd(565,595),r,r*.6,grad(g,x,575,r*2,['#8fa0a8','#27404c'],x-r/2,570))}}
 else if(i===3){sky(['#1c6f9c','#0a2c5e','#01040f']);mist(30,['#2a7fd0','#6a3fc0'],100,550,.09);[[0,1],[400,-1]].forEach(([x,s])=>poly(g,[[x,90],[x+s*26,170],[x+s*12,260],[x+s*52,370],[x+s*30,450],[x+s*95,600],[x,600]],lin(g,x,0,x+s*90,0,['#02060f','#12395a'])));ridge(g,556,16,'#0c2740','#01040a');for(let k=0;k<30;k++){const x=R()<.5?R()*70:400-R()*70;halo(g,x,rnd(480,590),rnd(3,9),k%2?'#4dffe0':'#ff6fb5',.9)}specks(g,200,0,600,'#cfefff55')}
 else if(i===4){sky(['#01010a','#120a30','#2a0f38']);mist(45,['#7b4cff','#d0489f','#1a7fa0'],0,600,.08);specks(g,500,0,600,'#ffffffcc');const x=355,y=130;disc(g,x,y,105,grad(g,x,y,150,['#ffe2c8','#e07aa0','#5a1f52','#12051c'],300,85));g.save();g.beginPath();g.arc(x,y,105,0,7);g.clip();for(let k=0;k<22;k++){g.globalAlpha=rnd(.08,.3);ell(g,x,y-100+k*10,130,rnd(2,6),k%2?'#fff0d8':'#3a0f3a',-.25)}g.restore();g.globalAlpha=1;[150,165,183,196].forEach((r,k)=>{g.strokeStyle=['#ffd9c899','#c59bff55','#ffc4dd88','#ffffff33'][k];g.lineWidth=k%2?4:10;g.beginPath();g.ellipse(x,y,r,r*.24,-.25,-.4,3.55);g.stroke()})}
 else{sky(['#0a0420','#3a1250','#170726']);mist(16,['#ff6fb5','#7b5cff'],150,480,.16);for(let y=0;y<600;y+=34)for(let x=(y/34%2)*-25;x<400;x+=50){g.fillStyle=`rgba(${rnd(50,90)},35,${rnd(80,120)},.38)`;g.fillRect(x+1,y+1,48,32)}g.lineWidth=26;g.strokeStyle=lin(g,0,100,400,520,['#8a78a8','#2c2048','#6a5888']);g.beginPath();g.arc(200,320,205,0,7);g.stroke();[[0,1],[400,-1]].forEach(([x,s])=>{g.fillStyle=lin(g,x,0,x+s*34,0,['#0a0518','#6a5888','#140a28']);g.fillRect(Math.min(x,x+s*34),0,34,600)});ridge(g,565,4,'#4a3668','#0a0516')}
 g.fillStyle=grad(g,200,300,380,['#0000','#0000','#000a']);g.fillRect(0,0,400,600)});
function scenery(g,t){const i=planet*2+cur;g.drawImage(backdrop(i),0,0,400,600);g.globalCompositeOperation='lighter';
 if(i===2||i===3){for(let k=0;k<4;k++){const x=k*120+Math.sin(t*.4+k)*40;poly(g,[[x,0],[x+35,0],[x-50,520],[x-130,520]],'#8ffff00b')}g.strokeStyle='#cffcff66';g.lineWidth=1;for(let k=0;k<22;k++){g.beginPath();g.arc((k*97)%400+Math.sin(t+k)*9,600-(t*(18+k%5*9)+k*53)%620,1.5+k%4,0,7);g.stroke()}
  if(i===2)for(let k=0;k<7;k++){const x=k<4?12+k*17:330+(k-4)*26,s=Math.sin(t*1.3+k)*14;path(g,`M${x} 600C${x-s} 560 ${x+s} 525 ${x+s*.7} ${470+k*9}`,0,'#1d8a5a99',5)}}
 else for(let k=0;k<24;k++)halo(g,(k*137)%400,(k*89+t*(i===4?60:8)*(1+k%3))%600,2.5+k%3*2,i===5?'#ff9fd2':'#ffffff',.2+.6*Math.abs(Math.sin(t*1.5+k)));
 g.globalCompositeOperation='source-over'}
function arena(id,step){const c=document.createElement('canvas');$('stage').append(c);const W=Math.round(Math.max(600,Math.min(1000,(c.clientWidth||400)*Math.min(devicePixelRatio,2.5))));c.width=W;c.height=W*1.5;const g=c.getContext('2d'),m={x:200,tap:null};g.scale(W/400,W/400);g.imageSmoothingQuality='high';
 const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*400,(e.clientY-r.top)/r.height*600]};
 c.onpointerdown=e=>{m.tap=pos(e);m.x=m.tap[0]};c.onpointermove=e=>m.x=pos(e)[0];
 let last=performance.now(),t=0;const f=now=>{if(!c.isConnected||$('game').hidden)return;const real=Math.max(0,Math.min((now-last)/1000,.05)),on=id===run,dt=on?real:0;last=now;t+=real;
  if(keys.ArrowLeft)m.x-=420*dt;if(keys.ArrowRight)m.x+=420*dt;m.x=Math.max(30,Math.min(370,m.x));if(!on)m.tap=null;
  g.save();shake=Math.max(0,shake-real*2);g.translate((R()-.5)*shake*16,(R()-.5)*shake*16);scenery(g,t);step(g,dt,m,t,x=>on&&status(x));m.tap=null;
  g.globalCompositeOperation='lighter';fx=fx.filter(p=>(p.l-=real*1.3)>0);fx.forEach(p=>{p.x+=p.vx*real;p.y+=p.vy*real;p.vy+=90*real;halo(g,p.x,p.y,11*p.l,p.c,p.l)});g.restore();requestAnimationFrame(f)};requestAnimationFrame(f)}
const hit=(m,x,y,r)=>m.tap&&Math.hypot(m.tap[0]-x,m.tap[1]-y)<r;
const stone=(on)=>spr('s'+on,100,100,g=>{disc(g,50,54,46,'#0008');disc(g,50,50,46,grad(g,50,50,60,on?['#ffd9ee','#b0468f','#3a0f48']:['#8a809c','#453a5a','#161024'],32,28));for(let i=0;i<300;i++){const a=R()*7,d=R()*44;disc(g,50+Math.cos(a)*d,50+Math.sin(a)*d,R()*1.3,R()<.5?'#0004':'#fff2')}g.strokeStyle='#0006';g.lineWidth=4;g.beginPath();g.arc(50,50,36,0,7);g.stroke();g.strokeStyle='#fff3';g.lineWidth=1;g.stroke()});
function simon(id){const P4=[[110,210,'#3fb8ff',392],[290,210,'#d0489f',494],[110,420,'#7b5cff',587],[290,420,'#35e0c0',698]],lit=[0,0,0,0];let seq=[],n=0,busy=1,msg='';
 const flash=i=>{lit[i]=1;beep(P4[i][3],.4);burst(P4[i][0],P4[i][1],P4[i][2],14)};
 const next=()=>{seq.push(R()*4|0);n=0;msg=`Kolo ${seq.length} ze 6: sleduj…`;seq.forEach((v,i)=>later(id,i*650,()=>flash(v)));later(id,seq.length*650,()=>{busy=0;msg=`Kolo ${seq.length} ze 6: zopakuj pořadí`})};later(id,900,next);
 arena(id,(g,dt,m,t,st)=>{P4.forEach(([x,y,c],i)=>{lit[i]=Math.max(0,lit[i]-dt*2.2);g.drawImage(stone(0),x-65,y+55,130,48);if(lit[i]){g.globalAlpha=lit[i];poly(g,[[x-22,0],[x+22,0],[x+55,y+75],[x-55,y+75]],lin(g,0,0,0,y+75,[c+'00',c+'88']));g.globalAlpha=1}
   gem(g,x,y+Math.sin(t*2+i)*6,46,c,0,lit[i]);if(!busy&&hit(m,x,y,70)){flash(i);if(i!==seq[n])lose(id,'Krystaly se rozladily.');else if(++n===seq.length){busy=1;seq.length===6?win(id):later(id,900,next)}}});st(msg||'Poslouchej krystaly…')})}
const card=(v)=>spr('c'+v,86,120,g=>{const front=v>=0;g.beginPath();[[10,1],[76,1],[85,10],[85,110],[76,119],[10,119],[1,110],[1,10]].forEach(p=>g.lineTo(...p));g.closePath();g.fillStyle=lin(g,0,0,86,120,front?['#bff4ff','#2a86b8','#06234a']:['#3b2a86','#141040','#3b2a86']);g.fill();g.strokeStyle='#e9c77b';g.lineWidth=2.5;g.stroke();g.strokeRect(7,7,72,106);
 if(front){halo(g,43,60,40,'#ffffff',.45);for(let i=0;i<9;i++)disc(g,12+(i*29)%64,14+(i*41)%94,1+i%3,'#ffffff55');at(g,43,60,0,()=>{g.scale(1.05,1.05);beasts[v](g)})}else{g.lineWidth=1;for(let i=0;i<12;i++){g.beginPath();g.ellipse(43,60,30,9,i*.262,0,7);g.stroke()}disc(g,43,60,9,grad(g,43,60,9,['#fff','#e9c77b'],40,57))}});
function pairs(id){const cards=[...Array(16)].map((_,i)=>({v:i%8,s:0,open:0,ok:0})).sort(()=>R()-.5);let first=null,busy=0,found=0;
 arena(id,(g,dt,m,t,st)=>{cards.forEach((c,i)=>{const x=59+i%4*94,y=105+(i/4|0)*130;
   if(!busy&&!c.open&&m.tap&&Math.abs(m.tap[0]-x)<43&&Math.abs(m.tap[1]-y)<60){c.open=1;beep(440+c.v*50,.15);if(!first)first=c;else if(first.v===c.v){c.ok=first.ok=1;first=null;burst(x,y,'#5ff2e6');beep(880);if(++found===8)win(id)}else{busy=1;later(id,850,()=>{c.open=first.open=0;first=null;busy=0})}}
   c.s+=(c.open-c.s)*Math.min(1,(dt||.016)*12);const flip=Math.abs(1-2*c.s),lift=(1-flip)*10;if(c.ok)halo(g,x,y,80,'#5ff2e6',.55);g.fillStyle='#0006';g.fillRect(x-38*flip+4,y-52+lift,76*flip,116);put(g,card(c.s>.5?c.v:-1),x,y+Math.sin(t*1.6+i)*2-lift,Math.max(3,86*flip*(1+lift/100)),120+lift)});st(`Nalezené dvojice: ${found} / 8`)})}
const faller=dodge=>id=>{let o=[],wait=0,time=0,score=0,lives=3,hurt=0,bx=200;arena(id,(g,dt,m,t,st)=>{time+=dt;hurt-=dt;const tilt=Math.max(-.35,Math.min(.35,(m.x-bx)*.02));bx+=(m.x-bx)*Math.min(1,dt*14);
 if(dodge){g.strokeStyle='#cfe6ff55';for(let i=0;i<24;i++){const x=i*83%400,y=(i*71+t*(300+i%5*90))%660-30;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+14+i%4*5);g.stroke()}}
 if(dt&&(wait-=dt)<0){wait=dodge?Math.max(.25,.6-time*.012):.55;o.push({x:30+R()*340,y:-30,v:(dodge?220:170)+R()*90+time*4,bad:dodge||R()<.3,r:R()*6,n:R()*5|0,c:['#3fb8ff','#d0489f','#7b5cff'][R()*3|0]})}
 o=o.filter(q=>{q.y+=q.v*dt;q.r+=dt*2;if(dt&&Math.hypot(q.x-bx,q.y-530)<38){if(!q.bad){score++;burst(q.x,q.y,q.c);beep(600+score*30,.15)}else if(hurt<0){lives--;hurt=1;shake=1;burst(q.x,q.y,'#ff8a5c',45);beep(110,.3)}return false}
  if(q.bad){halo(g,q.x,q.y-22,30,'#ff8a5c',.45);at(g,q.x,q.y,q.r*(q.n%2?1:-1),()=>put(g,rockSpr(q.n),0,0,52))}else gem(g,q.x,q.y,15,q.c,Math.sin(q.r)*.4);return q.y<640});
 g.globalAlpha=hurt>0&&(time*12|0)%2?.3:1;if(dodge)at(g,bx,530,tilt,()=>ship(g,0,0,t));else{for(let i=0;i<Math.min(score,7);i++)gem(g,bx-24+i*8,516-i%2*5,8,['#3fb8ff','#d0489f'][i%2]);
  poly(g,[[bx-40,520],[bx+40,520],[bx+26,564],[bx-26,564]],lin(g,bx-40,0,bx+40,0,['#5a3312','#c98c45','#4a2a10']),'#ffe2a8');g.strokeStyle='#3a1f0a';g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();g.moveTo(bx-38+i*3,520+i*11);g.lineTo(bx+38-i*3,520+i*11);g.stroke()}g.strokeStyle='#ffe28a';g.lineWidth=5;g.beginPath();g.moveTo(bx-42,520);g.lineTo(bx+42,520);g.stroke()}g.globalAlpha=1;
 for(let i=0;i<3;i++)gem(g,28+i*26,30,7,i<lives?'#ff6fb5':'#3a2a55');g.fillStyle='#fff3';g.fillRect(140,26,230,8);g.fillStyle='#5ff2e6';g.fillRect(140,26,230*Math.min(1,dodge?time/30:score/15),8);
 st(dodge?`Zbývá ${Math.max(0,Math.ceil(30-time))} s`:`Krystaly ${score} / 15`);if(lives<1)lose(id,dodge?'Loď je poškozená.':'Sběrač se rozbil.');else if(dodge?time>=30:score>=15)win(id)})};
function jelly(id){const col=[['tyrkysovou','#4dffe0'],['růžovou','#ff6fb5'],['modrou','#4f8bff']];let want=0,score=0,time=40;
 const o=[...Array(12)].map((_,i)=>({x:40+R()*320,y:90+R()*440,vx:(R()-.5)*90,vy:(R()-.5)*90,c:i%3}));
 arena(id,(g,dt,m,t,st)=>{time-=dt;o.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.x<30||q.x>370)q.vx=q.x<30?Math.abs(q.vx):-Math.abs(q.vx);if(q.y<90||q.y>540)q.vy=q.y<90?Math.abs(q.vy):-Math.abs(q.vy);medusa(g,q.x,q.y,24,col[q.c][1],t)});
  const q=o.find(q=>hit(m,q.x,q.y,36));if(q){burst(q.x,q.y,col[q.c][1]);if(q.c===want){score++;beep(500+score*50);want=R()*3|0;q.x=40+R()*320;q.y=90+R()*440}else{time-=4;shake=.6;beep(120)}}
  g.fillStyle='#0009';g.fillRect(0,0,400,56);medusa(g,200,26,14,col[want][1],t);st(`Chyť ${col[want][0]} medúzu · ${score} / 12 · ${Math.max(0,Math.ceil(time))} s`);if(score>=12)win(id);else if(time<=0)lose(id,'Čas vypršel.')})}
function lights(id){const v=Array(9).fill(1),glow9=[...v],flip=i=>[i,i-3,i+3,i%3?i-1:-1,i%3<2?i+1:-1].forEach(j=>{if(j>=0&&j<9)v[j]^=1});
 do{for(let i=0;i<9;i++)if(R()<.5)flip(i)}while(v.filter(Boolean).length>6);
 arena(id,(g,dt,m,t,st)=>{const n=v.filter(Boolean).length;halo(g,200,320,160+n*16,'#ff6fb5',.2+n*.06);
  for(let r=0;r<3;r++){g.strokeStyle=['#ff8fc8','#c59bff','#7ffff0'][r];g.globalAlpha=.25+n/14;g.lineWidth=3;g.setLineDash([30-r*7,14]);g.beginPath();g.arc(200,320,192-r*9,t*(r%2?-.4:.3),t*(r%2?-.4:.3)+6.28);g.stroke()}g.setLineDash([]);g.globalAlpha=1;
  v.forEach((_,i)=>{const x=100+i%3*100,y=220+(i/3|0)*100;if(hit(m,x,y,48)){flip(i);beep(300+i*60);burst(x,y,'#ffd6ea',12)}glow9[i]+=(v[i]-glow9[i])*Math.min(1,dt*10);const a=glow9[i];
   if(a>.05)halo(g,x,y,78,'#ff8fc8',a*.8);put(g,stone(0),x,y,96);g.globalAlpha=Math.max(0,Math.min(1,a));put(g,stone(1),x,y,96);g.globalAlpha=1;
   at(g,x,y,i*.7,()=>{g.strokeStyle=v[i]?'#fff':'#0b0616';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(0,-22);g.lineTo(0,22);g.moveTo(-14,-10+i%3*7);g.lineTo(14,8-i%4*6);g.arc(0,0,11+i%2*7,0,2+i*.4);g.stroke()})});
  st(`Rozsvícené runy: ${n} / 9`);if(v.every(Boolean))win(id)})}
const G=[['Ozvěna krystalů','Zapamatuj si a zopakuj pořadí, ve kterém krystaly zazáří.',simon],
['Sklizeň ametystů','Nasbírej 15 krystalů do košíku a vyhni se kamenům.',faller(false)],
['Poklady hlubin','Najdi všech osm dvojic v laguně.',pairs],
['Tanec medúz','Ťukej jen na medúzy požadované barvy. Chyba stojí 4 sekundy.',jelly],
['Let prstencem','Proleť 30 sekund mezi úlomky. Táhni prstem, myší nebo použij šipky.',faller(true)],
['Hvězdný portál','Rozsviť všech devět run. Ťuknutí přepne runu i její sousedy.',lights]];

