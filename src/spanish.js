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
const names = 'a,be,ce,de,e,efe,ge,hache,i,jota,ka,ele,eme,ene,eñe,o,pe,cu,erre,ese,te,u,uve,uve doble,equis,ye,zeta'.split(',');
export const letters = [...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'].map((symbol,i)=>({symbol,word:names[i]}));
const photos = words=>words.map(word=>({word,photo:word.normalize('NFD').replace(/[\u0300-\u036f]/g,'')}));
export const animals = photos([
  'perro','gato','conejo','pez','pájaro','tortuga',
  'vaca','caballo','cerdo','oveja','cabra','gallina',
  'pato','rana','mariposa','león','elefante','jirafa',
  'mono','cebra','tigre','oso','pingüino','delfín',
  'zorro','lobo','ciervo','ardilla','erizo','mapache',
  'panda','koala','canguro','camello','rinoceronte','hipopótamo',
  'cocodrilo','serpiente','búho','águila','loro','flamenco',
  'abeja','caracol','cangrejo','pulpo','tiburón','ballena'
]);
export const colors = [
  ['rojo','#ed2424'],['amarillo','#ffdf00'],['azul','#165bed'],
  ['verde','#18ac46'],['naranja','#ff8100'],['morado','#8b32c9'],
  ['rosa','#ff85ba'],['marrón','#8c4a25'],['blanco','#ffffff'],
  ['negro','#000000'],['gris','#919191'],['celeste','#75d5ff']
].map(([word,color])=>({word,color}));
// Keep the full tour in the same order as the recordings in voice.json.
export const lessons = {
  numbers,letters,animals,colors,
  produce:photos([
    'manzana','plátano','fresa','pera','uvas','sandía','limón',
    'piña','cerezas','zanahoria','tomate','brócoli','pepino','patata'
  ]),
  transport:photos([
    'coche','avión','barco','tren','bicicleta',
    'autobús','camión','moto','helicóptero','cohete'
  ]),
  body:photos([
    'ojos','nariz','boca','oreja','mano',
    'pie','pierna','lengua','diente','brazo'
  ]),
  shapes:[
    'círculo','cuadrado','triángulo','rectángulo','óvalo','rombo','estrella','corazón'
  ].map(word=>({word,icon:word})),
  feelings:photos([
    'feliz','triste','enfadado','sorprendido','asustado','cansado','avergonzado','enamorado'
  ]),
  clothes:photos([
    'camiseta','pantalón','vestido','zapatos','calcetines',
    'abrigo','gorra','guantes','gafas','botas'
  ]),
  home:photos([
    'mesa','silla','cama','puerta','reloj',
    'llave','cuchara','sofá','espejo','bañera'
  ]),
  nature:photos([
    'sol','luna','nube','lluvia','nieve','arcoíris',
    'árbol','flor','hoja','montaña','volcán','ola'
  ]),
  music:photos([
    'guitarra','piano','tambor','violín','trompeta',
    'saxofón','flauta','acordeón','maracas','campana'
  ]),
  family:photos([
    'mamá','papá','abuela','abuelo','hermano','hermana','bebé','familia'
  ])
};
export const cards = Object.values(lessons).flat();
