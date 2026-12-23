import { build } from 'esbuild';
import { readFileSync as read, writeFileSync as write } from 'node:fs';
import { animals, cards } from './src/spanish.js';

const txt = path => read(path,'utf8');
const data = (path, type) => 'data:'+type+';base64,'+read(path).toString('base64');
const photos = Object.fromEntries(animals.map(({photo})=>[photo,data('src/animals/'+photo+'.jpg','image/jpeg')]));
if(JSON.parse(txt('src/voice.json')).length!==cards.length) throw Error('Each Spanish card needs one recording');
const bundle = await build({entryPoints:['src/play.js'], bundle:true, write:false, minify:true, legalComments:'inline', target:'es2020',define:{ANIMAL_PHOTOS:JSON.stringify(photos)}});
const licenses = [txt('src/animals/credits.txt'),...['three','@fontsource/lilita-one'].map(pkg=>txt('node_modules/'+pkg+'/LICENSE'))].join('\n');
const html = txt('src/index.html')
  .replace('/*STYLE*/',()=>txt('src/style.css'))
  .replace('@FONT@',()=>data('node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2','font/woff2'))
  .replace('@JUNGLE@',()=>data('src/jungle.png','image/png'))
  .replace('@PORTRAIT@',()=>data('src/portrait.png','image/png'))
  .replace('@MONKEY@',()=>data('src/monkey.png','image/png'))
  .replace('/*GAME*/',()=>bundle.outputFiles[0].text.replaceAll('</script','<\\/script'))
  .replace('<!--LICENSES-->',()=> '<!--\n'+licenses+'\n-->');
write('Monkey Time.html',html);
