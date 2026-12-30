const T=THREE,$=id=>document.getElementById(id),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),R=Math.random;
const mobile=matchMedia('(pointer:coarse)').matches;
const P=[
 {n:'Ametyst',r:4,d:22,sp:.07,c:['#24104f','#5b2a9d','#a45bd6','#5ff2e6'],atm:'#b26bff',sky:['#140a3d','#b06cc4'],gr:'#43205f',cr:['#3fb8ff','#d0489f','#7b5cff']},
 {n:'Laguna',r:4.6,d:36,sp:.045,c:['#07215c','#0d6c94','#2fd0c4','#d9fff2'],atm:'#48e6ff',sky:['#041a42','#48b8bd'],gr:'#123f55',cr:['#4dffe0','#3f8bff','#b8fff0']},
 {n:'Růženín',r:5.6,d:54,sp:.028,c:['#4a1454','#b23f8c','#ff8fbf','#ffe0d2'],atm:'#ff86c8',sky:['#2b0b42','#f08ab5'],gr:'#5a1f52',cr:['#ff6fb5','#ffb36b','#c06bff'],gas:1}];

let done=[[0,0],[0,0],[0,0]];
const save=()=>{}; // postup se neukládá, po obnovení se hraje od začátku
const open=i=>i===0||done[i-1].every(Boolean);

const ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
ren.setPixelRatio(Math.min(devicePixelRatio,1.5));
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
document.body.prepend(ren.domElement);
const cam=new T.PerspectiveCamera(50,1,.1,3000),space=new T.Scene();
let scene=space,comp,rp,bloom;
if(T.UnrealBloomPass){const rt=ren.capabilities.isWebGL2?new T.WebGLMultisampleRenderTarget(512,512):undefined;comp=new T.EffectComposer(ren,rt);comp.setPixelRatio(ren.getPixelRatio());rp=new T.RenderPass(space,cam);comp.addPass(rp);bloom=new T.UnrealBloomPass(new T.Vector2(512,512),.85,.6,.68);comp.addPass(bloom);
 comp.addPass(new T.ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D tDiffuse;varying vec2 u;void main(){vec2 d=u-.5;float a=dot(d,d)*.006;vec3 c=texture2D(tDiffuse,u).rgb;c.r=texture2D(tDiffuse,u+d*a).r;c.b=texture2D(tDiffuse,u-d*a).b;float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.18);c=mix(c,c*c*(3.-2.*c),.3);c*=1.-dot(d,d)*.7;c+=(fract(sin(dot(u,vec2(12.99,78.23)))*43758.5)-.5)/128.;gl_FragColor=vec4(c,1.);}'}))}
function size(){const w=innerWidth,h=innerHeight;ren.setSize(w,h);comp&&comp.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?68:50;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();

/* šum a textury */
const hash=(x,y,z)=>{let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,1274126177);h=Math.imul(h^h>>>13,1103515245);return((h^h>>>16)>>>0)/4294967295};
const L=(a,b,t)=>a+(b-a)*t;
function noise(x,y,z){const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z);let u=x-a,v=y-b,w=z-c;u*=u*(3-2*u);v*=v*(3-2*v);w*=w*(3-2*w);
 const q=(k)=>L(L(hash(a,b,c+k),hash(a+1,b,c+k),u),L(hash(a,b+1,c+k),hash(a+1,b+1,c+k),u),v);return L(q(0),q(1),w)}
