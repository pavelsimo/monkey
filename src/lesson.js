import {cards,lessons} from './spanish.js';
import {say,stopVoice} from './sound.js';
import {ease} from './moves.js';
const $=id=>document.getElementById(id);
const inks=['#fa6350','#478fee','#38af71','#9d66dc','#ef8b22','#e7528e'];
const duration=3.25;
let index=0,age=0,deck=cards;

export function showCard(next=index){
  index=(next+deck.length)%deck.length;
  age=0;
  const card=deck[index];
  const {symbol='',word,photo,color}=card;
  const visual=$('symbol');
  visual.classList.toggle('photo',!!photo);
  visual.classList.toggle('swatch',!!color);
  visual.style.backgroundColor=color||'';
  visual.classList.toggle('long',symbol.length>2);
  if(photo){
    const image=new Image();
    image.alt='';
    image.dataset.animal=photo;
    image.src=ANIMAL_PHOTOS[photo];
    visual.replaceChildren(image);
  }else visual.textContent=symbol;
  $('word').textContent=word;
  $('word').classList.toggle('long',word.length>=12);
  const recording=cards.indexOf(card);
  $('card').style.setProperty('--ink',inks[recording%inks.length]);
  for(const [id,lesson] of Object.entries(lessons)){
    $(id).setAttribute('aria-pressed',String(lesson.includes(card)));
  }
  visual.animate([
    {transform:'scale(.82) rotate(-5deg)'},{transform:'scale(1.05) rotate(2deg)'},{transform:'scale(1)'}
  ],{duration:380,easing:'ease-out'});
  say(recording);
}
export function lessonControls(resume){
  const select=n=>{resume();showCard(n)};
  for(const [id,lesson] of Object.entries(lessons)){
    $(id).onclick=()=>{
      // Numbers and letters jump into the tour. The picture lessons loop independently.
      deck=id==='animals'||id==='colors'?lesson:cards;
      select(deck.indexOf(lesson[0]));
    };
  }
  $('back').onclick=()=>select(index-1);
  $('forward').onclick=()=>select(index+1);
  $('repeat').onclick=$('card').onclick=()=>select(index);
}
export function lessonFrame(dt,automatic){
  age+=dt;
  if(automatic&&age>=duration)showCard(index+1);
}
export function lessonPose(p,portrait){
  // Gesture at each new card and leave the face and the text unobstructed.
  const wave=ease(age/.4)*ease((2.3-age)/.65);
  p.sway=-.12+.11*Math.sin(p.t*1.65);
  p.lean*=.55;
  p.nod+=wave*.18*Math.sin(age*4);
  p.arm[1]+=wave*(portrait?-.3:.58);
  p.bend[1]-=wave*(portrait?.15:.69);
  p.wave[1]=wave*.47*Math.cos(age*7);
  p.tail+=wave*.13*Math.sin(age*4)-(portrait?0:.24);
}
export function silence(){
  stopVoice();
  $('symbol').getAnimations().forEach(a=>a.finish());
}
