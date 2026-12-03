const modules = [
 ['pinyin','ā','Pinyin & tones','Pinyin y tonos','Hear the difference a single tone makes.','Escucha cómo un tono cambia el significado.'],
 ['characters','木','Words','Palabras','Turn pictures and components into clues.','Usa dibujos y componentes como pistas.'],

];
const tones = [
 ['mā','妈','mom','mamá','level','estable','→','ma1'],
 ['má','麻','hemp','cáñamo','rising','sube','↗','ma2'],
 ['mǎ','马','horse','caballo','low','bajo','⌄','ma3'],
 ['mà','骂','to scold','regañar','falling','baja','↘','ma4'],
 ['ma','吗','question particle','partícula interrogativa','light','ligero','·','ma0']
];
const pictures = [
 ['山','shān','mountain','montaña','Look for three peaks. Early forms of 山 resembled a row of peaks.','Busca tres cumbres. Las formas antiguas de 山 se parecían a una fila de picos.','M10 75 31 47 42 62 61 20 79 57 90 45 112 75','shan'],
 ['木','mù','tree','árbol','Follow the trunk, branches and roots. Early forms of 木 depicted a tree.','Sigue el tronco, las ramas y las raíces. Las formas antiguas de 木 representaban un árbol.','M61 16v82 M31 43h60 M60 43 24 77 M62 43l36 34 M60 81 45 100 M62 81l15 19','mu'],
 ['口','kǒu','mouth','boca','Picture the opening of a mouth. Earlier forms used a simple outline.','Imagina una boca abierta. Las formas antiguas usaban un contorno sencillo.','M13 60Q59 16 108 60Q61 103 13 60Z','kou']
];
const builds = [
 {glyph:'林',p:'lín',meaning:['woods','arboleda'],goal:['Build “woods” with two trees.','Forma «arboleda» con dos árboles.'],parts:['木','木'],bank:['木','口','山'],hint:['Two 木 sit side by side in 林.','Dos 木 se colocan lado a lado en 林.'],audio:'lin'},
 {glyph:'妈',p:'mā',meaning:['mom','mamá'],goal:['Build “mom” using a meaning clue and a sound clue.','Forma «mamá» con una pista de significado y otra de sonido.'],parts:['女','马'],bank:['马','口','女'],hint:['女 gives a meaning clue. 马 suggests the syllable ma. 妈 and 马 use different tones.','女 da una pista de significado. 马 sugiere la sílaba ma. 妈 y 马 llevan tonos distintos.'],audio:'ma1'},
 {glyph:'河',p:'hé',meaning:['river','río'],goal:['Build “river” with a component related to water and 可 on the right.','Forma «río» con un componente relacionado con el agua y 可 a la derecha.'],parts:['氵','可'],bank:['木','可','氵'],hint:['氵 is the side form of 水 and hints at water. 可 is a historical sound clue. In modern Mandarin, 可 is kě and 河 is hé.','氵 es la forma lateral de 水 y alude al agua. 可 es una pista fonética histórica. En mandarín actual, 可 se lee kě y 河 se lee hé.'],audio:'he'}
];
const audioReading = new Map();
const audioText = Object.fromEntries([
 ...tones.map(x=>[x[7],x[1]]),['question','你喝咖啡吗？'],['statement','你喝咖啡。'],['hello','你好'],['like','我喜欢茶。'],['kan','看'],['gan','干'],['lü','绿'],['qu','去'],['qi','七'],
 ...pictures.map(x=>[x[7],x[0]]),...builds.map(x=>[x.audio,x.glyph])
]);

