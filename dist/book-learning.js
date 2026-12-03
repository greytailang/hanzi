/* Character study adapted from the user's uploaded 250-character textbook. */
let textbook=null,bookLoadError=false;
const openBookSections=new Set();
let bookPage=0,bookSelected='',bookQuizIndex=0,bookQuizFeedback='',bookQuizMode='meaning';
const htmlEscape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function additionalLesson(en,es,icon,words,lines,notes,task){
 const unit=[en,es,icon,words,[],notes,'我 ___ 中文。',[['学','学'],['穿','穿'],['贵','贵']],0,task];
 unit.words=words;
 unit.characters=words.filter(([word])=>word.length===1&&!boundCourseCharacters.has(word));
 unit.expansion=words.filter(([word])=>word.length>1);
 unit.lines=[];
 unit.dialogue=lines.map(([text,py,en,es])=>[text,'',en,es,null,py.split(' ')]);
 return unit;
}
const workLesson=additionalLesson('Work and occupations','Trabajo y profesiones','工',[
 ['做','zuò','do; work as','hacer; trabajar de'],['工作','gōng zuò','work','trabajar'],
 ['老师','lǎo shī','teacher','docente'],['学生','xué sheng','student','estudiante'],
 ['医生','yī shēng','doctor','médico'],['父亲','fù qīn','father','padre'],
 ['母亲','mǔ qīn','mother','madre'],['报纸','bào zhǐ','newspaper','periódico'],
 ['看','kàn','look; read','mirar; leer'],['张','zhāng','classifier for sheets','clasificador de hojas']
],[
 ['你做什么工作？','nǐ zuò shén me gōng zuò','What do you do for work?','¿En qué trabajas?'],
 ['我是老师，我在学校工作。','wǒ shì lǎo shī wǒ zài xué xiào gōng zuò','I’m a teacher. I work at a school.','Soy docente. Trabajo en una escuela.'],
 ['你父亲呢？','nǐ fù qīn ne','What about your father?','¿Y tu padre?'],
 ['他是医生。母亲也是医生。','tā shì yī shēng mǔ qīn yě shì yī shēng','He’s a doctor. My mother is a doctor too.','Es médico. Mi madre también es médica.']
],['Use 做什么工作 to ask about an occupation. Use 是 + occupation and 在 + place + 工作.','Usa 做什么工作 para preguntar la profesión, 是 + profesión y 在 + lugar + 工作.'],
 ['Introduce two people and say their occupations and where they work.','Presenta a dos personas y di sus profesiones y dónde trabajan.']);
workLesson[6]='我在学校 ___ 。';workLesson[7]=[['工作','工作'],['天气','天气'],['多少钱','多少钱']];
const schoolLesson=additionalLesson('School and study','Escuela y estudio','学',[
 ['学','xué','study','estudiar'],['写','xiě','write','escribir'],['说','shuō','speak','hablar'],
 ['课','kè','class; lesson','clase'],['中文','zhōng wén','Chinese','chino'],
 ['练习','liàn xí','practise','practicar'],['复习','fù xí','review','repasar'],
 ['考试','kǎo shì','exam','examen'],['历史','lì shǐ','history','historia'],
 ['数学','shù xué','mathematics','matemáticas'],['科学','kē xué','science','ciencias'],
 ['知道','zhī dào','know (a fact)','saber'],['认识','rèn shi','know; recognise (a person/character)','conocer; reconocer']
],[
 ['你今天上什么课？','nǐ jīn tiān shàng shén me kè','What classes do you have today?','¿Qué clases tienes hoy?'],
 ['上午上中文课，下午上历史课。','shàng wǔ shàng zhōng wén kè xià wǔ shàng lì shǐ kè','Chinese in the morning and history in the afternoon.','Chino por la mañana e historia por la tarde.'],
 ['明天有考试吗？','míng tiān yǒu kǎo shì ma','Is there an exam tomorrow?','¿Hay examen mañana?'],
 ['有。我们一起复习吧。','yǒu wǒ men yì qǐ fù xí ba','Yes. Let’s review together.','Sí. Repasemos juntos.']
],['Use 上课 and 下课 for class starting/attending and ending. 知道 is knowing a fact; 认识 is recognising or being acquainted with someone/something.','Usa 上课 y 下课 para asistir/empezar y terminar clase. 知道 es saber un dato; 认识 es reconocer o conocer a alguien/algo.'],
 ['Describe today’s classes, what you can read or write, and your review plan.','Describe tus clases, qué puedes leer o escribir y tu plan de repaso.']);
