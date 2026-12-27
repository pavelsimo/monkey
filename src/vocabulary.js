import {lessons as spanish} from './spanish.js';

function numberName(lang,n){
  const unit=n%10,ten=Math.floor(n/10);
  if(lang==='zh'){
    const digits='零一二三四五六七八九';
    if(n===100)return '一百';
    if(n<10)return digits[n];
    return (ten===1?'':digits[ten])+'十'+(unit?digits[unit]:'');
  }
  if(lang==='de'){
    const first='eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(' ');
    const tens='zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig einhundert'.split(' ');
    return first[n-1]??((unit?(unit===1?'ein':first[unit-1])+'und':'')+tens[ten-2]);
  }
  const first='one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  const tens='twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  if(n===100)return 'one hundred';
  return first[n-1]??(tens[ten-2]+(unit?'-'+first[unit-1]:''));
}

function alphabet(symbols,names){
  const words=names.split(' ');
  return Array.from(symbols,(symbol,i)=>({symbol,word:words[i]}));
}
const letters={
  de:alphabet('ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜß','a be ce de e ef ge ha i jot ka el em en o pe ku er es te u fau we iks Ypsilon zett ä ö ü Eszett'),
  en:alphabet('ABCDEFGHIJKLMNOPQRSTUVWXYZ','ay bee cee dee ee ef gee aitch eye jay kay el em en oh pee cue ar ess tee you vee double-u ex why zee'),
  zh:alphabet('人口手足目耳大小上下日月星天山水火土木林花草鸟鱼马牛','rén kǒu shǒu zú mù ěr dà xiǎo shàng xià rì yuè xīng tiān shān shuǐ huǒ tǔ mù lín huā cǎo niǎo yú mǎ niú')
};