const soundGroups = [
 {id:'finals', title:['Finals','Finales'], groups:[
  [['Core vowels','Vocales básicas'],'a:八:bā o:波:bō e:鹅:é i:衣:yī u:屋:wū ü:鱼:yú'],
  [['Vowel combinations and er','Combinaciones vocálicas y er'],'ai:爱:ài ei:杯:bēi ao:好:hǎo ou:口:kǒu er:二:èr ia:家:jiā ie:姐:jiě iao:小:xiǎo iou/iu:六:liù ua:花:huā uo:火:huǒ uai:快:kuài uei/ui:水:shuǐ üe:月:yuè'],
  [['Endings in n','Finales en n'],'an:三:sān en:门:mén ian:天:tiān in:心:xīn uan:关:guān uen/un:春:chūn üan:圆:yuán ün:云:yún'],
  [['Endings in ng','Finales en ng'],'ang:上:shàng eng:灯:dēng ing:青:qīng iang:两:liǎng uang:光:guāng ueng:翁:wēng ong:东:dōng iong:熊:xióng']
 ]},
 {id:'initials', title:['Initials','Iniciales'], groups:[
  [['Lips','Labios'],'b:八:bā p:怕:pà m:妈:mā f:发:fā'],
  [['Tongue tip','Punta de la lengua'],'d:大:dà t:它:tā n:你:nǐ l:来:lái'],
  [['Back of the tongue','Parte posterior de la lengua'],'g:高:gāo k:看:kàn h:好:hǎo'],
  [['Tongue near the palate','Lengua cerca del paladar'],'j:鸡:jī q:七:qī x:西:xī'],
  [['Tongue tip farther back','Punta de la lengua más atrás'],'zh:知:zhī ch:吃:chī sh:书:shū r:日:rì'],
  [['Tongue tip near the teeth','Punta de la lengua cerca de los dientes'],'z:早:zǎo c:草:cǎo s:三:sān'],
  [['Spelling at the start of a syllable','Ortografía al inicio de sílaba'],'y:一:yī w:五:wǔ']
 ]},
 {id:'whole', title:['Whole syllables','Sílabas completas'], groups:[
  [['Read these as units','Lee estas sílabas como unidades'],'zhi:知:zhī chi:吃:chī shi:诗:shī ri:日:rì zi:字:zì ci:词:cí si:四:sì yi:一:yī wu:五:wǔ yu:鱼:yú ye:夜:yè yue:月:yuè yuan:圆:yuán yin:音:yīn yun:云:yún ying:英:yīng']
 ]}
];
for (const group of soundGroups) {
 group.groups = group.groups.map(([title, data], row) => ({
  title, cells:data.split(' ').map((entry, column) => {
   const [sound, word, pinyin] = entry.split(':');
   const id = 'chart-'+group.id+'-'+row+'-'+column;
   audioText[id] = word;
   audioReading.set(id,pinyin);
   const model = group.id==='finals' || (group.id==='initials' && row<6)
    ? 'pinyin-'+group.id+'-'+row+'-'+column : '';
   return {sound, word, pinyin, id, model};
  })
 }));
}
const characterLessons = [
 {title:['Numbers & people','Números y personas'], entries:[
  ['一','yī',1,'one','uno','One horizontal line.','Una línea horizontal.','一杯','yì bēi','one cup','una taza'],
  ['二','èr',2,'two','dos','Two lines. The bottom one is longer.','Dos líneas. La de abajo es más larga.','二月','èryuè','February','febrero'],
  ['人','rén',2,'person','persona','Picture a person with two legs apart.','Imagina una persona con las piernas separadas.','大人','dàrén','adult','adulto'],
  ['三','sān',3,'three','tres','Three horizontal lines. Look for the longest at the bottom.','Tres líneas horizontales. La más larga está abajo.','三个人','sān ge rén','three people','tres personas'],
  ['大','dà',3,'big','grande','Picture a person stretching both arms out.','Imagina una persona con los brazos extendidos.','大山','dàshān','big mountain','montaña grande'],
  ['小','xiǎo',3,'small','pequeño','Look for the two little marks beside the center stroke.','Busca las dos marcas pequeñas junto al trazo central.','小山','xiǎoshān','small hill','colina']
 ]},
 {title:['Nature & time','Naturaleza y tiempo'], entries:[
  ['山','shān',3,'mountain','montaña','The three upright strokes suggest peaks.','Los tres trazos verticales recuerdan cumbres.','上山','shàng shān','go up the mountain','subir a la montaña'],
  ['日','rì',4,'sun; day','sol; día','Think of the sun as a box with one line inside.','Imagina el sol como una caja con una raya dentro.','生日','shēngrì','birthday','cumpleaños'],
  ['月','yuè',4,'moon; month','luna; mes','Its left edge curves and it has two short lines inside.','El lado izquierdo se curva y tiene dos rayas cortas dentro.','月亮','yuèliang','moon','luna'],
  ['木','mù',4,'tree; wood','árbol; madera','See a trunk and two spreading branches.','Mira el tronco y las dos ramas abiertas.','木头','mùtou','wood','madera'],
  ['水','shuǐ',4,'water','agua','Imagine a stream with ripples spreading to both sides.','Imagina una corriente con ondas hacia los lados.','喝水','hē shuǐ','drink water','beber agua'],
  ['火','huǒ',4,'fire','fuego','The two short marks can remind you of sparks.','Los dos trazos cortos pueden recordarte chispas.','火车','huǒchē','train','tren']
 ]},
 {title:['Words you can use','Palabras que puedes usar'], entries:[
  ['口','kǒu',3,'mouth','boca','Remember it as the outline of an open mouth.','Recuérdalo como el contorno de una boca abierta.','门口','ménkǒu','entrance','entrada'],
  ['门','mén',3,'door; gate','puerta','The outer strokes can remind you of a doorway.','Los trazos externos pueden recordarte un marco de puerta.','开门','kāi mén','open the door','abrir la puerta'],
  ['不','bù',4,'not','no','Put 不 before a verb or adjective to make a negative statement.','Pon 不 antes de un verbo o adjetivo para negar.','不大','bú dà','not big','no es grande'],
  ['好','hǎo',6,'good; well','bueno; bien','Spot 女 on the left and 子 on the right.','Busca 女 a la izquierda y 子 a la derecha.','你好','nǐ hǎo','hello','hola'],
  ['你','nǐ',7,'you','tú','The left part 亻 is a form of 人; spot it in 他 too.','La pieza izquierda 亻 es una forma de 人; búscala también en 他.','你们','nǐmen','you (plural)','ustedes'],
  ['我','wǒ',7,'I; me','yo; me','Find 我 at the beginning of a sentence about yourself.','Busca 我 al inicio de una frase sobre ti.','我们','wǒmen','we','nosotros']
 ]}
];
for (const [i, lesson] of characterLessons.entries()) {
 for (const [j, entry] of lesson.entries.entries()) {
  audioText['letter-'+i+'-'+j]=entry[0];
  audioReading.set('letter-'+i+'-'+j,entry[1]);
  audioText['word-'+i+'-'+j]=entry[7];
  audioReading.set('word-'+i+'-'+j,entry[8]);
 }
}
