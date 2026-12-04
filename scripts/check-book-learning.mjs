import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync('dist/index.html','utf8');
const data=JSON.parse(fs.readFileSync('dist/book-characters.json','utf8'));
assert.equal(data.entries.length,250);
assert.equal(new Set(data.entries.map(e=>e.character)).size,250);
for(const entry of data.entries){
 assert(entry.meaning&&entry.meaningEs&&entry.reading&&entry.strokes,entry.character);
 const strokes=JSON.parse(fs.readFileSync('dist/strokes/'+entry.character+'.json','utf8'));
 assert.equal(strokes.strokes.length,entry.strokes);
 for(const word of entry.compounds)assert.equal([...word.word].filter(c=>/\p{Script=Han}/u.test(c)).length,word.syllables.length,word.word);
 assert.equal([...entry.sentence.text].filter(c=>/\p{Script=Han}/u.test(c)).length,entry.sentence.syllables.length,entry.character+' sentence');
}
const node={addEventListener(){},setAttribute(){},focus(){},replaceChildren(){},innerHTML:'',textContent:'',classList:{add(){},remove(){},toggle(){}}};
const storage=new Map([
 ['hanzi-lab-course-order-v2','true'],['hanzi-lab-course-order-v3','true'],
 ['hanzi-lab-course-house-v1','true'],['hanzi-lab-unit','12'],
 ['hanzi-lab-course-done','[12]'],['hanzi-lab-writing-12',JSON.stringify('saved grammar draft')]
]);
async function boot(){
 const context=vm.createContext({
  document:{documentElement:{},querySelector:()=>node,querySelectorAll:()=>[],getElementById:()=>null,addEventListener(){}},
  window:{addEventListener(){},scrollTo(){}},location:{hash:'#course'},navigator:{language:'en'},
  localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)},
  fetch:async()=>({ok:true,json:async()=>structuredClone(data)}),console
 });
 const scripts=[...html.matchAll(/<script(?:[^>]*)>([\s\S]*?)<\/script>/g)];
 for(const match of scripts){
  const script=match[0].match(/src="(pronunciation-data|site|course-data|learning-views|character-usage|course-conversations|book-learning|firebase-config|human-pronunciation|study-progress)\.js(?:\?[^"]*)?"/)?.[1];
  if(script)vm.runInContext(fs.readFileSync('dist/'+script+'.js','utf8'),context);
  else if(match[1].trim())vm.runInContext(match[1],context);
 }
 await new Promise(resolve=>setImmediate(resolve));
 return context;
}
for(let run=0;run<2;run++){
 const c=await boot();
 assert.equal(vm.runInContext('units.length',c),16);
 assert.equal(vm.runInContext('unitIndex',c),15);
 assert.equal(JSON.parse(storage.get('hanzi-lab-writing-15')),'saved grammar draft');
 assert.equal(vm.runInContext('bookEntries(units[0]).length>0',c),true);
 assert.equal(vm.runInContext('units.reduce((n,u)=>n+bookEntries(u).length,0)',c),250);
 for(const language of ['en','es'])for(let unit=0;unit<16;unit++)for(let step=0;step<5;step++){
  vm.runInContext('language="'+language+'"',c);
  vm.runInContext('unitIndex='+unit+';courseStep='+step+';globalThis.output=views.course()',c);
  assert(!c.output.includes('undefined'),'course '+unit+' step '+step);
  assert(!/250-character|250 caracteres|<progress|data-book-mark/.test(c.output));
  if(step===0){
   const core=c.output.indexOf('course-word-sections');
   const supplement=c.output.indexOf('data-book-section="characters"');
   assert(core>=0 && supplement>core);
   assert.match(c.output, /data-book-section="characters">/);
  }
  if(step===3)assert.match(c.output, /data-book-section="review">/);
  if(step===4)assert.match(c.output, /data-book-section="writing">/);
 }
 for(const character of data.entries.map(e=>e.character)){
  vm.runInContext('globalThis.output=bookEntryDetail(textbook.entries.find(e=>e.character==="'+character+'"))',c);
  assert(!c.output.includes('undefined'),character+' detail');
  assert.match(c.output, /id="stroke-demo"/);
  assert.match(c.output, /data-(?:audio|pronounce)=/);
 }
 assert.equal(vm.runInContext('Object.keys(courseConversations).length',c),16);
 assert.equal(vm.runInContext('Object.keys(characterUsage).length',c),258);
 assert.equal(vm.runInContext('characterUsage.中[1].map(word=>word[0]).join("/")',c),'中间/中国');
 const count=vm.runInContext('labMode="cards";mixedCharacterDeck=undefined;labDeck().length',c);
 assert(count>=250);
 for(let i=0;i<count;i++){
  vm.runInContext('cardIndex='+i+';cardBack=true;globalThis.output=labCards()',c);
  assert(!c.output.includes('undefined'),'library card '+i);
  assert(!c.output.includes('lab-progress'));
  assert.equal((c.output.match(/class="lab-usage-example"/g)??[]).length,3);
 }
}
console.log('250 unique characters, 16 units, every course step and library card, stroke data and reload migration verified.');

const humanContext=await boot();
for(const e of data.entries){
 const markup=vm.runInContext('mandarinButton('+JSON.stringify(e.character)+','+JSON.stringify(e.reading)+')',humanContext);
 assert(markup.includes('data-audio="human-'),e.character+' uses human recording');
}
console.log('250 textbook character buttons select human recordings.');
