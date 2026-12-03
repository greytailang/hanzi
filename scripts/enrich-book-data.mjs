import fs from 'node:fs/promises';
import vm from 'node:vm';
const data=JSON.parse(await fs.readFile('dist/book-characters.json','utf8'));
const context=vm.createContext({});
vm.runInContext(await fs.readFile('dist/pinyin-pro.js','utf8'),context);
const pinyin=text=>{
 const characters=Array.from(text);
 const syllables=context.pinyinPro.pinyin(text,{type:'array'});
 return syllables.filter((_,index)=>/\p{Script=Han}/u.test(characters[index]||''));
};
const es=[
 'uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|cero|cien',
 'yo|tú|él|ella|plural de personas|no|ser|partícula posesiva|amigo (componente)|amigo (componente)',
 'llamarse|qué (componente)|qué (componente)|pregunta sí/no|nombre|carácter escrito|apellido|muy|bueno|de nuevo|ver',
 'casa; familia|persona|boca|clasificador general|dos ante clasificador|mucho|poco|por favor|preguntar|tema; pregunta|y',
 'tener|no tener|también|papá|mamá|hermano mayor|hermana mayor|hermano menor|hermana menor|cuántos|años de edad',
 'estar en|cuál|hijo; sufijo -r|dentro|viejo|país|centro|bello|Reino Unido (componente)|quién',
 'usted|alegría (componente)|recibir (componente)|correcto; hacia|levantarse|agradecer|invitado|aire|despacio|caminar',
 'padre|madre|pariente; cercano|hacer|trabajo (componente)|hacer (componente)|maestro (componente)|estudiar|vida; estudiante (componente)|medicina (componente)',
 'niño (componente)|hijo|mujer|hombre|perro|gato|pájaro|caballo|ello; animal|clasificador de animales',
 'saber (componente)|camino; saber (componente)|saber hacer|hablar|escribir|Han; chino|lengua|escritura; lengua|reconocer (componente)|conocer (componente)',
 'gustar (componente)|querer|comer|comida; arroz cocido|mirar|libro|electricidad|ver (componente)|imagen|golpear; jugar|pelota',
 'practicar|repasar (componente)|practicar (componente)|clase|examinar|probar|arriba|abajo|historia (componente)|historia (componente)|número|asignatura',
 'primavera|verano|otoño|invierno|día; cielo|calor|cálido|frío|fresco|rápido',
 'mes; luna|semana (componente)|período (componente)|día; sol|hoy (componente)|brillante; mañana (componente)|ayer (componente)|año|soplar|viento|lluvia|nieve',
 'vestirse|ropa (componente)|ropa (componente)|pantalones (componente)|falda (componente)|camisa (componente)|vestimenta|zapato|clasificador de prendas|par',
 'dinero|yuan|trozo; yuan|esquina; décima de yuan|pelo; décima de yuan|minuto; centésima de yuan|precio (componente)|barato (componente)|barato (componente)|caro|demasiado',
 'cómo (componente)|aspecto|pensar; querer|grande|pequeño|bonito (componente)|brillar (componente)|equivocado|mismo|idea (componente)',
 'este|ese|ir|llegar|escuela (componente)|patio; institución|comercio (componente)|tienda|flor|público|jardín',
 'tierra; partícula de modo|dirección; lugar|ciudad (componente)|ciudad; mercado (componente)|huésped (componente)|establecimiento|banco; plata|fila; banco (componente)|cada|todos',
 'norte|sur|este|oeste|delante|detrás|izquierda|derecha|dentro|fuera|al lado|lado',
 'tiempo (componente)|momento (componente)|reloj|hora; punto|medio|mucho tiempo|temprano|tarde; noche|noche|mediodía|semana|final',
 'actual (componente)|venir|comprar|vender|usar|poder|escuchar|beber|té|camino|periódico (componente)|clasificador de hojas',
 'poder (componente)|para; con|comparar|pero|y; además (componente)|además (componente)|entonces; ya|todavía|por eso (componente)|partícula de sugerencia|partícula de seguimiento|acción completada; cambio'
];
for(let lesson=1;lesson<=23;lesson++){
 const group=data.entries.filter(e=>e.bookLesson===lesson),translations=es[lesson-1].split('|');
 if(group.length!==translations.length)throw Error('Spanish count '+lesson+' '+group.length+'/'+translations.length);
 group.forEach((entry,i)=>{
  entry.meaningEs=translations[i];
  entry.reading=entry.character==='个'?'gè':entry.reading;
  for(const compound of entry.compounds)compound.syllables=pinyin(compound.word);
  entry.radical=entry.radical.replace(/#\s*\d+/g,'').replace(/\s+/g,' ').trim();
  const first=entry.examples.find(line=>/[\u3400-\u9fff]/.test(line));
  entry.sentence=first?{text:first.replace(/\s/g,''),syllables:pinyin(first.replace(/\s/g,''))}:null;
 });
}
await fs.writeFile('dist/book-characters.json',JSON.stringify(data));
console.log('250 Spanish glosses and compound/sentence pinyin prepared.');