const clothesLesson=additionalLesson('Clothes and appearance','Ropa y apariencia','衣',[
 ['穿','chuān','wear; put on','vestirse; llevar'],['大','dà','big','grande'],['小','xiǎo','small','pequeño'],
 ['衣服','yī fu','clothes','ropa'],['裤子','kù zi','trousers','pantalones'],['裙子','qún zi','skirt','falda'],
 ['衬衫','chèn shān','shirt','camisa'],['鞋','xié','shoe','zapato'],['件','jiàn','classifier for clothes','clasificador de prendas'],
 ['双','shuāng','pair','par'],['漂亮','piào liang','beautiful','bonito'],['怎么样','zěn me yàng','how is it?','¿qué tal?']
],[
 ['这件衣服怎么样？','zhè jiàn yī fu zěn me yàng','What do you think of this garment?','¿Qué te parece esta prenda?'],
 ['很漂亮，但是太大了。','hěn piào liang dàn shì tài dà le','It’s beautiful, but too big.','Es bonita, pero demasiado grande.'],
 ['你要小的吗？','nǐ yào xiǎo de ma','Would you like a small one?','¿Quieres una pequeña?'],
 ['要。我还想买一双鞋。','yào wǒ hái xiǎng mǎi yì shuāng xié','Yes. I’d also like to buy a pair of shoes.','Sí. También quiero comprar un par de zapatos.']
],['Use 件 for garments and 双 for pairs. 穿 can describe wearing something. 太 + adjective + 了 means “too…”.','Usa 件 para prendas y 双 para pares. 穿 expresa llevar ropa. 太 + adjetivo + 了 significa «demasiado…».'],
 ['Choose an outfit. Describe its size, appearance and price, using 件 and 双.','Elige ropa. Describe su talla, aspecto y precio usando 件 y 双.']);
clothesLesson[6]='我想买一 ___ 鞋。';clothesLesson[7]=[['双','双'],['间','间'],['岁','岁']];

const originalOrder=[...units];
units.splice(units.length-1,0,workLesson,schoolLesson,clothesLesson);
if(!read('book-course-order-v1',false)){
 const writing=originalOrder.map((_,i)=>read('writing-'+i,''));
 const remap=i=>units.indexOf(originalOrder[i]);
 const selected=remap(read('unit',0));
 const completed=[...courseDone].map(remap).filter(i=>i>=0);
 courseDone.clear();completed.forEach(i=>courseDone.add(i));
 save('course-done',completed);
 unitIndex=Math.max(0,selected);save('unit',unitIndex);
 units.forEach((unit,i)=>save('writing-'+i,writing[originalOrder.indexOf(unit)]||''));
 save('book-course-order-v1',true);
}
unitIndex=Math.min(units.length-1,read('unit',unitIndex));
const originalCardDeck=cardDeck;
cardDeck=function(){
 const deck=originalCardDeck();
 if(!textbook)return deck;
 deck.forEach(card=>{card.bookEntry=textbook.entries.find(entry=>entry.character===card.glyph);});
 const existing=new Set(deck.map(card=>card.glyph));
 for(const entry of textbook.entries){
  if(existing.has(entry.character))continue;
  const word=entry.compounds.find(word=>word.word.length>1)||entry.compounds[0];
  deck.push({key:'book-'+entry.character,glyph:entry.character,pinyin:entry.reading,
   strokes:entry.strokes,en:entry.meaning,es:entry.meaningEs,
   hint:[entry.radical,entry.radical],word:word?.word||entry.character,
   wordPinyin:word?.syllables||entry.reading,wordMeaning:[word?.meaning||entry.meaning,word?.meaning||entry.meaningEs],
   audio:wordRecording.get(entry.character),wordAudio:wordRecording.get(word?.word),bookEntry:entry});
 }
 return deck;
};
function bookEntries(unit) {
 return textbook ? textbook.entries.filter(entry=>entry.topic===unit[0]) : [];
}

function bookSection(key,title,content) {
 const open=openBookSections.has(key)?' open':'';
 return `<details class="lesson-supplement" data-book-section="${key}"${open}>
  <summary>${title}</summary>${content}
 </details>`;
}

function bookExamples(entry) {
 const {compounds,sentence,examples}=entry;
 return `<div class="book-compounds">${compounds.map(word=>`<div>
  ${annotatedHan(word.word,word.syllables)}<p lang="en">${htmlEscape(word.meaning)}</p>
  ${mandarinButton(word.word,word.syllables)}
 </div>`).join('')}</div>
 ${sentence?`<div class="book-sentence">
  ${annotatedHan(sentence.text,sentence.syllables)}${mandarinButton(sentence.text,sentence.syllables)}
 </div>`:''}
 ${examples.length?`<details><summary>${t('More usage examples (English)','Más ejemplos de uso (en inglés)')}</summary>
  ${examples.map(line=>`<p>${htmlEscape(line)}</p>`).join('')}
 </details>`:''}`;
}

