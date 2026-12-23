import {monkey,clamp} from './puppet.js';
import {pose,lengths} from './moves.js';
import {effects} from './effects.js';
import {unlock,mute,tone,music} from './sound.js';
import {lessonControls,lessonFrame,lessonPose,showCard,silence} from './lesson.js';
const $=s=>document.getElementById(s);
const stage=$('stage'),ctx=stage.getContext('2d'),moves=$('moves');
const fx=effects(ctx), drag={angle:0,speed:0,target:0,holding:false};
let W,H,dpr,scale,ox,oy,time=0,last=0,paused=false,rig,joints;
let action={name:'',start:0,duration:1},magic=-1,sign=-1;
const buttons=Array.from(moves.querySelectorAll('button'));
let automatic=false,remaining=[],lastMove='';
let learning=false,playAuto=false,portrait=false;
function nextMove(){
  if(!remaining.length)remaining=buttons.map(b=>b.id);
  const choices=remaining.filter(name=>name!==lastMove);
  const name=choices[Math.floor(Math.random()*choices.length)];
  play(name);
}
function setAuto(value){
  automatic=value;
  $('auto').setAttribute('aria-pressed',String(automatic));
  $('auto').title=automatic?'Stop continuous play':'Start continuous play';
}
$('auto').onclick=()=>{
  setAuto(!automatic);
  if(automatic){
    unlock();
    if(paused)pause(false);
    if(learning)showCard();
    else if(!action.name&&!finger)nextMove();
  }
};
lessonControls(()=>{if(paused)pause(false)});
$('mode').onclick=()=>{
  if(paused)pause(false);
  if(!learning)playAuto=automatic;
  learning=!learning;
  setAuto(learning||playAuto);
  $('mode').setAttribute('aria-pressed',String(learning));
  $('mode').title=learning?'Volver a jugar':'Aprender en español';
  $('lesson').hidden=$('card').hidden=!learning;
  moves.hidden=learning;
  action.name='';
  buttons.forEach(b=>b.classList.remove('playing'));
  finger=null;
  Object.assign(drag,{holding:false,speed:0,angle:0,target:0});
  stage.style.cursor='';
  fx.change();
  if(learning)showCard();
  else silence();
  resize();
};
function resize(){
  W=stage.clientWidth;H=stage.clientHeight;dpr=Math.min(devicePixelRatio||1,4,Math.max(1,Math.sqrt(10000000/(W*H))));
  stage.width=Math.round(W*dpr);stage.height=Math.round(H*dpr);
  ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality="medium";
  portrait=matchMedia('(max-aspect-ratio:9/10)').matches;
  ox=W*(learning && !portrait ? .306 : .5);oy=H*.168;
  const bottom=learning?(portrait?$('card').getBoundingClientRect().top-H*.01:$('lesson').getBoundingClientRect().top):moves.getBoundingClientRect().top;
  scale=Math.min((bottom-oy-H*.023)/283,W/(learning&&!portrait?880:334));
  scale=Math.max(.12,scale);
  if(rig)paint(0);
}
function setButton(id,pressed,label){
  const b=$(id);
  b.setAttribute('aria-pressed',String(pressed));
  b.setAttribute('aria-label',label);
  b.title=label;
}
function pause(value){
  paused=value;
  setButton('pause',paused,paused?'Resume':'Pause');
  last=0;
}
$('pause').onclick=()=>{
  pause(!paused);
  if(learning){
    if(paused)silence();
    else showCard();
  }
};
$('sound').onclick=()=>{
  const sound=mute(learning);
  setButton('sound',sound,sound?'Mute sounds':'Turn sounds on');
  if(learning){
    if(sound&&!paused)showCard();
    else silence();
  }
};
const full=$('full');
if(!document.fullscreenEnabled&&!document.documentElement.webkitRequestFullscreen)full.hidden=true;
full.onclick=async()=>{
  try{
    if(document.fullscreenElement||document.webkitFullscreenElement){
      await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
    }else{
      const e=document.documentElement;
      await (e.requestFullscreen||e.webkitRequestFullscreen).call(e);
    }
  }catch{full.hidden=true}
};
for(const evt of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(evt,()=>{
  const on=!!(document.fullscreenElement||document.webkitFullscreenElement);
  setButton('full',on,on?'Exit full screen':'Full screen');
});
function play(name){
  unlock();
  if(paused)pause(false);
  if(name!=='tickle'){
    lastMove=name;
    remaining=remaining.filter(move=>move!==name);
  }
  if(name==='magic')magic=(magic+1)%3;
  if(name==='spin')sign*=-1;
  action={name,start:time,duration:lengths[name],variant:magic,direction:sign,note:-1};
  fx.change();
  buttons.forEach(b=>b.classList.toggle('playing',b.id===name));
}
buttons.forEach(b=>b.onclick=()=>play(b.id));
window.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
  if(learning){
    if(e.key==='ArrowRight')$('forward').click();
    if(e.key==='ArrowLeft')$('back').click();
  }else if(e.key>='1'&&e.key<='6')buttons[Number(e.key)-1]?.click();
  if(e.code==='Space'&&document.activeElement.tagName!=='BUTTON'){
    e.preventDefault();$('pause').click();
  }
});
function coords(e){return {x:(e.clientX-ox)/scale,y:(e.clientY-oy)/scale}}
let finger;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
stage.addEventListener('pointerdown',e=>{
  if(finger||!joints||e.button!==0)return;
  unlock();
  if(paused)pause(false);
  if(learning){showCard();return}
  const a=coords(e);
  if(fx.pop(a)){tone(8,0,.68,-.44);return;}
  const hit=[joints.face,joints.hip,...joints.hands].some(b=>dist(a,b)<80*b.k);
  if(!hit){
    fx.burst(a,'spark',13);
    tone(3+Math.floor(Math.random()*6),0,.6,.18);
    return;
  }
  stage.setPointerCapture(e.pointerId);
  finger={id:e.pointerId,x:a.x,y:a.y,initial:drag.angle};
  stage.style.cursor='grabbing';
});
stage.addEventListener('pointermove',e=>{
  if(finger?.id!==e.pointerId)return;
  const a=coords(e);
  if(!drag.holding&&dist(a,finger)<6)return;
  if(!drag.holding){
    action.name='';buttons.forEach(b=>b.classList.remove('playing'));
    drag.holding=true;
  }
  const maxAngle=clamp(W/scale/500-.24,.34,1.08);
  drag.target=clamp(finger.initial+(finger.x-a.x)/176,-maxAngle,maxAngle);
});
function release(e){
  if(finger?.id!==e.pointerId)return;
  if(!drag.holding&&e.type==='pointerup'){
    play('tickle');fx.burst(joints.face,'heart',8);
  }else if(drag.holding)tone(4,0,.65,.38);
  finger=null;drag.holding=false;stage.style.cursor='';
}
for(const name of ['pointerup','lostpointercapture','pointercancel'])stage.addEventListener(name,release);

