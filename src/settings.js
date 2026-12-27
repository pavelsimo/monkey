import {languages} from './languages.js';
const $=id=>document.getElementById(id);
const storageKey='monkey-time-language';
const dialog=$('preferences');
export let language='es';
try{
  const saved=localStorage.getItem(storageKey);
  if(Object.keys(languages).includes(saved))language=saved;
}catch{}

function label(button,text){
  button.title=text;
  button.setAttribute('aria-label',text);
}

export function updateControl(id,pressed){
  const button=$(id),t=languages[language];
  button.setAttribute('aria-pressed',String(pressed));
  if(id==='auto')button.title=t.continuous[+pressed];
  else if(id==='mode')button.title=t.mode[+pressed];
  else label(button,t[id][+pressed]);
}

function translate(){
  const t=languages[language];
  document.documentElement.lang=t.locale;
  document.title=t.title;
  document.querySelector('h1').setAttribute('aria-label',t.title);
  for(const line of document.querySelectorAll('h1 textPath')){
    line.textContent=t.logo[0];
    line.parentElement.setAttribute('font-size',language==='zh'?64:language==='es'?67:78);
    line.setAttribute('textLength',language==='zh'?152:language==='de'?216:261);
  }
  for(const line of document.querySelectorAll('h1 text[y]')){
    line.textContent=t.logo[1];
    line.setAttribute('font-size',language==='zh'?64:language==='es'?71:85);
  }
  document.querySelector('nav').setAttribute('aria-label',t.controls);
  for(const id of ['stage','moves','carousel','navigation'])$(id).setAttribute('aria-label',t[id]);
  $('lesson').setAttribute('aria-label',t.mode[0]);
  for(const id of ['settings','close','previousTopics','nextTopics','back','forward'])label($(id),t[id]);
  $('settingsTitle').textContent=t.settings;
  $('language').textContent=t.language;
  for(const button of $('choices').children)button.setAttribute('aria-pressed',String(button.value===language));
  document.querySelector('#mode span.off').textContent=t.mode[0];
  document.querySelector('#mode span.on').textContent=t.mode[1];
  document.querySelector('#auto b').textContent=t.auto;
  for(const id of ['auto','mode','sound','pause','full'])updateControl(id,$(id).getAttribute('aria-pressed')==='true');
  for(const span of document.querySelectorAll('section button span'))span.textContent=t[span.parentElement.id];
  document.querySelector('#letters strong').textContent=language==='zh'?'字':'ABC';
  $('card').title=$('dots').title=t.repeat;
}

export function settings(onOpen,onChange){
  for(const [code,t] of Object.entries(languages)){
    const button=document.createElement('button');
    button.lang=t.locale;
    button.value=code;
    button.textContent=t.name;
    button.onclick=()=>{
      dialog.close();
      if(code===language)return;
      language=code;
      try{localStorage.setItem(storageKey,language)}catch{}
      translate();
      onChange();
    };
    $('choices').append(button);
  }
  translate();
  $('settings').onclick=()=>{
    onOpen();
    dialog.showModal();
    dialog.querySelector('[aria-pressed=true]').focus();
  };
  $('close').onclick=()=>dialog.close();
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const rect=dialog.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
  };
}
