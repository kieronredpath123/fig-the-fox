// Reusable cast, props, rooms and camera helpers. Episodes get all of this as `kit`.
import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
// The glossy toy look (Kieron chose it 30 Dec; LOOK=1 gives the old flat look): shiny vinyl surfaces, big wet eyes with coloured irises, a pink rim light and richer colour
const NEW=new URLSearchParams(location.search).get('look')!='1';
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
const S=new T.Scene(),cam=new T.PerspectiveCamera(35,1080/1920,.1,60);
const hemi=new T.HemisphereLight(0xfff4e4,0x9a8d86,1.9);S.add(hemi);
const sun=new T.DirectionalLight(0xfff0d8,2.6);sun.position.set(-4,7,6);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
Object.assign(sun.shadow.camera,{left:-5,right:5,top:6,bottom:-3,far:25});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=4;S.add(sun,sun.target);
if(NEW){S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.22;R.toneMappingExposure=.98;const rim=new T.DirectionalLight(0xffb8dc,1.5);rim.position.set(5,4.5,-5);S.add(rim);const fill=new T.DirectionalLight(0x9fd0ff,.5);fill.position.set(-6,2,-3);S.add(fill)}
const mats={};const M=(c,r=.75)=>mats[c+'_'+r]??=NEW?new T.MeshPhysicalMaterial({color:c,roughness:Math.min(r,.5),clearcoat:.3,clearcoatRoughness:.35}):new T.MeshStandardMaterial({color:c,roughness:r});
const add=(p,g,m,x=0,y=0,z=0,sx=1,sy=sx,sz=sx)=>{const o=new T.Mesh(g,typeof m=='object'?m:M(m));o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const sph=new T.SphereGeometry(1,32,24),cyl=new T.CylinderGeometry(1,1,1,28);
const cap=(r,l)=>new T.CapsuleGeometry(r,l,6,16);
function rbox(w,h,d,r=.06){const s=new T.Shape(),a=w/2-r,b=h/2-r;s.moveTo(-a,-b-r);s.lineTo(a,-b-r);s.quadraticCurveTo(a+r,-b-r,a+r,-b);s.lineTo(a+r,b);s.quadraticCurveTo(a+r,b+r,a,b+r);s.lineTo(-a,b+r);s.quadraticCurveTo(-a-r,b+r,-a-r,b);s.lineTo(-a-r,-b);s.quadraticCurveTo(-a-r,-b-r,-a,-b-r);const g=new T.ExtrudeGeometry(s,{depth:Math.max(.01,d-r),bevelEnabled:true,bevelSize:r*.5,bevelThickness:r*.5,bevelSegments:3});g.translate(0,0,-(d-r)/2);return g}
const G=(p=S,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
function text(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.MeshStandardMaterial({map:t,roughness:.9})}
const F="'Inter'",cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>{x=cl(x);return x*x*(3-2*x)},pop=x=>{x=cl(x);return x==0?.001:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)},lerp=(a,b,t)=>a+(b-a)*t;

// ---------- Fig, the fox. Sits upright like a toy; navy beanie, white-tipped brush, black socks.
const FOX=0xe86f2f,FDK=0xb44f1c,SOCK=0x2b2226,WH=0xfbf1e2,NAVY=0x27324d;
function fox(){const g=G(),b=G(g),c={g,b};
 const bodyG=new T.LatheGeometry(new T.SplineCurve([[0,0],[.28,.01],[.42,.1],[.45,.26],[.4,.5],[.3,.74],[.2,.92],[0,.98]].map(p=>new T.Vector2(...p))).getPoints(40),40);
 add(b,bodyG,FOX);add(b,sph,WH,0,.46,.19,.23,.4,.24);add(b,sph,WH,0,.8,.17,.2,.15,.15);
 for(const s of[-1,1]){add(b,sph,FOX,s*.34,.2,.1,.2,.24,.3);add(b,sph,SOCK,s*.36,.07,.38,.125,.08,.18)}
 c.arm=[-1,1].map(s=>{const a=G(b,s*.27,.6,.26);add(a,cap(.09,.18),FOX,0,-.16,.04);add(a,cap(.088,.14),SOCK,0,-.36,.08);add(a,sph,SOCK,0,-.48,.1,.115,.09,.15);return a});
 // brush: fat in the middle, white tip
 c.tail=[];let p=G(b,.3,.14,-.3);p.rotation.z=-1.0;for(let i=0;i<30;i++){const q=i/29,r=.11+.13*Math.sin(Math.PI*Math.min(1,q*1.15))**.8*(q>.8?1-(q-.8)*2.2:1);add(p,sph,q>.72?WH:FOX,0,.06,0,r,.24,r);c.tail.push(p);p=G(p,0,.047,0)}
 const h=c.head=G(b,0,1.1,.06);
 add(h,sph,FOX,0,0,0,.45,.37,.39);
 for(const s of[-1,1]){add(h,sph,WH,s*.25,-.15,.13,.17,.13,.17);const tuft=add(h,new T.ConeGeometry(.09,.22,20),WH,s*.39,-.19,.1,1,1,.6);tuft.rotation.z=-s*1.8}
 // long snout: orange on top, white underneath, black nose on the end
 add(h,sph,FOX,0,-.07,.36,.145,.11,.27);add(h,sph,WH,0,-.125,.35,.14,.09,.25);add(h,sph,M(0x18141a,.25),0,-.045,.625,.062,.048,.042);
 c.mouth=add(h,sph,0x6b2430,0,-.205,.47,.07,.01,.05);
 for(const s of[-1,1]){const e=G(h,s*.29,.25,-.02);e.rotation.z=-s*.3;const cone=new T.ConeGeometry(.17,.44,24);add(e,cone,FOX,0,.14,0,1,1,.6);add(e,cone,0xf6dcc4,0,.11,.04,.62,.72,.5);add(e,new T.ConeGeometry(.075,.19,20),SOCK,0,.275,0,1,1,.62)}
 // beanie
 add(h,new T.SphereGeometry(1,32,16,0,7,0,Math.PI/2),NAVY,0,.26,-.03,.35,.33,.31);const brim=add(h,new T.TorusGeometry(.33,.055,12,40),0x3a4c78,0,.27,-.03,1,.9,1);brim.rotation.x=1.57;add(h,sph,0xf2c84b,0,.62,-.03,.085);
 c.eyes=[-1,1].map(s=>{const e=G(h,s*.175,.03,.285);e.scale.setScalar(1.16);const w=add(e,sph,0xfff3dc,0,0,0,.125);w.castShadow=false;
  const pu=G(e),wh=new T.MeshBasicMaterial({color:0xffffff});add(pu,sph,wh,-.034,.046,.1,.024).castShadow=false;add(pu,sph,wh,.03,-.036,.115,.012).castShadow=false;add(pu,sph,M(0xe89a1c,.3),0,0,.058,.098,.112,.07).castShadow=false;add(pu,sph,M(0x15161c,.25),0,0,.078,.06,.074,.055).castShadow=false;
  const lid=add(e,new T.SphereGeometry(.142,28,14,0,7,0,Math.PI/2),new T.MeshStandardMaterial({color:FDK,roughness:.8,side:T.DoubleSide}));
  const br=add(h,cap(.022,.12),0x5a2a12,s*.18,.2,.37);br.rotation.z=1.57;return{s,pu,lid,br}});
 // o: lid 0 wide to 1 shut, brow -1 worried to 1 cross, look [x,y], mouth 0..1, tilt/turn/nod the head, up lifts the brows, pup pupil size
 c.set=(t,o={})=>{const{lid=.3,brow=0,look=[0,0],mouth=0,tilt=0,turn=0,nod=0,tail=1}=o;
  const bl=o.noblink?0:Math.max(0,1-Math.abs(((t+1.1)%3.1)-.1)/.08);const L=lerp(lid*.74,1,bl);
  for(const e of c.eyes){e.pu.rotation.set(-look[1],look[0],0);e.pu.scale.set(o.pup??1,o.pup??1,1);e.lid.rotation.x=lerp(-.95,1.25,L);e.lid.rotation.z=e.s*brow*.25*(1-bl);e.br.rotation.z=1.57+e.s*brow*.5;e.br.position.y=.2-.04*lid+(o.up??0)*.03-.02*brow}
  c.mouth.scale.set(.07+mouth*.02,.012+mouth*.075,.05);c.mouth.position.y=-.205-mouth*.03;
  h.rotation.set(nod,turn,tilt);h.position.y=1.1+Math.sin(t*2.2)*.008;b.scale.set(1+Math.sin(t*2.2)*.006,1-Math.sin(t*2.2)*.006,1);
  c.tail.forEach((s,i)=>{if(i)s.rotation.z=.042+Math.sin(t*2.2-i*.15)*.025*tail});
  c.arm.forEach(a=>a.rotation.set(0,0,0))};
 c.at=(x,y,z,r=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,r,0);g.scale.setScalar(s)};
 return c}
