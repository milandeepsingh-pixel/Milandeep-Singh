/* The robot in the header.
   pose(t) draws the whole picture for one moment t, in seconds, and keeps no state of its own.
   That makes any frame reproducible, so it can be paused, jumped to or tested. */
(() => {
const $=i=>document.getElementById(i);
/* The scene. pose(t) draws the whole picture for a moment t, in seconds.
   Four lessons of LESSON seconds each, then the robot waves, then it resets. */
const LESSON=3.6,WAVE=5,RESET=.9,TOTAL=LESSON*4+WAVE+RESET;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)};
const span=(t,a,b)=>ease((t-a)/(b-a)),mix=(a,b,f)=>a+(b-a)*f,rad=Math.PI/180;
const set=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])};
const WIRES=[[[596,470],[596,330],[550,330],[550,290]],[[616,470],[616,290],[608,278]],[[694,470],[694,440],[800,440]],[[652,470],[652,334]]];
const len=p=>p.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
$('wires').innerHTML=WIRES.map(p=>{const d='M'+p.join('L');return `<path d="${d}" stroke="#bcbcbc"/><path d="${d}" stroke="#ee7a5f" class="on"/>`}).join('');
const on=[...document.querySelectorAll('#wires .on')],fan=[...$('fan').children],lamps=[...$('lamps').children],bars=[...$('mouth').children],marks=[...document.querySelectorAll('#kinds i')];

function arm(id,x,y,a,b,grip){
 const ex=x+118*Math.cos(a*rad),ey=y+118*Math.sin(a*rad),hx=ex+112*Math.cos(b*rad),hy=ey+112*Math.sin(b*rad);
 const l=(p,q,r,s,w,c)=>`<path d="M${p.toFixed(1)} ${q.toFixed(1)}L${r.toFixed(1)} ${s.toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 const f=s=>`<path transform="rotate(${s*grip})" d="M8 ${s*8}q20 ${s*20} 44 ${s*8}" fill="none" stroke="#161616" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
 $(id).innerHTML=`<g transform="translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${b.toFixed(1)})">${f(1)}${f(-1)}</g>`
  +l(x,y,ex,ey,42,'#e6e6e6')+l(x-4,y-3,ex-4,ey-3,30,'#fff')+l(ex,ey,hx,hy,36,'#e6e6e6')+l(ex-3,ey-3,hx-3,hy-3,25,'#fff')
  +`<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="24" fill="#e6e6e6"/><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="11" fill="#161616"/><circle cx="${x}" cy="${y}" r="27" fill="#e6e6e6"/><circle cx="${x}" cy="${y}" r="12" fill="#161616"/>`;
}