// Match each translation to its existing photo, illustration or swatch.
const vocabulary={
  // German, English, Mandarin and pinyin
  perro:['der Hund','the dog','狗','gǒu'],
  gato:['die Katze','the cat','猫','māo'],
  conejo:['das Kaninchen','the rabbit','兔子','tùzi'],
  pez:['der Fisch','the fish','鱼','yú'],
  pajaro:['der Vogel','the bird','鸟','niǎo'],
  tortuga:['die Schildkröte','the turtle','乌龟','wūguī'],
  vaca:['die Kuh','the cow','奶牛','nǎiniú'],
  caballo:['das Pferd','the horse','马','mǎ'],
  cerdo:['das Schwein','the pig','猪','zhū'],
  oveja:['das Schaf','the sheep','绵羊','miányáng'],
  cabra:['die Ziege','the goat','山羊','shānyáng'],
  gallina:['das Huhn','the hen','母鸡','mǔjī'],
  pato:['die Ente','the duck','鸭子','yāzi'],
  rana:['der Frosch','the frog','青蛙','qīngwā'],
  mariposa:['der Schmetterling','the butterfly','蝴蝶','húdié'],
  leon:['der Löwe','the lion','狮子','shīzi'],
  elefante:['der Elefant','the elephant','大象','dàxiàng'],
  jirafa:['die Giraffe','the giraffe','长颈鹿','chángjǐnglù'],
  mono:['der Affe','the monkey','猴子','hóuzi'],
  cebra:['das Zebra','the zebra','斑马','bānmǎ'],
  tigre:['der Tiger','the tiger','老虎','lǎohǔ'],
  oso:['der Bär','the bear','熊','xióng'],
  pinguino:['der Pinguin','the penguin','企鹅',"qǐ'é"],
  delfin:['der Delfin','the dolphin','海豚','hǎitún'],
  zorro:['der Fuchs','the fox','狐狸','húli'],
  lobo:['der Wolf','the wolf','狼','láng'],
  venado:['der Hirsch','the deer','鹿','lù'],
  ardilla:['das Eichhörnchen','the squirrel','松鼠','sōngshǔ'],
  erizo:['der Igel','the hedgehog','刺猬','cìwei'],
  mapache:['der Waschbär','the raccoon','浣熊','huànxióng'],
  panda:['der Panda','the panda','大熊猫','dàxióngmāo'],
  koala:['der Koala','the koala','考拉','kǎolā'],
  canguro:['das Känguru','the kangaroo','袋鼠','dàishǔ'],
  camello:['das Kamel','the camel','骆驼','luòtuo'],
  rinoceronte:['das Nashorn','the rhinoceros','犀牛','xīniú'],
  hipopotamo:['das Nilpferd','the hippopotamus','河马','hémǎ'],
  cocodrilo:['das Krokodil','the crocodile','鳄鱼','èyú'],
  serpiente:['die Schlange','the snake','蛇','shé'],
  buho:['die Eule','the owl','猫头鹰','māotóuyīng'],
  aguila:['der Adler','the eagle','鹰','yīng'],
  loro:['der Papagei','the parrot','鹦鹉','yīngwǔ'],
  flamenco:['der Flamingo','the flamingo','火烈鸟','huǒlièniǎo'],
  abeja:['die Biene','the bee','蜜蜂','mìfēng'],
  caracol:['die Schnecke','the snail','蜗牛','wōniú'],
  cangrejo:['die Krabbe','the crab','螃蟹','pángxiè'],
  pulpo:['der Oktopus','the octopus','章鱼','zhāngyú'],
  tiburon:['der Hai','the shark','鲨鱼','shāyú'],
  ballena:['der Wal','the whale','鲸鱼','jīngyú'],

  rojo:['Rot','red','红色','hóngsè'],
  amarillo:['Gelb','yellow','黄色','huángsè'],
  azul:['Blau','blue','蓝色','lánsè'],
  verde:['Grün','green','绿色','lǜsè'],
  naranja:['Orange','orange','橙色','chéngsè'],
  morado:['Lila','purple','紫色','zǐsè'],
  rosa:['Rosa','pink','粉色','fěnsè'],
  café:['Braun','brown','棕色','zōngsè'],
  blanco:['Weiß','white','白色','báisè'],
  negro:['Schwarz','black','黑色','hēisè'],
  gris:['Grau','gray','灰色','huīsè'],
  celeste:['Hellblau','light blue','浅蓝色','qiǎnlánsè'],

  manzana:['der Apfel','the apple','苹果','píngguǒ'],
  banana:['die Banane','the banana','香蕉','xiāngjiāo'],
  fresa:['die Erdbeere','the strawberry','草莓','cǎoméi'],
  pera:['die Birne','the pear','梨','lí'],
  uvas:['die Trauben','the grapes','葡萄','pútao'],
  sandia:['die Wassermelone','the watermelon','西瓜','xīguā'],
  limon:['die Zitrone','the lemon','柠檬','níngméng'],
  pina:['die Ananas','the pineapple','菠萝','bōluó'],
  cerezas:['die Kirschen','the cherries','樱桃','yīngtáo'],
  zanahoria:['die Karotte','the carrot','胡萝卜','húluóbo'],
  tomate:['die Tomate','the tomato','西红柿','xīhóngshì'],
  brocoli:['der Brokkoli','the broccoli','西兰花','xīlánhuā'],
  pepino:['die Gurke','the cucumber','黄瓜','huángguā'],
  patata:['die Kartoffel','the potato','土豆','tǔdòu'],

  carro:['das Auto','the car','汽车','qìchē'],
  avion:['das Flugzeug','the airplane','飞机','fēijī'],
  barco:['das Schiff','the boat','船','chuán'],
  tren:['der Zug','the train','火车','huǒchē'],
  bicicleta:['das Fahrrad','the bicycle','自行车','zìxíngchē'],
  autobus:['der Bus','the bus','公交车','gōngjiāochē'],
  camion:['der Lastwagen','the truck','卡车','kǎchē'],
  moto:['das Motorrad','the motorcycle','摩托车','mótuōchē'],
  helicoptero:['der Hubschrauber','the helicopter','直升机','zhíshēngjī'],
  cohete:['die Rakete','the rocket','火箭','huǒjiàn'],

  ojos:['die Augen','the eyes','眼睛','yǎnjing'],
  nariz:['die Nase','the nose','鼻子','bízi'],
  boca:['der Mund','the mouth','嘴巴','zuǐba'],
  oreja:['das Ohr','the ear','耳朵','ěrduo'],
  mano:['die Hand','the hand','手','shǒu'],
  pie:['der Fuß','the foot','脚','jiǎo'],
  pierna:['das Bein','the leg','腿','tuǐ'],
  lengua:['die Zunge','the tongue','舌头','shétou'],
  diente:['der Zahn','the tooth','牙齿','yáchǐ'],
  brazo:['der Arm','the arm','胳膊','gēbo'],

  círculo:['der Kreis','the circle','圆形','yuánxíng'],
  cuadrado:['das Quadrat','the square','正方形','zhèngfāngxíng'],
  triángulo:['das Dreieck','the triangle','三角形','sānjiǎoxíng'],
  rectángulo:['das Rechteck','the rectangle','长方形','chángfāngxíng'],
  óvalo:['das Oval','the oval','椭圆形','tuǒyuánxíng'],
  rombo:['die Raute','the diamond','菱形','língxíng'],
  estrella:['der Stern','the star','星形','xīngxíng'],
  corazón:['das Herz','the heart','心形','xīnxíng'],

  feliz:['glücklich','happy','开心','kāixīn'],
  triste:['traurig','sad','难过','nánguò'],
  enojado:['wütend','angry','生气','shēngqì'],
  sorprendido:['überrascht','surprised','惊讶','jīngyà'],
  asustado:['ängstlich','scared','害怕','hàipà'],
  cansado:['müde','tired','累','lèi'],
  avergonzado:['verlegen','embarrassed','害羞','hàixiū'],
  enamorado:['verliebt','in love','恋爱',"liàn'ài"],

  camiseta:['das T-Shirt','the T-shirt','短袖衫','duǎnxiùshān'],
  pantalon:['die Hose','the pants','裤子','kùzi'],
  vestido:['das Kleid','the dress','连衣裙','liányīqún'],
  zapatos:['die Schuhe','the shoes','鞋子','xiézi'],
  medias:['die Socken','the socks','袜子','wàzi'],
  abrigo:['der Mantel','the coat','外套','wàitào'],
  gorra:['die Kappe','the cap','帽子','màozi'],
  guantes:['die Handschuhe','the gloves','手套','shǒutào'],
  lentes:['die Brille','the glasses','眼镜','yǎnjìng'],
  botas:['die Stiefel','the boots','靴子','xuēzi'],

  mesa:['der Tisch','the table','桌子','zhuōzi'],
  silla:['der Stuhl','the chair','椅子','yǐzi'],
  cama:['das Bett','the bed','床','chuáng'],
  puerta:['die Tür','the door','门','mén'],
  reloj:['die Uhr','the clock','钟','zhōng'],
  llave:['der Schlüssel','the key','钥匙','yàoshi'],
  cuchara:['der Löffel','the spoon','勺子','sháozi'],
  sofa:['das Sofa','the sofa','沙发','shāfā'],
  espejo:['der Spiegel','the mirror','镜子','jìngzi'],
  tina:['die Badewanne','the bathtub','浴缸','yùgāng'],

  sol:['die Sonne','the sun','太阳','tàiyáng'],
  luna:['der Mond','the moon','月亮','yuèliang'],
  nube:['die Wolke','the cloud','云','yún'],
  lluvia:['der Regen','the rain','雨','yǔ'],
  nieve:['der Schnee','the snow','雪','xuě'],
  arcoiris:['der Regenbogen','the rainbow','彩虹','cǎihóng'],
  arbol:['der Baum','the tree','树','shù'],
  flor:['die Blume','the flower','花','huā'],
  hoja:['das Blatt','the leaf','树叶','shùyè'],
  montana:['der Berg','the mountain','山','shān'],
  volcan:['der Vulkan','the volcano','火山','huǒshān'],
  ola:['die Welle','the wave','海浪','hǎilàng'],

  guitarra:['die Gitarre','the guitar','吉他','jítā'],
  piano:['das Klavier','the piano','钢琴','gāngqín'],
  tambor:['die Trommel','the drum','鼓','gǔ'],
  violin:['die Geige','the violin','小提琴','xiǎotíqín'],
  trompeta:['die Trompete','the trumpet','小号','xiǎohào'],
  saxofon:['das Saxofon','the saxophone','萨克斯管','sàkèsīguǎn'],
  flauta:['die Flöte','the flute','长笛','chángdí'],
  acordeon:['das Akkordeon','the accordion','手风琴','shǒufēngqín'],
  maracas:['die Rasseln','the maracas','沙锤','shāchuí'],
  campana:['die Glocke','the bell','铃铛','língdang'],

  mama:['die Mama','the mom','妈妈','māma'],
  papa:['der Papa','the dad','爸爸','bàba'],
  abuela:['die Oma','the grandma','奶奶','nǎinai'],
  abuelo:['der Opa','the grandpa','爷爷','yéye'],
  hermano:['der Bruder','the brother','哥哥','gēge'],
  hermana:['die Schwester','the sister','姐姐','jiějie'],
  bebe:['das Baby','the baby','宝宝','bǎobao'],
  familia:['die Familie','the family','家人','jiārén']
};

export function lessonsFor(lang){
  if(lang==='es')return spanish;
  const column=['de','en','zh'].indexOf(lang);
  const lessons={};
  for(const [id,topic] of Object.entries(spanish)){
    if(id==='letters')lessons[id]=letters[lang];
    else lessons[id]=topic.map(card=>{
      if(id==='numbers')return {...card,word:numberName(lang,Number(card.symbol))};
      const entry=vocabulary[card.photo??card.icon??card.word.replace(/^el /,'')];
      return {...card,word:entry[column],pinyin:lang==='zh'?entry[3]:''};
    });
  }
  return lessons;
}