function bookCardExtras(card) {
 const entry=card.bookEntry;
 if(!entry) return '';
 return `<details class="lab-more"><summary>${t('More words and examples','Más palabras y ejemplos')}</summary>
  <p>${t('Dictionary radical','Radical de diccionario')} · ${htmlEscape(entry.radical)}</p>
  ${bookExamples(entry)}
 </details>`;
}

function bookEntryDetail(entry) {
 return `<article class="panel book-entry" id="lesson-character-detail">
  <div class="book-entry-head">
   <div>
    <h3 id="lesson-character-heading" tabindex="-1">${annotatedHan(entry.character,entry.reading)}</h3>
    <p>${t(entry.meaning,entry.meaningEs)}</p>
    <p>${entry.strokes} ${t(entry.strokes===1?'stroke':'strokes',entry.strokes===1?'trazo':'trazos')} · ${t('Radical','Radical')} ${htmlEscape(entry.radical)}</p>
    ${mandarinButton(entry.character,entry.reading)}
   </div>
   <div class="book-stroke">
    <div id="stroke-demo" data-glyph="${entry.character}" aria-label="${t('Stroke order','Orden de trazos')}"></div>
    <button id="stroke-replay" class="btn" disabled>${t('Replay writing','Repetir escritura')}</button>
    <p id="stroke-status" class="muted" role="status"></p>
   </div>
  </div>
  <h4>${t('Words and examples','Palabras y ejemplos')}</h4>
  ${bookExamples(entry)}
 </article>`;
}

function bookStudyPanel(unit) {
 const entries=bookEntries(unit);
 const title=t('Explore character details','Explorar los caracteres');
 if(!textbook) {
  return bookLoadError ? bookSection('characters',title,`<p>${t('Character details could not load. Refresh to try again.','No se pudieron cargar los detalles. Recarga para volver a intentarlo.')}</p>`) : '';
 }
 if(!entries.length) return '';
 const pageSize=6;
 const lastPage=Math.ceil(entries.length/pageSize)-1;
 const selected=entries.find(entry=>entry.character===bookSelected);
 const coreCharacters=new Set(unit.characters.map(([character])=>character));
 const ordered=[...entries].sort((a,b)=>Number(coreCharacters.has(a.character))-Number(coreCharacters.has(b.character)));
 const tiles=ordered.slice(bookPage*pageSize,(bookPage+1)*pageSize);
 const navigation=lastPage?`<div class="book-page-controls">
  <button class="btn" data-book-page="${bookPage-1}"${bookPage===0?' disabled':''}>${t('Previous characters','Caracteres anteriores')}</button>
  <button class="btn" data-book-page="${bookPage+1}"${bookPage===lastPage?' disabled':''}>${t('Next characters','Más caracteres')}</button>
 </div>`:'';
 return bookSection('characters',title,`
  <div class="book-character-grid">${tiles.map(entry=>`<button class="choice" data-book-select="${entry.character}" aria-pressed="${bookSelected===entry.character}">
   ${annotatedHan(entry.character,entry.reading)}<small>${htmlEscape(t(entry.meaning,entry.meaningEs))}</small>
  </button>`).join('')}</div>
  ${navigation}
  ${selected?bookEntryDetail(selected):''}
 `);
}

function bookConnections(unit) {
 const entries=bookEntries(unit);
 if(!entries.length) return '';
 return bookSection('connections',t('More word combinations','Más combinaciones de palabras'),`
  <dl class="book-connections">${entries.map(entry=>`<div>
   <dt>${annotatedHan(entry.character,entry.reading)}</dt>
   <dd>${entry.compounds.filter(word=>word.word.length>1).slice(0,3).map(word=>`<div>
    ${annotatedHan(word.word,word.syllables)} <span lang="en">${htmlEscape(word.meaning)}</span>
   </div>`).join('')}</dd>
  </div>`).join('')}</dl>
 `);
}