function pose(t){
 const now=Math.floor(t/LESSON),u=t-now*LESSON,end=t-LESSON*4,back=span(end,WAVE,WAVE+RESET),fresh=span(end,.5,1.2);
 const got=[0,1,2,3].map(i=>span(t-i*LESSON,2.4,3)*(1-back));
 let look=[-14,8];
 fan.forEach((c,i)=>{
  const a=-37.5+25*i,s=t-i*LESSON,r=190-150*(s>.35?1-fresh:0);
  set(c,{transform:`translate(${206+r*Math.sin(a*rad)} ${540-r*Math.cos(a*rad)}) rotate(${a})`,visibility:s>.35&&fresh<.02?'hidden':'visible'});
 });
 const flying=now<4&&u>.35&&u<2.6;
 set($('fly'),{visibility:flying?'visible':'hidden'});
 if(flying){
  const a=-37.5+25*now,up=span(u,.35,.95),go=span(u,1.4,2),down=span(u,2.05,2.5);
  const x0=222+190*Math.sin(a*rad),y0=540-190*Math.cos(a*rad),x1=262+now*12,y1=250;
  const x=mix(mix(x0,x1,up),652,go),y=mix(mix(y0,y1,up),390,go)-60*Math.sin(Math.PI*go)+160*down;
  set($('fly'),{transform:`translate(${x} ${y}) rotate(${a*(1-up)}) scale(${mix(1+.12*up,.86,go)})`});
  set($('flyCard'),{href:'#c'+now});
  const p=span(u,.95,1.2);set($('tick'),{transform:`translate(48 66) scale(${p*(1+.35*Math.sin(Math.PI*clamp((u-1.05)/.3)))})`});
  look=[clamp((x-652)/28,-14,14),clamp((y-240)/14,-9,13)];
 }else if(end>0)look=[0,0];else if(u>=2.6)look=now==2?[12,8]:[0,2];
 on.forEach((p,i)=>{const L=len(WIRES[i]);set(p,{'stroke-dasharray':`${(L*got[i]).toFixed(1)} 999`,visibility:got[i]>.01?'visible':'hidden'})});
 lamps.forEach((l,i)=>set(l,{fill:got[i]>.5?'#ee7a5f':'#bcbcbc'}));
 for(const e of['earL','earR'])set($(e),{fill:got[0]>.5?'#ee7a5f':'#b0b0b0'});
 const hear=span(t,2.8,3)*(1-span(t,LESSON-.05,LESSON+.3));
 set($('waves'),{opacity:Math.max(hear*(.6+.4*Math.sin(t*14)),0).toFixed(2)});
 set($('rings'),{opacity:got[1].toFixed(2)});
 const blink=got[1]>.99&&t%3.1>2.95?.1:1,open=mix(.1,1,got[1])*blink;
 [['eyeL','irisL',604],['eyeR','irisR',700]].forEach(([e,i,x])=>{set($(e),{transform:`translate(${x} 240) scale(1 ${open.toFixed(3)})`});set($(i),{transform:`translate(${look[0].toFixed(1)} ${look[1].toFixed(1)})`,visibility:got[1]>.3?'visible':'hidden'})});
 const wave=end>0?span(end,.1,.7)*(1-span(end,WAVE-.9,WAVE)):0,talk=got[3]>.9&&(end<2.2);
 bars.forEach((b,i)=>{const h=talk?5+9*Math.abs(Math.sin(t*11+i*1.3)):got[3]>.5?4+(2-Math.abs(i-2))*2:1;set(b,{d:`M${628+i*12} ${312-h}V${312+h}`})});
 const try1=span(t-2*LESSON,2.8,3.3)*(1-span(t-2*LESSON,3.9,4.5)),lift=Math.max(try1*.75,wave);
 arm('armL',516,440,122,mix(7,3,wave),14);
 arm('armR',790,440,mix(57,30,lift),mix(173,268,lift)+wave*14*Math.sin(end*5.5),mix(8,30,lift));
 const text=now==3&&end<=0?'Following up':'All caught up',b=(now==3&&end<=0?span(u,2.9,3.1):end>0?span(end,.0,.2)*(1-span(end,WAVE-.5,WAVE)):0);
 if($('say').textContent!=text)$('say').textContent=text;
 set($('bubble'),{opacity:b.toFixed(2)});
 marks.forEach((m,i)=>{m.style.transform=`scaleX(${end>0?1-back:i<now?1:i==now?clamp(u/LESSON):0})`});
}

/* Playback: runs only while on screen; still picture when the visitor prefers less motion */
const calm=matchMedia('(prefers-reduced-motion:reduce)'),btn=$('pause');
let t=LESSON*4+1.4,last=0,playing=!calm.matches,seen=true,raf=0;
const tick=n=>{raf=0;if(!playing||!seen)return;t=(t+Math.min(.05,(n-last)/1e3))%TOTAL;last=n;pose(t);raf=requestAnimationFrame(tick)};
const run=()=>{btn.textContent=playing?'Pause animation':'Play animation';if(playing&&seen&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
pose(t);run();
btn.onclick=()=>{playing=!playing;run()};
document.querySelectorAll('#kinds button').forEach((b,i)=>b.onclick=()=>{if(calm.matches&&!playing){t=i*LESSON+3.3}else{t=i*LESSON+.2;playing=true}pose(t);run()});
calm.addEventListener?.('change',()=>{playing=!calm.matches;if(!playing)t=LESSON*4+1.4;pose(t);run()});
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;run()});io.observe($('scene'));
})();