// ---------- people
function person(o){const g=G(),p={g};const{skin,top,leg,hair}=o;
 for(const s of[-1,1]){add(g,cap(.17,.95),leg,s*.21,.68,0);add(g,sph,o.shoe,s*.22,.1,.1,.19,.12,.31)}
 add(g,sph,leg,0,1.3,0,.42,.26,.32);add(g,cap(.4,.62),top,0,1.9,0,1,1,.8);
 const h=p.head=G(g,0,2.95,0);add(h,cyl,skin,0,-.4,0,.13,.3,.13);add(h,sph,skin,0,.02,0,.44,.48,.43);
 for(const s of[-1,1]){add(h,sph,skin,s*.44,0,0,.08,.11,.07)}
 add(h,sph,skin,0,-.03,.44,.075,.09,.09);
 p.eyes=[-1,1].map(s=>{const e=G(h,s*.16,.07,.375);add(e,sph,0xffffff,0,0,0,.085,.1,.06).castShadow=false;const u=G(e);add(u,sph,M(0x22181a,.3),0,0,.04,.045,.055,.035).castShadow=false;const b=add(h,cap(.022,.13),hair,s*.17,.23,.4);b.rotation.z=1.57;return{s,u,b}});
 p.mouth=add(h,sph,0x7c2f33,0,-.23,.385,.09,.014,.03);
 if(o.bun){const c=add(h,new T.SphereGeometry(1,32,20,0,7,0,1.75),hair,0,.05,-.05,.49,.5,.47);c.rotation.x=-.45;add(h,sph,hair,0,.56,-.2,.2)}
 else{const c=add(h,new T.SphereGeometry(1,32,20,0,7,0,1.6),hair,0,.09,-.04,.48,.47,.47);c.rotation.x=-.35;for(let i=0;i<6;i++)add(h,sph,hair,-.3+i*.12,.43+.03*Math.sin(i*2),.2,.13,.11,.15);
  if(!o.plain){add(h,sph,hair,-.07,-.155,.43,.1,.035,.04).rotation.z=.2;add(h,sph,hair,.07,-.155,.43,.1,.035,.04).rotation.z=-.2;
  for(const s of[-1,1])add(h,new T.TorusGeometry(.125,.014,8,28),0x2a2a33,s*.165,.07,.44);add(h,cap(.012,.05),0x2a2a33,0,.08,.46).rotation.z=1.57}}
 p.arm=[-1,1].map(s=>{const a=G(g,s*.44,2.22,0);add(a,cap(.13,.42),o.sleeve??top,0,-.25,0);const f=G(a,0,-.55,0);add(f,cap(.1,.36),o.fore??skin,0,-.22,0);add(f,sph,o.hand??skin,0,-.52,0,.13,.15,.11);return{a,f,s}});
 p.set=(t,o={})=>{const{look=[0,0],brow=0,mouth=0,smile=0,turn=0,nod=0,tilt=0,l=[0,.12,.2],r=[0,.12,.2]}=o;h.rotation.set(nod,turn,tilt);
  const bl=((t+2)%2.7)<.1?.1:1;for(const e of p.eyes){e.u.position.set(look[0]*.05,look[1]*.05,0);e.u.parent.scale.y=bl;e.b.rotation.z=1.57+e.s*brow*.4;e.b.position.y=.23+(o.up??0)*.06}
  p.mouth.scale.set(.09+smile*.05,.014+mouth*.07,.03);
  [l,r].forEach((v,i)=>{const q=p.arm[i];q.a.rotation.set(v[0],0,q.s*v[1]);q.f.rotation.set(-v[2],0,0)})};
 p.at=(x,y,z,r=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,r,0);g.scale.setScalar(s)};
 // lie on the back, feet at x, head towards +x, face up; y is the surface he lies on
 p.lie=(x,y,z)=>{g.visible=true;g.scale.setScalar(1);g.position.set(x,y+.3,z);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(1,0,0),new T.Vector3(0,1,0)))};p.shut=()=>{for(const e of p.eyes)e.u.parent.scale.y=.07};return p}
