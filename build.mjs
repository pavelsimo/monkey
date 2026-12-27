import { build } from 'esbuild';
import { readFileSync as read, writeFileSync as write } from 'node:fs';
import { languages } from './src/languages.js';
import { lessonsFor } from './src/vocabulary.js';
import { animals, cards, lessons } from './src/spanish.js';
import { illustration } from './src/illustrations.js';

const txt = path => read(path,'utf8');
const data = (path, type) => 'data:'+type+';base64,'+read(path).toString('base64');
const template = txt('src/index.html');
const photos = {};
for(const card of cards){
  if(!card.photo)continue;
  const folder=animals.includes(card)?'animals':'photos';
  photos[card.photo]=data(`src/${folder}/${card.photo}.jpg`,'image/jpeg');
}
const menuIcons = Array.from(template.matchAll(/data-icon="([^"]+)"/g),match=>match[1]);
const icons = {};
for(const icon of new Set([...menuIcons,...lessons.shapes.map(card=>card.icon)])){
  const code=Array.from(icon,ch=>ch.codePointAt(0).toString(16)).join('-');
  const svg=illustration(icon) ?? txt('node_modules/@twemoji/svg/'+code+'.svg');
  icons[icon]='data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64');
}
for(const lang of Object.keys(languages)){
  const file=lang==='es'?'voice.json':`voice-${lang}.json`;
  const deck=Object.values(lessonsFor(lang)).flat();
  if(JSON.parse(txt('src/'+file)).length!==deck.length)throw Error('Missing recording for '+lang);
}
const bundle = await build({entryPoints:['src/play.js'], bundle:true, write:false, minify:true, legalComments:'inline', target:'es2020',
  define:{CARD_PHOTOS:JSON.stringify(photos),LESSON_ICONS:JSON.stringify(icons)}});
const twemoji='Twemoji graphics © Twitter and other contributors, https://github.com/jdecked/twemoji (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). Optimized SVGs via @twemoji/svg.';
const licenses = [txt('src/mandarin-credits.txt'),txt('src/noto-license.txt'),txt('src/animals/credits.txt'),txt('src/photos/credits.txt'),twemoji,...['three','@fontsource/lilita-one'].map(pkg=>txt('node_modules/'+pkg+'/LICENSE'))].join('\n');
const html = template
  .replace('/*STYLE*/',()=>txt('src/style.css'))
  .replace('@FONT@',()=>data('node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2','font/woff2'))
  .replace('@CHINESE@',()=>data('src/chinese.woff2','font/woff2'))
  .replace('@JUNGLE@',()=>data('src/jungle.png','image/png'))
  .replace('@PORTRAIT@',()=>data('src/portrait.png','image/png'))
  .replace('@MONKEY@',()=>data('src/monkey.png','image/png'))
  .replace('/*GAME*/',()=>bundle.outputFiles[0].text.replaceAll('</script','<\\/script'))
  .replace('<!--LICENSES-->',()=> '<!--\n'+licenses+'\n-->');
write('Monkey Time.html',html);
