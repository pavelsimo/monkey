import {clamp,mix} from './puppet.js';
const {sin,cos,PI}=Math;
export const tau=PI*2;
export const lengths={swing:6.4,bounce:5.25,spin:4.7,dance:7.2,peek:5.6,magic:6.7,tickle:2.5};
export function ease(x){x=clamp(x,0,1);return x*x*(3-2*x)}
const windowed=(t,a,b,r)=>ease((t-a)/r)*ease((b-t)/r);
export const beat=t=>.5-.5*cos(tau*t);
export function pose(t,action,drag,width){
  const idle=sin(t*1.52+.6);
  const p={t,x:18,y:0,z:0,roll:0,pitch:.055*sin(t*1.52),yaw:.03*idle,twist:0,
    sway:-.13+.205*idle,lean:.06*sin(t*1.52-.8),nod:.07+.10*sin(t*1.52-1.6),
    tail:.18*sin(2.6*t+.5)+.07*sin(5*t),arm:[1.32+.14*sin(2*t),.98+.15*sin(2*t+.8)],
    bend:[.93+.10*cos(2*t),.55+.10*sin(2*t)],reach:[.05,-.05],bendZ:[0,0],
    wave:[.13*sin(3*t),.12*sin(3*t+1)],front:[false,false],hide:0};
  const u=t-action.start, f=u/action.duration;
  const w=windowed(u,0,action.duration,.58);
  const l=(from,to,a=w)=>mix(from,to,a);
  function open(a){
    for(let i=0;i<2;i++){
      p.arm[i]=l(p.arm[i],1.62,a);
      p.bend[i]=l(p.bend[i],.14,a);
      p.reach[i]=l(p.reach[i],.25,a);
    }
  }
  switch(action.name){
    case 'swing': {
      const phase=tau*3*f;
      const limit=clamp((width/2-65)/230,.30,1.08);
      p.sway=l(p.sway,-.13+limit*sin(phase));
      p.lean=l(p.lean,-.28*cos(phase));
      p.pitch+=.33*w*cos(phase);
      p.nod-=w*.19*sin(phase-.9);
      p.tail+=w*(.44*cos(phase)-.47*sin(phase));
      for(let i=0;i<2;i++){
        p.arm[i]+=(i?1:-1)*.86*cos(phase-.37)*w;
        p.bend[i]-=.33*w;
        p.wave[i]=w*.5*sin(phase+.3);
      }
      break;
    }
    case 'bounce': {
      const b=f*4, arc=beat(b),jump=sin(b*tau);
      p.sway=l(p.sway,-.14+.15*sin(b*PI));
      p.pitch+=w*.39*jump;
      p.lean-=w*.15*jump;
      p.z+=w*(102*arc-48);
      p.y+=w*(33*arc-15);
      p.tail+=w*.53*sin(tau*b-1);
      p.nod+=w*.21*jump;
      for(let i=0;i<2;i++){
        p.arm[i]+=w*(1.05*arc-.47+.43*jump);
        p.bend[i]=l(p.bend[i],.48+.38*jump);
        p.wave[i]=w*.34*jump;
      }
      break;
    }
    case 'spin': {
      // A release, two turns about the center of mass, then a catch.
      const turn=tau*(ease((f-.065)/.48)+ease((f-.48)/.455));
      const a=action.direction*turn;
      const radius=128;
      p.roll=a;
      p.x+=sin(a)*radius;
      p.y+=radius*(1-cos(a))+w*27;
      p.yaw=w*.43*sin(a);
      p.sway=l(p.sway,-.16);
      p.z-=w*92;
      p.tail+=w*.38*sin(a);
      p.nod-=w*.1*cos(a);
      open(w*(.68+.26*cos(a)));
      break;
    }
    case 'dance': {
      const rhythm=u*tau/.9, groove=sin(rhythm);
      p.sway=l(p.sway,-.11+.22*groove);
      p.lean+=w*.32*sin(rhythm-1);
      p.twist+=w*.32*cos(rhythm);
      p.nod+=w*(.32*sin(rhythm+.9)+.1*sin(rhythm*2));
      p.tail+=w*.38*cos(rhythm*2);
      for(let i=0;i<2;i++){
        const s=i?1:-1;
        p.arm[i]=l(p.arm[i],1.23+s*.95*groove);
        p.bend[i]=l(p.bend[i],.28-s*.62*cos(rhythm));
        p.reach[i]+=w*.4*(1+cos(rhythm)*s);
        p.bendZ[i]=w*.3*sin(rhythm*2);
        p.wave[i]=w*.52*sin(rhythm*2+.5);
      }
      break;
    }
    case 'peek': {
      p.hide=windowed(u,.1,1.95,.48)+windowed(u,2.7,4.52,.48);
      const boo=windowed(u,1.44,2.94,.44)+windowed(u,4,5.6,.48);
      p.sway=l(p.sway,-.17);
      p.lean=l(p.lean,0);
      p.nod=l(p.nod,.12+.23*boo*(u<3?1:-1));
      p.pitch+=.24*boo;
      p.tail+=.26*sin(u*6)*w;
      open(boo);
      break;
    }
    case 'magic': {
      const rise=windowed(u,.35,6.6,1.2);
      const phase=u*2.7;
      p.sway=l(p.sway,-.12+sin(phase)*.12);
      p.nod+=w*.18*sin(phase);
      p.z+=rise*lerpWidth(width,48,143);
      p.y-=rise*11;
      p.pitch+=rise*.17;
      p.tail+=w*.34*sin(phase);
      open(rise*.81);
      for(let i=0;i<2;i++){
        p.arm[i]+=rise*(.24+.3*cos(phase+i));
        p.wave[i]=w*.44*sin(phase*2);
      }
      break;
    }
    case 'tickle': {
      p.sway=l(p.sway,-.15);
      p.nod+=w*.19*sin(u*10);
      p.tail+=w*.39*cos(u*9);
      p.pitch+=w*.29;
      p.arm[1]=l(p.arm[1],1.50);
      p.bend[1]=l(p.bend[1],-.90+.45*sin(u*11));
      p.wave[1]=w*.6*sin(u*11);
      p.arm[0]+=w*.2*sin(u*7);
      break;
    }
  }
  const narrow=1-ease((width-325)/225);
  // Limit lateral travel on narrow phones. The arms swing in depth there.
  p.sway=mix(p.sway,-.16,.47*narrow)+drag.angle;
  p.x-=narrow*11;
  for(let i=0;i<2;i++)p.reach[i]+=narrow*.42;
  p.tail-=drag.angle*.47;
  p.lean+=drag.speed*.066;
  p.tail+=drag.speed*.12;
  return p;
}
function lerpWidth(width,a,b){return mix(a,b,ease((width-310)/230))}