const Fg=fox();
// ---------- props
const mk=f=>{const g=G();f(g);return g};
// one sausage, lying along x; its middle is .07*scale above what it lies on
const sausage=mk(g=>{add(g,cap(.07,.34),0xb5603a,0,.07,0).rotation.z=1.57;for(const s of[-1,1])add(g,sph,0x8f4526,s*.25,.07,0,.03)});
// kettle barbecue on three legs: grill top at y=1.52. bbq.sausages[i].visible hides one; bbq.glow is the coals
const bbq=mk(g=>{const blk=M(0x23252c,.3),st=M(0xc4ccd4,.25);for(let i=0;i<3;i++){const a=i*2.094+.5,l=add(g,cap(.035,1.15),st,Math.cos(a)*.42,.6,Math.sin(a)*.42);l.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3)}
 const bowl=add(g,new T.SphereGeometry(1,40,20,0,7,Math.PI/2,Math.PI/2),blk,0,1.5,0,.72,.5,.72);bowl.material.side=T.DoubleSide;add(g,new T.TorusGeometry(.72,.035,10,48),st,0,1.5,0).rotation.x=1.57;
 g.glow=new T.MeshStandardMaterial({color:0x3a1a10,emissive:0xff5a1e,emissiveIntensity:.9});add(g,cyl,g.glow,0,1.4,0,.62,.04,.62).castShadow=false;
 add(g,cyl,st,0,1.5,0,.7,.02,.7);for(let i=-5;i<6;i++)add(g,cap(.012,1.3*Math.sqrt(1-(i*.12/.7)**2)),M(0x4a4e58,.3),i*.12,1.52,0).rotation.x=1.57;
 g.sausages=[];for(let i=0;i<6;i++){const s=G(g,-.25+(i%2)*.5,1.535,-.3+Math.floor(i/2)*.3);s.rotation.y=(i%2?.12:-.1);const m=sausage.children.map(c=>c.clone());m.forEach(c=>s.add(c));s.scale.setScalar(.72);g.sausages.push(s)}
 g.smoke=[];const sm=new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.22,roughness:1});for(let i=0;i<6;i++){const q=add(g,sph,sm,0,0,0,.2);q.castShadow=q.receiveShadow=false;g.smoke.push(q)}});
// a chicken drumstick lying along x on the ground (put it at y=.78 in front of Fig's snout to be carried)
const drum=mk(g=>{add(g,cap(.03,.3),0xfbf1e2,.16,.11,0).rotation.z=1.57;for(const z of[-.035,.035])add(g,sph,0xfbf1e2,.34,.11,z,.045);add(g,sph,0xb5713a,-.1,.11,0,.17,.11,.12)});
// wheelie bin: bin.lid.rotation.x 0 shut to -1.9 thrown open (hinged along the back edge, swings up and back)
const bin=mk(g=>{const c=0x3f7f4c;add(g,rbox(1.1,1.9,1.1,.08),c,0,1.1,0);for(const s of[-1,1])add(g,cyl,M(0x23252c,.4),s*.56,.2,-.4,.2,.12,.2).rotation.z=1.57;add(g,rbox(1.0,.1,.12,.03),0x346a40,0,2.0,-.62);
 g.bags=G(g);for(const[x,z,r]of[[-.25,-.2,.32],[.22,-.15,.3],[0,.25,.3],[-.3,.3,.22],[.3,.3,.24]])add(g.bags,sph,M(0x2a2c33,.35),x,2.04,z,r,.13,r);
 const l=g.lid=G(g,0,2.06,-.55);add(l,rbox(1.2,.1,1.2,.04),0x346a40,0,.03,.58);add(l,rbox(.5,.06,.1,.02),0x2c5936,0,.03,1.2);
 // the hasp fitted after episode 1 (bin.hasp(1) shows it): a staple on the front of the body and a plate on the lid that drops over it. The padlock goes through the staple at (0,1.836,.668).
 const stl=M(0xc9d0d8,.2),stp=add(g,new T.TorusGeometry(.06,.014,8,24),stl,0,1.85,.63);stp.rotation.y=1.57;const pl=add(l,rbox(.13,.3,.02,.008),stl,0,-.11,1.19);g.hasp=v=>{stp.visible=pl.visible=!!v};g.hasp(0);
 add(g,new T.PlaneGeometry(.6,.5),text(300,250,(x,w,h)=>{x.fillStyle='#3f7f4c';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`900 150px ${F}`;x.textAlign='center';x.fillText('10',w/2,180)}),0,1.25,.56).castShadow=false});
