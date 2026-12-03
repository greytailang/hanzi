import fs from 'node:fs/promises';
const file='dist/book-characters.json';
const data=JSON.parse(await fs.readFile(file,'utf8'));
const topics=[
 ['Meet someone','我你他她们不是的叫什么吗名字姓很好再见您欢迎对起谢谁'],
 ['Where are you from?','国中美英汉语文认识同意'],
 ['Numbers and age','一二三四五六七八九十零百两多少几岁数'],
 ['Shopping and prices','钱元块角毛分价便宜贵太买卖用件双商店'],
 ['Family and people','人朋友有没也爸妈哥姐弟妹父母亲孩子女男狗猫鸟马它只老'],
 ['House and rooms','家口个里大小院花园内外'],
 ['Food and drink','要吃饭喝茶'],
 ['Time, dates and routines','月星期日今明昨年时候钟点半久早晚夜午周末现每'],
 ['Directions and asking for help','在哪儿请问题客气慢走地方城市宾馆银行北南东西前后左右旁边路'],
 ['Transport','这那去到来公'],
 ['Likes and abilities','喜想看书电视影打球会能听'],
 ['Weather','春夏秋冬天热暖冷凉快刮风雨雪'],
 ['Work and occupations','做工作师生医报张'],
 ['School and study','知道说写学练复习课考试上下历史科校'],
 ['Clothes and appearance','穿衣服裤裙衬装鞋怎样漂亮错'],
 ['Grammar words','和可以比但而且就还所吧呢了都']
];
const specialPinyin={个:'gè',谁:'shéi',漂:'piào',地:'dì',行:'háng',会:'huì',得:'de'};
for(const entry of data.entries){
 const match=topics.find(([,chars])=>chars.includes(entry.character));
 if(!match)throw Error('Unassigned '+entry.character);
 entry.topic=match[0];
 entry.reading=specialPinyin[entry.character]||entry.pinyin.split(/[/／]/)[0].trim();
 entry.compounds=entry.compounds.filter(word=>word.word&&word.pinyin);
}
// Extracted from the uploaded edition. Preserve all compound and example text.
await fs.writeFile(file,JSON.stringify(data));
await fs.mkdir('dist/strokes',{recursive:true});
let pending=[...data.entries];
await Promise.all(Array.from({length:8},async()=>{
 while(pending.length){
  const entry=pending.pop(),target='dist/strokes/'+entry.character+'.json';
  try{const existing=JSON.parse(await fs.readFile(target,'utf8'));entry.strokes=existing.strokes.length;continue;}catch{}
  for(let attempt=0;attempt<3;attempt++){
   try{
    const response=await fetch('https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/'+encodeURIComponent(entry.character)+'.json',{signal:AbortSignal.timeout(20000)});
    if(!response.ok)throw Error(entry.character+' '+response.status);
    const strokes=await response.json();
    if(!strokes.strokes?.length)throw Error('Empty strokes');
    await fs.writeFile(target,JSON.stringify(strokes));entry.strokes=strokes.strokes.length;break;
   }catch(error){if(attempt===2)throw error;}
  }
 }
}));
await fs.writeFile(file,JSON.stringify(data));
console.log(JSON.stringify(topics.map(([title])=>[title,data.entries.filter(e=>e.topic===title).length])));
console.log('250 entries and stroke datasets ready.');