function bookQuiz(unit) {
 const pool=bookEntries(unit);
 if(!pool.length) return '';
 const entry=pool[bookQuizIndex%pool.length];
 const others=textbook.entries.filter(other=>other.character!==entry.character && other.meaning!==entry.meaning && other.reading!==entry.reading);
 const start=(bookQuizIndex*7)%180;
 const options=[entry,...others.slice(start,start+3)].sort((a,b)=>a.character.codePointAt(0)%17-b.character.codePointAt(0)%17);
 const word=entry.compounds.find(word=>word.word.length>1&&word.word.includes(entry.character));
 const mode=bookQuizMode==='word'&&!word?'meaning':bookQuizMode;
 const question=mode==='reading'?entry.character:mode==='word'?word.word.replace(entry.character,'□'):t(entry.meaning,entry.meaningEs);
 return bookSection('review',t('Extra character practice','Practicar más caracteres'),`
  <div class="chips">${[['meaning','Meaning','Significado'],['reading','Pinyin','Pinyin'],['word','Build a word','Formar palabra']]
   .map(([value,en,es])=>chip('book-quiz-mode',value,t(en,es),bookQuizMode===value)).join('')}</div>
  <p>${t(mode==='reading'?'Choose the reading':mode==='word'?'Complete the word':'Choose the character for',
   mode==='reading'?'Elige la pronunciación':mode==='word'?'Completa la palabra':'Elige el carácter para')}
   <strong class="han">${htmlEscape(question)}</strong></p>
  <div class="choices">${options.map(option=>`<button class="choice han big" data-book-answer="${option.character}">
   ${mode==='reading'?htmlEscape(option.reading):option.character}
  </button>`).join('')}</div>
  <p class="feedback" role="status">${bookQuizFeedback}</p>
  <button class="btn" data-book-next>${t('Next character','Siguiente carácter')}</button>
 `);
}

function bookWritingIdeas(unit) {
 const entries=bookEntries(unit);
 if(!entries.length) return '';
 const lessons=new Set(entries.map(entry=>entry.bookLesson));
 const prompts=textbook.reviews.filter(review=>lessons.has(review.lesson));
 return bookSection('writing',t('More speaking and writing ideas','Más ideas para hablar y escribir'),`
  <p>${t('Pick a few familiar characters and use them in your own sentences. Read the sentences aloud.','Elige algunos caracteres conocidos y úsalos en tus propias frases. Lee las frases en voz alta.')}</p>
  <div class="book-writing-characters">${entries.map(entry=>annotatedHan(entry.character,entry.reading)).join('')}</div>
  <details><summary>${t('More practice prompts (English)','Más actividades (en inglés)')}</summary>
   ${prompts.map(review=>`<section><h4>${t('Book lesson','Lección del libro')} ${review.lesson}</h4>
    ${review.prompts.map(prompt=>`<p>${htmlEscape(prompt)}</p>`).join('')}
   </section>`).join('')}
  </details>
 `);
}

document.addEventListener('toggle',event=>{
 const details=event.target;
 if(!details.isConnected || !details.dataset?.bookSection) return;
 if(details.open) openBookSections.add(details.dataset.bookSection);
 else openBookSections.delete(details.dataset.bookSection);
},true);

document.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(event.target.closest('[data-unit], [data-open-unit], [data-finish-unit]')) {
  bookPage=0;
  bookSelected='';
  bookQuizIndex=0;
  bookQuizFeedback='';
  openBookSections.clear();
 }
 if(!button) return;
 const data=button.dataset;
 const section=button.closest('details[data-book-section]');
 if(!section || !Object.keys(data).some(key=>key.startsWith('book'))) return;
 event.stopImmediatePropagation();
 openBookSections.add(section.dataset.bookSection);
 if(data.bookSelect) bookSelected=bookSelected===data.bookSelect?'':data.bookSelect;
 if(data.bookPage!==undefined) {
  bookPage=Number(data.bookPage);
  bookSelected='';
 }
 if(data.bookNext!==undefined) {
  bookQuizIndex++;
  bookQuizFeedback='';
 }
 if(data.bookQuizMode) {
  bookQuizMode=data.bookQuizMode;
  bookQuizFeedback='';
 }
 if(data.bookAnswer) {
  const entries=bookEntries(units[unitIndex]);
  const entry=entries[bookQuizIndex%entries.length];
  bookQuizFeedback=data.bookAnswer===entry.character
   ? t('Correct.','Correcto.')+' '+annotatedHan(entry.character,entry.reading)
   : t('Try again.','Inténtalo de nuevo.');
 }
 stopAudio();
 if(data.bookPage!==undefined) {
  render();
  $('.book-character-grid button')?.focus();
 } else if(data.bookSelect && bookSelected) {
  render();
  $('#lesson-character-heading')?.focus();
 } else redraw(button);
},true);
fetch('book-characters.json').then(response=>{
 if(!response.ok)throw Error('Book data unavailable');
 return response.json();
}).then(data=>{
 if(data.entries.length!==250||new Set(data.entries.map(e=>e.character)).size!==250)throw Error('Invalid character inventory');
 textbook=data;mixedCharacterDeck=undefined;render();
}).catch(()=>{bookLoadError=true;render();});