// padlock: its origin is the top of the shackle, the point it hangs from. padlock.open(1) swings the shackle open. Lying down: rotation.x=-1.57, y=.035
const padlock=mk(g=>{const st=M(0xc9d0d8,.2),sh=g.sh=G(g,-.06,-.06,0);add(sh,new T.TorusGeometry(.06,.016,10,24,Math.PI),st,.06,0,0);for(const x of[0,.12])add(sh,cap(.016,.06),st,x,-.03,0);
 add(g,rbox(.2,.16,.07,.02),M(0xe2a93b,.25),0,-.2,0);add(g,sph,0x3a2a12,0,-.2,.036,.02,.03,.01)});
padlock.open=v=>{padlock.sh.rotation.y=-v*2.2;padlock.sh.position.y=-.06+v*.035};
// a tied rubbish bag standing on its base; the knot is at y=.72
const bag=mk(g=>{const m=M(0x2a2c33,.35);add(g,sph,m,0,.3,0,.3,.3,.28);add(g,sph,m,0,.6,0,.1,.12,.1);add(g,sph,m,0,.7,0,.07,.04,.07)});
// four sausages in a string. links.pose(0) = lying in a line along x; links.pose(1) = hung over something at the origin, two each side
const links=mk(g=>{g.s=[];for(let i=0;i<4;i++){const q=G(g);sausage.children.forEach(c=>q.add(c.clone()));g.s.push(q)}});
links.pose=d=>links.s.forEach((q,i)=>{const s=i<2?-1:1,k=i==0||i==3?1:0;if(d){q.position.set(s*.1+.07,-.3-k*.5,0);q.rotation.set(0,0,1.57)}else{q.position.set(s*(.25+k*.5),0,i%2?.04:-.04);q.rotation.set(0,i%2?.16:-.16,0)}});
// pop-up lawn sprinkler: y=0 is fully up, y=-.34 is down in the grass
const sprinkler=mk(g=>{add(g,cyl,M(0x23252c,.4),0,.12,0,.06,.24,.06);add(g,cyl,M(0xe2a93b,.25),0,.27,0,.08,.06,.08);add(g,cyl,M(0x23252c,.4),0,.31,0,.03,.03,.03);const nz=add(g,cyl,M(0xe2a93b,.25),0,.28,.09,.025,.1,.025);nz.rotation.x=1.2});
// the sprinkler's water: water.jet(t,[from],[to],h) draws an arc of drops flying from one point to another, h = how high the arc goes. Its nozzle points along +z: turn it with rotation.y
const water=mk(g=>{const m=new T.MeshStandardMaterial({color:0xcfeaff,emissive:0x7fc4ff,emissiveIntensity:.6,transparent:true,opacity:.85,roughness:.2});g.d=[];for(let i=0;i<80;i++){const q=add(g,sph,m,0,0,0,.035);q.castShadow=q.receiveShadow=false;g.d.push(q)}});
water.jet=(t,a,b,h=.9)=>{water.visible=true;water.position.set(0,0,0);water.rotation.set(0,0,0);water.scale.setScalar(1);water.d.forEach((q,i)=>{const r1=Math.sin(i*12.9898)*43758.5453%1,r2=Math.sin(i*78.233)*12345.678%1,p=((i/80+t*1.4)%1+1)%1,sp=.04+.2*p;
 q.position.set(a[0]+(b[0]-a[0])*p+r1*sp,a[1]+(b[1]-a[1])*p+h*4*p*(1-p)+r2*sp,a[2]+(b[2]-a[2])*p+r1*r2*sp*2);q.scale.setScalar(.03+.02*Math.abs(r1))})};
// a plate with a slice of toast on it (plate.toast), and a loose slice of toast; both lie flat on what they are put on
const slice=g=>{add(g,rbox(.24,.04,.22,.015),0xd9a35c,0,.03,0);add(g,rbox(.18,.01,.16,.004),0xf3d28a,0,.052,0)};
const plate=mk(g=>{add(g,cyl,M(0xf4f4f0,.25),0,.012,0,.23,.024,.23);g.toast=G(g,0,.02,0);slice(g.toast)});const toast=mk(slice);
// a robin: stands on its feet at the origin, looking along +z
const robin=mk(g=>{const br=0x7a5a3c;add(g,sph,br,0,.19,0,.12,.11,.13);add(g,sph,0xe8552e,0,.19,.06,.095,.09,.09);add(g,sph,br,0,.31,.05,.08);add(g,sph,0xe8552e,0,.29,.09,.06,.05,.05);const bk=add(g,new T.ConeGeometry(.02,.06,8),0x2a2320,0,.31,.15);bk.rotation.x=1.57;
 for(const s of[-1,1]){add(g,sph,M(0x111111,.2),s*.04,.33,.11,.014).castShadow=false;add(g,cyl,0x2a2320,s*.035,.045,0,.008,.09,.008)}const tl=add(g,rbox(.07,.015,.14,.006),br,0,.2,-.16);tl.rotation.x=.5});