const fbm=(x,y,z)=>{let s=0,a=.5;for(let i=0;i<5;i++){s+=a*noise(x,y,z);x*=2.1;y*=2.1;z*=2.1;a*=.5}return s};
function canvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return new T.CanvasTexture(c)}
function sphereTex(fn){const W=mobile?640:1280;return canvas(W,W/2,(g,w,h)=>{const im=g.createImageData(w,h);for(let j=0;j<h;j++){const la=j/h*Math.PI,sy=Math.cos(la),sr=Math.sin(la);for(let i=0;i<w;i++){const lo=i/w*Math.PI*2;im.data.set(fn(Math.cos(lo)*sr,sy,Math.sin(lo)*sr),(j*w+i)*4)}}g.putImageData(im,0,0)})}
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
function ramp(c,t){t=Math.max(0,Math.min(.999,t))*(c.length-1);const i=t|0,a=c[i],b=c[i+1];return[L(a[0],b[0],t-i),L(a[1],b[1],t-i),L(a[2],b[2],t-i),255]}
const glowTex=canvas(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fff');r.addColorStop(.25,'#fff8');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,128,128)});
function glow(color,s,o=1,map=glowTex){const m=new T.Sprite(new T.SpriteMaterial({map,color,opacity:o,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));m.scale.set(s,s,1);return m}
function points(n,pos,size,colors){const p=[],c=[];for(let i=0;i<n;i++){p.push(...pos());const k=new T.Color(colors[i%colors.length]);c.push(k.r,k.g,k.b)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));
 return new T.Points(g,new T.PointsMaterial({size,map:glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}))}
const onSphere=r=>()=>V(R()-.5,R()-.5,R()-.5).normalize().multiplyScalar(r).toArray();
const ball=(r,m,s=64)=>new T.Mesh(new T.SphereGeometry(r,s,s),m);
const std=o=>new T.MeshStandardMaterial(o);
function rim(m,c){m.onBeforeCompile=s=>{s.uniforms.rim={value:new T.Color(c)};s.fragmentShader='uniform vec3 rim;\n'+s.fragmentShader.replace('#include <dithering_fragment>','gl_FragColor.rgb+=rim*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);')};return m}
const VS='varying vec3 p,n,e;void main(){p=position;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=-m.xyz;gl_Position=projectionMatrix*m;}';
const NS='uniform float t;varying vec3 p,n,e;float h(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5);}float no(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}float fb(vec3 x){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*no(x);x*=2.1;a*=.5;}return s;}';
const shader=(fs,o={})=>new T.ShaderMaterial(Object.assign({uniforms:{t:{value:0}},vertexShader:VS,fragmentShader:fs},o));

/* vesmír */
const neb=shader(NS+'void main(){vec3 d=normalize(p);float a=fb(d*2.5+t*.004),b=fb(d*4.+a*2.);vec3 c=vec3(.025,.015,.09);c+=vec3(.32,.08,.45)*pow(a,3.)*2.2;c+=vec3(.02,.3,.4)*pow(b,4.)*2.;c+=vec3(.6,.15,.4)*pow(a*b,3.)*4.;gl_FragColor=vec4(c,1.);}',{side:T.BackSide,depthWrite:false});
space.add(ball(900,neb,48),points(mobile?1800:4500,onSphere(700),3.5,['#fff','#bcd0ff','#ffc4ee','#9ffff0']));
const dust=points(mobile?350:900,()=>[(R()-.5)*160,(R()-.5)*40,(R()-.5)*160],.45,['#8f6fe0','#5ff2e6','#ff8fd0']);space.add(dust);
for(let k=0;k<3;k++){const tx=canvas(256,256,g=>{for(let i=0;i<1600;i++){const r=R()**1.6*120,a=(i%2)*Math.PI+r*.045+R()*.7;g.fillStyle=`rgba(255,255,255,${.7*(1-r/130)})`;g.fillRect(128+Math.cos(a)*r,128+Math.sin(a)*r*.45,2,2)}});
 const s=glow(['#c79bff','#7fe9ff','#ff9fd2'][k],170,.8,tx);s.position.set([-480,420,120][k],[220,140,-260][k],[-380,-430,520][k]);s.material.rotation=k;space.add(s)}
[[[-200,200,-500],[-150,250,-500],[-90,225,-500],[-40,270,-500],[20,240,-500]],[[300,60,-450],[350,130,-450],[420,100,-450],[390,20,-450],[300,60,-450]]].forEach(c=>{const v=c.map(a=>V(...a));space.add(new T.Line(new T.BufferGeometry().setFromPoints(v),new T.LineBasicMaterial({color:'#6f7fd0',transparent:true,opacity:.35})),points(v.length,(()=>{let i=0;return()=>v[i++].toArray()})(),11,['#dff']))});

/* Slunce */
const sunM=shader(NS+'void main(){float a=fb(p*.55+t*.12),b=fb(p*1.6-t*.2+a*3.);vec3 c=mix(vec3(.9,.22,.12),vec3(1.,.75,.25),b*1.4);c+=pow(a*b*2.,3.)*.7;c+=vec3(1.,.3,.5)*pow(1.-max(dot(n,normalize(e)),0.),2.);gl_FragColor=vec4(c,1.);}');
const rays=canvas(256,256,g=>{g.translate(128,128);for(let i=0;i<90;i++){g.rotate(.4+R());const l=60+R()*68,r=g.createLinearGradient(0,0,l,0);r.addColorStop(0,'#fff5');r.addColorStop(1,'#fff0');g.fillStyle=r;g.beginPath();g.moveTo(0,0);g.lineTo(l,-3);g.lineTo(l,3);g.fill()}});
const ray=glow('#ffb070',40,.7,rays),light=new T.PointLight('#fff0e0',1.9,0);
light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.bias=-.002;
space.add(ball(7,sunM),glow('#ff9a50',30,.8),glow('#c04cff',55,.35),ray,light,new T.AmbientLight('#6a58c0',.35));

const belt=new T.InstancedMesh(new T.DodecahedronGeometry(.3,0),rim(std({color:'#6d5a8c',roughness:1,flatShading:true}),'#5a3a90'),mobile?350:900),ob=new T.Object3D();
for(let k=0;k<belt.count;k++){const a=R()*6.283,d=44+(R()-.5)*5;ob.position.set(Math.cos(a)*d,(R()-.5)*1.5,Math.sin(a)*d);ob.rotation.set(R()*6,R()*6,0);ob.scale.setScalar(.3+R()**3*1.8);ob.updateMatrix();belt.setMatrixAt(k,ob.matrix)}
const streak=glow('#8fb8ff',1,.55);streak.scale.set(110,1.4,1);space.add(belt,streak);

/* planety */
const planets=P.map((o,i)=>{const col=o.c.map(rgb),g=new T.Group();
 const tex=sphereTex((x,y,z)=>{if(o.gas){const w=fbm(x*3,y*3,z*3);return ramp(col,.5+.5*Math.sin(y*13+w*7)*.8+fbm(x*9,y*22,z*9)*.3-.15)}
  const q=fbm(x*3,y*3,z*3)*1.8,h=fbm(x*2.2+i*9+q,y*2.2+q,z*2.2);return ramp(col,(h-.28)*2.1+(fbm(x*9,y*9,z*9)-.5)*.35)});
 const body=ball(o.r,std({map:tex,bumpMap:tex,bumpScale:o.gas?0:.15,roughness:i===1?.45:.85,metalness:i===1?.25:.05}));body.castShadow=body.receiveShadow=true;
 const cloudT=sphereTex((x,y,z)=>[255,255,255,Math.max(0,fbm(x*3+5,y*6,z*3)-.48)*700]);
 const cl=ball(o.r*1.025,std({map:cloudT,transparent:true,depthWrite:false,opacity:o.gas?.35:.8}));
 const atm=shader(`varying vec3 n,e;void main(){float f=pow(1.-abs(dot(n,normalize(e))),2.5)*smoothstep(0.,.45,abs(dot(n,normalize(e))));gl_FragColor=vec4(vec3(${new T.Color(o.atm).toArray().map(v=>v.toFixed(3))})*f*3.,1.);}`,{transparent:true,blending:T.AdditiveBlending,depthWrite:false});
 const moon=ball(o.r*.17,std({color:'#cdb8ee',roughness:1}),24);moon.castShadow=moon.receiveShadow=true;
 g.add(body,cl,ball(o.r*1.12,atm),moon);
 if(o.gas){const rt=canvas(512,8,c=>{for(let x=0;x<512;x++){const r=Math.hypot(x-256,0);c.fillStyle=`rgba(255,${170+R()*60},230,${R()*.7})`;c.fillRect(x,0,1,8)}});
  const geo=new T.RingGeometry(o.r*1.35,o.r*2.1,128),p=geo.attributes.position,uv=geo.attributes.uv;for(let k=0;k<p.count;k++)uv.setXY(k,(Math.hypot(p.getX(k),p.getY(k))-o.r*1.35)/(o.r*.75),.5);
  const ring=new T.Mesh(geo,std({map:rt,transparent:true,side:T.DoubleSide,depthWrite:false,emissive:'#331833'}));ring.rotation.x=-1.25;ring.receiveShadow=true;g.add(ring)}
 const lock=glow('#fff',o.r*1.5,.95,canvas(128,128,c=>{c.shadowColor='#5ff2e6';c.shadowBlur=14;c.strokeStyle=c.fillStyle='#cffff8';c.lineWidth=8;c.beginPath();c.arc(64,52,18,Math.PI,0);c.lineTo(82,64);c.moveTo(46,52);c.lineTo(46,64);c.stroke();c.fillRect(36,62,56,42)}));
 lock.material.depthTest=false;lock.material.blending=T.NormalBlending;g.add(lock);
 const orbit=new T.LineLoop(new T.BufferGeometry().setFromPoints([...Array(200)].map((_,k)=>V(Math.cos(k/31.83)*o.d,0,Math.sin(k/31.83)*o.d))),new T.LineBasicMaterial({color:o.atm,transparent:true,opacity:.28}));
 if(i===0){body.material.emissive.set('#5ff2e6');body.material.emissiveMap=sphereTex((x,y,z)=>{const v=Math.max(0,1-Math.abs(fbm(x*4,y*4,z*4)-.5)*28)*255;return[v,v,v,255]})}
 space.add(g,orbit);return{g,body,cl,moon,lock,a:i*2.2+.6}});

function meteors(sc,list,color){for(let j=0;j<4;j++){const m=glow(color,1,0);sc.add(m);m.scale.set(34,.7,1);m.material.rotation=-.5;
 list.push(t=>{const k=(t*.16+j*.27)%1,a=Math.floor(t*.16+j*.27)*7+j*3;m.position.set(Math.sin(a)*260-60+k*170,190+Math.cos(a)*50-k*93,-420);m.material.opacity=k<.3?Math.sin(k/.3*Math.PI):0})}}
const sky0=[];meteors(space,sky0,'#bfe0ff');
function skyHeart(sc,x,y,z,k){let i=0;const h=points(90,()=>{const a=i++/90*6.283;return[x+16*Math.sin(a)**3*k,y+(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*k,z]},5*k,['#ff8fc8','#ffd6ea']);sc.add(h);return h}
skyHeart(space,-190,120,-420,4);skyHeart(space,230,90,430,4);
/* povrch planety */
let surf,anim=[];
function surface(i){const o=P[i],s=new T.Scene();anim=[];s.fog=new T.FogExp2(new T.Color(o.sky[0]).lerp(new T.Color(o.sky[1]),.4),.0065);
 const vec=c=>`vec3(${new T.Color(c).toArray().map(v=>v.toFixed(3))})`;
 const sky=shader(NS+`void main(){vec3 d=normalize(p);vec3 c=mix(${vec(o.sky[1])},${vec(o.sky[0])},smoothstep(0.,.45,d.y));
  float w=fb(d*vec3(3.,9.,3.)+t*.02);c+=${vec(o.atm)}*pow(w,3.)*1.3*smoothstep(0.,.25,d.y);
  float q=fb(vec3(d.x*7.+t*.05,d.z*7.,t*.03));c+=${vec(o.cr[0])}*pow(max(0.,1.-abs(d.y-.28-q*.25)*9.),2.)*fb(vec3(d.x*40.,d.y*3.,t*.1))*.7;
  gl_FragColor=vec4(c,1.);}`,{side:T.BackSide,depthWrite:false});anim.push(t=>sky.uniforms.t.value=t);
 s.add(ball(800,sky,32),points(900,()=>{const a=onSphere(600)();a[1]=Math.abs(a[1])+40;return a},3,['#fff','#cbb8ff']));
 const cx=z=>-Math.sin(z*.05)*8,H=(x,z)=>{const d=Math.abs(x-cx(z)),side=Math.min(1,d/70),r=1-Math.abs(2*noise(x*.03+i*5,z*.03,2)-1);return(fbm(x*.07+i*7,z*.07,1)-.45)*(Math.min(1,d/8)*6+side*side*30)+side*side*(8+r*r*r*48)};
 const geo=new T.PlaneGeometry(320,320,mobile?130:240,mobile?130:240);geo.rotateX(-Math.PI/2);const p=geo.attributes.position,cols=[],lo=new T.Color(o.gr),hi=new T.Color(o.sky[1]);
 for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),y=H(x,z);p.setY(k,y);const c=lo.clone().lerp(hi,Math.max(0,Math.min(.75,y/45))).multiplyScalar(.75+noise(x*.3,z*.3,0)*.5);cols.push(c.r,c.g,c.b)}
 geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
 const gm=new T.Mesh(geo,std({vertexColors:true,roughness:.75,metalness:.15,flatShading:true}));gm.receiveShadow=true;s.add(gm);
 const wg=new T.PlaneGeometry(3.2,170,6,170);wg.rotateX(-Math.PI/2);const wp=wg.attributes.position;
 for(let k=0;k<wp.count;k++){const z=wp.getZ(k)-55;wp.setXYZ(k,wp.getX(k)+cx(z),.15,z)}
 const water=shader(NS+`void main(){float a=fb(p*.6+vec3(0.,0.,-t*.7));gl_FragColor=vec4(${'vec3('+new T.Color(o.atm).toArray().map(v=>v.toFixed(3))+')'}*(.35+pow(a,3.)*3.),.85);}`,{transparent:true});
 s.add(new T.Mesh(wg,water));anim.push(t=>water.uniforms.t.value=t);
 const bark=rim(std({color:'#120a26',roughness:1}),o.atm);
 const branch=(par,len,w,n)=>{const m=new T.Mesh(new T.CylinderGeometry(w*.6,w,len,6),bark);m.position.y=len/2;m.castShadow=true;par.add(m);
  if(!n){const c=new T.Mesh(new T.IcosahedronGeometry(len*.8,1),bark);c.position.y=len;c.scale.y=.3;par.add(c);return}
  for(let j=0;j<3;j++){const q=new T.Group();q.position.y=len*.9;q.rotation.set((R()-.5)*1.7,j*2.1,(R()-.5)*1.7);par.add(q);branch(q,len*.72,w*.55,n-1)}};
 [[17,-6,4],[24,-22,4.5],[-22,-30,3.5]].forEach(([x,z,l])=>{const g=new T.Group();g.position.set(x,H(x,z),z);branch(g,l,.6,3);s.add(g)});
 const sun=new T.DirectionalLight(o.atm,.9);sun.position.set(30,50,-40);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:200});
 s.add(sun,new T.HemisphereLight(o.sky[1],'#150826',.7));
 const moonT=sphereTex((x,y,z)=>ramp([rgb('#5d4691'),rgb('#dcc5f5')],(fbm(x*4,y*4,z*4)-.25)*2));
 [[45,95,-300,42],[-150,110,-320,18],[-55,140,-310,11],[150,75,-320,9]].forEach(([x,y,z,r])=>{const m=ball(r,new T.MeshStandardMaterial({map:moonT,emissive:'#5b4488',emissiveIntensity:.45,fog:false}),48);m.position.set(x,y,z);const halo=glow(o.atm,r*4.2,.3);halo.position.set(x,y,z-r);s.add(halo,m);anim.push(t=>m.rotation.y=t*.01)});
 for(let j=0;j<28;j++){const x=(R()-.5)*90,z=10-R()*110,f=glow(o.atm,14+R()*16,.04);f.position.set(x,H(x,z)+1.5,z);s.add(f);anim.push(t=>f.position.x=x+Math.sin(t*.12+j)*7)}
 meteors(s,anim,o.atm);const hr=skyHeart(s,-75,75,-290,1.5);anim.push(t=>hr.material.opacity=.7+.3*Math.sin(t*2));
 const cluster=(x,z,k)=>{const g=new T.Group();g.position.set(x,H(x,z)-.3,z);
  for(let j=0;j<11;j++){const c=o.cr[j%3],h=(j?2+R()*4:8)*k,w=h*.11,m=std({color:c,emissive:c,emissiveIntensity:.45,metalness:.4,roughness:.15,flatShading:true,transparent:true,opacity:.9});rim(m,'#bfe9ff');
   const b=new T.Mesh(new T.CylinderGeometry(w,w*.8,h,6),m),tip=new T.Mesh(new T.ConeGeometry(w,h*.25,6),m),q=new T.Group();
   b.position.y=h/2;tip.position.y=h*1.125;b.castShadow=true;q.add(b,tip);if(j)q.rotation.set((R()-.5)*1.3,R()*6,(R()-.5)*1.3);g.add(q);anim.push(t=>m.emissiveIntensity=.35+.2*Math.sin(t*1.5+j))}
  const l=new T.PointLight(o.cr[0],1.2,26);l.position.y=3;g.add(l,glow(o.cr[0],14*k,.25));s.add(g)};
 cluster(-13,-4,1);cluster(-10,8,.5);cluster(24,-45,.8);
 for(let j=0;j<22;j++){const x=(j%2?1:-1)*(11+R()*22),z=8-R()*55,h=1+R()*3,y=H(x,z),m=new T.MeshBasicMaterial({color:o.cr[j%3?0:2]});
  const stem=new T.Mesh(new T.CylinderGeometry(.08,.18,h,6),std({color:'#2a3f8a'})),cap=new T.Mesh(new T.SphereGeometry(h*.28,16,8,0,7,0,1.6),m),gl=glow(o.cr[0],h*1.8,.35);
  stem.position.set(x,y+h/2,z);cap.position.set(x,y+h,z);gl.position.copy(cap.position);s.add(stem,cap,gl);anim.push(t=>gl.material.opacity=.25+.15*Math.sin(t*2+j))}
 const fl=points(350,()=>[(R()-.5)*70,R()*22,(R()-.7)*70],.35,o.cr);s.add(fl);anim.push(t=>{fl.position.y=Math.sin(t*.3)*1.5;fl.rotation.y=Math.sin(t*.05)*.15});
 return{s,y:H(0,26)+9}}

