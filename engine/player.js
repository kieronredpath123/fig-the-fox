// Plays one episode: ?ep=<folder>. draw(seconds) paints a frame, captions included.
import {R,S,cam,hemi,sun,kit,view} from './stage.js';
const id=new URLSearchParams(location.search).get('ep');
const SC=await(await fetch(`/episodes/${id}/script.json`)).json();
const EV=await(await fetch(`/out/${id}/timing.json`)).json();
const EP=await import(`/episodes/${id}/shots.js`);
let mouthNow=()=>0;kit.talk=who=>mouthNow(who);   // talk('dave') = how open Dave's mouth should be right now
const SH=EP.default(kit);
// ---------- timeline
const shots=[];EV.forEach((e,i)=>{const end=i+1<EV.length?EV[i+1].t:e.t+e.d+e.g;const n=i&&EV[i-1].shot==e.shot?1:0;shots.push({...e,end,n})});
window.DUR=shots.at(-1).end;
const HL=new Set((SC.highlight??[]).map(w=>w.toUpperCase()));
// When each word starts: spread the words over the voiced time by length, then after punctuation snap to where the voice picks up again.
function wordTimes(s,w){
  const len=w.map(x=>x.length+1),total=len.reduce((a,b)=>a+b,0),ps=s.pauses??[];
  const voiced=s.d-ps.reduce((a,p)=>a+p[1]-p[0],0);let c=0;
  return w.map((x,i)=>{let at=voiced*c/total;for(const p of ps)if(at>=p[0]-.02)at+=p[1]-p[0];c+=len[i];
    if(i&&/[.!?,]$/.test(w[i-1])){const near=ps.map(p=>p[1]).sort((a,b)=>Math.abs(a-at)-Math.abs(b-at))[0];if(near!=null&&Math.abs(near-at)<.6)at=near}
    return s.t+at});
}
const chunk=shots.map(s=>{const w=s.text.split(' ').filter(x=>x!='...'),at=wordTimes(s,w);let out=[],cur=[];
  w.forEach((x,i)=>{cur.push({x,a:at[i]});const nx=w[i+1];if(!nx||/[.!?,]$/.test(x)||cur.map(q=>q.x).join(' ').length+nx.length>15){out.push(cur);cur=[]}});return out});
const O=document.getElementById('o').getContext('2d');
window.draw=g=>{let i=shots.findLastIndex(s=>g>=s.t-(s.n?0:.06));i=Math.max(0,i);const s=shots[i];mouthNow=who=>s.who==who?s.mouth?.[Math.floor((g-s.t)*24)]??0:0;kit.all.forEach(o=>o.visible=false);kit.garden.lamp.on(0);kit.bbq.sausages.forEach(x=>x.visible=true);kit.bin.lid.rotation.x=0;kit.bin.hasp(0);kit.bin.rotation.z=0;
 const n=EP.night?.includes(s.shot);hemi.intensity=n?.42:1.2;S.environmentIntensity=n?.05:.22;kit.garden.night(n);kit.door10.night(n);kit.lamp10.intensity=0;hemi.color.set(n?0x8fa0e8:0xfff4e4);sun.intensity=n?.95:2.6;sun.color.set(n?0xaebcff:0xfff0d8);
 const t=Math.max(0,g-s.t);S.background=new kit.T.Color(n?0x1a2146:0x9fd8f5);view.wide=EP.wide?.[s.shot]??0;SH[s.shot](t,t/(s.end-s.t),g,s.n);kit.bin.bags.visible=kit.bin.lid.rotation.x<-.6;R.render(S,cam);if(kit.NEW){O.filter='saturate(1.25) contrast(1.06)';O.drawImage(R.domElement,0,0);O.filter='none';const v=O.createRadialGradient(540,900,700,540,960,1250);v.addColorStop(0,'rgba(20,10,40,0)');v.addColorStop(1,'rgba(20,10,40,.38)');O.fillStyle=v;O.fillRect(0,0,1080,1920)}else O.drawImage(R.domElement,0,0);
 // captions
 const ch=chunk[i];let c=ch.findLast(c=>g>=c[0].a);if(c&&g<s.t+s.d+.35){const who=s.who!='fig';let fs=who?104:92;O.font=`900 ${fs}px ${kit.F}`;O.lineJoin='round';const W=c.map(w=>w.x.toUpperCase()),sp=26,ws=W.map(w=>O.measureText(w).width),tw=ws.reduce((a,b)=>a+b,0)+sp*(W.length-1),k=Math.min(1,960/tw)*(1+.12*(1-kit.ez((g-c[0].a)/.12)));O.save();O.translate(540,1330);O.scale(k,k);let x=-tw/2;W.forEach((w,j)=>{const on=HL.has(w.replace(/[^A-Z0-9']/g,''));O.strokeStyle='#1b2030';O.lineWidth=26;O.strokeText(w,x,0);O.fillStyle=who?'#8fe3ff':on?'#ff8f7d':'#fff';O.fillText(w,x,0);x+=ws[j]+sp});O.restore()}
 if(g<2.3&&SC.card[0]){O.font=`900 66px ${kit.F}`;O.textAlign='center';O.fillStyle='#fffaf0';O.beginPath();O.roundRect(130,250,820,190,36);O.fill();O.fillStyle='#1b2030';O.fillText(SC.card[0],540,330);O.fillStyle='#c92f45';O.fillText(SC.card[1],540,405);O.textAlign='left'}
};
window.ready=1;
