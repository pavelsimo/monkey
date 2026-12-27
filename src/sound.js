// Short, quiet tuned notes. No audio files, no timer callbacks after a switch.
const scale=[261.63,293.66,329.63,392,440,523.25,587.33,659.26,784,880,1046.5];
let audio,master,enabled=true;
export function unlock(){
  if(!enabled)return;
  try{
    if(!audio){
      audio=new AudioContext();
      master=audio.createGain();
      master.gain.value=.18;
      master.connect(audio.destination);
    }
    if(audio.state==='suspended')audio.resume().catch(()=>{});
  }catch{}
}
export function mute(quiet=false){
  enabled=!enabled;
  if(enabled)unlock();
  if(master)master.gain.setTargetAtTime(enabled?.18:0,audio.currentTime,.018);
  if(enabled&&!quiet)tone(5);
  return enabled;
}
export function tone(n,delay=0,volume=1,slide=0){
  if(!audio||!enabled)return;
  const start=audio.currentTime+delay;
  for(const [ratio,strength,decay] of [[1,.53,.55],[2,.10,.27],[3.01,.026,.13]]){
    const o=audio.createOscillator(),g=audio.createGain();
    o.connect(g);g.connect(master);
    o.frequency.setValueAtTime(scale[n]*ratio,start);
    if(slide)o.frequency.exponentialRampToValueAtTime(scale[n]*ratio*(1+slide),start+.16);
    g.gain.setValueAtTime(.0001,start);
    g.gain.exponentialRampToValueAtTime(volume*strength,start+.014);
    g.gain.exponentialRampToValueAtTime(.0001,start+decay);
    o.start(start);o.stop(start+decay+.02);
  }
}
const melodies={
  swing:[.533,[2,5,3,7,5,8,2,5,3,7,2,5]],
  bounce:[.656,[3,6,4,7,5,8,3,5]],
  dance:[.225,[5,3,2,3,5,5,5,null,3,3,3,null,5,7,7,null,5,3,2,3,5,5,5,5,3,3,5,3,2,0,0,null]],
  spin:[.235,[0,2,3,5,7,8,10,8,7,5,2,3,4,6,8,9,10,8,5,3]],
  peek:[.2,[3,2,null,null,null,null,null,null,5,8,10,null,null,null,3,2,null,null,null,null,null,5,8,10]],
  magic:[.24,[2,5,7,8,10,null,9,8,7,null,8,5,3,4,6,8,9,8,6,4,3,null,5,7,8,10]],
  tickle:[.17,[5,8,7,8,null,5,8,7,8,null,5,3,5]]
};
export function music(action,u){
  const [speed,notes]=melodies[action.name],n=Math.floor(u/speed);
  if(n===action.note)return;
  action.note=n;
  if(notes[n]!=null)tone(notes[n],0,.73,action.name==='bounce'?(n%2?.28:-.24):0);
  if(action.name==='dance'&&n%2===0)tone(n%4===0?0:3,0,.53);
}

// A separate, embedded recording for each flashcard. Discard a pending
// decode if a newer card was selected or playback stopped in the meantime.
import es from './voice.json';
import de from './voice-de.json';
import en from './voice-en.json';
import zh from './voice-zh.json';
const clips={es,de,en,zh};
let speaker, utterance=0;
export function stopVoice(){
  utterance++;
  if(speaker){
    speaker.stop();
    speaker.disconnect();
    speaker=null;
  }
}
export async function say(language,index){
  stopVoice();
  unlock();
  if(!audio||!enabled)return;
  const token=utterance;
  const bytes=Uint8Array.from(atob(clips[language][index]),ch=>ch.charCodeAt(0));
  const buffer=await audio.decodeAudioData(bytes.buffer);
  if(token!==utterance||!enabled)return;
  speaker=audio.createBufferSource();
  speaker.buffer=buffer;
  speaker.connect(audio.destination);
  speaker.start();
}
