// One function per shot id in script.json. t = seconds into the line, u = 0..1 through it, g = seconds into the episode, n = 1 for a second line on the same shot.
export const night=['hook','grill','chef','brief','go','flap','snatch','hot','again','system','pay','thief','count','machine'];
export const wide={};
export default k=>{const {Fg,Man,garden,bin,padlock,bbq,sausage,loose,robin,chairs,bunting,launcher,flood,put,look,dolly,cl,ez,lerp,talk}=k;
const say=()=>.95*talk('fig');
// the garden dressed for a party: flags on the fence, the three chairs from episode 4, a barbecue on the lawn. Bin locked, sprinkler down.
const BX=1.7,BZ=-1.75,HANG=[BX,1.836,BZ+.668],HOME=[-1.5,0,.5],Q=[.6,0,.2],FENCE=[-.45,3.1,-2.7],RS=1.4;
// taken = how many sausages have left the grill (0 to 3)
const yard=(g,taken=0)=>{garden.visible=true;put(bin,BX,0,BZ);bin.hasp(1);put(padlock,...HANG);padlock.open(0);put(bunting,0,0,0);put(chairs[0],2.5,0,1.1,-.5);put(chairs[1],3.4,0,.3,-.8);put(chairs[2],3.1,0,2.1,-1.1);
 put(bbq,...Q);bbq.sausages.forEach((s,i)=>s.visible=i>=taken);bbq.glow.emissiveIntensity=1.6+.4*Math.sin(g*7);bbq.smoke.forEach((q,i)=>{const p=(g*.35+i/6)%1;q.position.set(.15*Math.sin(i*2+g),1.75+p*1.5,.1*Math.cos(i*3+g));q.scale.setScalar(.12+.2*p)});flood.target.position.set(1.2,.6,-.6)};
const hop=(t,on=1)=>on?.07*Math.abs(Math.sin(t*17)):0;
const bird=(p,r=.2,h=0,tip=0)=>{put(robin,p[0],p[1]+h,p[2],r,RS);robin.rotation.x=tip};
// the man in slippers cooks at the barbecue, facing it from the right; when the robin lands on his hood he staggers off to the right, arms up
const COOK=[1.6,0,.2],AWAY=[2.45,0,.45],TEND=[-.9,.1,.7],UP=[-2.5,.5,.4],HOOD=3.55;
const cook=g=>{Man.at(...COOK,-1.57);Man.set(g,{l:TEND,r:[-.9+.1*Math.sin(g*3),.1,.7],nod:.3})};
const flail=(g,x=AWAY[0],z=AWAY[2])=>{const w=.03*Math.sin(g*40);Man.at(x+w,0,z,-1.57+.4*Math.sin(g*6));Man.set(g,{l:[-2.5+.4*Math.sin(g*20),.5,.4],r:[-2.5+.4*Math.cos(g*20),.5,.4]});bird([x+w,HOOD,z],0,hop(g))};
// Fig's spot on the lawn where the sausages pile up, and the jump to the grill from its left side
const SPOT=[-1.0,0,.9],PILE=[[-.75,0,1.65,.3],[-.45,0,1.45,-.4],[-.9,0,1.95,.1]];
const pile=n=>{for(let i=0;i<n;i++)put(loose[i],PILE[i][0],PILE[i][1],PILE[i][2],PILE[i][3],.72)};
const jump=(g,t,t0,i)=>{const j=cl((t-t0)/.9),sn=Math.sin(Math.PI*j),h=.8*sn,x=lerp(-.9,-.27,sn**.5),got=j>=.5;Fg.at(x,h,.1,1.57);Fg.set(g,{lid:.15,brow:.4,look:[0,got?0:.4],nod:got?0:-.2,mouth:got?0:say()});Fg.arm.forEach(a=>a.rotation.x=-2.4*sn);
 if(got)put(loose[i],x+.62,h+.72,.1,0,.72),loose[i].rotation.y=1.57;return got};
const party=()=>look([.45,2.1,10.2],[.45,1.45,-.4],46);
return {
hook(t,u,g,n){yard(g);cook(g);bird(FENCE);Fg.at(...HOME,.3);Fg.set(g,{lid:n?.4:.2,brow:.5,look:n?[0,0]:[.6,.2],turn:n?0:.4,mouth:say()});n?dolly([-1.1,1.3,4.4],[-1.2,1.3,4.0],[-1.45,1.0,.5],[-1.45,1.0,.5],u):party()},
grill(t,u,g){yard(g);cook(g);Man.at(2.15,0,.2,-1.57);Fg.at(...HOME,.3);dolly([.45,3.8,3.5],[.5,3.7,3.2],[.5,1.45,.2],[.5,1.45,.2],u,42)},
chef(t,u,g,n){yard(g);cook(g);Fg.at(...HOME,.3);Fg.set(g,{mouth:say()});dolly([-.9,1.8,5.2],[-.7,1.8,4.8],[1.1,1.75,.2],[1.1,1.75,.2],n?.5+u/2:u/2,40)},
brief(t,u,g,n){yard(g);cook(g);bird(FENCE,.2,hop(t,t>2.3&&t<3.1),.15*(t>2.3&&t<3.1));Fg.at(...HOME,.3);Fg.set(g,{lid:.25,brow:.5,look:[.4,.8],nod:-.3,turn:.3,mouth:say()});dolly([-.3,1.5,7.2],[-.4,1.5,6.8],[-.85,1.6,-.6],[-.85,1.6,-.6],n?.5+u/2:u/2,42)},
// the robin flies from the fence to the top of the man's hood
go(t,u,g){yard(g);const e=ez((t-.3)/.9);if(e<1){cook(g);bird([lerp(FENCE[0],COOK[0],e),lerp(FENCE[1],HOOD,e)+.6*Math.sin(Math.PI*e),lerp(FENCE[2],COOK[2],e)],1.2,0,.2)}else flail(g,COOK[0],COOK[2]);Fg.at(...HOME,.3);Fg.set(g,{lid:.2,brow:.4,look:[.6,.5],turn:.4,mouth:say()});party()},
flap(t,u,g){yard(g);const e=ez(t/.8);flail(g,lerp(COOK[0],AWAY[0],e),lerp(COOK[2],AWAY[2],e));Fg.at(...HOME,.3);Fg.set(g,{mouth:say()});dolly([.2,2.0,7.0],[.4,2.0,6.7],[1.9,2.2,.4],[1.9,2.2,.4],u,44)},
snatch(t,u,g){const got=jump(g,t,.9,0);yard(g,got?1:0);flail(g);look([-1.3,1.8,6.4],[-.05,1.3,.1],44)},
// the sausage is hot: it is on the grass and Fig is hopping
hot(t,u,g,n){yard(g,1);flail(g);pile(1);Fg.at(SPOT[0],n?0:.18*Math.abs(Math.sin(t*9)),SPOT[2],.3);Fg.set(g,{lid:n?.5:.05,brow:n?.1:-.5,up:n?0:.8,look:n?[0,0]:[.2,-.5],mouth:say()});dolly([-1.0,1.35,4.6],[-1.0,1.3,4.3],[-.9,.8,1.1],[-.9,.8,1.1],n?1:u)},
again(t,u,g){const go=t>1.9,got=go?jump(g,t,2.1,1):0;yard(g,got?2:1);flail(g);pile(1);if(!go){Fg.at(...SPOT,.3);Fg.set(g,{lid:.3,brow:.45,look:[.4,.1],mouth:say()})}look([-1.3,1.8,6.4],[-.05,1.3,.1],44)},
system(t,u,g){yard(g,3);flail(g);pile(3);Fg.at(...SPOT,.3);Fg.set(g,{lid:.4,brow:.5,look:[.1,-.3*(1-cl(t-1))],mouth:say(),tilt:.06});dolly([-.9,2.2,6.4],[-.9,2.15,6.1],[-.85,.6,1.3],[-.85,.6,1.3],u)},
// the robin comes back for his wages and lands by the pile
pay(t,u,g){yard(g,3);const e=ez((t-.2)/.9),LAND=[-.1,0,1.7];if(e<1){Man.at(...AWAY,-1.57);Man.set(g,{l:UP,r:UP})}else cook(g);bird([lerp(AWAY[0],LAND[0],e),lerp(HOOD,0,e)+.5*Math.sin(Math.PI*e),lerp(AWAY[2],LAND[2],e)],-1.2,e<1?0:hop(t,t<1.5),.1);pile(3);Fg.at(...SPOT,.3);Fg.set(g,{lid:.3,brow:.4,look:[.5,-.2],mouth:say()});
 look([-.6,1.6,6.6],[-.4,.9,1.0],42)},
// he takes a whole sausage and goes over the fence with it
thief(t,u,g,n){yard(g,3);cook(g);const LAND=[-.1,0,1.7],e=n?1:ez((t-.3)/1.6),p=[lerp(PILE[1][0],-.6,e),lerp(.12,4.6,e)+.5*Math.sin(Math.PI*e),lerp(PILE[1][2],-3.4,e)];pile(3);
 if(!n&&t<.3)bird(LAND,-1.2,hop(t));else if(e<1){bird([p[0],p[1]+.1,p[2]],3.0,0,.2);put(loose[1],p[0],p[1]-.05,p[2],.4,.72)}else loose[1].visible=false;
 Fg.at(...SPOT,.3);Fg.set(g,{lid:.1,brow:-.4,up:.7,look:n?[.2,.8]:[.5,.3*e],nod:-.3*e,mouth:say()});look([-.3,1.7,6.4],[-.3,1.6,.4],44)},
count(t,u,g){yard(g,3);cook(g);put(loose[0],...PILE[0].slice(0,3),PILE[0][3],.72);put(loose[2],...PILE[2].slice(0,3),PILE[2][3],.72);Fg.at(...SPOT,.3);Fg.set(g,{lid:.45,brow:.5,look:[.1,0],mouth:say(),tilt:.06});dolly([-.9,2.2,6.4],[-.9,2.15,6.1],[-.85,.6,1.3],[-.85,.6,1.3],u)},
// a machine has appeared by the shed, and it turns to point at him
machine(t,u,g,n){yard(g,3);cook(g);put(loose[0],...PILE[0].slice(0,3),PILE[0][3],.72);put(loose[2],...PILE[2].slice(0,3),PILE[2][3],.72);const a=n?ez((t-.3)/1.2):0;put(launcher,-2.5,0,2.3,lerp(.2,1.25,a));const r=ez(t/.5);Fg.at(...SPOT,.3-(n?1.2:1.2*r));Fg.set(g,{lid:.05,up:.8,brow:-.5,look:[0,0],mouth:say(),noblink:1});
 dolly([1.3,1.8,7.6],[1.2,1.8,7.2],[-1.9,.9,1.5],[-1.9,.9,1.5],n?.5+u/2:u/2,53)},
}};