// the man in slippers: hooded dressing gown, pyjamas. The hood covers his whole head and shots only see his back: he is nobody in particular.
const Man=person({skin:0xe0b090,top:0x7a2338,leg:0x9db7d9,hair:0x6a6a70,shoe:0xb08a5a,sleeve:0x7a2338,fore:0x7a2338,plain:1});
add(Man.g,cyl,0x7a2338,0,1.3,0,.45,.95,.37);add(Man.head,sph,0x7a2338,0,.04,-.02,.53,.57,.53);add(Man.g,cyl,0x4f1524,0,1.62,0,.46,.1,.38);
// a white folding garden chair, facing +z; its seat is at y=.78
const chair=()=>mk(g=>{const w=M(0xf1efe9,.3);add(g,rbox(.74,.06,.7,.02),w,0,.78,0);add(g,rbox(.74,.7,.06,.02),w,0,1.3,-.33);for(const x of[-.32,.32])for(const z of[-.3,.3])add(g,cyl,w,x,.39,z,.03,.78,.03);for(const x of[-.32,.32])add(g,cyl,w,x,1.1,-.33,.03,.5,.03)});
const chairs=[chair(),chair(),chair()];
// three loose sausages (taken off the barbecue): each lies along x like `sausage`
const loose=[0,1,2].map(()=>mk(g=>sausage.children.forEach(c=>g.add(c.clone()))));
// party bunting hung along the top of the fence: put(bunting,0,0,0) in the garden
const bunting=mk(g=>{add(g,rbox(19,.025,.025,.01),0xf4f4f0,0,3.0,-2.6);const tri=new T.ConeGeometry(.16,.34,3);for(let i=0;i<40;i++){const f=add(g,tri,[0xe8552e,0xf7d038,0x4aa3df,0xf4f4f0][i%4],-9.2+i*.47,2.8,-2.6,1,1,.12);f.rotation.z=Math.PI}});
// the tennis ball launcher that arrives at the end of episode 5: a box on wheels with a tube, pointing along +z; launcher.ball is the ball in its mouth
const launcher=mk(g=>{const c=0x2f6fb0;add(g,rbox(.8,.6,1.0,.06),c,0,.5,0);for(const x of[-.42,.42])for(const z of[-.3,.3])add(g,cyl,M(0x23252c,.4),x,.18,z,.18,.1,.18).rotation.z=1.57;const tb=add(g,cyl,M(0x23252c,.4),0,.95,.35,.16,.8,.16);tb.rotation.x=1.1;g.ball=add(g,sph,0xd8f03a,0,1.13,.72,.13);add(g,sph,M(0xe8552e,.3),.25,.82,-.2,.05)});
// ---------- added for episodes 6 and 7
// twelve tennis balls: a ball lying on the grass has y=.13
const balls=[...Array(12)].map(()=>mk(g=>add(g,sph,0xd8f03a,0,0,0,.13)));
// the kennel that arrives at the end of episode 6: doorway faces +z. kennel.eyes = two eyes in the dark inside
const kennel=mk(g=>{const w=0x9a5a3a;add(g,rbox(2.0,1.5,2.0,.05),w,0,.75,0);for(const s of[-1,1]){const r=add(g,rbox(1.45,.12,2.3,.03),0x4a4f63,s*.55,1.85,0);r.rotation.z=-s*.7}
 const gb=add(g,new T.ConeGeometry(1.42,.95,4),w,0,1.95,0,1,1,.7);gb.rotation.y=.785;
 const dk=new T.MeshBasicMaterial({color:0x0c0c12});add(g,rbox(1.1,1.15,.06,.02),dk,0,.58,1.0).castShadow=false;add(g,cyl,dk,0,1.12,1.0,.55,.06,.55).rotation.x=1.57;
 g.eyes=G(g,0,.75,1.04);const em=new T.MeshBasicMaterial({color:0xfff2b0});for(const x of[-.2,.2]){add(g.eyes,sph,em,x,0,0,.085).castShadow=false;add(g.eyes,sph,dk,x,0,.06,.04).castShadow=false}});
