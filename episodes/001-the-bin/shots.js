// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode, n = 1 for a second line on the same shot.
export const night=['grab','hook','cop','under','bin','menu','plan','miss','lid','prize','light','freeze','off','home'];
export const wide={};
export default k=>{const {Fg,Cop,door10,lamp10,garden,bin,drum,flood,put,look,dolly,cl,ez,pop,lerp,talk}=k;
const say=()=>.95*talk('fig');
// the garden at night: the bin stands against the fence on the right (its open lid rests on the fence), the shed and its light on the left
const OPEN=-1.87;
const yard=(lid=0)=>{garden.visible=true;put(bin,1.7,0,-1.75);bin.lid.rotation.x=lid;flood.target.position.set(1.2,.6,-.6)};
const front=g=>{door10.visible=true;lamp10.intensity=25;Cop.at(2.2,0,-.5,0,1.1);Cop.set(g,{})};
// the drumstick carried in Fig's mouth, for Fig sitting at x,z turned r
const carry=(x,z,r)=>put(drum,x+Math.sin(r)*.62,.76,z+Math.cos(r)*.62,r);
// where Fig sits after the raid, and the drumstick on the grass in front of him
const SIT=[.5,0,.3,-.25],onGrass=()=>put(drum,.55,0,1.15,.4);
return {
hook(t,u,g,n){front(g);Fg.at(-.5,0,.3,.15);Fg.set(g,{lid:.25,brow:.2,look:[0,.1],mouth:say(),tilt:n?.06:0});dolly([.85,2.9,10.8],[.75,2.6,9.4],[.85,1.7,-1],[.75,1.5,-1],n?.5+u/2:u/2,44)},
cop(t,u,g,n){front(g);Fg.at(.9,0,.5,.75);const w=n?Math.sin(t*9)*.35:0;Fg.set(g,{lid:.2,brow:n?.4:.1,look:[.2,.7],nod:-.3,mouth:say()});if(n)Fg.arm[1].rotation.set(-2.4,0,w);
 dolly([-.4,1.7,7.4],[-.1,1.7,6.8],[1.5,1.95,-.3],[1.55,2.0,-.3],n?1:u,44)},
under(t,u,g,n){yard();Fg.at(-1.5,0,.5,.3);Fg.set(g,{lid:n?.2:.3,brow:n?.5:.1,up:n?1:0,look:[-.1,.05],mouth:say(),tilt:n?.06:0,turn:n?0:.25*ez(1-t/1.2)});
 n?dolly([-.9,1.35,3.6],[-1.0,1.3,3.1],[-1.5,1.05,.5],[-1.5,1.08,.5],u):dolly([-.2,1.6,5.6],[-.5,1.5,5.0],[-1.9,1.2,-.3],[-1.9,1.2,-.3],u)},
bin(t,u,g,n){yard();Fg.at(-.2,0,.7,1.05);Fg.set(g,{lid:.2,brow:.3,look:[.1,.35],nod:-.15,mouth:say()});dolly([-1.6,.9,4.6],[-1.3,.9,4.2],[1.0,1.3,-.8],[1.1,1.35,-.9],n?.5+u/2:u/2,40)},
menu(t,u,g,n){u=n?1:u;yard();Fg.at(-.6,0,.8,0);Fg.set(g,{lid:.5,brow:-.5,up:.6,look:[.15,.5],mouth:say(),tilt:-.08});dolly([-.6,1.15,3.1],[-.6,1.2,2.7],[-.6,1.08,.8],[-.6,1.1,.8],u)},
plan(t,u,g){yard();Fg.at(-.6,0,.8,0);const e=Math.sin(t*2.4);Fg.set(g,{lid:.2,brow:.45,look:[.45*e,0],mouth:say(),tilt:.04*e});dolly([-.6,1.2,3.5],[-.6,1.15,3.0],[-.6,1.05,.8],[-.6,1.05,.8],u)},
// first try: a hop that only reaches halfway up the bin. Second line: sitting where he landed, not looking at us.
miss(t,u,g,n){yard();const j=n?1:cl((t-.6)/.5),h=n?0:Math.sin(Math.PI*j)*.32;Fg.at(.9,h,-.5,.55);Fg.set(g,{lid:n?.35:.15,brow:n?.3:.4,look:n?[-.5,-.1]:[.2,.5],nod:n?0:-.25,mouth:say(),turn:n?-.5:0});if(!n)Fg.arm.forEach(a=>a.rotation.x=-2.7*Math.sin(Math.PI*cl(j*1.2)));
 dolly([-1.2,1.7,5.6],[-1.0,1.7,5.2],[1.2,1.5,-.9],[1.2,1.5,-.9],n?1:u,40)},
lid(t,u,g){const j=cl((t-.45)/.6),h=Math.sin(Math.PI*j)*.75,open=t>.75?OPEN*pop((t-.75)/.3):0;yard(open);Fg.at(.9,h,-.5,.55);Fg.set(g,{lid:.15,brow:.4,look:[.2,.5],nod:-.25,mouth:say()});Fg.arm.forEach(a=>a.rotation.x=-2.7*Math.sin(Math.PI*cl(j*1.2)));
 dolly([-1.0,1.7,5.2],[-.9,1.7,5.0],[1.2,1.5,-.9],[1.2,1.5,-.9],u,40)},
// the chicken leg lies on the rubbish at the bin's left edge; Fig jumps up beside the bin, takes it in his mouth at the top of the jump and lands with it
grab(t,u,g){yard(OPEN);const j=cl((t-1.6)/.9),sn=Math.sin(Math.PI*j),h=1.34*sn,x=.1+.58*sn**3,got=j>=.5;Fg.at(x,h,-1.5,1.57);Fg.set(g,{lid:.15,brow:.3,look:[0,got?0:.5],nod:got?0:-.2,mouth:got?0:say()});Fg.arm.forEach(a=>a.rotation.x=-2.6*sn);
 got?carry(x,-1.5,1.57):put(drum,1.3,2.13,-1.5,1.57);if(got)drum.position.y+=h;dolly([-.6,1.8,5.6],[-.4,1.8,5.2],[.8,1.5,-1.4],[.8,1.5,-1.4],u,42)},
prize(t,u,g,n){u=n?1:u;yard(OPEN);Fg.at(...SIT);Fg.set(g,{lid:.3,brow:.2,look:[0,-.5],nod:.25,mouth:say(),tilt:.05});onGrass();dolly([.3,1.5,4.4],[.4,1.3,3.6],[.5,.8,.5],[.5,.75,.6],u)},
light(t,u,g){yard(OPEN);garden.lamp.on(t>.08?1:0);Fg.at(...SIT);Fg.set(g,{lid:0,up:1,brow:-.6,pup:.6,noblink:1,look:[-.5,.3]});carry(.5,.3,-.25);look([.2,2.1,7.6],[.1,1.5,-.8],42)},
freeze(t,u,g,n){yard(OPEN);garden.lamp.on(1);const sh=n?Math.sin(t*40)*.006*cl(t/2):0;Fg.at(.5+sh,0,.3,-.25);const e=Math.sin(t*5)>0?.5:-.5;Fg.set(g,{lid:0,up:1,brow:-.6,pup:n?.5:.6,noblink:1,look:[!n&&t>1.2?e:-.5,.1]});carry(.5+sh,.3,-.25);
 n?dolly([.3,1.15,2.5],[.35,1.12,2.2],[.45,1.02,.3],[.45,1.02,.3],u):dolly([.1,1.25,3.2],[.2,1.2,2.8],[.45,1.0,.3],[.45,1.0,.3],u)},
off(t,u,g){yard(OPEN);const on=t<.25;garden.lamp.on(on?1:0);Fg.at(...SIT);const r=on?0:ez((t-.25)/.6);Fg.set(g,{lid:.3*r,up:1-r,brow:-.6+1.0*r,pup:lerp(.6,1,r),noblink:on,look:[-.5*(1-r),.3*(1-r)],mouth:say()});t<.55?carry(.5,.3,-.25):onGrass();look([.2,2.1,7.6],[.1,1.5,-.8],42)},
home(t,u,g,n){yard(OPEN);Fg.at(-1.5,0,.5,.3);Fg.set(g,{lid:n?.4:.3,brow:n?.5:.2,look:[-.1,.05],mouth:say(),tilt:n?.07:0});put(drum,-1.25,0,1.3,.4);
 n?dolly([-.7,1.5,4.4],[.1,2.1,8.2],[-1.4,1.05,.4],[-.2,1.5,-.8],u,42):dolly([-.8,1.3,3.9],[-.7,1.5,4.4],[-1.5,1.0,.5],[-1.4,1.05,.4],u,42)},
}};
