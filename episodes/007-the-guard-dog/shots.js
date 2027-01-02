// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode, n = 1 for a later line on the same shot.
export const night=['hook','robin','creep','ball','awake','stare','wag','kick','fetch','back','bowl','eat','some','door','fit'];
export const wide={};
export default k=>{const {Fg,Dog,garden,bin,padlock,robin,balls,kennel,bowl,backwall,flood,put,look,dolly,cl,ez,lerp,talk}=k;
const say=()=>.95*talk('fig');
// the night after episode 6: the launcher and its balls are gone (one ball was missed), bin locked, the kennel on the right by the flower bed,
// a dog bowl in front of it, and a very large dog asleep in front of the bin
const BX=1.7,BZ=-1.75,HANG=[BX,1.836,BZ+.668],HOME=[-1.1,0,.5],FENCE=[-.45,3.1,-2.7],RS=1.4;
const DS=[1.9,0,-.1],STEP=[-.5,0,.9],B0=[-.14,.13,1.28],BW=[3.1,0,1.5],EAT=[2.25,0,1.75];
const yard=(food=1)=>{garden.visible=true;flood.position.set(-2.35,2.6,-.5);put(bin,BX,0,BZ);bin.hasp(1);put(padlock,...HANG);padlock.open(0);put(kennel,4.3,0,-.2,-.6);kennel.eyes.visible=false;put(bowl,...BW);bowl.food.scale.y=food;bowl.food.visible=food>.05;flood.target.position.set(1.2,.6,-.6)};
const hop=(t,on=1)=>on?.07*Math.abs(Math.sin(t*17)):0;
const bird=(p,r=.2,h=0,tip=0)=>{put(robin,p[0],p[1]+h,p[2],r,RS);robin.rotation.x=tip};
const ball=(x,y,z)=>put(balls[0],x,y,z);
// the ball in the dog's mouth, for a dog standing at (x,y,z) turned r
const inMouth=(x,y,z,r)=>ball(x+Math.sin(r)*1.55,y+1.42,z+Math.cos(r)*1.55);
const two=()=>look([.7,1.8,9.2],[.7,1.2,0],52);
const TOF=1.1,TOD=-1.15; // Fig turned towards the dog, the dog turned towards Fig
return {
hook(t,u,g,n){yard();ball(...B0);Dog.at(...DS,.2);Dog.set(g,{lie:1,sleep:1});Fg.at(...HOME,.6);Fg.set(g,{lid:.1,brow:-.3,up:.6,look:[.6,.1],turn:.5,mouth:say()});n?dolly([1.4,1.6,6.8],[1.5,1.6,6.4],[1.85,1.15,-.8],[1.85,1.15,-.8],u,40):look([.4,2.0,10.6],[.4,1.3,-.2],46)},
robin(t,u,g){yard();ball(...B0);Dog.at(...DS,.2);Dog.set(g,{lie:1,sleep:1});bird(FENCE,.2,0);Fg.at(...HOME,.3);Fg.set(g,{lid:.25,brow:.5,look:[.4,.8],nod:-.3,turn:.3,mouth:say()});dolly([-.3,1.5,7.6],[-.4,1.5,7.2],[-.8,1.85,-.6],[-.8,1.85,-.6],u,42)},
// on tiptoe across the front of the lawn
creep(t,u,g,n){yard();ball(...B0);Dog.at(...DS,.2);Dog.set(g,{lie:1,sleep:1});const e=n?.45+.55*cl(t/3.2):.45*cl(t/2.6),x=lerp(HOME[0],STEP[0],e),z=lerp(HOME[2],STEP[2],e);Fg.at(x,.05*Math.abs(Math.sin(g*6)),z,1.1);Fg.set(g,{lid:.2,brow:.3,look:[.3,0],mouth:say()});two()},
ball(t,u,g){yard();ball(B0[0],.1,B0[2]);balls[0].scale.set(1.15,.7,1.15);Dog.at(...DS,.2);Dog.set(g,{lie:1,sleep:1});Fg.at(...STEP,.5);Fg.set(g,{lid:.02,up:.9,brow:-.5,look:[0,-.6],nod:.2,mouth:say(),noblink:1});dolly([-.2,1.1,5.6],[-.2,1.05,5.2],[-.3,.85,1.0],[-.3,.85,1.0],u)},
awake(t,u,g,n){yard();ball(...B0);const up=n?ez((t-.3)/.9):0,tr=n?ez((t-1.4)/.8):0;Dog.at(...DS,lerp(.2,TOD,tr));Dog.set(g,{lie:1-up,sleep:0});Fg.at(...STEP,1.1);Fg.set(g,{lid:.02,up:.9,brow:-.5,look:[.5,.3],mouth:say(),noblink:1});
 n?two():dolly([2.2,1.2,5.5],[2.2,1.2,5.1],[2.0,1.05,.8],[2.0,1.05,.8],u,40)},
stare(t,u,g,n){yard();ball(...B0);Dog.at(...DS,TOD);Dog.set(g,{nod:.15});Fg.at(...STEP,TOF);Fg.set(g,{lid:.05,up:.8,brow:-.5,look:n?[0,0]:[.2,.4],nod:n?0:-.2,mouth:say(),noblink:!n});if(n)Fg.at(...STEP,.2);
 n?dolly([-.4,1.3,4.6],[-.4,1.3,4.2],[-.5,1.0,.9],[-.5,1.0,.9],u):two()},
wag(t,u,g,n){yard();ball(...B0);Dog.at(...DS,TOD);Dog.set(g,{wag:1,tongue:1,nod:n?.45:.15,tilt:n?.15:0});Fg.at(...STEP,TOF);Fg.set(g,{lid:.2,brow:-.2,up:.5,look:n?[.2,-.5]:[.3,.3],mouth:say()});
 n?dolly([.5,1.5,8.2],[.5,1.5,7.8],[.5,1.1,.4],[.5,1.1,.4],u,46):two()},
// he kicks the ball away to the right
kick(t,u,g){yard();const q=cl((t-.9)/.8),sw=Math.sin(Math.PI*cl((t-.6)/.5)),BL=[2.9,.13,2.9];ball(lerp(B0[0],BL[0],q),.13+1.1*Math.sin(Math.PI*q),lerp(B0[2],BL[2],q));Dog.at(...DS,TOD+1.5*ez(q));Dog.set(g,{wag:1,tongue:1,nod:.3-.4*q});
 Fg.at(STEP[0]+.15*sw,.12*sw,STEP[2]+.15*sw,TOF);Fg.set(g,{lid:.2,brow:.3,look:[.3,-.3],mouth:say()});two()},
fetch(t,u,g){yard();const e=ez(t/1.5),x=lerp(DS[0],1.7,e),z=lerp(DS[2],1.95,e),y=.28*Math.abs(Math.sin(t*10.5))*(e<1),r=.9;ball(2.9,.13,2.9);if(e>=1)inMouth(x,0,z,r);Dog.at(x,y,z,r);Dog.set(g,{wag:1,tongue:e<1,nod:e>=1?.1:.2});
 Fg.at(...STEP,1.3);Fg.set(g,{lid:.1,up:.6,brow:-.2,look:[.5,0],mouth:say()});look([1.4,2.0,10.6],[1.4,1.2,.9],46)},
// back he comes, and the ball is put down at Fig's feet
back(t,u,g,n){yard();const P=[2.1,0,.3],drop=n||t>1.6;Dog.at(...P,TOD);Dog.set(g,{wag:1,tongue:drop,nod:drop?.4:.1,tilt:n?.15*Math.sin(t*3):0});drop?ball(.2,.13,.95):inMouth(...P,TOD);
 Fg.at(...STEP,TOF);Fg.set(g,{lid:n?.35:.15,brow:n?.3:-.2,up:n?0:.5,look:n?[0,0]:[.2,-.2],mouth:say()});if(n)Fg.at(...STEP,.3);two()},
bowl(t,u,g){yard();const P=[2.1,0,.3];Dog.at(...P,TOD);Dog.set(g,{wag:1,tongue:1,nod:.4});ball(.2,.13,.95);Fg.at(...STEP,TOF);dolly([.7,1.5,5.2],[.9,1.4,4.8],[3.2,.7,1.5],[3.2,.7,1.5],u,36)},
// kick, eat, kick, eat: the dog goes left after the ball and brings it back each time
eat(t,u,g,n){const food=n?.45:1-.25*cl(t/3);yard(food);const bite=n?.5+.5*Math.sin(t*7):cl(Math.sin((t-.5)*5.7));
 if(n){Dog.at(.3,0,1.0,.5);Dog.set(g,{wag:1,tongue:1,lie:1});ball(1.75,.13,1.35)}
 else{const cyc=(t%1.1)/1.1,out=cyc<.5,e=out?ez(cyc*2):1-ez((cyc-.5)*2),x=lerp(.7,-1.1,e),z=lerp(1.2,1.6,e),r=out?-1.5:1.5,y=.25*Math.abs(Math.sin(t*11));Dog.at(x,y,z,r);Dog.set(g,{wag:1,tongue:out});
  if(out){const q=cl(cyc*3.2);ball(lerp(1.5,-1.9,q),.13+.7*Math.sin(Math.PI*q),lerp(1.5,2.4,q))}else inMouth(x,y,z,r)}
 Fg.at(...EAT,1.15);Fg.set(g,{lid:.3,brow:.2,look:[0,-.4],nod:.55*bite,mouth:n?say():0});n?dolly([2.5,1.4,6.8],[2.6,1.4,6.4],[2.7,.9,1.6],[2.7,.9,1.6],u,40):look([1.0,2.0,10.4],[1.0,1.2,.9],52)},
some(t,u,g){yard(0);Dog.at(.3,0,1.0,.5);Dog.set(g,{lie:1,sleep:1});ball(1.45,.13,2.1);Fg.at(...EAT,-.3);Fg.set(g,{lid:.55,brow:.2,look:[-.4,-.2],turn:-.3,mouth:say(),tilt:.06});dolly([1.6,1.6,7.8],[1.6,1.6,7.4],[1.6,1.0,1.3],[1.6,1.0,1.3],u,44)},
// seen from the garden, looking at the back of the house: the dog trots to the door, and there is a flap in it
door(t,u,g,n){yard(0);garden.lamp.on(.12);flood.position.set(0,5.5,1.5);flood.target.position.set(0,.8,6.4);put(backwall,0,0,6.5,3.14);backwall.win.color.set(0xffd98a);
 const e=n?1:ez(t/1.6),z=lerp(2.2,4.55,e);n?Dog.at(1.9,0,5.2,-1.1):Dog.at(lerp(.4,.1,e),.2*Math.abs(Math.sin(t*10))*(e<1),z,0);Dog.set(g,{wag:1,nod:n?.5:0,tilt:n?.12*Math.sin(t*3):0});backwall.flap.rotation.x=n?.3*Math.sin(t*6)*Math.exp(-t*.6):0;ball(.9,.13,1.9);
 Fg.at(-.7,0,2.0,3.5);Fg.set(g,{lid:.15,up:.5,brow:-.2,turn:n?-1.2:-1.0,look:[0,0],mouth:say()});Fg.g.visible=!n;n?dolly([-.3,1.7,-1.2],[-.2,1.6,-.4],[.35,1.0,6.3],[.35,1.0,6.3],u,32):look([-.2,1.7,-2.2],[-.1,1.3,6.5],50)},
fit(t,u,g){yard(0);garden.lamp.on(.12);flood.position.set(0,5.5,1.5);flood.target.position.set(0,.8,6.4);put(backwall,0,0,6.5,3.14);backwall.win.color.set(0xffd98a);Dog.at(.1,0,4.55,0);Dog.set(g,{wag:1,lie:1,nod:.5});backwall.flap.rotation.x=.5+.2*Math.sin(t*5);ball(.9,.13,1.9);
 const r=ez((t-1.5)/.5);Fg.at(-.7,0,2.0,3.5-.3*r);Fg.set(g,{lid:lerp(.15,.5,r),brow:.6*r,up:.5*(1-r),turn:-1.2*(1-r),look:[0,0],mouth:say(),tilt:.07*r});dolly([-.2,1.5,-2.3],[-.2,1.4,-1.9],[-.1,1.1,6.5],[-.1,1.1,6.5],u,50)},
}};