// a steel dog bowl, rim at y=.2; bowl.food is the dinner in it (scale its y down as it is eaten)
const bowl=mk(g=>{const st=M(0xc4ccd4,.2);add(g,cyl,st,0,.1,0,.42,.2,.42);add(g,cyl,M(0x8d939b,.3),0,.2,0,.36,.02,.36);g.food=G(g,0,.2,0);add(g.food,sph,0x7a4a2c,0,0,0,.33,.16,.33)});
// the guard dog: a very large, soft, cream dog with a red collar. Stands at the origin looking along +z, about as tall as the bin.
// Dog.set(t,{lie, sleep, wag, tongue, nod, turn}): lie 1 = lying down on his front, sleep 1 = eyes shut
const Dog=(()=>{const g=G(),b=G(g),FUR=0xe2c79c,PATCH=0x9a6a44,c={g,b};
 add(b,cap(.58,1.0),FUR,0,1.2,0).rotation.x=1.57;add(b,sph,0xfbf1e2,0,1.02,.55,.42,.4,.4);add(b,sph,PATCH,.25,1.55,-.3,.4,.25,.45);
 c.legs=[];for(const x of[-.4,.4])for(const z of[-.6,.6]){const l=G(b,x,0,z);add(l,cap(.17,.55),FUR,0,.5,0);add(l,sph,0xfbf1e2,0,.1,.08,.21,.12,.27);c.legs.push(l)}
 c.paws=[-.42,.42].map(x=>add(b,sph,0xfbf1e2,x,.72,1.05,.2,.12,.32));
 c.tail=G(b,0,1.55,-1.02);add(c.tail,cap(.09,.34),FUR,0,.2,-.06).rotation.x=-.4;
 const h=c.head=G(b,0,1.72,.98);add(h,sph,FUR,0,0,0,.56,.5,.5);add(h,sph,0xfbf1e2,0,-.16,.4,.34,.26,.3);for(const s of[-1,1])add(h,sph,0xfbf1e2,s*.2,-.27,.36,.2,.2,.22);
 add(h,sph,M(0x18141a,.25),0,-.03,.68,.11,.08,.07);c.tongue=add(h,sph,0xf08a9a,0,-.42,.5,.1,.16,.06);
 for(const s of[-1,1]){const e=add(h,sph,PATCH,s*.5,.08,-.02,.13,.34,.24);e.rotation.z=s*.25}
 c.eyes=[-1,1].map(s=>{const e=G(h,s*.22,.12,.42);add(e,sph,0xfff3dc,0,0,0,.1).castShadow=false;add(e,sph,M(0x2a1a12,.25),0,-.01,.06,.065).castShadow=false;add(e,sph,new T.MeshBasicMaterial({color:0xffffff}),-.03,.03,.11,.02).castShadow=false;
  const lid=add(h,sph,FUR,s*.22,.13,.43,.115,.11,.1);const br=add(h,cap(.02,.1),PATCH,s*.22,.27,.45);br.rotation.z=1.57+s*.25;return{lid}});
 const col=add(b,new T.TorusGeometry(.5,.07,10,30),0xc8332e,0,1.5,.62);col.rotation.x=.5;add(b,sph,M(0xf2c84b,.2),0,1.06,.93,.08,.09,.03);
 c.set=(t,o={})=>{const{lie=0,sleep=0,wag=0,tongue=0,nod=0,turn=0,tilt=0}=o;b.position.y=-.62*lie;c.legs.forEach(l=>l.visible=lie<.5);c.paws.forEach(q=>{q.visible=lie>=.5;q.position.y=.72});
  h.rotation.set(nod+(sleep?.3:0),turn,tilt);h.position.set(0,1.72-(sleep?.12:0)+Math.sin(t*1.6)*.012,.98);b.scale.set(1+Math.sin(t*1.6)*.012,1+Math.sin(t*1.6)*.012,1);
  c.eyes.forEach(e=>e.lid.visible=!!sleep);c.tongue.visible=!!tongue;c.tail.rotation.z=wag*.9*Math.sin(t*18);c.tail.rotation.x=wag?.3:-.5};
 c.at=(x,y,z,r=0,s=1)=>{g.visible=true;g.position.set(x,y,z);g.rotation.set(0,r,0);g.scale.setScalar(s)};return c})();
// the back of the house, across the lawn from the fence: put(backwall,0,0,6.5,3.14) so its face looks at the garden. A black door with a small flap in it
// (backwall.flap.rotation.x swings it, hinged at its top edge), a step, two windows (lit at night by the shot: backwall.win.color)
const backwall=mk(g=>{add(g,rbox(22,13,.4,.02),0x4a4340,0,6.5,-.2);for(let i=0;i<9;i++)add(g,rbox(22,.03,.02,.01),0x3d3734,0,.7+i*.75,.01).castShadow=false;
 add(g,rbox(1.9,3.3,.12,.03),0xf5efe4,0,1.65,.02);add(g,rbox(1.5,3.0,.1,.03),M(0x15161c,.2),0,1.55,.08);add(g,sph,M(0xe8b23a,.2),.55,1.6,.16,.06);add(g,rbox(2.6,.16,.9,.03),0xb9b4ab,0,.08,.45);
 add(g,rbox(.62,.62,.03,.02),0x8d939b,0,.5,.13);g.flap=G(g,0,.76,.15);add(g.flap,rbox(.5,.5,.03,.02),M(0x2c2e36,.3),0,-.26,0);
 g.win=new T.MeshBasicMaterial({color:0xbfe3f5});for(const x of[-3.2,3.2]){add(g,rbox(1.9,2.3,.1,.03),0xf5efe4,x,2.6,.03);add(g,new T.PlaneGeometry(1.6,2.0),g.win,x,2.6,.09).castShadow=false}});
