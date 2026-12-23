import {paintParts} from './monkey-art.js';
import { Bone, PerspectiveCamera, Vector3 } from 'three';
const {sin,atan2,PI,min,max}=Math;
export const clamp=(n,lo,hi)=>min(hi,max(lo,n));
export const mix=(a,b,t)=>a+(b-a)*t;
const V=(x=0,y=0,z=0)=>new Vector3(x,y,z);

export function monkey(sheet){
  // Bake the smooth contours once, not on every animation frame.
  const {face,trunk,curl,palms,feet}=paintParts(sheet,6);

  // Perspective skeleton in image coordinates (+Y down, +Z toward viewer).
  // Project once per joint. A Canvas painter keeps the cutouts crisp without
  // requiring WebGL or a GPU in file:// mode.
  const camera=new PerspectiveCamera(2*Math.atan(250/900)*180/PI,1,1,3000);
  camera.position.z=900;
  camera.updateMatrixWorld();
  function bone(parent,x,y,z=0){
    const b=new Bone();
    b.position.set(x,y,z);parent?.add(b);
    return b;
  }
  const pivot=bone(null,0,0), pendulum=bone(pivot,0,0);
  const hip=bone(pendulum,-11,98), head=bone(hip,-45,88,4), tail=bone(hip,-9,-15,-3);
  const arms=[-1,1].map(s=>{
    const shoulder=bone(hip,s<0?-37:-3,61);
    const elbow=bone(shoulder,0,s<0?49:53);
    const wrist=bone(elbow,0,s<0?53:64);
    const hand=bone(wrist,0,20);
    return {shoulder,elbow,wrist,hand};
  });
  const legs=[-1,1].map(s=>({
    thigh:bone(hip,s*18,1),
    ankle:bone(pivot,s*25,s<0?6:-3),
    toe:bone(pivot,s<0?-27:30,s<0?-23:-32)
  }));
  function project(vec){
    const p=vec.clone().project(camera);
    return {x:p.x*250,y:p.y*250,k:900/(900-vec.z)};
  }
  const pos=b=>project(b.getWorldPosition(V()));
  function angle(b){
    const a=pos(b),d=project(b.localToWorld(V(20,0)));
    return atan2(d.y-a.y,d.x-a.x);
  }
  function draw(ctx,p,width){
    pivot.position.set(p.x,p.y,p.z);
    pivot.rotation.set(0,0,p.roll);
    pendulum.rotation.set(p.pitch,p.yaw,p.sway,'ZXY');
    hip.rotation.set(.025*sin(p.t*3),p.twist,p.lean,'ZXY');
    head.rotation.z=p.nod;
    tail.rotation.set(p.tail*.36,0,p.tail);
    arms.forEach(({shoulder,elbow,wrist},i)=>{
      const s=i?1:-1;
      shoulder.rotation.set(p.reach[i],0,-s*p.arm[i],'ZXY');
      elbow.rotation.set(p.bendZ[i],0,s*p.bend[i],'ZXY');
      wrist.rotation.z=s*p.wave[i];
    });
    pivot.updateMatrixWorld(true);
    function stamp(part,point,r,scale=1){
      ctx.save();
      ctx.translate(point.x,point.y);
      ctx.rotate(r);ctx.scale(point.k*scale,point.k*scale);
      ctx.drawImage(part.img,part.x,part.y,part.w,part.h);
      ctx.restore();
    }
    function limb(a,b,c,width,bend=.24){
      const u=mix(b.x,a.x,bend),v=mix(b.y,a.y,bend);
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(u,v);
      ctx.quadraticCurveTo(b.x,b.y,mix(b.x,c.x,bend),mix(b.y,c.y,bend));
      ctx.lineTo(c.x,c.y);ctx.strokeStyle='#603014';
      ctx.lineCap='round';ctx.lineWidth=width*(a.k+c.k)*.5;ctx.stroke();
    }
    for(const [i,{thigh,ankle,toe}] of legs.entries()){
      // Feet stay locked to the branch while knees solve toward the hip.
      const a=thigh.getWorldPosition(V()),c=ankle.getWorldPosition(V());
      const axis=c.clone().sub(a);
      const side=V(-axis.y,axis.x).normalize().multiplyScalar(i?1:-1);
      const len=i?110:106;
      const bend=Math.sqrt(max(16,len*len-axis.lengthSq()))*.5;
      const knee=a.clone().lerp(c,.5).addScaledVector(side,bend);
      limb(project(a),project(knee),project(c),9.6,i?.86:.33);
      const foot=pos(ankle),tip=pos(toe);
      stamp(feet[i],foot,atan2(tip.x-foot.x,foot.y-tip.y)-(i?.17:-.07));
    }
    const root=pos(tail);
    limb(root,root,pos(hip),8);
    stamp(curl,root,angle(tail));
    // Two-bone reach toward the eyes. Bend elbows outward and let the
    // wrists turn independently, keeping the fingers over the pupils.
    const poses=arms.map(({shoulder,elbow,wrist,hand},i)=>{
      const joints=[shoulder,elbow,wrist,hand].map(b=>b.getWorldPosition(V()));
      if(p.hide>0){
        const sign=i?1:-1;
        const target=head.localToWorld(V(i?6:-23,i?-5:-2,9));
        const tip=target.clone().add(V(sign*3,13,0));
        const axis=tip.clone().sub(joints[0]);
        const d=axis.length(), a=elbow.position.y,b=wrist.position.y;
        const offset=(d*d+a*a-b*b)/(2*d);
        axis.normalize();
        const pole=V(sign,.24,.46);
        pole.addScaledVector(axis,-pole.dot(axis)).normalize();
        const middle=joints[0].clone().addScaledVector(axis,offset)
          .addScaledVector(pole,Math.sqrt(max(0,a*a-offset*offset)));
        // Both elbows come down around the outside of the cheeks.
        middle.lerp(hip.localToWorld(V(i?44:-90,89,16)),.65);
        joints[1].lerp(middle,p.hide);
        joints[2].lerp(tip,p.hide);
        joints[3].lerp(target,p.hide);
        p.front[i]=p.hide>.40;
      }
      const projected=joints.map(project);
      // Allow the wrists to approach the viewer but keep the fingertips
      // clear of the screen edges and the row of buttons.
      const palm=projected[3], margin=18*palm.k;
      const limit=width*.5-margin;
      const dx=clamp(palm.x,-limit,limit)-palm.x;
      const dy=Math.min(0,286-margin-palm.y);
      for(const [index,pt] of projected.entries()){
        const weight=[0,.36,1,1][index];
        pt.x+=weight*dx;pt.y+=weight*dy;
      }
      return projected;
    });
    function paintArm(i){
      const [a,b,h,end]=poses[i];
      limb(a,b,h,10,.35);
      stamp(palms[i],h,atan2(h.x-end.x,end.y-h.y)+(i?.69:-.15));
    }
    for(let i=0;i<2;i++)paintArm(i);
    stamp(trunk,pos(hip),angle(hip));
    const center=pos(head);
    stamp(face,center,angle(head));
    for(let i=0;i<2;i++)if(p.front[i]){
      const [,b,h,end]=poses[i];
      const mid={x:mix(b.x,h.x,.32),y:mix(b.y,h.y,.32),k:mix(b.k,h.k,.32)};
      limb(mid,mid,h,10);
      stamp(palms[i],h,atan2(h.x-end.x,end.y-h.y)+(i?.69:-.15));
    }
    return {face:center,hip:pos(hip),hands:poses.map(j=>j[3]),feet:legs.map(l=>pos(l.toe))};
  }
  return draw;
}
