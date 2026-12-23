import {tau,ease,beat} from './moves.js';
const {cos,sin,abs,random,min,max,PI}=Math;
const range=(a,b)=>a+random()*(b-a);
const heart=new Path2D('M0 10 C-23 -4 -6 -15 0 -6 C6 -15 23 -4 0 10');
const star=new Path2D('M-2 -10 Q0 -14 2 -10 L5 -5 L10 -4 Q14 -3 11 0 L7 4 L8 10 Q8 13 5 11 L0 8 L-5 11 Q-9 13 -8 9 L-7 4 L-11 0 Q-14 -3 -10 -4 L-5 -5Z');
const shine=new Path2D('M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10');
const note=new Path2D('M-2 2 V-9 Q-2 -12 1 -11 L10 -8 L10 -3 L2 -6 V6 C2 12 -10 14 -10 7 Q-10 2 -2 2Z');
const banana=new Path2D('M-11 4 Q3 7 6 -8 L6 -12 L10 -11 L10 -7 Q14 11 -7 10 Q-11 9 -11 4Z');
const wing=new Path2D('M0 0 C4 -18 25 -24 20 -9 Q18 -2 11 1 C26 8 8 23 3 10 L0 3Z');
const trail=new Path2D('M-7 4 C-27 21 -49 22 -55 14 C-68 -3 -42 -4 -48 14 C-54 32 -79 27 -89 24');
const palette=['#ff649c','#b377ff','#ffbb21','#51dca8','#37affc'];
export function effects(ctx){
  let particles=[], last=-1,ribbon=[];
  const bubble=ctx.createRadialGradient(-3,-4,1,0,0,10);
  ['#ffffff0d','#d5faff24','#ddbbff60','#fcfbdc99'].forEach((col,i)=>bubble.addColorStop([0,.66,.85,1][i],col));
  function circle(x,y,r,col){
    ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=col;ctx.fill();
  }
  function shape(path,color,stroke,w=1){
    ctx.fillStyle=color;ctx.fill(path);
    if(stroke){ctx.lineJoin='round';ctx.lineWidth=w;ctx.strokeStyle=stroke;ctx.stroke(path)}
  }
  function line(path,color,w=1){
    ctx.strokeStyle=color;ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke(path);
  }
  function butterfly(t,x,y,size,side,shade,hasTrail){
    ctx.save();ctx.translate(x,y);
    ctx.scale(size*side,size);
    if(hasTrail){
      ctx.save();ctx.setLineDash([2.6,4.7]);ctx.lineDashOffset=-t*6;
      line(trail,'rgba(255,255,235,.88)',1.55);
      ctx.restore();
    }
    ctx.rotate(.45+.24*cos(1.6*t));
    for(let i of [-1,1]){
      ctx.save();
      ctx.scale(i*(.32+.68*abs(sin(t*4.3+i*.14)))*(i<0?1:.86),1);
      const grad=ctx.createLinearGradient(0,-14,0,10);
      grad.addColorStop(0,shade?'#ff9aca':'#fff251');
      grad.addColorStop(.64,shade?'#fa518b':'#ffa111');
      grad.addColorStop(1,shade?'#b93285':'#ff7227');
      shape(wing,grad,shade?'#aa366f':'#e97519',1.25);
      circle(14,-10,3.2,'#fffada');
      circle(9,-5,1.6,'#fffada');
      circle(10,6,2.1,shade?'#ffc9ca':'#ffef4e');
      ctx.restore();
    }
    line(new Path2D('M0 -3 Q-1 -10 -6 -10 M0 -3 Q1 -10 6 -10'),'#693222',1.3);
    circle(-6,-10,1.1,'#693222');circle(6,-10,1.1,'#693222');
    ctx.fillStyle='#753626';ctx.beginPath();ctx.ellipse(0,2,2.35,7,0,0,tau);ctx.fill();
    circle(0,-4,2.9,'#753626');
    ctx.restore();
  }
  function sky(t,width,height,action,u,reading){
    const small=width<530;
    for(let i=0;i<31;i++){
      const x=width*(.43*sin(i*48.3)) + 8*cos(.51*t+i);
      const y=height*(.046+.019*(i*7%29))+6*sin(.7*t+i);
      const light=beat(.19*t+i*.381);
      ctx.save();ctx.globalAlpha=(.15+.77*light)*(small?.65:1);
      if(i%4){
        circle(x,y,.8+light*1.35,'#fffde4');
      }else{
        ctx.translate(x,y);const k=.12+light*.64;ctx.scale(k,k);
        shape(shine,'#fffde2');
      }
      ctx.restore();
    }
    const bx=width*(reading?.415:small?.39:.272);
    butterfly(t,-bx+min(25,width*.042)*cos(t*.7),height*(small?.49:.318)+14*sin(t*1.68),small?.75:1.04,1,false,!small);
    butterfly(t+2,bx+min(26,width*.048)*sin(t*.72),height*(small?.137:.202)+12*cos(t*1.44),small?.72:.91,-1,true,!small);

    // Every spin traces a pair of trails at the hands.
    if(action.name==='spin'||action.name==='swing'){
      for(let i=0;i<2;i++){
        for(let j=1;j<ribbon.length;j++){
          const a=ribbon[j-1],b=ribbon[j];
          const s=1-(t-b.t)/.32;
          if(s<=0)continue;
          ctx.save();ctx.globalAlpha=s*.52;
          ctx.lineWidth=s*4;ctx.lineCap='round';ctx.strokeStyle=i?'#ffffee':'#fff590';
          ctx.beginPath();ctx.moveTo(a[i].x,a[i].y);ctx.lineTo(b[i].x,b[i].y);ctx.stroke();ctx.restore();
        }
      }
    }
    if(action.name==='magic'&&action.variant===0){
      const show=ease((u-.24)/1.4)*ease((action.duration-u)/.96);
      const radius=min(width*.38,218);
      const colors=['#ff7491','#ffac54','#ffea5d','#7de39b','#60cbfa','#b997ff'];
      ctx.save();
      ctx.globalAlpha=show*.76;
      colors.forEach((c,i)=>{
        ctx.beginPath();ctx.arc(0,259,radius-i*8,PI,PI+PI*show);
        ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineWidth=8.5;ctx.stroke();
      });
      for(const s of [-1,1]){
        const x=s*(radius-20);
        for(let j=-1;j<2;j++)circle(x+20*j,258-9*(1-abs(j)),20-6*abs(j),'#fffdf2');
      }
      ctx.restore();
    }
  }
  function add(x,y,type,vx,vy,life,gravity=0,size=1,spin=0){
    particles.push({x,y,vx,vy,life,gravity,size,spin,type,r:range(-.34,.34),age:0,color:palette[Math.floor(random()*palette.length)]});
    if(particles.length>125)particles.shift();
  }
  function burst(p,type,count){
    for(let i=0;i<count;i++){
      const a=i*tau/count+range(-.18,.18),v=range(42,112),r=type==='heart'?42:4;
      add(p.x+r*cos(a),p.y+r*sin(a),type,v*cos(a),v*sin(a)-31,range(.72,1.5),type==='heart'?-26:62,range(.48,1.12),range(-1.6,1.6));
    }
  }
  function paintParticle(p){
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);
    const k=p.size*ease(p.age/.13);
    ctx.scale(k,k);ctx.globalAlpha=ease((p.life-p.age)/.38);
    switch(p.type){
      case 'bubble':
        shape(new Path2D('M10 0 A10 10 0 1 0 -10 0 A10 10 0 1 0 10 0'),bubble,'#fff',.52);
        line(new Path2D('M-7 -3 Q-6 -6 -3 -7'),'white',1.65);
        line(new Path2D('M1 8 Q5 8 7 4'),'#ffd9fc',1.3);
        circle(1,-8,.85,'white');break;
      case 'heart':
        shape(heart,'#ff5778','#cf3654',1);
        circle(-5,-5,1.8,'#ffbfca');break;
      case 'note':
        shape(note,p.color,'#fffce2',1.55);break;
      case 'banana':
        shape(banana,'#ffdb2e','#995125',1.45);
        line(new Path2D('M-6 7 Q3 7 7 -3'),'#fff59b',1.7);
        line(new Path2D('M6 -11 L10 -11'),'#79341a',2.45);break;
      case 'star':
        shape(star,'#ffe03b','#f78e17',1.25);
        circle(-3,0,1.3,'#894216');circle(3,0,1.3,'#894216');
        line(new Path2D('M-1 3 Q0 4 1 3'),'#894216',.75);break;
      default:shape(shine,p.color,'#fff',1.15);
    }
    ctx.restore();
  }
  function foreground(t,dt,width,joints,action,u){
    const {hands,face}=joints;
    const {name,variant}=action;
    const next=Math.floor(u/({dance:.225,magic:.12,spin:.07,swing:.14,bounce:.656,peek:.1}[name]||1));
    if(dt&&name&&next!==last){
      const i=next%2,s=i?1:-1,h=hands[i];
      last=next;
      switch(name){
        case 'dance':
          add(h.x,h.y,'note',s*range(19,54),-92,1.68,15,range(.85,1.41),s*.36);break;
        case 'magic': {
          if(u>5.85)break;
          if(variant===0){
            add(range(-width*.45,width*.45),-19,next%2?'star':'spark',range(-18,18),43,2.5,84,range(.58,1.13),range(-1,1));
          }else if(variant===1){
            add(h.x,h.y,'bubble',s*range(10,65),range(-124,-77),2.85,10,range(.88,2.96));
          }else{
            add(range(-width*.48,width*.48),-24,next%3?'banana':'heart',range(-28,28),50,2.14,136,range(.7,1.45),range(-3,3));
          }
          break;
        }
        case 'spin':
        case 'swing':
          add(h.x,h.y,'spark',range(-26,26),range(-40,48),.75,46,range(.26,.65),.9);break;
        case 'bounce':
          if(i)for(let k=-1;k<=1;k+=2)burst({x:face.x+70*k,y:face.y+20},'spark',6);
          break;
        case 'peek':
          if(next===18||next===44)burst(face,'heart',10);
          break;
      }
    }
    if(dt){
      ribbon.push({t,...hands});ribbon=ribbon.filter(v=>v.t>t-.32);
    }
    for(const p of particles){
      p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.gravity*dt;p.r+=p.spin*dt;
      if(p.type==='bubble')p.x+=16*dt*cos(p.age*6+p.size);
      if(p.age>=p.life)continue;
      if((p.x-face.x)**2+(p.y-face.y)**2<(43*face.k)**2)continue;
      paintParticle(p);
    }
    particles=particles.filter(p=>p.age<p.life);
  }
  function pop(point){
    const b=particles.find(p=>p.type==='bubble'&&Math.hypot(p.x-point.x,p.y-point.y)<p.size*11+5);
    if(!b)return false;
    b.age=b.life;burst(b,'spark',7);return true;
  }
  function change(){
    last=-1;ribbon=[];
    for(const p of particles)p.life=min(p.life,p.age+.36);
  }
  return {sky,foreground,burst,change,pop};
}