// ---------- sets
// The back garden of number 14: fence along the back, the shed Fig lives under on the left, house backs and sky beyond.
// garden.night(1) switches the sky, moon and windows; garden.lamp is the security light on the shed (lamp.on(1))
const garden=mk(g=>{g.sky=new T.MeshBasicMaterial({color:0x9fd8f5});add(g,new T.PlaneGeometry(60,40),g.sky,0,10,-12).castShadow=false;
 const lawn=add(g,rbox(22,.1,16,.01),0x58a84a,0,-.05,0);lawn.castShadow=false;for(let i=0;i<9;i++){const s=add(g,rbox(1.2,.012,16,.004),0x66b855,-9.6+i*2.4,.004,0);s.castShadow=false}
 for(let i=-11;i<12;i++){add(g,rbox(.86,3.1,.08,.03),i%2?0xa06d42:0x94623a,i*.9,1.55,-2.7)}
 for(const y of[.6,2.5])add(g,rbox(21,.14,.08,.02),0x7d5230,0,y,-2.62);
 // houses over the fence
 g.lit=new T.MeshBasicMaterial({color:0x33405e});g.dark=new T.MeshBasicMaterial({color:0x33405e});
 for(let i=0;i<3;i++){const x=-6.2+i*6.2,hs=G(g,x,0,-7.5);add(hs,rbox(5.6,8.4,2,.02),i%2?0x5a4d44:0x51463f,0,4.2,0);const rf=add(hs,new T.ConeGeometry(4.3,2.4,4),0x4a4f63,0,9.55,0,1,1,.5);rf.rotation.y=.785;add(hs,rbox(.6,1.5,.6,.03),0x8f4f3a,1.5,10.1,0);
  for(const[wx,wy,k]of[[-1.4,6.3,0],[1.4,6.3,1],[-1.4,3.9,1],[1.4,3.9,0]]){add(hs,rbox(1.5,1.5,.1,.03),0xf5efe4,wx,wy,1.0);add(hs,new T.PlaneGeometry(1.25,1.25),(i+k)%2?g.lit:g.dark,wx,wy,1.07).castShadow=false}}
 g.moon=add(g,sph,new T.MeshBasicMaterial({color:0xfff6d8}),2.3,11.6,-11,.75);g.moon.castShadow=false;
 g.stars=G(g);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;const stm=new T.MeshBasicMaterial({color:0xffffff});for(let i=0;i<40;i++)add(g.stars,sph,stm,-9+r()*18,9+r()*8,-11.5,.035+r()*.03).castShadow=false;
 // shed, with the gap under it where Fig lives
 const sh=G(g,-3.3,0,-1.5);for(const x of[-1.05,1.05])add(sh,rbox(.22,.34,1.7,.03),0x6f6a66,x,.17,0);add(sh,rbox(2.2,.3,.05,.01),0x15151b,0,.17,-.2);
 add(sh,rbox(2.5,2.5,1.8,.04),0x5f8394,0,1.6,0);for(let i=0;i<5;i++)add(sh,rbox(2.52,.03,.02,.01),0x4f7080,0,.75+i*.45,.91);const roof=add(sh,rbox(2.9,.16,2.2,.04),0x3b4256,0,2.95,0);roof.rotation.z=.1;
 add(sh,rbox(1.0,1.9,.06,.03),0x4f7080,.45,1.4,.91);add(sh,sph,M(0xe8b23a,.3),.1,1.4,.97,.06);add(sh,rbox(.6,.6,.05,.02),0xcfe6f2,-.7,1.9,.91);
 const lp=g.lamp=G(sh,.95,2.6,.95);add(lp,rbox(.34,.22,.2,.04),0x23252c,0,0,0);g.bulb=new T.MeshStandardMaterial({color:0xdfe6ee,emissive:0xffffff,emissiveIntensity:0});add(lp,rbox(.28,.16,.04,.01),g.bulb,0,-.01,.11).castShadow=false;
 // flower bed on the right
 const bd=G(g,3.5,0,-1.9);add(bd,rbox(3.2,.24,1.1,.08),0x6b4a33,0,.1,0);for(let i=0;i<7;i++){add(bd,sph,i%2?0x3f8f4c:0x57a35f,-1.3+i*.43,.5+.12*(i%3),.05*(i%2),.36,.4,.34);add(bd,sph,[0xf28ab0,0xf7d038,0xffffff][i%3],-1.2+i*.4,.86+.1*(i%3),.3,.08)}});
garden.night=n=>{garden.sky.color.set(n?0x1a2146:0x9fd8f5);garden.moon.visible=garden.stars.visible=!!n;garden.lit.color.set(n?0xffd98a:0xbfe3f5);garden.dark.color.set(n?0x2a3352:0xa9cfe6)};
// the security light: a real light, off unless a shot turns it on
const flood=new T.SpotLight(0xf4f8ff,0,14,.75,.5,1);flood.position.set(-2.35,2.6,-.5);flood.castShadow=false;S.add(flood,flood.target);
garden.lamp.on=v=>{garden.bulb.emissiveIntensity=v*3;flood.intensity=v*60};
// the officer on the door: dark uniform and a tall helmet. Never moves.
const Cop=person({skin:0xd9a07e,top:0x1c2233,leg:0x1c2233,hair:0x3a2a22,shoe:0x111111,sleeve:0x1c2233,fore:0x1c2233,plain:1});
{const h=Cop.head,nv=M(0x161b2b,.35);add(h,new T.SphereGeometry(1,32,16,0,7,0,Math.PI/2),nv,0,.2,-.02,.5,.62,.48);const br=add(h,new T.TorusGeometry(.5,.045,10,40),nv,0,.2,-.02,1,.96,1);br.rotation.x=1.57;add(h,sph,M(0xd8dde4,.25),0,.5,.4,.09,.11,.04);add(h,sph,M(0xd8dde4,.25),0,.83,-.02,.05,.06,.05);
 for(let i=0;i<4;i++)add(Cop.g,sph,M(0xd8dde4,.25),0,2.25-i*.22,.34,.035);add(Cop.g,rbox(.9,.1,.7,.03),0x0f1117,0,1.5,0)}
