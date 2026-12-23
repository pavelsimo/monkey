import {cards,numbers,letters,animals} from './spanish.js';
import {say,stopVoice} from './sound.js';
import {ease} from './moves.js';
const $=id=>document.getElementById(id);
const colors=['#fa6350','#478fee','#38af71','#9d66dc','#ef8b22','#e7528e'];
const duration=3.25;
const animalStart=numbers.length+letters.length;
let index=0,age=0,animalsOnly=false;

export function showCard(next=index){
  // Selecting the paw keeps the animal lesson on repeat. The full tour
  // still travels through all three lessons before returning to one.
  index=animalsOnly
    ? animalStart+(next-animalStart+animals.length)%animals.length
    : (next+cards.length)%cards.length;
  age=0;
  const {symbol,word,photo}=cards[index];
  const visual=$('symbol');
  visual.classList.toggle('photo',!!photo);
  visual.classList.toggle('long',!photo&&symbol.length>2);
  if(photo){
    const image=new Image();
    image.alt='';
    image.dataset.animal=photo;
    image.src=ANIMAL_PHOTOS[photo];
    visual.replaceChildren(image);
  }else visual.textContent=symbol;
  $('word').textContent=word;
  $('word').classList.toggle('long',word.length>=12);
  $('card').style.setProperty('--ink',colors[index%colors.length]);
  $('numbers').setAttribute('aria-pressed',String(index<numbers.length));
  $('letters').setAttribute('aria-pressed',String(index>=numbers.length&&index<animalStart));
  $('animals').setAttribute('aria-pressed',String(!!photo));
  visual.animate([
    {transform:'scale(.82) rotate(-5deg)'},{transform:'scale(1.05) rotate(2deg)'},{transform:'scale(1)'}
  ],{duration:380,easing:'ease-out'});
  say(index);
}
export function lessonControls(resume){
  const select=n=>{resume();showCard(n)};
  $('numbers').onclick=()=>{animalsOnly=false;select(0)};
  $('letters').onclick=()=>{animalsOnly=false;select(numbers.length)};
  $('animals').onclick=()=>{animalsOnly=true;select(animalStart)};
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
