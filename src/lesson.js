import {lessonsFor} from './vocabulary.js';
import {languages} from './languages.js';
import {language} from './settings.js';
import {say,stopVoice} from './sound.js';
import {ease} from './moves.js';
const $=id=>document.getElementById(id);
const inks=['#fa6350','#478fee','#38af71','#9d66dc','#ef8b22','#e7528e'];
const duration=3.25;
let lessons=lessonsFor(language),cards=Object.values(lessons).flat();
let index=0,age=0,deck=cards;

export function translateLesson(learning,paused){
  const card=deck[index];
  const id=Object.keys(lessons).find(key=>lessons[key].includes(card));
  const position=lessons[id].indexOf(card);
  const tour=deck===cards;
  lessons=lessonsFor(language);
  cards=Object.values(lessons).flat();
  deck=tour?cards:lessons[id];
  // Prefer the same letter when the alphabet changes (e.g. Spanish Ñ shifts O).
  const topic=lessons[id];
  const match=card.symbol&&topic.find(c=>c.symbol===card.symbol);
  index=deck.indexOf(match||topic[position]||topic[0]);
  if(learning)showCard(index,!paused);
}

function showDots(count){
  const button=$('dots'),grid=button.querySelector('svg');
  button.hidden=!count;
  $('flashcards').classList.toggle('counting',!!count);
  grid.replaceChildren();
  if(!count)return;
  const t=languages[language];
  button.setAttribute('aria-label',t.dots(count)+'. '+t.repeat);

  // Leave a wider gap after every group of five, in both directions.
  const columns=count===4?2:count<=20?Math.min(count,5):10;
  const rows=Math.ceil(count/columns);
  const offset=i=>i*20+Math.floor(i/5)*7;
  const extent=n=>offset(n-1)+20;
  const width=Math.max(40,extent(columns)),height=extent(rows);
  grid.setAttribute('viewBox',`0 0 ${width} ${height}`);
  for(let i=0;i<count;i++){
    const dot=document.createElementNS(grid.namespaceURI,'circle');
    dot.setAttribute('cx',count===1?width/2:10+offset(i%columns));
    dot.setAttribute('cy',10+offset(Math.floor(i/columns)));
    dot.setAttribute('r',7.4);
    grid.append(dot);
  }
}

export function showCard(next=index,speak=true){
  index=(next+deck.length)%deck.length;
  age=0;
  const card=deck[index];
  const {symbol='',word,photo,color,icon}=card;
  const visual=$('symbol');
  visual.classList.toggle('photo',!!photo);
  visual.classList.toggle('picture',!!icon);
  visual.classList.toggle('swatch',!!color);
  visual.style.backgroundColor=color||'';
  visual.classList.toggle('long',symbol.length>2);
  if(icon){
    visual.replaceChildren(picture(icon));
  }else if(photo){
    const image=new Image();
    image.alt='';
    image.dataset.photo=photo;
    if(!lessons.animals.includes(card))image.className='uncropped';
    image.src=CARD_PHOTOS[photo];
    visual.replaceChildren(image);
  }else visual.textContent=symbol;
  $('word').textContent=word;
  $('pinyin').textContent=card.pinyin||'';
  $('word').classList.toggle('long',word.length>=12);
  $('word').classList.toggle('extraLong',word.length>=16);
  const recording=cards.indexOf(card);
  $('flashcards').style.setProperty('--ink',inks[recording%inks.length]);
  showDots(lessons.numbers.includes(card)?Number(symbol):0);
  for(const [id,lesson] of Object.entries(lessons)){
    const button=$(id),active=lesson.includes(card);
    if(active&&button.getAttribute('aria-pressed')!=='true'){
      button.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    button.setAttribute('aria-pressed',String(active));
  }
  visual.animate([
    {transform:'scale(.82) rotate(-5deg)'},{transform:'scale(1.05) rotate(2deg)'},{transform:'scale(1)'}
  ],{duration:380,easing:'ease-out'});
  if(speak)say(language,recording);
}
function picture(icon){
  const image=new Image();
  image.alt='';
  image.src=LESSON_ICONS[icon];
  return image;
}
function scrollTopics(direction){
  const strip=$('topics');
  const last=strip.scrollWidth-strip.clientWidth;
  const step=strip.children[1].offsetLeft-strip.children[0].offsetLeft;
  const page=Math.round(strip.clientWidth/step)*step;
  let left=strip.scrollLeft+direction*page;
  if(direction>0&&strip.scrollLeft>=last-1)left=0;
  if(direction<0&&strip.scrollLeft<=1)left=last;
  strip.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
export function lessonControls(resume){
  const select=n=>{resume();showCard(n)};
  $('previousTopics').onclick=()=>scrollTopics(-1);
  $('nextTopics').onclick=()=>scrollTopics(1);
  for(const id of Object.keys(lessons)){
    const button=$(id);
    if(button.dataset.icon)button.prepend(picture(button.dataset.icon));
    button.onclick=()=>{
      // Numbers and letters jump into the tour. The picture lessons loop independently.
      const lesson=lessons[id];
      deck=id==='numbers'||id==='letters'?cards:lesson;
      select(deck.indexOf(lesson[0]));
    };
  }
  $('back').onclick=()=>select(index-1);
  $('forward').onclick=()=>select(index+1);
  $('repeat').onclick=$('card').onclick=$('dots').onclick=()=>select(index);
}
export function lessonFrame(dt,automatic){
  age+=dt;
  if(automatic&&age>=duration)showCard(index+1);
}
export function lessonPose(p,portrait){
  // Gesture at each new card and leave the face and the text unobstructed.
  const wave=ease(age/.4)*ease((2.3-age)/.65);
  const counting=!portrait&&!$('dots').hidden;
  const swing=Math.sin(p.t*1.65);
  p.sway=counting ? .26+.06*swing : -.12+.11*swing;
  p.lean*=.55;
  p.nod+=wave*.18*Math.sin(age*4);
  p.arm[1]+=wave*(portrait?-.3:.58);
  p.bend[1]-=wave*(portrait?.15:.69);
  p.wave[1]=wave*.47*Math.cos(age*7);
  p.tail+=wave*.13*Math.sin(age*4)-(portrait?0:.24);
  if(counting)p.tail-=.55;
}
export function silence(){
  stopVoice();
  $('symbol').getAnimations().forEach(a=>a.finish());
}
