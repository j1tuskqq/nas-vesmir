/* romantické finále */
let love=0;
function finale(){const id=++love,c=$('hc'),g=c.getContext('2d');$('love').hidden=false;$('love').scrollTop=0;$('lt').textContent=DAREK.nadpis;$('msg').textContent='';
 const img=new Image();img.alt='Naše fotka';img.onload=()=>$('frame').replaceChildren(img);img.onerror=()=>$('frame').innerHTML='<b>♥</b>';img.src=DAREK.foto;
 const txt=[...DAREK.text];let n=0;const type=()=>{if(id!==love||n>=txt.length)return;$('msg').textContent+=txt[n++];setTimeout(type,60)};setTimeout(type,8500);
 const C=['#ff5fa8','#ffc4dd','#c59bff','#7ffff0','#ffd27a'],N=mobile?600:1100;
 const stars=[...Array(N)].map((_,i)=>({a:R()*6.283,d:.05+R(),u:R()*6.283,k:i%3?1:Math.sqrt(R()),z:(R()-.5),c:C[i%11?i%3&1:2+i%2]}));
 let sparks=[],rockets=[],next=5,W=0,H=0,last=performance.now(),e=0;
 const boom=(x,y,heart)=>{const col=C[R()*5|0],s=Math.min(W,H)*.22,num=mobile?60:90;for(let i=0;i<num;i++){const a=i/num*6.283,v=heart?1:.3+R()*.8;sparks.push({x,y,px:x,py:y,c:col,l:1,vx:heart?Math.sin(a)**3*s:Math.cos(a)*s*v,vy:heart?-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16*s:Math.sin(a)*s*v})}beep(90+R()*60,.5)};
 const f=now=>{if(id!==love)return;const dt=Math.min((now-last)/1000,.05);last=now;e+=dt;
  const d=Math.min(devicePixelRatio,1.5),w=c.clientWidth,h=c.clientHeight;if(w!==W||h!==H){W=w;H=h;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)}
  g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
  const q=Math.max(0,Math.min(1,(e-2.6)/2.4)),m=q*q*(3-2*q),beat=1+.07*Math.pow(Math.max(0,Math.sin(e*4.2)),12),sc=Math.min(W/36,H/36)*beat,turn=Math.sin(e*.6)*.6*m,dim=1-.45*Math.max(0,Math.min(1,(e-6)/2));
  stars.forEach((p,i)=>{const r=((p.d+e*e*.09)%1.1)**2*Math.max(W,H),wx=W/2+Math.cos(p.a)*r,wy=H/2+Math.sin(p.a)*r;
   const hx=16*Math.sin(p.u)**3*p.k,hy=13*Math.cos(p.u)-5*Math.cos(2*p.u)-2*Math.cos(3*p.u)-Math.cos(4*p.u),z=p.z*12*(1.15-p.k*.5),X=hx*Math.cos(turn)+z*Math.sin(turn),Z=z*Math.cos(turn)-hx*Math.sin(turn),s=34/(34-Z);
   const x=L(wx,W/2+X*sc*s,m),y=L(wy,H*.46-hy*p.k*sc*s,m);
   if(m<.3){g.strokeStyle=p.c;g.globalAlpha=(1-m*3)*.8;g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);g.lineTo(x-Math.cos(p.a)*r*.12,y-Math.sin(p.a)*r*.12);g.stroke()}
   if(m>0)halo(g,x,y,(3+(i%5))*s*(i%37?1:2.5),p.c,m*dim*(.55+.45*Math.sin(e*3+i)**2));g.globalCompositeOperation='lighter'});
  if(m>.95&&e<5.4+dt){halo(g,W/2,H*.46,Math.max(W,H)*.7,'#ffd6ea',.9)}
  if(e>next){next=e+(e<14?.55:1.8);rockets.push({x:W*(.1+R()*.8),y:H,ty:H*(.08+R()*.35),heart:R()<.35})}
  rockets=rockets.filter(r=>{r.y-=H*.9*dt;halo(g,r.x,r.y,7,'#ffd27a',1);halo(g,r.x,r.y+14,4,'#ff5fa8',.6);if(r.y>r.ty)return true;boom(r.x,r.y,r.heart);return false});
  sparks=sparks.filter(s=>(s.l-=dt*.6)>0);sparks.forEach(s=>{s.px=s.x;s.py=s.y;const k=Math.pow(.1,dt);s.x+=s.vx*dt*2;s.y+=s.vy*dt*2+(1-s.l)*40*dt;s.vx*=k;s.vy*=k;halo(g,s.x,s.y,6*s.l+1,s.c,s.l);g.globalAlpha=s.l*.6;g.strokeStyle=s.c;g.beginPath();g.moveTo(s.x,s.y);g.lineTo(s.px-s.vx*.06,s.py-s.vy*.06);g.stroke()});
  for(let i=0;i<14;i++){const y=H+60-((e*(18+i%4*7)+i*131)%(H+120)),x=(i*.618%1)*W+Math.sin(e*.7+i)*25;if(e>7){halo(g,x,y,30,'#ff9a4a',.45);halo(g,x,y,9,'#ffe2a8',.9)}}
  g.globalAlpha=1;requestAnimationFrame(f)};requestAnimationFrame(f)}
$('lclose').onclick=()=>{love++;$('love').hidden=true};