/* ovládání a přechody */
let mode='space',th=.5,ph=1.1,rad=mobile?125:95,fly=null,planet=0,t=0,enter=0,px=0,py=0,pinch=0,moved=0;
const pts=new Map(),ray3=new T.Raycaster(),el=ren.domElement,zoom=f=>rad=Math.max(20,Math.min(200,rad*f));
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1)moved=0};
el.onpointermove=e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;const o=pts.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];pts.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
 if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d);pinch=d;moved=99}else{th-=dx*.005;ph=Math.max(.25,Math.min(1.5,ph-dy*.004))}};
el.onpointerup=el.onpointercancel=e=>{pts.delete(e.pointerId);pinch=0;if(e.type!=='pointerup'||moved>10||mode!=='space')return;
 ray3.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);
 const i=planets.findIndex((q,k)=>ray3.ray.distanceToPoint(q.g.position)<P[k].r*1.3);if(i>=0)go(i)};
el.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001))},{passive:false});
function go(i){if(mode!=='space')return;if(!open(i)){$('hint').textContent=`Nejdřív splň obě mise na planetě ${P[i-1].n}.`;return}
 planet=i;mode='fly';fly={k:0,from:cam.position.clone()};$('nav').hidden=$('reset').hidden=true;$('hint').textContent='Přílet k planetě '+P[i].n}
