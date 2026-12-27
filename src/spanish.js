const first = [
  'uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez',
  'once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte',
  'veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'
];
const tens = ['treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa','cien'];
export const numbers = Array.from({length:100},(_,i)=>{
  const n=i+1,units=n%10;
  const word=first[i] ?? (tens[Math.floor(n/10)-3]+(units?' y '+first[units-1]:''));
  return {symbol:String(n),word};
});
const names = 'a,be,ce,de,e,efe,ge,hache,i,jota,ka,ele,eme,ene,eñe,o,pe,cu,erre,ese,te,u,ve,doble u,equis,ye,zeta'.split(',');
export const letters = [...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'].map((symbol,i)=>({symbol,word:names[i]}));
const withoutArticle=word=>word.replace(/^(el|la|los|las) /,'');
const photos = words=>words.map(word=>{
  const noun=withoutArticle(word);
  // Keep the potato photo separate from papá after removing accents.
  const photo=noun==='papa'?'patata':noun.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  return {word,photo};
});
export const animals = photos([
  'el perro','el gato','el conejo','el pez','el pájaro','la tortuga',
  'la vaca','el caballo','el cerdo','la oveja','la cabra','la gallina',
  'el pato','la rana','la mariposa','el león','el elefante','la jirafa',
  'el mono','la cebra','el tigre','el oso','el pingüino','el delfín',
  'el zorro','el lobo','el venado','la ardilla','el erizo','el mapache',
  'el panda','el koala','el canguro','el camello','el rinoceronte','el hipopótamo',
  'el cocodrilo','la serpiente','el búho','el águila','el loro','el flamenco',
  'la abeja','el caracol','el cangrejo','el pulpo','el tiburón','la ballena'
]);
export const colors = [
  ['el rojo','#ed2424'],['el amarillo','#ffdf00'],['el azul','#165bed'],
  ['el verde','#18ac46'],['el naranja','#ff8100'],['el morado','#8b32c9'],
  ['el rosa','#ff85ba'],['el café','#8c4a25'],['el blanco','#ffffff'],
  ['el negro','#000000'],['el gris','#919191'],['el celeste','#75d5ff']
].map(([word,color])=>({word,color}));
// Keep the full tour in the same order as the recordings in voice.json.
export const lessons = {
  numbers,letters,animals,colors,
  produce:photos([
    'la manzana','la banana','la fresa','la pera','las uvas','la sandía','el limón',
    'la piña','las cerezas','la zanahoria','el tomate','el brócoli','el pepino','la papa'
  ]),
  transport:photos([
    'el carro','el avión','el barco','el tren','la bicicleta',
    'el autobús','el camión','la moto','el helicóptero','el cohete'
  ]),
  body:photos([
    'los ojos','la nariz','la boca','la oreja','la mano',
    'el pie','la pierna','la lengua','el diente','el brazo'
  ]),
  shapes:[
    'el círculo','el cuadrado','el triángulo','el rectángulo','el óvalo','el rombo','la estrella','el corazón'
  ].map(word=>({word,icon:withoutArticle(word)})),
  feelings:photos([
    'feliz','triste','enojado','sorprendido','asustado','cansado','avergonzado','enamorado'
  ]),
  clothes:photos([
    'la camiseta','el pantalón','el vestido','los zapatos','las medias',
    'el abrigo','la gorra','los guantes','los lentes','las botas'
  ]),
  home:photos([
    'la mesa','la silla','la cama','la puerta','el reloj',
    'la llave','la cuchara','el sofá','el espejo','la tina'
  ]),
  nature:photos([
    'el sol','la luna','la nube','la lluvia','la nieve','el arcoíris',
    'el árbol','la flor','la hoja','la montaña','el volcán','la ola'
  ]),
  music:photos([
    'la guitarra','el piano','el tambor','el violín','la trompeta',
    'el saxofón','la flauta','el acordeón','las maracas','la campana'
  ]),
  family:photos([
    'la mamá','el papá','la abuela','el abuelo','el hermano','la hermana','el bebé','la familia'
  ])
};
export const cards = Object.values(lessons).flat();
