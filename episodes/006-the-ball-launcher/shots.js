// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode, n = 1 for a second line on the same shot.
// A daytime episode: nothing is in `night`.
export const night=[];
export const wide={};
export default k=>{const {Fg,garden,bin,padlock,robin,launcher,balls,kennel,flood,put,look,dolly,cl,ez,lerp,talk}=k;
const say=()=>.95*talk('fig');
// the morning after the party: chairs, flags and barbecue cleared away, bin locked, the ball launcher left on the lawn and aimed at Fig
const BX=1.7,BZ=-1.75,HANG=[BX,1.836,BZ+.668],F0=[.9,0,.3],LP=[-1.2,0,2.0],LID=[1.5,2.15,-1.3],FENCE=[-.45,3.1,-2.7],RS=1.4;
const yard=()=>{garden.visible=true;put(bin,BX,0,BZ);bin.hasp(1);put(padlock,...HANG);padlock.open(0);flood.target.position.set(1.2,.6,-.6)};
const hop=(t,on=1)=>on?.07*Math.abs(Math.sin(t*17)):0;
const bird=(p,r=.2,h=0,tip=0)=>{put(robin,p[0],p[1]+h,p[2],r,RS);robin.rotation.x=tip};
const aim=p=>Math.atan2(p[0]-LP[0],p[2]-LP[2]),A0=aim(F0);
const mach=(r=A0,loaded=1)=>{put(launcher,...LP,r);launcher.ball.visible=!!loaded};
const muz=r=>[LP[0]+Math.sin(r)*.72,1.13,LP[2]+Math.cos(r)*.72];
// where each fired ball ends up on the lawn
const REST=[[2.3,-1.0],[2.0,.9],[2.0,3.1],[1.3,-.6],[3.6,2.6],[.3,-.5],[4.3,1.9],[.9,2.7],[2.9,3.2],[1.2,3.3]];
const rest=n=>{for(let i=0;i<n;i++)put(balls[i],REST[i][0],.13,REST[i][1])};
// ball i leaves the muzzle at t0, passes through `via` (where Fig was), bounces once and stops at its rest place
const fly=(i,t,t0,via=[F0[0],.9,F0[2]],r=A0)=>{const q=t-t0;if(q<0)return 0;const m=muz(r),e=[REST[i][0],.13,REST[i][1]];
 if(q<.22){const c=q/.22;put(balls[i],lerp(m[0],via[0],c),lerp(m[1],via[1],c),lerp(m[2],via[2],c))}
 else if(q<.7){const c=(q-.22)/.48;put(balls[i],lerp(via[0],e[0],c),lerp(via[1],e[1],c)+.5*Math.sin(Math.PI*c),lerp(via[2],e[2],c))}
 else put(balls[i],...e);return 1};
// a ball held in Fig's mouth, for Fig at (x,y,z) turned r
const held=(i,x,y,z,r)=>put(balls[i],x+Math.sin(r)*.8,y+.86,z+Math.cos(r)*.8);
const P0=[.15,0,1.25],PR=-1.21; // where Fig stands to load the machine, facing its muzzle
const wideCam=()=>look([-.1,1.8,8.8],[-.1,1.0,.9],55);
const face=(u,p=F0)=>dolly([p[0]+.1,1.3,p[2]+3.6],[p[0]+.1,1.3,p[2]+3.3],[p[0],1.0,p[2]],[p[0],1.0,p[2]],u);
// three dodges: step left, step right, straight up. Returns Fig's [x,y,z] at time t for shots at t0, t0+.8, t0+1.6
const dodge=(t,t0=.1)=>{const a=cl((t-t0)/.3),b=cl((t-t0-.8)/.3),c=cl((t-t0-1.6)/.5);return[F0[0]-.5*ez(a)+.9*ez(b)-.4*ez(c),.25*Math.sin(Math.PI*a)+.25*Math.sin(Math.PI*b)+1.0*Math.sin(Math.PI*c),F0[2]]};
return {
hook(t,u,g,n){yard();mach();Fg.at(...F0,n?-.3:-.9);Fg.set(g,{lid:n?.5:.2,brow:.5,look:n?[-.7,0]:[0,0],mouth:say(),noblink:n});n?face(u):wideCam()},
robin(t,u,g,n){yard();mach();bird(LID,-.5,hop(t,!n&&t<.6));Fg.at(.9,0,-.2,n?.1:.6);Fg.set(g,{lid:n?.45:.25,brow:n?.3:.45,look:n?[0,0]:[.3,.7],nod:n?0:-.3,mouth:say(),tilt:n?.07:0});dolly([.3,1.6,4.2],[.4,1.6,3.8],[1.15,1.45,-1.0],[1.15,1.45,-1.0],n?.5+u/2:u/2,40)},
// one step towards the bin, and the machine turns to follow
step(t,u,g){yard();const e=ez((t-1.5)/.4),p=[lerp(F0[0],1.15,e),.15*Math.sin(Math.PI*e),lerp(F0[2],-.15,e)];mach(aim(p));Fg.at(...p,-.9+1.2*e);Fg.set(g,{lid:.25,brow:.4,look:[e?.6:0,0],mouth:say()});wideCam()},
fire(t,u,g,n){yard();mach();const d=n?0:Math.sin(Math.PI*cl((t-.1)/.8));if(n)rest(1);else fly(0,t,.15,[F0[0],1.25,F0[2]]);Fg.at(F0[0],0,F0[2],-.9+(n?.8:0),1-.32*d);Fg.set(g,{lid:n?.5:.1,brow:n?.5:-.4,up:n?0:.7,look:[0,0],mouth:say(),tilt:n?.07:0});n?face(u):wideCam()},
volley(t,u,g,n){yard();mach();rest(1);let p=[F0[0],0,F0[2]];if(n)rest(4);else{p=dodge(t);fly(1,t,.1);fly(2,t,.9);fly(3,t,1.7)}Fg.at(...p,n?-.1:-.9);Fg.set(g,{lid:n?.45:.15,brow:n?.5:.2,look:[0,0],mouth:say(),tilt:n?.06:0});n?face(u):wideCam()},
plan(t,u,g,n){yard();mach();rest(4);Fg.at(...F0,-.1);Fg.set(g,{lid:.35,brow:.5,look:n?[0,0]:[-.5,0],turn:n?0:-.3,mouth:say()});dolly([1.0,1.3,3.9],[1.0,1.3,3.5],[.9,1.0,.3],[.9,1.0,.3],n?.5+u/2:u/2)},
dance(t,u,g){yard();mach();rest(6);const p=dodge(t);fly(6,t,.1);fly(7,t,.9);fly(8,t,1.7);Fg.at(...p,-.9);Fg.set(g,{lid:.3,brow:.5,look:[0,0],mouth:say()});wideCam()},
// the last ball: he goes up for it and it is in his mouth before he has thought about it
last(t,u,g){yard();rest(9);const c=cl((t-1.85)/.5),y=1.0*Math.sin(Math.PI*Math.min(c,.5))*(c<.5?1:1)-(c>.5?1.0*(c-.5)*2:0),q=t-1.9,m=muz(A0);mach(A0,t<1.9);
 if(q>=0&&q<.2){const e=q/.2;put(balls[9],lerp(m[0],F0[0]-.5,e),lerp(m[1],1.9,e),lerp(m[2],F0[2]+.5,e))}else if(q>=.2)held(9,F0[0],y,F0[2],-.9);
 Fg.at(F0[0],y,F0[2],-.9);Fg.set(g,{lid:.15,brow:.3,look:[0,c?.5:0],nod:-.3*Math.sin(Math.PI*c),mouth:q<0?say():0});if(q>0)Fg.arm.forEach(a=>a.rotation.x=-1.6*Math.sin(Math.PI*c));wideCam()},
catch(t,u,g,n){yard();mach(A0,0);rest(9);held(9,F0[0],0,F0[2],-.2);Fg.at(...F0,-.2);Fg.set(g,{lid:.02,up:.9,brow:-.5,look:n?[0,-.7]:[0,0],tail:n?2:9,noblink:1});face(u)},
// he carries it back to the machine
bring(t,u,g,n){yard();mach(A0,0);rest(9);const e=cl((n?.5+u/2:u/2)),x=lerp(F0[0],P0[0],e),z=lerp(F0[2],P0[2],e),y=.08*Math.abs(Math.sin(g*9)),r=PR;held(9,x,y,z,r);Fg.at(x,y,z,r);Fg.set(g,{lid:n?.1:.3,brow:n?-.4:.1,up:n?.7:0,look:[0,0],tail:6});wideCam()},
// he drops it in the tube, and it fires again
load(t,u,g){yard();rest(9);const P=P0,r=PR,m=muz(A0),d=cl((t-1.2)/.4),fired=t>2.2;mach(A0,t>1.6&&!fired);if(t<=1.6)put(balls[9],lerp(P[0]+Math.sin(r)*.76,m[0],d),lerp(.86,m[1]+.1,d)+.2*Math.sin(Math.PI*d),lerp(P[2]+Math.cos(r)*.76,m[2],d));
 if(fired){const q=cl((t-2.2)/.5);put(balls[9],lerp(m[0],1.9,q),lerp(m[1],.13,q)+.6*Math.sin(Math.PI*q),lerp(m[2],1.8,q))}
 Fg.at(...P,fired?r-1.6*ez((t-2.2)/.3):r);Fg.set(g,{lid:fired?.05:.3,brow:fired?-.3:.1,up:fired?.7:0,nod:.25*Math.sin(Math.PI*d),mouth:say(),tail:fired?9:3});wideCam()},
// it fires, he fetches, twice over
again(t,u,g){yard();rest(9);const P=P0,E=[1.9,0,1.8],cyc=(t%1.4)/1.4,out=cyc<.5,e=out?ez(cyc*2):1-ez((cyc-.5)*2),x=lerp(P[0],E[0]-.8,e),z=lerp(P[2],E[2],e),y=.1*Math.abs(Math.sin(g*14)),r=out?1.5:-1.5;
 mach(A0,cyc>.9||cyc<.05);if(out){const q=cl(cyc*4);put(balls[9],lerp(LP[0],E[0],q),.13+.8*Math.sin(Math.PI*q),lerp(LP[2],E[2],q))}else held(9,x,y,z,r);
 Fg.at(x,y,z,r);Fg.set(g,{lid:.2,brow:-.2,up:.4,look:[0,0],mouth:say(),tail:8});wideCam()},
tired(t,u,g,n){yard();mach();rest(9);bird(FENCE,.6,n?hop(t,t<1.4):0,n?.25:0);Fg.at(.4,0,.9,-.1,1);Fg.set(g,{lid:.8,brow:-.2,look:[0,-.3],nod:.25,mouth:say(),tail:.3});
 n?dolly([-.1,3.3,.3],[-.15,3.3,0],[-.45,3.42,-2.7],[-.45,3.42,-2.7],u,30):dolly([.5,1.6,5.4],[.5,1.6,5.0],[.5,.9,.9],[.5,.9,.9],u,40)},
rule(t,u,g){yard();mach();rest(9);Fg.at(.4,0,.9,0);Fg.set(g,{lid:.35,brow:.8,look:[0,0],mouth:say()});dolly([.45,1.3,4.0],[.45,1.3,3.5],[.4,1.05,.9],[.4,1.05,.9],u)},
// a kennel has appeared on the right of the lawn, and something in it opens its eyes
kennel(t,u,g,n){yard();mach();rest(9);put(kennel,4.3,0,-.2,-.6);kennel.eyes.visible=!!(n&&t>.3&&!(t>1.4&&t<1.55));const r=ez(t/.5);Fg.at(.4,0,.9,n?1.3:1.3*r);Fg.set(g,{lid:.05,up:.8,brow:-.5,look:[0,0],mouth:say(),noblink:1});
 n?dolly([2.9,1.2,5.8],[3.1,1.1,5.0],[4.1,.9,.2],[4.1,.9,.2],u,38):look([1.9,1.9,11],[2.2,1.1,.2],50)},
}};
