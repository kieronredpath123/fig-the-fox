// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode, n = 1 for a second line on the same shot.
// A daytime episode: nothing is in `night`.
export const night=[];
export const wide={};
export default k=>{const {Fg,garden,bin,padlock,sprinkler,water,plate,toast,robin,chairs,bunting,flood,put,look,dolly,cl,ez,lerp,talk}=k;
const say=()=>.95*talk('fig');
// the garden the morning after episode 3: bin locked, last night's plate still on the lawn by the bin (the toast is gone), sprinkler down in the grass
const BX=1.7,BZ=-1.75,HANG=[BX,1.836,BZ+.668],HOME=[-1.5,0,.5],SP=[-.1,0,1.9],DROP=[1.8,0,.1];
const yard=()=>{garden.visible=true;put(bin,BX,0,BZ);bin.hasp(1);put(padlock,...HANG);padlock.open(0);put(plate,...DROP);plate.toast.visible=false;flood.target.position.set(1.2,.6,-.6)};
// the robin's perches: the fence top, the bin lid, the plate
const FENCE=[-.45,3.1,-2.7],LID=[1.5,2.15,-1.3],RS=1.4;
const hop=(t,on=1)=>on?.07*Math.abs(Math.sin(t*17)):0;
const bird=(p,r=.2,h=0,tip=0)=>{put(robin,p[0],p[1]+h,p[2],r,RS);robin.rotation.x=tip};
const SITB=[.9,0,.2];
const wideCam=()=>look([.6,1.9,8.2],[.55,1.3,-.4],44);
return {
hook(t,u,g,n){yard();bird(FENCE,.2,hop(t,!n&&t<1||n&&t>3.3));Fg.at(...HOME,.3);Fg.set(g,{lid:n?.55:.25,brow:n?.1:.5,look:n?[0,0]:[.4,.8],nod:n?0:-.3,turn:n?0:.3,mouth:say()});dolly([-.3,1.5,7.2],[-.4,1.5,6.8],[-.85,1.6,-.6],[-.85,1.6,-.6],n?.5+u/2:u/2,42)},
shout(t,u,g,n){yard();bird(FENCE,.2,hop(t,!n&&t>2.8||n&&t<.5),.15*Math.sin(t*9)*(t>2.8));Fg.at(...HOME,.3);Fg.set(g,{mouth:say()});dolly([-.1,3.3,.3],[-.15,3.3,0],[-.45,3.42,-2.7],[-.45,3.42,-2.7],n?1:u,30)},
// a fox showing his teeth to a robin, from below
teeth(t,u,g){yard();bird(FENCE,1.2,0);const bare=t>2.7;Fg.at(.45,0,-1.9,-1.45);Fg.set(g,{lid:.15,brow:.6,look:[0,.7],nod:-.4,mouth:bare?1:say(),noblink:bare});dolly([0,1.5,5.8],[0,1.5,5.4],[0,1.75,-2.0],[0,1.75,-2.0],u,40)},
closer(t,u,g){yard();const e=ez(t/.5);bird([lerp(FENCE[0],-.15,e),3.1,-2.7],1.2,.25*Math.sin(Math.PI*e),.35*e);Fg.at(.45,0,-1.9,-1.45);Fg.set(g,{lid:.3,brow:-.3,up:.5,look:[0,.7],nod:-.35,mouth:say()});look([0,1.5,5.4],[0,1.75,-2.0],40)},
// a crumb of last night's toast, pushed over to the plate
bribe(t,u,g,n){yard();bird(LID,-.3,0);const e=n?ez((t-2.0)/.4):0;put(toast,lerp(1.25,DROP[0],e),lerp(0,.024,e),lerp(.9,DROP[2],e),.4,.45);Fg.at(...SITB,.5);Fg.set(g,{lid:.3,brow:.45,look:n?[.4,-.5]:[0,0],nod:n?.2:0,mouth:say()});if(n)Fg.arm[0].rotation.x=-1.2*Math.sin(Math.PI*cl((t-1.8)/.7));
 dolly([1.0,1.7,5.0],[1.0,1.7,4.6],[1.3,1.0,-.5],[1.3,1.0,-.5],n?.5+u/2:u/2,40)},
took(t,u,g,n){yard();const shout=n?0:t>2.4;bird([DROP[0],.024,DROP[2]],-.4,hop(t,shout),!n&&t<.7?.6*Math.abs(Math.sin(t*9)):0);if(!n&&t<.5)put(toast,DROP[0]+.12,.024,DROP[2]+.12,.4,.45);Fg.at(.6,0,-.5,.7);Fg.set(g,{lid:.4,brow:.3,look:[.5,-.5],mouth:say()});
 dolly([1.5,.85,3.0],[1.55,.8,2.7],[1.55,.45,.1],[1.55,.45,.1],n?1:u,36)},
hat(t,u,g,n){yard();Fg.at(...SITB,0);Fg.set(g,{lid:n?.5:.1,brow:n?.1:-.4,up:n?0:.7,look:n?[0,0]:[.15,.9],mouth:say(),noblink:1});bird([SITB[0]+.2,1.5,SITB[2]+.05],-.2,n?0:hop(t,t<.4));dolly([.9,1.35,3.7],[.9,1.35,3.4],[.9,1.3,.2],[.9,1.3,.2],n?1:u)},
// the robin goes off like an alarm, and it is the lawn he is looking at
alarm(t,u,g,n){yard();bird(FENCE,.6,hop(t,!n&&t<.6||n),.2);const r=n?ez((t-.6)/.5):0;if(n){put(sprinkler,SP[0],-.34+.34*r,SP[2]);sprinkler.rotation.y=Math.atan2(SITB[0]-SP[0],SITB[2]-SP[2])}Fg.at(...SITB,.2);Fg.set(g,{lid:.1,brow:-.3,up:.6,look:n?[-.5,-.6]:[-.4,.8],nod:n?.1:-.3,mouth:say()});wideCam()},
dodge(t,u,g){yard();bird(FENCE,.6,0,.2);put(sprinkler,...SP);sprinkler.rotation.y=Math.atan2(SITB[0]-SP[0],SITB[2]-SP[2]);const e=ez(t/.45);Fg.at(lerp(SITB[0],1.45,e),.7*Math.sin(Math.PI*e),lerp(SITB[2],1.3,e),-.9*e);Fg.set(g,{lid:.1,brow:-.3,up:.7,look:[-.5,-.2],mouth:say()});if(t>.05)water.jet(g,[SP[0],.32,SP[2]],[SITB[0],.5,SITB[2]],.9);wideCam()},
dry(t,u,g){yard();put(sprinkler,...SP);sprinkler.rotation.y=Math.atan2(SITB[0]-SP[0],SITB[2]-SP[2]);water.jet(g,[SP[0],.32,SP[2]],[SITB[0],.5,SITB[2]],.9);Fg.at(1.45,0,1.3,0);Fg.set(g,{lid:.45,brow:.5,look:[.1,.05],mouth:say(),tilt:.07});dolly([1.5,1.2,4.4],[1.5,1.2,4.1],[1.35,1.05,1.3],[1.35,1.05,1.3],u)},
deal(t,u,g,n){yard();bird(LID,-.5,0);Fg.at(.9,0,-.2,n?.1:.6);Fg.set(g,{lid:n?.45:.25,brow:.45,look:n?[0,0]:[.3,.7],nod:n?0:-.3,mouth:say(),tilt:n?.07:0});dolly([.3,1.6,4.2],[.4,1.6,3.8],[1.15,1.45,-1.0],[1.15,1.45,-1.0],n?.5+u/2:u/2,40)},
wages(t,u,g,n){yard();bird(LID,-.3,hop(t,!n&&t>2.1&&t<2.7),.12*Math.sin(t*8)*(!n&&t>2.1&&t<2.7));Fg.at(.9,0,-.2,.6);Fg.set(g,{mouth:say()});dolly([1.1,2.5,1.1],[1.15,2.5,.8],[1.5,2.42,-1.3],[1.5,2.42,-1.3],n?1:u,30)},
big(t,u,g){yard();bird(FENCE,1.2,hop(t),.2);Fg.at(.9,0,-.2,.6);Fg.set(g,{lid:.1,brow:-.3,up:.6,look:[.2,.8],nod:-.3,mouth:say()});wideCam()},
// chairs on the lawn and flags along the fence
chairs(t,u,g){yard();bird(FENCE,1.2,hop(t,t<.5),.2);put(bunting,0,0,0);put(chairs[0],2.5,0,1.1,-.5);put(chairs[1],3.4,0,.3,-.8);put(chairs[2],3.1,0,2.1,-1.1);const r=ez(t/.5);Fg.at(.9,0,-.2,.6+.8*r);Fg.set(g,{lid:.05,up:.8,brow:-.5,look:[.3,0],mouth:say(),noblink:1});dolly([.9,2.0,9.0],[1.0,2.0,8.6],[1.9,1.2,.2],[1.9,1.2,.2],u,48)},
}};