// the front of Number 10: door10.lantern glows at night (the player does it)
const door10=mk(g=>{const bricks=text(1400,900,(x,w,h)=>{x.fillStyle='#2b2728';x.fillRect(0,0,w,h);for(let r=0;r<36;r++)for(let c=-1;c<24;c++){x.fillStyle=['#383233','#322d2e','#3d3637','#2f2a2b'][(r*7+c*3)%4];x.fillRect(c*60+(r%2)*30+2,r*25+2,56,21)}});
 add(g,new T.PlaneGeometry(14,9),bricks,0,4.5,-2.6).castShadow=false;const pv=add(g,rbox(14,.1,10,.01),0x8d9096,0,-.05,1);pv.castShadow=false;for(let i=-3;i<4;i++){const l=add(g,rbox(.03,.012,10,.004),0x74777d,i*2,.004,1);l.castShadow=false}
 add(g,rbox(3.4,.22,1.3,.04),0xe9e6df,0,.11,-1.95);
 // white surround, black door with six panels
 add(g,rbox(3.0,5.6,.16,.04),0xf2efe8,0,2.8,-2.55);const dr=M(0x111216,.2);add(g,rbox(2.1,4.1,.14,.03),dr,0,2.25,-2.45);for(const[x,y,hh]of[[-.48,3.55,.9],[.48,3.55,.9],[-.48,2.3,1.1],[.48,2.3,1.1],[-.48,.95,.9],[.48,.95,.9]])add(g,rbox(.72,hh,.04,.02),M(0x1a1c22,.2),x,y,-2.37);
 add(g,new T.PlaneGeometry(.5,.42),(()=>{const m=text(250,210,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#fff';x.font=`900 190px ${F}`;x.textAlign='center';x.fillText('10',w/2,172)});m.transparent=true;return m})(),0,3.0,-2.34).castShadow=false;
 const brass=M(0xe8b23a,.25);add(g,sph,brass,0,2.55,-2.33,.11,.12,.06);add(g,new T.TorusGeometry(.1,.022,8,24),brass,0,2.43,-2.3);add(g,rbox(.6,.12,.03,.01),brass,0,1.65,-2.34);add(g,sph,brass,.82,2.2,-2.33,.07);
 // fanlight
 const fan=add(g,new T.CircleGeometry(1.05,40,0,Math.PI),new T.MeshBasicMaterial({color:0xfff3d0}),0,4.4,-2.44);fan.castShadow=false;g.fan=fan.material;for(let i=1;i<6;i++){const b=add(g,rbox(.035,1.05,.03,.01),0xf2efe8,0,4.4,-2.42);b.geometry=b.geometry.clone();b.geometry.translate(0,.52,0);b.rotation.z=-1.57+i*.523}add(g,new T.TorusGeometry(1.05,.06,8,40,Math.PI),0xf2efe8,0,4.4,-2.42);
 // iron arch and lantern over the step, railings either side
 const ir=M(0x0c0d10,.3);for(const s of[-1,1]){add(g,cap(.045,3.9),ir,s*1.75,2.0,-1.4);for(let i=0;i<9;i++){const x=s*(2.1+i*.5);add(g,cap(.035,1.7),ir,x,.9,-1.4);add(g,new T.ConeGeometry(.07,.2,8),ir,x,1.9,-1.4)}add(g,rbox(4.4,.07,.07,.02),ir,s*4.1,1.6,-1.4);add(g,rbox(4.4,.07,.07,.02),ir,s*4.1,.25,-1.4)}
 const arch=add(g,new T.TorusGeometry(1.75,.045,8,40,Math.PI),ir,0,3.95,-1.4);const ln=G(g,0,5.1,-1.4);add(ln,cap(.02,.3),ir,0,.42,0);add(ln,rbox(.36,.5,.36,.03),ir,0,0,0);g.lantern=new T.MeshStandardMaterial({color:0xfff3d0,emissive:0xffd98a,emissiveIntensity:.2});add(ln,rbox(.3,.4,.38,.02),g.lantern,0,0,0).castShadow=false;add(ln,new T.ConeGeometry(.3,.2,4),ir,0,.34,0).rotation.y=.785;
 // sash windows either side
 g.win=new T.MeshBasicMaterial({color:0xbfe3f5});for(const s of[-1,1]){add(g,rbox(1.9,3.2,.1,.03),0xf2efe8,s*3.9,3.6,-2.55);add(g,new T.PlaneGeometry(1.65,2.95),g.win,s*3.9,3.6,-2.49).castShadow=false;add(g,rbox(1.65,.07,.04,.01),0xf2efe8,s*3.9,3.6,-2.47);add(g,rbox(.06,2.95,.04,.01),0xf2efe8,s*3.9,3.6,-2.47)}});
door10.night=n=>{door10.lantern.emissiveIntensity=n?2.2:.2;door10.win.color.set(n?0xffd98a:0xbfe3f5);door10.fan.color.set(n?0xffe2a0:0xdfeef5)};
const lamp10=new T.PointLight(0xffd9a0,0,12,1.2);lamp10.position.set(0,4.6,-1.0);S.add(lamp10);
const all=[Fg.g,Cop.g,Man.g,drum,sausage,links,padlock,bag,sprinkler,water,plate,toast,robin,...chairs,...loose,bunting,launcher,bbq,bin,garden,door10,...balls,kennel,bowl,Dog.g,backwall];
const put=(o,x,y,z,r=0,s=1)=>{o.visible=true;if(o.k)o.k.rotation.x=0;o.rotation.order='XYZ';o.position.set(x,y,z);o.rotation.set(0,r,0);o.scale.setScalar(s)};
export const view={wide:0};const look=(p,q,f=35)=>{cam.fov=f+view.wide;cam.position.set(...p);cam.lookAt(...q);cam.updateProjectionMatrix();sun.target.position.set(q[0],q[1]*.5,0)};
const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
const dolly=(p,p1,q,q1,u,f)=>look(mix(p,p1,ez(u)),mix(q,q1,ez(u)),f);
const line=(x,a,b,c)=>{x.font=`800 ${c??60}px ${F}`;x.fillText(a,60,b)};
export const kit={NEW,balls,kennel,bowl,Dog,backwall,drum,Man,padlock,bag,links,sprinkler,water,plate,toast,robin,chairs,loose,bunting,launcher,Cop,door10,lamp10,Fg,fox,person,sausage,bbq,bin,garden,flood,sun,hemi,talk:()=>0,T,S,M,G,add,sph,cyl,cap,rbox,text,mk,all,F,cl,ez,pop,lerp,mix,put,look,dolly,line};
export {R,S,cam,hemi,sun};