function paint(dt){
  if(action.name&&time-action.start>=action.duration){
    action.name='';buttons.forEach(b=>b.classList.remove('playing'));
  }
  if(learning){
    if(dt>0)lessonFrame(dt,automatic);
  }else if(automatic&&!paused&&!action.name&&!finger)nextMove();
  const u=time-action.start;
  if(action.name&&dt>0)music(action,u);
  // Damped pendulum after a drag. Integrate in short steps on slow devices.
  for(let d=dt;d>0;d-=.008){
    const h=Math.min(d,.008);
    const acceleration=drag.holding?190*(drag.target-drag.angle)-22*drag.speed:-15*Math.sin(drag.angle)-1.38*drag.speed;
    drag.speed+=h*acceleration;
    drag.angle+=h*drag.speed;
    drag.angle=clamp(drag.angle,-1.15,1.15);
  }
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  ctx.translate(ox,oy);ctx.scale(scale,scale);
  const width=W/scale;
  const p=pose(time,action,drag,width);
  if(learning)lessonPose(p,portrait);
  ctx.save();
  ctx.translate((W*.5-ox)/scale,0);
  fx.sky(time,width,H/scale,action,u,learning&&!portrait);
  ctx.restore();
  joints=rig(ctx,p,width);
  fx.foreground(time,dt,width,joints,action,u);
}
function loop(ms){
  if(!paused){
    const dt=last?Math.min(.06,(ms-last)*.001):0;
    last=ms;time+=dt;
    paint(dt);
  }
  requestAnimationFrame(loop);
}
async function start(){
  const sheet=$('sheet');
  await sheet.decode();
  rig=monkey(sheet);
  resize();
  window.addEventListener('resize',resize);
  document.addEventListener('visibilitychange',()=>last=0);
  requestAnimationFrame(loop);
}
start();
