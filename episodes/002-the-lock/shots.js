// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode, n = 1 for a second line on the same shot.
export const night=['hook','lockcu','worth','teeth','sore','ask','think','ram','dazed','door','man','key','bagin','watch','left','lid','grab','prize','home','hiss'];
export const wide={};
export default k=>{const {Fg,Man,garden,bin,padlock,bag,links,sprinkler,flood,put,look,dolly,cl,ez,pop,lerp,talk,T}=k;
const say=()=>.95*talk('fig');
// the garden at night, as in episode 1: the bin against the fence on the right (its open lid rests on the fence), now with a hasp on it
const OPEN=-1.87,BX=1.7,BZ=-1.75;
// where the padlock hangs on the hasp, and where it lies on the grass after the man drops it
const HANG=[BX,1.836,BZ+.668],LAY=[1.5,.035,-.72];
const hang=()=>{put(padlock,...HANG);padlock.open(0)};
const lay=()=>{put(padlock,...LAY);padlock.rotation.set(-1.57,0,.5);padlock.open(1)};
const yard=(lid=0,lock=1)=>{garden.visible=true;put(bin,BX,0,BZ);bin.hasp(1);bin.lid.rotation.x=lid;flood.target.position.set(1.2,.6,-.6);lock?hang():lay()};
// the man stands at the bin with his back to us. reach(i,[x,y,z]) bends arm i so its hand is at that point (same x as the shoulder, roughly)
const MX=2.14,MZ=-.55,v3=new T.Vector3();
const reach=(i,p,inw=.12)=>{const py=p[1]-2.22,pz=-(p[2]-MZ),d=Math.min(1.06,Math.hypot(py,pz)),a=.55,b=.52,phi=Math.atan2(pz,-py),al=Math.acos(cl((a*a+d*d-b*b)/(2*a*d),-1,1)),inn=Math.acos(cl((a*a+b*b-d*d)/(2*a*b),-1,1));return[-(phi-al),inw,Math.PI-inn]};
const REST=[0,.12,.2];
const hand=i=>{Man.g.updateMatrixWorld(true);return Man.arm[i].f.children[1].getWorldPosition(v3)};
const man=(g,l,r)=>{Man.at(MX,0,MZ,Math.PI);Man.set(g,{l,r,nod:.3})};
const held=()=>{const h=hand(0);put(bag,h.x,h.y-.8,h.z)};
// Fig hides flat against the bin's left side, breathing in, while the man stands at its front with his back to us
const HIDE=[.68,0,-1.75],over=u=>dolly([-.9,1.6,6.3],[-.8,1.6,5.9],[1.35,1.5,-.9],[1.35,1.5,-.9],u,38);
const peek=(g,o={})=>{Fg.at(...HIDE,0);Fg.g.scale.x=.82;Fg.set(g,{lid:.05,up:.7,brow:-.3,look:[.8,.1],mouth:.6*say(),...o})};
// the sausages: on the rubbish at the bin's left edge, in Fig's mouth, or on the grass
const inBin=()=>{put(links,1.6,2.1,-1.38,0,.5);links.pose(0)};
const carry=(x,y,z,r)=>{put(links,x+Math.sin(r)*.6,y+.86,z+Math.cos(r)*.6,r,.6);links.pose(1)};
const SIT=[.5,0,.3,-.25];
return {
hook(t,u,g,n){yard();Fg.at(.55,0,-.25,.75);Fg.set(g,{lid:n?.3:.1,brow:n?.45:-.3,up:n?0:.6,look:n?[-.2,.1]:[.5,.6],nod:n?0:-.2,turn:n?-.45:.3,mouth:say()});dolly([.5,1.6,4.7],[.6,1.5,4.1],[1.2,1.3,-1],[1.2,1.3,-1],n?.5+u/2:u/2,40)},
lockcu(t,u,g){yard();Fg.at(-3,0,2);dolly([1.35,1.8,.75],[1.45,1.78,.45],[1.7,1.74,-1.1],[1.7,1.74,-1.1],u,30)},
worth(t,u,g){yard();Fg.at(.55,0,-.25,0);Fg.set(g,{lid:.45,brow:.5,look:[.1,.05],mouth:say(),tilt:.07});dolly([.55,1.15,2.7],[.55,1.2,2.3],[.55,1.08,-.25],[.55,1.1,-.25],u)},
// he jumps up at the lock and bites it. It does not give.
teeth(t,u,g){yard();const j=cl((t-1.05)/.9),sn=Math.sin(Math.PI*j),bite=j>.42&&j<.58;Fg.at(1.12,.93*sn,-.82,1.9);Fg.set(g,{lid:.15,brow:.45,look:[0,.5],nod:-.2,mouth:bite?0:j>0&&j<1?.8:say()});Fg.arm.forEach(a=>a.rotation.x=-2.2*sn);
 padlock.rotation.z=bite?.12*Math.sin(t*60):0;dolly([.9,1.5,3.6],[1.0,1.5,3.3],[1.4,1.4,-1],[1.4,1.4,-1],u,40)},
sore(t,u,g,n){yard();Fg.at(.6,0,.1,-.2);Fg.set(g,{lid:.35,brow:n?.2:.4,look:n?[.1,0]:[-.5,-.2],mouth:say(),turn:n?0:-.4,tilt:-.06});dolly([.5,1.2,3.5],[.55,1.15,3.1],[.6,1.0,.1],[.6,1.02,.1],n?1:u)},
// asking it nicely, from just beside it
ask(t,u,g,n){yard();Fg.at(.95,0,-.85,1.35);Fg.set(g,{lid:n?.05:.2,brow:n?-.2:.1,up:n?.5:0,look:[.3,.7],nod:-.55,mouth:say()});dolly([1.0,1.45,3.0],[1.1,1.45,2.6],[1.3,1.3,-1],[1.3,1.3,-1],n?1:u,40)},
think(t,u,g){yard();Fg.at(.95,0,-.85,1.35);Fg.set(g,{lid:.3,brow:.3,look:[-.6,.1],nod:-.1,turn:-.9,mouth:say()});dolly([1.0,1.3,1.6],[1.0,1.28,1.4],[1.05,1.12,-.85],[1.05,1.12,-.85],u)},
// a run-up from the left into the bin's side. The bin rocks; Fig bounces off.
ram(t,u,g){const a=cl((t-1.3)/.65),hit=t>=1.95,b=hit?cl((t-1.95)/.5):0,x=hit?lerp(.72,.15,ez(b)):lerp(-.25,.72,a*a),h=hit?.5*Math.sin(Math.PI*b):.12*Math.abs(Math.sin(t*14))*(a>0&&a<1);
 yard();if(hit)bin.rotation.z=-.05*Math.exp(-(t-1.95)*5)*Math.cos((t-1.95)*22);Fg.at(x,h,-1.55,1.57);Fg.set(g,{lid:hit?.5:.1,brow:hit?-.4:.6,look:[0,.1],nod:hit?-.5*Math.sin(Math.PI*b):.3*(a>0),mouth:say(),noblink:1});Fg.g.rotation.z=hit?.5*Math.sin(Math.PI*b):0;
 look([.6,1.6,5.6],[.9,1.2,-1.4],40)},
dazed(t,u,g){yard();Fg.at(.15,0,-1.55,.5);Fg.set(g,{lid:.5,brow:-.3,up:.4,pup:.7,look:[.3*Math.sin(t*3),.2*Math.cos(t*3)],tilt:.12*Math.sin(t*2.2),mouth:say()});dolly([.5,1.25,1.5],[.5,1.2,1.2],[.2,1.08,-1.55],[.2,1.08,-1.55],u)},
door(t,u,g){yard();const go=ez((t-2.45)/.45);Fg.at(lerp(.15,HIDE[0],go),0,lerp(-1.55,HIDE[2],go),.5*(1-go));Fg.g.scale.x=lerp(1,.82,go);Fg.set(g,{lid:0,up:1,brow:-.5,pup:.6,noblink:1,look:[.7,.15],turn:.5*(1-go),mouth:say()});look([.5,1.3,2.4],[.4,1.05,-1.6],42)},
// the man in slippers at the bin: left hand on the lock, the bag in his right
man(t,u,g){yard();peek(g);man(g,REST,reach(1,[0,HANG[1]-.2,HANG[2]+.12]));held();over(u/2)},
// the key turns, the lock comes off and he lets it drop
key(t,u,g){const off=t>2.6,f=cl((t-2.6)/.35);yard();peek(g);const w=off?0:.03*Math.sin(t*9);man(g,REST,off?REST.map((v,i)=>lerp(reach(1,[0,HANG[1]-.2,HANG[2]+.12])[i],v,ez((t-2.6)/.6))):reach(1,[0,HANG[1]-.2+w,HANG[2]+.12]));held();
 if(off){const e=f*f;put(padlock,lerp(HANG[0],LAY[0],f),lerp(HANG[1],LAY[1],e),lerp(HANG[2]+.1,LAY[2],f));padlock.rotation.set(-1.57*f,0,.5*f);padlock.open(1)}over(.5+u/2)},
// lid up with one hand, bag in with the other, lid down
bagin(t,u,g){const up=ez((t-.1)/.5)*(1-ez((t-2.55)/.35)),th=-.72*up,edge=[0,2.06+.03*Math.cos(th)-1.16*Math.sin(th)-.04,BZ-.55+1.16*Math.cos(th)+.1];yard(th,0);peek(g);
 const swing=q=>{const sw=ez((q-.75)/.4)*(1-ez((q-1.5)/.5));return sw>0?reach(0,[0,lerp(1.2,2.5,sw),lerp(-.6,-1.25,sw)],lerp(.12,-.6,sw)):REST},r=up>0?reach(1,edge):REST;
 if(t<1.15){man(g,swing(t),r);held()}else{man(g,swing(1.15),r);const h=hand(0),x0=h.x,y0=h.y-.8,z0=h.z,f=cl((t-1.15)/.4);man(g,swing(t),r);put(bag,lerp(x0,1.75,f),lerp(y0,1.42,f)+.9*Math.sin(Math.PI*f)*(1-f*.4),lerp(z0,-1.6,f));bag.visible=th<-.6}over(1)},
watch(t,u,g){yard(0,0);const e=ez((t-2.3)/.5);Fg.at(...HIDE,0);Fg.g.scale.x=lerp(.82,1,e);Fg.set(g,{lid:.05+.2*e,up:.7*(1-e),brow:-.3+.6*e,look:[.8*(1-e),.1],mouth:say()});dolly([.3,1.2,1.3],[.35,1.18,1.1],[.68,1.05,-1.75],[.68,1.05,-1.75],u)},
left(t,u,g,n){yard(0,0);Fg.at(.75,0,-.2,.9);Fg.set(g,{lid:n?.4:.15,brow:n?.5:-.2,up:n?0:.5,look:n?[-.3,.1]:[.5,-.7],nod:n?0:.35,turn:n?-.6:0,mouth:say()});dolly([.8,1.5,3.9],[.85,1.35,3.5],[1.0,.8,-.6],[1.0,.8,-.6],n?.5+u/2:u/2,40)},
lid(t,u,g){const j=cl((t-.45)/.6),h=Math.sin(Math.PI*j)*.75,open=t>.75?OPEN*pop((t-.75)/.3):0;yard(open,0);inBin();Fg.at(.9,h,-.5,.55);Fg.set(g,{lid:.15,brow:.4,look:[.2,.5],nod:-.25,mouth:say()});Fg.arm.forEach(a=>a.rotation.x=-2.7*Math.sin(Math.PI*cl(j*1.2)));
 dolly([-1.0,1.7,5.2],[-.9,1.7,5.0],[1.2,1.5,-.9],[1.2,1.5,-.9],u,40)},
// the string of sausages lies on the rubbish at the bin's left edge; Fig jumps up beside the bin, takes it at the top of the jump and lands with it
grab(t,u,g){yard(OPEN,0);const j=cl((t-1.3)/.9),sn=Math.sin(Math.PI*j),h=1.34*sn,x=.1+.58*sn**3,got=j>=.5;Fg.at(x,h,-1.5,1.57);Fg.set(g,{lid:.15,brow:.3,look:[0,got?0:.5],nod:got?0:-.2,mouth:got?0:say()});Fg.arm.forEach(a=>a.rotation.x=-2.6*sn);
 got?carry(x,h,-1.5,1.57):inBin();dolly([-.6,1.8,5.6],[-.4,1.8,5.2],[.8,1.5,-1.4],[.8,1.5,-1.4],u,42)},
prize(t,u,g,n){u=n?1:u;yard(OPEN,0);Fg.at(...SIT);Fg.set(g,{lid:.3,brow:n?.45:.2,look:n?[0,.05]:[0,-.5],nod:n?0:.25,mouth:say(),tilt:.05});put(links,.6,0,1.05,.25,.5);links.pose(0);dolly([.3,1.7,5.2],[.4,1.6,4.7],[.5,.62,.6],[.5,.6,.6],u)},
home(t,u,g){yard(OPEN,0);Fg.at(-1.5,0,.5,.3);Fg.set(g,{lid:.4,brow:.5,look:[-.1,.05],mouth:say(),tilt:.07});put(links,-1.2,0,1.3,.3,.5);links.pose(0);dolly([-.8,1.5,4.6],[-.7,1.6,4.9],[-1.4,.75,.6],[-1.4,.75,.6],u,42)},
// something comes up out of the lawn
hiss(t,u,g){yard(OPEN,0);const r=ez((t-.15)/.5);Fg.at(-1.5,0,.5,.3);Fg.set(g,{lid:.05,up:r,brow:-.5*r+.3*(1-r),pup:lerp(1,.7,r),look:[.8*r,-.5*r],turn:.5*r,mouth:say(),noblink:1});put(links,-1.2,0,1.3,.3,.5);links.pose(0);put(sprinkler,-.1,lerp(-.34,0,r),1.9);
 dolly([.5,.9,4.6],[.4,.85,4.3],[-.8,.8,1.0],[-.8,.8,1.0],u,42)},
}};
