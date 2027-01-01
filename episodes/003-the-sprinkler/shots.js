// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode, n = 1 for a second line on the same shot.
export const night=['hook','look','goal','run','soaked','wait','testl','testr','follow','idea','toast','lure','splash','flee','prize','bed','quiet','robin'];
export const wide={};
export default k=>{const {Fg,Man,garden,bin,padlock,sprinkler,water,plate,toast,robin,flood,put,look,dolly,cl,ez,lerp,talk,T}=k;
const say=()=>.95*talk('fig');
// the garden as episode 2 left it: the bin against the fence with its hasp, locked again; the pop-up sprinkler in the lawn in front of the shed
const BX=1.7,BZ=-1.75,HANG=[BX,1.836,BZ+.668],HOME=[-1.5,0,.5],SP=[-.1,0,1.9],NOZ=[SP[0],.32,SP[2]];
const yard=()=>{garden.visible=true;put(bin,BX,0,BZ);bin.hasp(1);put(padlock,...HANG);padlock.open(0);flood.target.position.set(1.2,.6,-.6)};
// the sprinkler, up (y=0) or down in the grass (y=-.34), its nozzle turned towards a point; jet() throws its water at a point
const aim=(x,z,y=0)=>{put(sprinkler,SP[0],y,SP[2]);sprinkler.rotation.y=Math.atan2(x-SP[0],z-SP[2])};
const jet=(g,p,h=.9)=>water.jet(g,NOZ,p,h);
// the man in slippers, back to us, at the bin: one hand on the lock, a plate of toast in the other
const MX=2.14,MZ=-.55,v3=new T.Vector3();
const reach=(i,p,inw=.12)=>{const py=p[1]-2.22,pz=-(p[2]-MZ),d=Math.min(1.06,Math.hypot(py,pz)),a=.55,b=.52,phi=Math.atan2(pz,-py),al=Math.acos(cl((a*a+d*d-b*b)/(2*a*d),-1,1)),inn=Math.acos(cl((a*a+b*b-d*d)/(2*a*b),-1,1));return[-(phi-al),inw,Math.PI-inn]};
const TRAY=[-.3,.9,1.2],REST=[0,.12,.2],UP=[-2.5,.5,.4];
const hand=i=>{Man.g.updateMatrixWorld(true);return Man.arm[i].f.children[1].getWorldPosition(v3)};
const inHand=()=>{const h=hand(1);put(plate,h.x,h.y+.1,h.z);plate.toast.visible=true};
const DROP=[1.8,0,.1];
const over=u=>dolly([-.9,1.6,6.3],[-.8,1.6,5.9],[1.35,1.5,-.9],[1.35,1.5,-.9],u,38),right=()=>look([-.2,1.6,6.2],[2.0,1.35,-.8],38);
// Fig's hiding place behind the man, on the far side from the sprinkler
const BEHIND=[2.95,0,-1.0];
return {
hook(t,u,g,n){yard();aim(HOME[0],HOME[2]);Fg.at(...HOME,.45);const w=n?0:.05*Math.sin(t*30);Fg.set(g,{lid:n?.35:.7,brow:.55,look:n?[.5,-.3]:[.3,0],tilt:w,turn:n?.25:-.3,mouth:say(),noblink:!n});if(!n){Fg.arm.forEach(a=>a.rotation.x=-1.7);jet(g,[HOME[0]+.1,1.0,HOME[2]+.3])}
 dolly([1.2,1.25,5.4],[1.0,1.25,5.0],[-.75,.85,1.0],[-.75,.85,1.0],n?.5+u/2:u/2,42)},
look(t,u,g,n){yard();aim(HOME[0]+(n?0:.5*Math.sin(t*2.2)),HOME[2]);Fg.at(...HOME,.45);Fg.set(g,{lid:.35,brow:.55,look:[.5,-.3],mouth:say()});dolly([1.0,.8,4.6],[.9,.75,4.3],[-.7,.62,1.3],[-.7,.62,1.3],n?.5+u/2:u/2,36)},
goal(t,u,g){yard();aim(HOME[0],HOME[2]);Fg.at(...HOME,1.5);Fg.set(g,{lid:.25,brow:.4,look:[.3,.1],turn:.5,mouth:say()});dolly([0,2.1,8.8],[0,2.1,8.4],[.05,.95,-.6],[.05,.95,-.6],u,50)},
// a dash for the bin. The water catches him halfway across.
run(t,u,g){yard();const STOP=[.6,0,-.6],a=cl((t-2.1)/.8),pos=q=>{const e=cl((q-2.1)/.8);return[lerp(HOME[0],STOP[0],e),lerp(HOME[2],STOP[2],e)]},[x,z]=pos(t),[ax,az]=pos(t-.12),hit=t>=2.9;
 aim(ax,az);Fg.at(x,a>0&&a<1?.14*Math.abs(Math.sin(t*16)):0,z,lerp(1.5,2.05,cl(a*4))*(1-ez((t-2.95)/.3)));Fg.set(g,{lid:hit?.7:.15,brow:.5,look:[0,.1],nod:a>0&&a<1?.25:0,mouth:say(),noblink:1});if(t>=2.3)jet(g,[ax,hit?1.45:.9,az]);
 look([-.2,2.0,8.0],[-.45,.9,0],40)},
soaked(t,u,g,n){yard();aim(.6,-.6);Fg.at(.6,0,-.6,0);Fg.set(g,{lid:n?.5:.7,brow:n?-.1:.3,look:[0,.05],mouth:say(),tilt:n?.05:0,noblink:!n});if(!n)jet(g,[.6,1.5,-.55],1.1);dolly([1.2,1.2,2.5],[1.15,1.2,2.25],[.6,1.05,-.6],[.6,1.05,-.6],n?1:u)},
wait(t,u,g,n){yard();aim(HOME[0],HOME[2]);Fg.at(...HOME,.45);Fg.set(g,{lid:n?.55:.3,brow:n?.6:.3,look:[.5,-.3],turn:.25,mouth:say(),noblink:n});dolly([.6,.8,3.9],[.55,.78,3.7],[-1.0,.8,.8],[-1.0,.8,.8],n?1:u,38)},
// he hops left, it turns left; he hops right, it turns right
testl(t,u,g){yard();const e=ez((t-.9)/.3),x=lerp(-1.5,-2.3,e),l=ez((t-1.0)/.3);aim(lerp(-1.5,-2.3,l),.5);Fg.at(x,.3*Math.sin(Math.PI*e),.5,.45);Fg.set(g,{lid:.2,brow:.1,up:.5,look:[.5,-.3],turn:.25,mouth:say()});look([-1.0,1.7,8.4],[-1.2,.85,.8],40)},
testr(t,u,g){yard();const e=ez((t-.3)/.3),x=lerp(-2.3,-.7,e),l=ez((t-.4)/.3);aim(lerp(-2.3,-.7,l),.5);Fg.at(x,.4*Math.sin(Math.PI*e),.5,.45);Fg.set(g,{lid:.15,brow:-.2,up:.7,look:[.4,-.3],turn:.2,mouth:say()});look([-1.0,1.7,8.4],[-1.2,.85,.8],40)},
follow(t,u,g){yard();const x=-.7-.25*Math.sin(t*3.2);aim(-.7-.25*Math.sin((t-.12)*3.2),.5);Fg.at(x,0,.5,.3);Fg.set(g,{lid:.1,brow:-.3,up:.8,look:[.3*Math.cos(t*2),-.2],mouth:say()});look([-1.0,1.7,8.4],[-1.2,.85,.8],40)},
idea(t,u,g){yard();aim(-.7,.5);Fg.at(-.7,0,.5,0);Fg.set(g,{lid:.45,brow:.55,look:[.1,.05],mouth:say(),tilt:.08});dolly([-.7,1.15,3.4],[-.7,1.2,3.1],[-.7,1.08,.5],[-.7,1.08,.5],u)},
toast(t,u,g,n){yard();aim(-.7,.5);Fg.at(-5,0,2);Man.at(MX,0,MZ,Math.PI);Man.set(g,{l:REST,r:TRAY,nod:.3});inHand();over(n?.5+u/2:u/2)},
// Fig runs across in front of him and tucks in behind. The sprinkler turns to follow.
lure(t,u,g){yard();const e=cl((t-.3)/1.2),x=lerp(-1.4,BEHIND[0],e),z=e<.8?.5:lerp(.5,BEHIND[2],(e-.8)/.2),on=t>=1.5,s=ez((t-1.5)/.5),l=cl((t-.45)/1.2);aim(lerp(-1.4,BEHIND[0],l),lerp(.5,BEHIND[2],l));
 Fg.at(x,e>0&&e<1?.14*Math.abs(Math.sin(t*16)):0,z,lerp(1.57,-.5,ez((e-.85)/.15)));Fg.set(g,{lid:.15,brow:.4,look:[0,.1],mouth:say()});
 const wet=t>=2.0;Man.at(MX+(wet?.02*Math.sin(t*45):0),0,MZ,Math.PI);Man.set(g,{l:wet?UP:REST,r:wet?UP:TRAY,nod:wet?-.2:.3});inHand();if(on)jet(g,[lerp(.8,MX-.1,s),lerp(.3,1.75,s),lerp(.9,-.25,s)]);right()},
splash(t,u,g){yard();aim(BEHIND[0],BEHIND[2]);Fg.at(...BEHIND,-.5);Fg.set(g,{lid:.1,brow:-.4,up:.7,look:[-.4,.3],mouth:say()});Man.at(MX+.02*Math.sin(t*45),0,MZ,Math.PI);Man.set(g,{l:UP,r:UP,nod:-.2});inHand();jet(g,[MX-.1,1.75,-.25]);right()},
// he runs for the door and the plate lands on the grass
flee(t,u,g){yard();aim(BEHIND[0],BEHIND[2]);const e=ez((t-.2)/.7),f=cl((t-.2)/.3);Fg.at(...BEHIND,-.5);Fg.set(g,{lid:.2,brow:.3,look:[-.5+.9*e,-.2*e],mouth:say()});
 if(e<1){Man.at(MX+5*e,.1*Math.abs(Math.sin(t*20)),MZ+3.4*e,Math.PI-2.2*cl(e*3));Man.set(g,{l:UP,r:UP})}if(t<.2){Man.at(MX,0,MZ,Math.PI);Man.set(g,{l:UP,r:UP});inHand();jet(g,[MX-.1,1.75,-.25])}else{const h0=[1.72,2.8,-.3];put(plate,lerp(h0[0],DROP[0],f),lerp(h0[1],DROP[1],f*f),lerp(h0[2],DROP[2],f));plate.toast.visible=true}right()},
prize(t,u,g){yard();aim(1.8,-.7);Fg.at(1.8,0,-.62,0);Fg.set(g,{lid:.35,brow:.45,look:[0,-.4*(1-cl(t-.8))],nod:.2*(1-cl(t-.8)),mouth:say(),tilt:.06});put(plate,...DROP);plate.toast.visible=true;dolly([1.8,1.5,4.2],[1.8,1.4,3.8],[1.8,.65,-.3],[1.8,.65,-.3],u)},
bed(t,u,g){yard();const d=ez((t-1.0)/1.3);aim(1.8,-.7,-.34*d);Fg.at(1.8,0,-.62,0);Fg.set(g,{lid:.3,brow:.4,look:[-.6,-.2],turn:-.4,mouth:say()});put(plate,...DROP);plate.toast.visible=true;dolly([.55,.5,3.2],[.4,.45,2.95],[-.15,.2,1.9],[-.15,.2,1.9],u,35)},
quiet(t,u,g){yard();Fg.at(...HOME,.3);Fg.set(g,{lid:.45,brow:.3,look:[-.1,.05],mouth:say(),tilt:.06});put(plate,...DROP);plate.toast.visible=false;put(toast,-1.25,0,1.35,.3);dolly([-.8,1.5,4.6],[-.7,1.6,4.9],[-1.4,.75,.6],[-1.4,.75,.6],u,42)},
// a robin lands on the fence and tells him off
robin(t,u,g){yard();const r=ez((t-.1)/.5),hop=t>2.5?.08*Math.abs(Math.sin((t-2.5)*14)):0;Fg.at(...HOME,.3+2.3*r);Fg.set(g,{lid:.1,up:.6*r,brow:.3-.5*r,look:[0,.5*r],nod:-.45*r,mouth:say()});put(plate,...DROP);plate.toast.visible=false;put(toast,-1.25,0,1.35,.3);put(robin,-.45,3.1+hop,-2.7,.2,2.2);
 dolly([-1.9,1.1,4.4],[-1.8,1.1,4.1],[-.9,1.95,-1.2],[-.9,1.95,-1.2],u,40)},
}};
