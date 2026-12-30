function nav(){$('nav').innerHTML=P.map((o,i)=>`<button data-i="${i}">${open(i)?'':'🔒 '}${o.n}${done[i].every(Boolean)?' ✓':''}</button>`).join('')+(done.flat().every(Boolean)?'<button data-love="1">♥ Finále</button>':'');
 planets.forEach((q,i)=>q.lock.visible=!open(i));$('hint').textContent=done[2].every(Boolean)?'Hra dokončena':'Vyber odemčenou planetu'}
$('nav').onclick=e=>{if(e.target.dataset.love)finale();const i=e.target.dataset.i;if(i!==undefined)go(+i)};
$('back').onclick=()=>fade(()=>{mode='space';scene=space;surf.s.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()});$('back').hidden=$('missions').hidden=true;$('nav').hidden=$('reset').hidden=false;rad=mobile?125:95;nav()});
let sure=0;$('reset').onclick=e=>{if(!sure){sure=1;e.target.textContent='Opravdu smazat postup?';return}sure=0;e.target.textContent='Hrát od začátku';done=[[0,0],[0,0],[0,0]];save();nav()};
nav();
if(location.hash==='#finale'){document.body.classList.remove('intro');finale()}
if(done.flat().some(Boolean))$('start').textContent='Pokračovat ve hře';
$('start').onclick=()=>document.body.classList.remove('intro');

for(let i=0;i<16;i++){const e=document.createElement('span');e.className='h';e.textContent='♥';e.style.cssText=`left:${R()*96}%;font-size:${12+R()*20}px;animation-duration:${9+R()*10}s;animation-delay:${-R()*18}s`;document.body.append(e)}
const clock=new T.Clock();let slow=.016,ratio=ren.getPixelRatio();
(function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05);t+=dt;
 if(!$('game').hidden||!$('love').hidden)return; // 3D se pod hrou nekreslí
 slow=slow*.97+(clock.elapsedTime&&dt)*.03;if(slow>.034&&t>8&&ratio>.8){ratio-=.2;slow=.016;ren.setPixelRatio(ratio);comp&&comp.setPixelRatio(ratio);size()}
 if(mode!=='surface'){sunM.uniforms.t.value=neb.uniforms.t.value=t;ray.material.rotation=t*.03;dust.rotation.y=t*.01;belt.rotation.y=t*.012;sky0.forEach(f=>f(t));
  planets.forEach((q,i)=>{const o=P[i];q.a+=dt*o.sp*(mode==='space'?1:.2);q.g.position.set(Math.cos(q.a)*o.d,0,Math.sin(q.a)*o.d);q.body.rotation.y+=dt*.12;q.cl.rotation.y+=dt*.17;
   q.moon.position.set(Math.cos(t*.5+i)*o.r*2.4,o.r*.5,Math.sin(t*.5+i)*o.r*2.4);q.lock.material.opacity=.75+.25*Math.sin(t*2)});
  const intro=document.body.classList.contains('intro');if(intro)th+=dt*.07;
  const home=V(Math.sin(th)*Math.sin(ph),Math.cos(ph),Math.cos(th)*Math.sin(ph)).multiplyScalar(intro?rad*1.5:rad);
  if(!fly){cam.position.lerp(home,intro?.08:.04);cam.lookAt(0,0,0)}
  else{fly.k=Math.min(1,fly.k+dt/2.6);const k=fly.k*fly.k*(3-2*fly.k),q=planets[planet].g.position,end=q.clone().multiplyScalar(1-P[planet].r*3/q.length());end.y=P[planet].r*.8;
   cam.position.lerpVectors(fly.from,end,k);cam.lookAt(q.clone().multiplyScalar(Math.min(1,k*1.6)));if(fly.k===1&&!fly.f){fly.f=1;fade(()=>{fly=null;land()})}}
 }else{anim.forEach(f=>f(t));const k=Math.pow(1-Math.min(1,(t-enter)/3.5),3),y=surf.y;
  /* každá planeta má vlastní vstup */
  const off=[[0,-7*k,18*k],[0,60*k,30*k],[Math.sin(k*3)*45,20*k,25*k]][planet];
  cam.position.set(off[0]+px*5,y+off[1]-py*2,26+off[2]);cam.lookAt(px*2,y+2,-30)}
 if(comp){const low=mode==='surface';bloom.strength=low?.4:.85;bloom.threshold=low?.82:.68;rp.scene=scene;rp.camera=cam;comp.render()}else ren.render(scene,cam)})();