function fade(fn){const f=$('fade');f.style.background=`radial-gradient(circle,#d9c2ff,${P[planet].atm} 40%,#0b0624)`;f.style.opacity=1;setTimeout(()=>{fn();f.style.opacity=0},650)}
function land(){surf=surface(planet);scene=surf.s;mode='surface';enter=t;$('back').hidden=$('missions').hidden=false;missions()}
function missions(){const d=done[planet];$('hint').textContent=`${P[planet].n}: splněno ${d[0]+d[1]} ze 2 misí`;
 $('missions').innerHTML=d.map((v,k)=>`<div class="m"><h3>${G[planet*2+k][0]}</h3><p>${G[planet*2+k][1]}</p><button data-k="${k}">${v?'✓ Hrát znovu':'Hrát'}</button></div>`).join('')}
function complete(k){if(done[planet][k])return;done[planet][k]=1;save();missions();if(!done[planet].every(Boolean)){const l=$('done');l.textContent=['Jsi můj nejoblíbenější člověk ❤','S tebou je všechno hezčí ❤','Jsi moje hvězda ❤'][planet];l.classList.add('on');setTimeout(()=>l.classList.remove('on'),2600);return}
 const h=$('done');h.textContent=planet<2?`Planeta ${P[planet].n} dokončena. Odemčena planeta ${P[planet+1].n}!`:'Gratulace! Celá soustava je dokončena.';h.classList.add('on');setTimeout(()=>{h.classList.remove('on');if(done.flat().every(Boolean))finale()},3800);
 const b=points(600,()=>[0,0,0],.9,[...P[planet].cr,'#fff']),vel=[...Array(600)].map(()=>V(...onSphere(5+R()*14)())),start=t,p=b.geometry.attributes.position;
 b.position.set(0,surf.y,-4);surf.s.add(b);const f=()=>{const a=t-start;vel.forEach((v,j)=>p.setXYZ(j,v.x*a,v.y*a-2*a*a,v.z*a));p.needsUpdate=true;b.material.opacity=Math.max(0,1-a/3.5)};anim.push(f)}
$('missions').onclick=e=>{const k=e.target.dataset.k;if(k!==undefined)play(+k)};
