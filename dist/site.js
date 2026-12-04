const $ = selector => document.querySelector(selector);
const read = (key, fallback) => {
 try { return JSON.parse(localStorage.getItem('hanzi-lab-' + key)) ?? fallback; }
 catch { return fallback; }
};
let save = (key, value) => {
 try {
  localStorage.setItem('hanzi-lab-' + key, JSON.stringify(value));
  return true;
 } catch { return false; }
};
let language = read('lang', navigator.language.startsWith('es') ? 'es' : 'en');
const t = (en, es) => language === 'es' ? es : en;
const pair = values => t(...values);
const complete = new Set(read('complete', []));
const finish = key => { complete.add(key); save('complete', [...complete]); };
let build = 0, parts = [];
let pinyinTab = 0, chartTab = 0, selectedSound = '';
const pinyinTabs = [
 ['拼音','pīn yīn','Pinyin','Pinyin'],
 ['声调','shēng diào','Tones','Tonos'],
 ['特殊规则','tè shū guī zé','Special rules','Reglas especiales'],
];
const tonePairs = [
 ['中国','Zhōngguó',0], ['咖啡','kāfēi',4], ['学习','xuéxí',5],
 ['学校','xuéxiào',1], ['牛肉','niúròu',1],
 ['米饭','mǐfàn',2], ['礼物','lǐwù',2],
 ['面包','miànbāo',3], ['上班','shàngbān',3]
];
const pairChoices = ['1 → 2','2 → 4','3 → 4','4 → 1','1 → 1','2 → 2'];
tonePairs.forEach(([word,pinyin],index)=>{
 const id='tone-pair-'+index;
 audioText[id]=word;
 audioReading.set(id,pinyin);
});
let toneMode = 'single', toneQuestion, toneAnswered = false;
const toneRounds = {single:0,pair:0};
const toneOrder = [], pairOrder = [];
const toneExampleOrders = [[],[],[],[]];
let lastSingleTone, lastPair;
let activeAudio;
let showPinyin = true, showTranslation = true;
let route = 'home';
let navigationLanguage;
const han = value => '<span class="han" lang="zh-CN">' + value + '</span>';
const joinedPinyin = {
  '男朋友|nán péngyou': 'nán péng you',
  '女朋友|nǚ péngyou': 'nǚ péng you',
  '老公|lǎogōng': 'lǎo gōng',
  '老婆|lǎopó': 'lǎo pó',
 "谢谢|xièxie":"xiè xie","再见|zàijiàn":"zài jiàn","对不起|duìbuqǐ":"duì bu qǐ","名字|míngzi":"míng zi",
 "什么|shénme":"shén me","不客气|bú kèqi":"bú kè qi","叫什么名字|jiào shénme míngzi":"jiào shén me míng zi","我叫安娜。|Wǒ jiào Ānnà.":"Wǒ jiào Ān nà",
 "你叫什么名字？|Nǐ jiào shénme míngzi?":"Nǐ jiào shén me míng zi","中国|Zhōngguó":"Zhōng guó","美国|Měiguó":"Měi guó","西班牙|Xībānyá":"Xī bān yá",
 "墨西哥|Mòxīgē":"Mò xī gē","哪儿|nǎr":"nǎ r","哥伦比亚|Gēlúnbǐyà":"Gē lún bǐ yà","国家|guójiā":"guó jiā",
 "我是墨西哥人。|Wǒ shì Mòxīgē rén.":"Wǒ shì Mò xī gē rén","十一|shíyī":"shí yī","二十|èrshí":"èr shí","二十五|èrshíwǔ":"èr shí wǔ",
 "我二十五岁。|Wǒ èrshíwǔ suì.":"Wǒ èr shí wǔ suì","妈妈|māma":"mā ma","爸爸|bàba":"bà ba","哥哥|gēge":"gē ge",
 "姐姐|jiějie":"jiě jie","弟弟|dìdi":"dì di","妹妹|mèimei":"mèi mei","家人|jiārén":"jiā rén",
 "没有|méiyǒu":"méi yǒu","咖啡|kāfēi":"kā fēi","米饭|mǐfàn":"mǐ fàn","面条|miàntiáo":"miàn tiáo",
 "你要喝什么？|Nǐ yào hē shénme?":"Nǐ yào hē shén me","多少|duōshao":"duō shao","这个|zhège":"zhè ge","那个|nàge":"nà ge",
 "便宜|piányi":"pián yi","多少钱|duōshao qián":"duō shao qián","这个多少钱？|Zhège duōshao qián?":"Zhè ge duō shao qián","今天|jīntiān":"jīn tiān",
 "明天|míngtiān":"míng tiān","昨天|zuótiān":"zuó tiān","星期|xīngqī":"xīng qī","现在|xiànzài":"xiàn zài",
 "现在几点？|Xiànzài jǐ diǎn?":"Xiàn zài jǐ diǎn","现在三点半。|Xiànzài sān diǎn bàn.":"Xiàn zài sān diǎn bàn","这儿|zhèr":"zhè r","那儿|nàr":"nà r",
 "左边|zuǒbian":"zuǒ bian","右边|yòubian":"yòu bian","前面|qiánmiàn":"qián miàn","后面|hòumiàn":"hòu miàn",
 "学校|xuéxiào":"xué xiào","商店|shāngdiàn":"shāng diàn","请问|qǐngwèn":"qǐng wèn","请问，商店在哪儿？|Qǐngwèn, shāngdiàn zài nǎr?":"Qǐng wèn shāng diàn zài nǎ r",
 "在学校的右边。|Zài xuéxiào de yòubian.":"Zài xué xiào de yòu bian","起床|qǐchuáng":"qǐ chuáng","睡觉|shuìjiào":"shuì jiào","工作|gōngzuò":"gōng zuò",
 "学习|xuéxí":"xué xí","中文|Zhōngwén":"Zhōng wén","每天|měitiān":"měi tiān","上午|shàngwǔ":"shàng wǔ",
 "下午|xiàwǔ":"xià wǔ","上班|shàngbān":"shàng bān","你每天几点起床？|Nǐ měitiān jǐ diǎn qǐchuáng?":"Nǐ měi tiān jǐ diǎn qǐ chuáng","我每天七点起床。|Wǒ měitiān qī diǎn qǐchuáng.":"Wǒ měi tiān qī diǎn qǐ chuáng",
 "喜欢|xǐhuan":"xǐ huan","电影|diànyǐng":"diàn yǐng","音乐|yīnyuè":"yīn yuè","一点儿|yìdiǎnr":"yì diǎn r",
 "看电影|kàn diànyǐng":"kàn diàn yǐng","听音乐|tīng yīnyuè":"tīng yīn yuè","你会说中文吗？|Nǐ huì shuō Zhōngwén ma?":"Nǐ huì shuō Zhōng wén ma","我会说一点儿中文。|Wǒ huì shuō yìdiǎnr Zhōngwén.":"Wǒ huì shuō yì diǎn r Zhōng wén",
 "公交车|gōngjiāochē":"gōng jiāo chē","出租车|chūzūchē":"chū zū chē","天气|tiānqì":"tiān qì","怎么|zěnme":"zěn me",
 "坐公交车|zuò gōngjiāochē":"zuò gōng jiāo chē","坐出租车|zuò chūzūchē":"zuò chū zū chē","你怎么去学校？|Nǐ zěnme qù xuéxiào?":"Nǐ zěn me qù xué xiào","我坐公交车去。|Wǒ zuò gōngjiāochē qù.":"Wǒ zuò gōng jiāo chē qù",
 "帮助|bāngzhù":"bāng zhù","不舒服|bù shūfu":"bù shū fu","医院|yīyuàn":"yī yuàn","医生|yīshēng":"yī shēng",
 "听懂|tīngdǒng":"tīng dǒng","请说慢一点儿。|Qǐng shuō màn yìdiǎnr.":"Qǐng shuō màn yì diǎn r","好的。你听懂了吗？|Hǎo de. Nǐ tīngdǒng le ma?":"Hǎo de Nǐ tīng dǒng le ma","二月|èryuè":"èr yuè",
 "大人|dàrén":"dà rén","大山|dàshān":"dà shān","小山|xiǎoshān":"xiǎo shān","生日|shēngrì":"shēng rì",
 "月亮|yuèliang":"yuè liang","木头|mùtou":"mù tou","火车|huǒchē":"huǒ chē","门口|ménkǒu":"mén kǒu",
 "你们|nǐmen":"nǐ men","我们|wǒmen":"wǒ men","电话|diànhuà":"diàn huà","不知道|bù zhīdào":"bù zhī dào",
 "消息|xiāoxi":"xiāo xi","还是|háishi":"hái shi","心里|xīnli":"xīn li","考试|kǎoshì":"kǎo shì",
 "小美|Xiǎoměi":"Xiǎo měi","放下|fàngxià":"fàng xià","手机|shǒujī":"shǒu jī","散步|sànbù":"sàn bù",
 "公园|gōngyuán":"gōng yuán","顺路|shùnlù":"shùn lù","市场|shìchǎng":"shì chǎng","笑着|xiàozhe":"xiào zhe",
 "走路|zǒulù":"zǒu lù","锻炼|duànliàn":"duàn liàn","开始|kāishǐ":"kāi shǐ","吉他|jítā":"jí tā",
 "可是|kěshì":"kě shì","觉得|juéde":"jué de","停下来|tíng xiàlai":"tíng xià lai","朋友|péngyou":"péng you",
 "五分钟|wǔ fēnzhōng":"wǔ fēn zhōng","坚持|jiānchí":"jiān chí","终于|zhōngyú":"zhōng yú","一半|yíbàn":"yí bàn",
 "从前|cóngqián":"cóng qián","一起|yìqǐ":"yì qǐ","画完|huàwán":"huà wán","最后|zuìhòu":"zuì hòu",
 "已经|yǐjīng":"yǐ jīng","颜色|yánsè":"yán sè","兔子|tùzi":"tù zi","树桩|shùzhuāng":"shù zhuāng",
 "农夫|nóngfū":"nóng fū","捡到|jiǎndào":"jiǎn dào","那里|nàli":"nà li","再也|zàiyě":"zài yě",
 "发现|fāxiàn":"fā xiàn","羊圈|yángjuàn":"yáng juàn","补好|bǔhǎo":"bǔ hǎo","后来|hòulái":"hòu lái",
 "来得及|láidejí":"lái de jí","牛肉|niúròu":"niú ròu","礼物|lǐwù":"lǐ wù","面包|miànbāo":"miàn bāo",
 "拼音|pīnyīn":"pīn yīn","韵母|yùnmǔ":"yùn mǔ","声母|shēngmǔ":"shēng mǔ","声调|shēngdiào":"shēng diào",
 "偏旁|piānpáng":"piān páng","部首|bùshǒu":"bù shǒu","成语|chéngyǔ":"chéng yǔ","你喝咖啡吗？|Nǐ hē kāfēi ma?":"Nǐ hē kā fēi ma",
 "你喝咖啡。|Nǐ hē kāfēi.":"Nǐ hē kā fēi"
};
function annotatedHan(text, pinyin) {
 const characters=Array.from(text);
 const hanCount=characters.filter(character=>/\p{Script=Han}/u.test(character)).length;
 const syllables=Array.isArray(pinyin) ? pinyin :
  hanCount===1 ? [pinyin] : (joinedPinyin[text+'|'+pinyin] || pinyin).match(/[\p{L}\p{M}]+/gu) || [];
 let index=0;
 return '<span class="han annotated-han" lang="zh-CN">'+characters.map(character=>
  /\p{Script=Han}/u.test(character) ? '<ruby>'+character+'<rt lang="zh-Latn">'+(syllables[index++] || '')+'</rt></ruby>' : character).join('')+'</span>';
}
const term = annotatedHan;
const speech = (id, label) => id ? '<button class="btn" data-audio="' + id + '">' + (label || t('▶ Listen','▶ Escuchar')) + '</button>' : '';
const chip = (action, value, label, selected) => '<button class="chip" data-' + action + '="' + value + '" aria-pressed="' + selected + '">' + label + '</button>';
const feedback = () => '<p class="feedback" id="feedback" role="status"></p>';
const audioFiles = {
 "ma1":"ma1","chart-initials-0-2":"ma1","ma2":"ma2","ma3":"ma3","ma4":"ma4","ma0":"ma0",
 "course-word-9-9":"ma0","question":"question","statement":"statement","hello":"hello","word-2-3":"hello","course-word-0-7":"hello",
 "like":"like","kan":"kan","chart-initials-2-1":"kan","course-word-9-1":"kan","gan":"gan","l\u00fc":"l\u00fc",
 "qu":"qu","course-word-10-0":"qu","qi":"qi","chart-initials-3-1":"qi","course-word-2-6":"qi","shan":"shan",
 "letter-1-0":"shan","mu":"mu","letter-1-3":"mu","kou":"kou","chart-finals-1-3":"kou","letter-2-0":"kou",
 "lin":"lin","he":"he","chart-finals-0-0":"chart-finals-0-0","chart-initials-0-0":"chart-finals-0-0","course-word-2-7":"chart-finals-0-0","chart-finals-0-1":"chart-finals-0-1",
 "chart-finals-0-2":"chart-finals-0-2","chart-finals-0-3":"chart-finals-0-3","chart-finals-0-4":"chart-finals-0-4","chart-finals-0-5":"chart-finals-0-5","chart-whole-0-9":"chart-finals-0-5","chart-finals-1-0":"chart-finals-1-0",
 "chart-finals-1-1":"chart-finals-1-1","course-word-4-8":"chart-finals-1-1","chart-finals-1-2":"chart-finals-1-2","chart-initials-2-2":"chart-finals-1-2","letter-2-3":"chart-finals-1-2","chart-finals-1-4":"chart-finals-1-4",
 "letter-0-1":"chart-finals-1-4","course-word-2-1":"chart-finals-1-4","chart-finals-1-5":"chart-finals-1-5","course-word-3-4":"chart-finals-1-5","chart-finals-1-6":"chart-finals-1-6","chart-finals-1-7":"chart-finals-1-7",
 "letter-0-5":"chart-finals-1-7","chart-finals-1-8":"chart-finals-1-8","course-word-2-5":"chart-finals-1-8","chart-finals-1-9":"chart-finals-1-9","chart-finals-1-10":"chart-finals-1-10","letter-1-5":"chart-finals-1-10",
 "chart-finals-1-11":"chart-finals-1-11","chart-finals-1-12":"chart-finals-1-12","letter-1-4":"chart-finals-1-12","course-word-4-0":"chart-finals-1-12","chart-finals-1-13":"chart-finals-1-13","chart-whole-0-11":"chart-finals-1-13",
 "letter-1-2":"chart-finals-1-13","course-word-6-4":"chart-finals-1-13","chart-finals-2-0":"chart-finals-2-0","chart-initials-5-2":"chart-finals-2-0","letter-0-3":"chart-finals-2-0","course-word-2-2":"chart-finals-2-0",
 "chart-finals-2-1":"chart-finals-2-1","letter-2-1":"chart-finals-2-1","chart-finals-2-2":"chart-finals-2-2","chart-finals-2-3":"chart-finals-2-3","chart-finals-2-4":"chart-finals-2-4","chart-finals-2-5":"chart-finals-2-5",
 "chart-finals-2-6":"chart-finals-2-6","chart-whole-0-12":"chart-finals-2-6","chart-finals-2-7":"chart-finals-2-7","chart-whole-0-14":"chart-finals-2-7","chart-finals-3-0":"chart-finals-3-0","chart-finals-3-1":"chart-finals-3-1",
 "chart-finals-3-2":"chart-finals-3-2","chart-finals-3-3":"chart-finals-3-3","course-word-5-5":"chart-finals-3-3","chart-finals-3-4":"chart-finals-3-4","chart-finals-3-5":"chart-finals-3-5","chart-finals-3-6":"chart-finals-3-6",
 "chart-finals-3-7":"chart-finals-3-7","chart-initials-0-1":"chart-initials-0-1","chart-initials-0-3":"chart-initials-0-3","chart-initials-1-0":"chart-initials-1-0","letter-0-4":"chart-initials-1-0","chart-initials-1-1":"chart-initials-1-1",
 "chart-initials-1-2":"chart-initials-1-2","letter-2-4":"chart-initials-1-2","course-word-0-1":"chart-initials-1-2","chart-initials-1-3":"chart-initials-1-3","course-word-10-1":"chart-initials-1-3","chart-initials-2-0":"chart-initials-2-0",
 "chart-initials-3-0":"chart-initials-3-0","chart-initials-3-2":"chart-initials-3-2","chart-initials-4-0":"chart-initials-4-0","chart-whole-0-0":"chart-initials-4-0","chart-initials-4-1":"chart-initials-4-1","chart-whole-0-1":"chart-initials-4-1",
 "course-word-4-6":"chart-initials-4-1","chart-initials-4-2":"chart-initials-4-2","course-word-9-2":"chart-initials-4-2","chart-initials-4-3":"chart-initials-4-3","chart-whole-0-3":"chart-initials-4-3","letter-1-1":"chart-initials-4-3",
 "chart-initials-5-0":"chart-initials-5-0","chart-initials-5-1":"chart-initials-5-1","chart-initials-6-0":"chart-initials-6-0","chart-whole-0-7":"chart-initials-6-0","letter-0-0":"chart-initials-6-0","course-word-2-0":"chart-initials-6-0",
 "chart-initials-6-1":"chart-initials-6-1","chart-whole-0-8":"chart-initials-6-1","course-word-2-4":"chart-initials-6-1","chart-whole-0-2":"chart-whole-0-2","chart-whole-0-4":"chart-whole-0-4","chart-whole-0-5":"chart-whole-0-5",
 "chart-whole-0-6":"chart-whole-0-6","course-word-2-3":"chart-whole-0-6","chart-whole-0-10":"chart-whole-0-10","chart-whole-0-13":"chart-whole-0-13","chart-whole-0-15":"chart-whole-0-15","word-0-0":"word-0-0",
 "course-word-4-9":"word-0-0","word-0-1":"word-0-1","letter-0-2":"letter-0-2","course-word-1-6":"letter-0-2","word-0-2":"word-0-2","word-0-3":"word-0-3",
 "word-0-4":"word-0-4","word-0-5":"word-0-5","word-1-0":"word-1-0","word-1-1":"word-1-1","word-1-2":"word-1-2","word-1-3":"word-1-3",
 "word-1-4":"word-1-4","word-1-5":"word-1-5","word-2-0":"word-2-0","word-2-1":"word-2-1","letter-2-2":"letter-2-2","word-2-2":"word-2-2",
 "word-2-4":"word-2-4","letter-2-5":"letter-2-5","course-word-0-0":"letter-2-5","word-2-5":"word-2-5","tone-pair-0":"tone-pair-0","course-word-1-1":"tone-pair-0",
 "tone-pair-1":"tone-pair-1","course-word-4-2":"tone-pair-1","tone-pair-2":"tone-pair-2","course-word-8-4":"tone-pair-2","tone-pair-3":"tone-pair-3","course-word-7-7":"tone-pair-3",
 "tone-pair-4":"tone-pair-4","tone-pair-5":"tone-pair-5","course-word-4-3":"tone-pair-5","tone-pair-6":"tone-pair-6","tone-pair-7":"tone-pair-7","tone-pair-8":"tone-pair-8",
 "course-word-8-10":"tone-pair-8","course-line-0-0":"course-line-0-0","course-line-0-1":"course-line-0-1","course-dialogue-0-0":"course-dialogue-0-0","course-dialogue-0-1":"course-dialogue-0-1","course-dialogue-0-2":"course-dialogue-0-2",
 "course-dialogue-0-3":"course-dialogue-0-3","course-dialogue-0-4":"course-dialogue-0-4","course-dialogue-0-5":"course-dialogue-0-5","course-dialogue-0-6":"course-dialogue-0-6","course-word-0-2":"course-word-0-2","course-word-0-3":"course-word-0-3",
 "course-word-0-4":"course-word-0-4","course-word-0-5":"course-word-0-5","course-word-0-6":"course-word-0-6","course-word-0-8":"course-word-0-8","course-word-0-9":"course-word-0-9","course-word-0-10":"course-word-0-10",
 "course-word-0-11":"course-word-0-11","course-word-0-12":"course-word-0-12","course-word-0-13":"course-word-0-13","course-word-0-14":"course-word-0-14","course-line-1-0":"course-line-1-0","course-dialogue-1-0":"course-line-1-0",
 "course-line-1-1":"course-line-1-1","course-dialogue-1-1":"course-dialogue-1-1","course-dialogue-1-2":"course-dialogue-1-2","course-dialogue-1-3":"course-dialogue-1-3","course-dialogue-1-4":"course-dialogue-1-4","course-word-1-0":"course-word-1-0",
 "course-word-1-2":"course-word-1-2","course-word-1-3":"course-word-1-3","course-word-1-4":"course-word-1-4","course-word-1-5":"course-word-1-5","course-word-1-7":"course-word-1-7","course-word-1-8":"course-word-1-8",
 "course-word-1-9":"course-word-1-9","course-word-1-10":"course-word-1-10","course-line-2-0":"course-line-2-0","course-dialogue-2-0":"course-line-2-0","course-line-2-1":"course-line-2-1","course-dialogue-2-1":"course-dialogue-2-1",
 "course-dialogue-2-2":"course-dialogue-2-2","course-dialogue-2-3":"course-dialogue-2-3","course-dialogue-2-4":"course-dialogue-2-4","course-word-2-8":"course-word-2-8","course-word-2-9":"course-word-2-9","course-word-2-10":"course-word-2-10",
 "course-word-2-11":"course-word-2-11","course-word-2-12":"course-word-2-12","course-word-2-13":"course-word-2-13","course-word-2-14":"course-word-2-14","course-line-3-0":"course-line-3-0","course-dialogue-3-1":"course-line-3-0",
 "course-line-3-1":"course-line-3-1","course-dialogue-3-0":"course-dialogue-3-0","course-dialogue-3-2":"course-dialogue-3-2","course-dialogue-3-3":"course-dialogue-3-3","course-dialogue-3-4":"course-dialogue-3-4","course-word-3-0":"course-word-3-0",
 "course-word-3-1":"course-word-3-1","course-word-3-2":"course-word-3-2","course-word-3-3":"course-word-3-3","course-word-3-5":"course-word-3-5","course-word-3-6":"course-word-3-6","course-word-3-7":"course-word-3-7",
 "course-word-3-8":"course-word-3-8","course-word-3-9":"course-word-3-9","course-word-3-10":"course-word-3-10","course-word-3-11":"course-word-3-11","course-line-4-0":"course-line-4-0","course-line-4-1":"course-line-4-1",
 "course-dialogue-4-0":"course-dialogue-4-0","course-dialogue-4-1":"course-dialogue-4-1","course-dialogue-4-2":"course-dialogue-4-2","course-dialogue-4-3":"course-dialogue-4-3","course-word-4-1":"course-word-4-1","course-word-4-4":"course-word-4-4",
 "course-word-4-5":"course-word-4-5","course-word-4-7":"course-word-4-7","course-line-5-0":"course-line-5-0","course-line-5-1":"course-line-5-1","course-dialogue-5-0":"course-dialogue-5-0","course-dialogue-5-1":"course-dialogue-5-1",
 "course-dialogue-5-2":"course-dialogue-5-2","course-dialogue-5-3":"course-dialogue-5-3","course-dialogue-5-4":"course-dialogue-5-4","course-word-5-0":"course-word-5-0","course-word-5-1":"course-word-5-1","course-word-5-2":"course-word-5-2",
 "course-word-5-3":"course-word-5-3","course-word-5-4":"course-word-5-4","course-word-5-6":"course-word-5-6","course-word-5-7":"course-word-5-7","course-word-5-8":"course-word-5-8","course-word-5-9":"course-word-5-9",
 "course-word-5-10":"course-word-5-10","course-line-6-0":"course-line-6-0","course-line-6-1":"course-line-6-1","course-dialogue-6-0":"course-dialogue-6-0","course-dialogue-6-1":"course-dialogue-6-1","course-dialogue-6-2":"course-dialogue-6-2",
 "course-dialogue-6-3":"course-dialogue-6-3","course-dialogue-6-4":"course-dialogue-6-4","course-dialogue-6-5":"course-dialogue-6-5","course-word-6-0":"course-word-6-0","course-word-6-1":"course-word-6-1","course-word-6-2":"course-word-6-2",
 "course-word-6-3":"course-word-6-3","course-word-6-5":"course-word-6-5","course-word-6-6":"course-word-6-6","course-word-6-7":"course-word-6-7","course-word-6-8":"course-word-6-8","course-word-6-9":"course-word-6-9",
 "course-word-6-10":"course-word-6-10","course-word-6-11":"course-word-6-11","course-line-7-0":"course-line-7-0","course-line-7-1":"course-line-7-1","course-dialogue-7-0":"course-dialogue-7-0","course-dialogue-7-1":"course-dialogue-7-1",
 "course-dialogue-7-2":"course-dialogue-7-2","course-dialogue-7-3":"course-dialogue-7-3","course-word-7-0":"course-word-7-0","course-word-7-1":"course-word-7-1","course-word-7-2":"course-word-7-2","course-word-7-3":"course-word-7-3",
 "course-word-7-4":"course-word-7-4","course-word-7-5":"course-word-7-5","course-word-7-6":"course-word-7-6","course-word-7-8":"course-word-7-8","course-word-7-9":"course-word-7-9","course-word-7-10":"course-word-7-10",
 "course-line-8-0":"course-line-8-0","course-dialogue-8-0":"course-line-8-0","course-line-8-1":"course-line-8-1","course-dialogue-8-1":"course-dialogue-8-1","course-dialogue-8-2":"course-dialogue-8-2","course-dialogue-8-3":"course-dialogue-8-3",
 "course-dialogue-8-4":"course-dialogue-8-4","course-word-8-0":"course-word-8-0","course-word-8-1":"course-word-8-1","course-word-8-2":"course-word-8-2","course-word-8-3":"course-word-8-3","course-word-8-5":"course-word-8-5",
 "course-word-8-6":"course-word-8-6","course-word-8-7":"course-word-8-7","course-word-8-8":"course-word-8-8","course-word-8-9":"course-word-8-9","course-line-9-0":"course-line-9-0","course-line-9-1":"course-line-9-1",
 "course-dialogue-9-0":"course-dialogue-9-0","course-dialogue-9-1":"course-dialogue-9-1","course-dialogue-9-2":"course-dialogue-9-2","course-dialogue-9-3":"course-dialogue-9-3","course-word-9-0":"course-word-9-0","course-word-9-3":"course-word-9-3",
 "course-word-9-4":"course-word-9-4","course-word-9-5":"course-word-9-5","course-word-9-6":"course-word-9-6","course-word-9-7":"course-word-9-7","course-word-9-8":"course-word-9-8","course-word-9-10":"course-word-9-10",
 "course-word-9-11":"course-word-9-11","course-word-9-12":"course-word-9-12","course-line-10-0":"course-line-10-0","course-line-10-1":"course-line-10-1","course-dialogue-10-0":"course-dialogue-10-0","course-dialogue-10-1":"course-dialogue-10-1",
 "course-dialogue-10-2":"course-dialogue-10-2","course-dialogue-10-3":"course-dialogue-10-3","course-dialogue-10-4":"course-dialogue-10-4","course-word-10-2":"course-word-10-2","course-word-10-3":"course-word-10-3","course-word-10-4":"course-word-10-4",
 "course-word-10-5":"course-word-10-5","course-word-10-6":"course-word-10-6","course-word-10-7":"course-word-10-7","course-word-10-8":"course-word-10-8","course-word-10-9":"course-word-10-9","course-word-10-10":"course-word-10-10",
 "course-word-10-11":"course-word-10-11","course-line-11-0":"course-line-11-0","course-line-11-1":"course-line-11-1","course-dialogue-11-0":"course-dialogue-11-0","course-dialogue-11-1":"course-dialogue-11-1","course-dialogue-11-2":"course-dialogue-11-2",
 "course-dialogue-11-3":"course-dialogue-11-3","course-dialogue-11-4":"course-dialogue-11-4","course-word-11-0":"course-word-11-0","course-word-11-1":"course-word-11-1","course-word-11-2":"course-word-11-2","course-word-11-3":"course-word-11-3",
 "course-word-11-4":"course-word-11-4","course-word-11-5":"course-word-11-5","course-word-11-6":"course-word-11-6","course-word-11-7":"course-word-11-7","course-word-11-8":"course-word-11-8","course-word-11-9":"course-word-11-9",
 "course-word-11-10":"course-word-11-10","culture-title-0":"culture-title-0","culture-0-0":"culture-0-0","culture-0-1":"culture-0-1","culture-0-2":"culture-0-2","culture-example-0":"culture-example-0",
 "culture-title-1":"culture-title-1","culture-1-0":"culture-1-0","culture-1-1":"culture-1-1","culture-example-1":"culture-example-1","culture-title-2":"culture-title-2","culture-2-0":"culture-2-0",
 "culture-2-1":"culture-2-1","culture-2-2":"culture-2-2","culture-example-2":"culture-example-2","culture-title-3":"culture-title-3","culture-3-0":"culture-3-0","culture-3-1":"culture-3-1",
 "culture-3-2":"culture-3-2","culture-example-3":"culture-example-3","culture-title-4":"culture-title-4","culture-4-0":"culture-4-0","culture-4-1":"culture-4-1","culture-4-2":"culture-4-2",
 "culture-4-3":"culture-4-3","culture-4-4":"culture-4-4","culture-example-4":"culture-example-4","culture-title-5":"culture-title-5","culture-5-0":"culture-5-0","culture-5-1":"culture-5-1",
 "culture-5-2":"culture-5-2","culture-example-5":"culture-example-5","culture-title-6":"culture-title-6","culture-6-0":"culture-6-0","culture-6-1":"culture-6-1","culture-6-2":"culture-6-2",
 "culture-example-6":"culture-example-6"
};
for (const chart of soundGroups) {
 for (const cell of chart.groups.flatMap(group=>group.cells)) {
  if (cell.model) audioFiles[cell.model] = cell.model;
 }
}
for (const id of ['rule-yi-tian','rule-yi-qi','rule-yi-huir']) audioFiles[id]=id;

const particles={
 'ma0':['吗','ma','particle-ma'],
 'particle-le':['了','le','particle-le'],
 'particle-zhe':['着','zhe','particle-zhe'],
 'particle-ne':['呢','ne','particle-ne']
};
for(const [id,[word,reading,file]] of Object.entries(particles)){
 audioFiles[id]=file;
 audioText[id]=word;
 audioReading.set(id,reading);
}
audioFiles['course-word-9-9']=audioFiles.ma0;
for(const [pinyin,,,,,,,id] of tones) audioReading.set(id,pinyin);
for(const [id,reading] of [
 ['kan','kàn'],['gan','gàn'],['lü','lǜ'],['qu','qù'],['qi','qī'],
 ['shan','shān'],['mu','mù'],['kou','kǒu'],['lin','lín'],['he','hé']
]){
 audioReading.set(id,reading);
}

const chartExamples = soundGroups.slice(0,2).flatMap(group=>group.groups.flatMap(row=>row.cells));
const toneMarks = ['\u0304','\u0301','\u030c','\u0300'];
const singleToneExamples = toneMarks.map((mark,index)=>{
 const [pinyin,word,,,,,,id]=tones[index];
 const seen = new Set([audioFiles[id]]);
 return [{pinyin,word,id}, ...chartExamples.filter(example=>{
  const asset=audioFiles[example.id];
  if(!asset || seen.has(asset) || !example.pinyin.normalize('NFD').includes(mark)) return false;
  seen.add(asset);
  return true;
 })];
});
function stopAudio() {
 const previous=activeAudio;
 activeAudio=undefined;
 previous?.button?.removeAttribute('data-playback');
 previous?.player?.pause();
 window.speechSynthesis?.cancel();
}
function play(ids, button, slow = false) {
 stopAudio();
 const status=$('#audio-status');
 status.textContent='';
 const filenames=(Array.isArray(ids) ? ids : [ids]).map(id=>audioFiles[id]);
 const fail=()=>{
  stopAudio();
  status.textContent=t('Audio couldn’t play. Tap again to retry.','No se pudo reproducir el audio. Toca de nuevo para reintentar.');
 };
 if(filenames.some(filename=>!filename)) return fail();
 const player=new Audio();
 activeAudio={player,button};
 button?.setAttribute('data-playback','loading');
 const onFailure=()=>{
  if(activeAudio?.player===player) fail();
 };
 const playNext=()=>{
  const filename=filenames.shift();
  player.src='audio/'+encodeURIComponent(filename)+'.mp3'+(filename.startsWith('pinyin-')?'?isolated=3':'?clear=1');
  player.preservesPitch=true;
  player.playbackRate=slow ? .72 : 1;
  player.play().catch(onFailure);
 };
 player.addEventListener('playing',()=>{
  if(activeAudio?.player===player) button?.setAttribute('data-playback','playing');
 });
 player.addEventListener('ended',()=>{
  if(activeAudio?.player!==player) return;
  if(filenames.length) setTimeout(()=>{if(activeAudio?.player===player)playNext();},650);
  else stopAudio();
 });
 player.addEventListener('error',onFailure,{once:true});
 playNext();
}
function playDeviceVoice(text,button) {
 stopAudio();
 const status=$('#audio-status');
 status.textContent='';
 const engine=window.speechSynthesis;
 const voices=engine?.getVoices() || [];
 const voice=voices.find(candidate=>/^(?:zh|cmn)(?:[-_]Hans)?[-_]CN(?:[-_]|$)/i.test(candidate.lang))
  || voices.find(candidate=>/^(?:zh|cmn)(?:[-_]Hans)?$/i.test(candidate.lang));
 if(!voice || typeof SpeechSynthesisUtterance==='undefined'){
  status.textContent=t('This example needs a Mandarin (China) voice on your device.','Este ejemplo necesita una voz de mandarín (China) en tu dispositivo.');
  return;
 }
 const utterance=new SpeechSynthesisUtterance(text);
 utterance.lang=voice.lang;
 utterance.voice=voice;
 utterance.rate=[...text].filter(character=>/\p{Script=Han}/u.test(character)).length>6 ? .66 : .72;
 activeAudio={utterance,button};
 button.setAttribute('data-playback','loading');
 utterance.onstart=()=>{
  if(activeAudio?.utterance===utterance) button.setAttribute('data-playback','playing');
 };
 utterance.onend=()=>{
  if(activeAudio?.utterance===utterance) stopAudio();
 };
 const onFailure=()=>{
  if(activeAudio?.utterance!==utterance) return;
  stopAudio();
  status.textContent=t('The device voice couldn’t play. Tap to try again.','No se pudo reproducir la voz del dispositivo. Toca para reintentar.');
 };
 utterance.onerror=onFailure;
 try { engine.speak(utterance); } catch { onFailure(); }
}
function intro(key, title, description) {
 const mod = modules.find(m => m[0] === key);
 return '<section class="intro"><div class="eyebrow">' + t(mod[2],mod[3]) + '</div><h2 tabindex="-1">' + pair(title) + '</h2><p class="lead">' + pair(description) + '</p></section>';
}
function home() {
 const topics = [
  ['Pinyin & tones','Pinyin y tonos','In kāfēi, both marks show a high, steady tone. The unmarked ma has a light, neutral tone.','En kāfēi, las dos marcas indican un tono alto y sostenido. Ma va sin marca y tiene un tono neutro y ligero.','pinyin'],
  ['Characters & words','Caracteres y palabras','Coffee is one word written with two characters: 咖啡 (kāfēi). The left side of both is 口 (kǒu, mouth).','Café es una sola palabra escrita con dos caracteres: 咖啡 (kāfēi). A la izquierda de ambos está 口 (kǒu, boca).','characters'],
  ['Turn it into a question','Forma una pregunta','Start with nǐ (you), hē (drink), and kāfēi (coffee). Add ma at the end to ask a yes/no question.','Empieza con nǐ (tú), hē (beber) y kāfēi (café). Añade ma al final para hacer una pregunta de sí o no.']
 ];
 return '<section class="hero"><div><h1 tabindex="-1">' + t('Mandarin starts with one question','El mandarín empieza con una pregunta') + '</h1><p class="lead">' + t('Listen to the sentence and see how its sounds, characters and word order work together.','Escucha la frase y descubre cómo se combinan sus sonidos, caracteres y orden de palabras.') + '</p>' + speech('question') + '</div>' +
 '<div class="panel tint intro-example"><div>'+annotatedHan('你喝咖啡吗？','Nǐ hē kāfēi ma?')+'</div><p>' + t('Do you drink coffee?','¿Tomas café?') + '</p></div></section>' +
 '<div class="cards coffee-topics">' + topics.map(([en,es,detailEn,detailEs,key]) => {
  const content='<h3>'+t(en,es)+'</h3><p>'+t(detailEn,detailEs)+'</p>';
  return key ? '<a class="card" href="#'+key+'">'+content+'<strong>'+t('Try it','Pruébalo')+' →</strong></a>' :
   '<article class="card home-question">'+content+'<details><summary>'+t('Compare and listen','Compara y escucha')+'</summary>'+
   '<div class="example"><div>'+annotatedHan('你喝咖啡。','Nǐ hē kāfēi.')+'</div>'+speech('statement')+'</div>'+
   '<div class="example"><div>'+annotatedHan('你喝咖啡吗？','Nǐ hē kāfēi ma?')+'</div>'+speech('question')+'</div></details></article>';
 }).join('') + '</div>';
}
const toneContours=[
 'M3 5h18','M3 13 21 4','M3 6 10 14 21 6','M3 4 21 13'
];
const pinyinIcon = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M5 2.8a.7.7 0 0 0-1 .6v9.2a.7.7 0 0 0 1 .6l7.7-4.6a.7.7 0 0 0 0-1.2L5 2.8Z"/></svg>';
function toneContour(index) {
 return `<svg class="pinyin-tone-shape" width="26" height="17" viewBox="0 0 24 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${toneContours[index]}"/></svg>`;
}
function pinyinSpeech(id, label, extra='') {
 return `<button class="btn pinyin-audio" data-audio="${id}" ${extra}>${pinyinIcon}${label}</button>`;
}
function soundCard(cell) {
 const {sound, word, pinyin, id, model}=cell;
 const [base,alt]=sound.split('/');
 return `<div class="pinyin-tile" data-pinyin-card="${id}" ${selectedSound===id?'data-selected':''}>
  ${model
   ? `<button class="pinyin-model" data-chart-clip="model" aria-label="${t('Hear the sound','Escucha el sonido')} ${sound}"><span class="pinyin-symbol" lang="zh-Latn">${base}${alt?`<small>${alt}</small>`:''}</span>${pinyinIcon}</button>`
   : `<span class="pinyin-model pinyin-spelling"><span class="pinyin-symbol" lang="zh-Latn">${base}</span></span>`}
  <button class="pinyin-example" data-chart-clip="example" aria-label="${t('Hear the example','Escucha el ejemplo')} ${word}, ${pinyin}">${annotatedHan(word,pinyin)}${pinyinIcon}</button>
 </div>`;
}
function pinyinChart() {
 const chart = soundGroups[chartTab];
 const whole = soundGroups.find(group=>group.id==='whole').groups[0].cells;
 const hear = sound => {
  const {id,word,pinyin}=whole.find(cell=>cell.sound===sound);
  return pinyinSpeech(id,annotatedHan(word,pinyin),`aria-label="${t('Hear','Escucha')} ${pinyin}"`);
 };
 return `<section class="panel pinyin-chart" id="pinyin-sounds" aria-labelledby="pinyin-sounds-title">
 <h2 id="pinyin-sounds-title">${t('Sound chart','Tabla de sonidos')}</h2>
 <div class="chips pinyin-tabs" role="group" aria-label="${t('Sound groups','Grupos de sonidos')}">${soundGroups.slice(0,2).map((group,i)=>chip('chart',i,pair(group.title),i===chartTab)).join('')}</div>
 <p class="muted pinyin-directions">${t('Independent teaching recordings are being replaced. Character buttons play the existing full-syllable examples; these are not independent sound models.','Estamos reemplazando las grabaciones didácticas independientes. Los botones de caracteres reproducen los ejemplos actuales de sílabas completas, no modelos de sonidos independientes.')}</p>
 <div class="pinyin-groups ${chart.id}">
 ${chart.groups.map((row,index)=>`<section class="pinyin-group" data-pinyin-group="${index}">
  <h3>${pair(row.title)}</h3>
  <div class="pinyin-tiles">${row.cells.map(soundCard).join('')}</div>
  <div class="pinyin-coach" aria-live="polite">${row.cells.some(cell=>cell.id===selectedSound)?chartSelection(chart,index):''}</div>
 </section>`).join('')}
 </div>
 <p class="muted"><a href="HUMAN-AUDIO-SOURCES.txt" target="_blank" rel="noopener">${t('Human syllable recordings: CNS11643 · Source & license','Grabaciones humanas: CNS11643 · Fuente y licencia')}</a></p><p class="pinyin-usage muted">${chart.id==='finals'
  ? t('Spelling tip: iou, uei and uen become iu, ui and un after an initial. The dots on ü are omitted after j, q, x and y.','Ortografía: iou, uei y uen se escriben iu, ui y un después de una inicial. Los puntos de ü se omiten tras j, q, x e y.')
  : t('Listen for a puff of air in p, t, k, q, ch and c. In yi and wu, y and w mark the spelling of the starting vowel.','Escucha el soplo de aire en p, t, k, q, ch y c. En yi y wu, y y w indican cómo se escribe la vocal inicial.')}</p>
 <details class="pinyin-comparisons"><summary>${t('Easy-to-misread syllables','Sílabas que se suelen pronunciar mal')}</summary>
 <div class="pinyin-comparison-grid">
 <div><p>${t('The i in shi and the i in yi stand for different sounds.','La i de shi y la i de yi representan sonidos distintos.')}</p><div class="actions">${hear('shi')}${hear('yi')}</div></div>
 <div><p>${t('In wu, the vowel is u. In yu, it is ü: say the vowel in yi with rounded lips.','En wu, la vocal es u. En yu, es ü: di la vocal de yi con los labios redondeados.')}</p><div class="actions">${hear('wu')}${hear('yu')}</div></div>
 </div></details></section>`;
}
const vowelTips = {
 a:['Open your mouth wide and keep your tongue low.','Abre bien la boca y mantén la lengua baja.'],
 o:['Round your lips. In bō you may hear a brief glide before o.','Redondea los labios. En bō puedes oír un breve deslizamiento antes de la o.'],
 e:['Keep your lips unrounded and raise the back of your tongue.','Mantén los labios sin redondear y eleva la parte posterior de la lengua.'],
 i:['Raise the front of your tongue and keep your lips unrounded.','Eleva la parte delantera de la lengua sin redondear los labios.'],
 u:['Raise the back of your tongue and round your lips.','Eleva la parte posterior de la lengua y redondea los labios.'],
 'ü':['Start with i and round your lips without moving your tongue back.','Empieza con i y redondea los labios sin llevar la lengua hacia atrás.']
};
const initialTips = [
 ['Use both lips for b, p and m. For f, touch your upper teeth to your lower lip.','Usa ambos labios para b, p y m. Para f, toca el labio inferior con los dientes superiores.'],
 ['Put the tongue tip just behind the upper teeth. For l, let the air flow around the sides.','Pon la punta de la lengua justo detrás de los dientes superiores. Para l, deja salir el aire por los lados.'],
 ['Raise the back of your tongue toward the soft palate.','Eleva la parte posterior de la lengua hacia el paladar blando.'],
 ['Keep the tongue tip low and raise the front of the tongue toward the hard palate.','Mantén baja la punta de la lengua y eleva su parte delantera hacia el paladar duro.'],
 ['Raise the tongue tip slightly back, behind the ridge above your upper teeth.','Eleva la punta de la lengua un poco hacia atrás, detrás de la parte abultada sobre los dientes superiores.'],
 ['Keep your tongue tip close to the back of your upper teeth.','Acerca la punta de la lengua a la cara interna de los dientes superiores.'],
 ['Listen to the opening vowel. Here y and w help spell the syllable.','Escucha la vocal inicial. Aquí y y w ayudan a escribir la sílaba.']
];
const finalTips = [
 ['Listen to the vowel after the initial.','Escucha la vocal después de la inicial.'],
 ['Say the final as one syllable. If it has a vowel glide, move smoothly between positions.','Pronuncia la final en una sola sílaba. Si hay un deslizamiento vocálico, cambia de posición suavemente.'],
 ['End with the tongue tip touching just behind your upper teeth for n.','Para terminar en n, toca con la punta de la lengua justo detrás de los dientes superiores.'],
 ['For ng, raise the back of the tongue and let air escape through the nose.','Para ng, eleva la parte posterior de la lengua y deja salir el aire por la nariz.']
];
const airPartners = {b:'p',p:'b',d:'t',t:'d',g:'k',k:'g',j:'q',q:'j',zh:'ch',ch:'zh',z:'c',c:'z'};
function chartSelection(chart,row) {
 const {id,sound,model}=chart.groups[row].cells.find(cell=>cell.id===selectedSound);
 const initial=chart.id==='initials';
 const partner=initial && chart.groups.flatMap(group=>group.cells).find(cell=>cell.sound===airPartners[sound]);
 const tip=sound==='r'
  ? t('Raise the tongue tip slightly back and let your voice vibrate. Listen to the short sound at the start of rì.','Eleva la punta de la lengua un poco hacia atrás y deja vibrar la voz. Escucha el sonido breve al inicio de rì.')
  : pair(initial?initialTips[row]:(vowelTips[sound] || finalTips[row]));
 return `<p><b lang="zh-Latn">${sound}</b> · ${tip}
  ${partner?' '+t('Hold a palm in front of your mouth to feel the difference in airflow.','Pon la palma frente a la boca para notar la diferencia de aire.'):''}</p>
  <div class="actions">
   ${model?`<button class="btn pinyin-audio" data-chart-clip="both" data-pinyin-cell="${id}">${pinyinIcon}${t('Hear both','Oír ambos')}</button>`:''}
   ${partner?pinyinSpeech(partner.model,t('Compare with','Compara con')+' '+partner.sound):''}
  </div>`;
}
function pinyinSoundPanel() {
 return `<p class="lead">${t('Pinyin uses letters and tone marks to show how Mandarin is pronounced. Try the sounds in','El pinyin indica con letras y marcas de tono cómo se pronuncia el mandarín. Prueba los sonidos de')} ${term('看','kàn')}.</p>
 <dl class="pinyin-terms">
  <div><dt>${term('韵母','yùnmǔ')} <span>${t('Final','Final')}</span></dt><dd>${t('The vowel sound or vowel combination, with any ending.','La vocal o combinación de vocales, con su terminación si la tiene.')} <b>a</b> ${t('is a vowel and a final. In','es vocal y también final. En')} ${term('看','kàn')}, ${t('the final is','la final es')} <b>an</b>.</dd></div>
  <div><dt>${term('声母','shēngmǔ')} <span>${t('Initial','Inicial')}</span></dt><dd>${t('The consonant at the start. In','La consonante al inicio. En')} ${term('看','kàn')}, ${t('the initial is','la inicial es')} <b>k</b>.</dd></div>
  <div><dt>${term('声调','shēngdiào')} <span>${t('Tone','Tono')}</span></dt><dd>${t('The way the pitch moves. In','La forma en que cambia la altura de la voz. En')} ${term('看','kàn')}, <b>à</b> ${t('marks tone 4.','marca el cuarto tono.')}</dd></div>
 </dl>${pinyinChart()}`;
}

const demonstratedTones = [['bā','qī'],['é','mén'],['kǒu','shuǐ'],['dà','kàn']];
function pinyinTonePanel() {
 return `<div class="pinyin-tone-grid">
 <section class="panel pinyin-tone-guide">
  <h2>${t('The four tones','Los cuatro tonos')}</h2>
  <p class="muted">${t('Listen to each version of ma, then hear the same tone on two examples from the pinyin chart.','Escucha cada versión de ma y luego el mismo tono en dos ejemplos de la tabla de pinyin.')}</p>
  <div class="pinyin-tone-list">
   ${tones.slice(0,4).map((entry,index)=>{
    const [pinyin,word,,,en,es,,id]=entry;
    return `<div class="pinyin-tone-card">
     <button class="btn pinyin-tone-model" data-audio="${id}" aria-label="${t('Play tone','Escucha el tono')} ${index+1}: ${pinyin}">
      <span class="pinyin-tone-number">${index+1} ${toneContour(index)}</span>
      ${annotatedHan(word,pinyin)}<small>${t(en,es)}</small>
     </button>
     <div class="pinyin-tone-examples">${demonstratedTones[index].map(reading=>{
      const example=singleToneExamples[index].find(cell=>cell.pinyin===reading);
      return pinyinSpeech(example.id,annotatedHan(example.word,example.pinyin),`aria-label="${t('Hear','Escucha')} ${example.word}, ${example.pinyin}"`);
     }).join('')}</div>
    </div>`;
   }).join('')}
  </div>
  <p class="muted">${t('The tone models use a clear, deliberate pitch. In everyday speech, the third tone often stays low.','Los modelos muestran el tono con claridad y a un ritmo pausado. En el habla cotidiana, el tercer tono suele mantenerse bajo.')}</p>
 </section>
 ${toneExercise()}
 </div>
 ${polyphoneLesson()}`;
}

const polyphones = [
 ['好', [
  ['好吃','hǎo chī','delicious','rico'],
  ['爱好','ài hào','hobby','pasatiempo'],
 ]],
 ['觉', [
  ['觉得','jué de','to feel or think','sentir o pensar'],
  ['睡觉','shuì jiào','to sleep','dormir','course-word-8-1'],
 ]],
 ['乐', [
  ['快乐','kuài lè','happy','feliz'],
  ['音乐','yīn yuè','music','música','course-word-9-5'],
 ]],
 ['行', [
  ['不行','bù xíng','that won’t work','no se puede'],
  ['银行','yín háng','bank','banco'],
 ]],
 ['长', [
  ['很长','hěn cháng','very long','muy largo'],
  ['长大','zhǎng dà','to grow up','crecer'],
 ]],
];
function polyphoneLesson() {
 return `<section class="panel pinyin-polyphones" aria-labelledby="polyphone-title">
  <h2 id="polyphone-title">${term('多音字','duō yīn zì')} · ${t('Characters with more than one reading','Caracteres con varias pronunciaciones')}</h2>
  <p>${t('Some characters have more than one reading. The word and its meaning tell you which one to use. Sometimes only the tone changes, as in hǎo and hào. Sometimes the rest of the syllable changes too, as in xíng and háng.','Algunos caracteres tienen más de una pronunciación. La palabra y su significado te indican cuál usar. A veces solo cambia el tono, como en hǎo y hào. Otras veces también cambia el resto de la sílaba, como en xíng y háng.')}</p>
  <div class="pinyin-polyphone-grid">${polyphones.map(([glyph,examples])=>`<section class="pinyin-polyphone-card">
   <h3>${han(glyph)}</h3>
   <div class="pinyin-rule-examples">${examples.map(ruleExample).join('')}</div>
  </section>`).join('')}</div>
  <p>${t('Learn each reading with a whole word. For comparison,','Aprende cada pronunciación con la palabra completa. En cambio,')} ${term('不','bù')} ${t('in','en')} ${term('不是','bú shì')} ${t('sounds like bú because shì has a fourth tone. That regular sound change is covered under Special rules.','suena como bú porque shì lleva cuarto tono. Puedes ver ese cambio regular en Reglas especiales.')}</p>
  <details class="pinyin-polyphone-check">
   <summary>${t('Quick check','Repaso rápido')}</summary>
   <p>${t('Which reading of','¿Cómo se pronuncia')} ${han('行')} ${t('do you use when you say “bank”? Which reading of','en la palabra «banco»? ¿Y cómo se pronuncia')} ${han('觉')} ${t('do you use when you say “to sleep”?','en la palabra «dormir»?')}</p>
   <details><summary>${t('Show answers','Ver respuestas')}</summary>
   <p>${term('银行','yín háng')} · ${term('睡觉','shuì jiào')}</p></details>
  </details>
 </section>`;
}
function toneScore() {
 return toneRounds[toneMode]+' '+t(toneRounds[toneMode]===1?'correct answer':'correct answers',toneRounds[toneMode]===1?'acierto':'aciertos');
}
function toneAnswer() {
 const {word,pinyin,answer}=toneQuestion;
 const label=toneMode==='pair' ? pairChoices[answer] : t('Tone','Tono')+' '+(answer+1);
 return t('Correct!','¡Correcto!')+' '+annotatedHan(word,pinyin)+' · '+label;
}
function toneExercise() {
 const isPair=toneMode==='pair';
 const choices=isPair ? pairChoices : toneMarks.map((_,index)=>`${index+1} ${toneContour(index)}`);
 return `<article class="panel tint pinyin-tone-practice"><h2>${t('Listen and identify','Escucha e identifica')}</h2>
 <div class="chips" role="group" aria-label="${t('Practice mode','Modo de práctica')}">
 ${chip('tone-mode','single',t('One syllable','Una sílaba'),!isPair)}
 ${chip('tone-mode','pair',t('Two syllables','Dos sílabas'),isPair)}
 </div>
 <p>${isPair ? t('Listen to a word and choose its two tones in order.','Escucha una palabra y elige sus dos tonos en orden.') : t('Listen to a random example from the sound chart or a ma example. Choose its tone to reveal the character and pinyin.','Escucha un ejemplo al azar de la tabla de sonidos o de ma. Elige el tono para ver el carácter y su pinyin.')}</p>
 <div class="actions"><button class="btn primary pinyin-audio" data-tone="play">${pinyinIcon}${t('Listen','Escuchar')}</button><button class="btn pinyin-audio" data-tone="next">${t('Next sound','Siguiente sonido')}</button></div>
 <div class="choices pinyin-tone-choices">${choices.map((choice,i)=>`<button class="choice${toneAnswered && i===toneQuestion.answer?' correct':''}" data-guess="${i}" ${isPair?'':`aria-label="${t('Tone','Tono')} ${i+1}"`}>${choice}</button>`).join('')}</div>
 <p class="feedback" id="feedback" role="status">${toneAnswered?toneAnswer():''}</p><p class="muted" id="tone-score">${toneScore()}</p></article>`;
}

const yiCases = [
 {
  heading:['Reading numbers and ordinals','Números y ordinales'],
  rule:['Keep the first tone when saying the digit alone, at the end of a number, or in an ordinal.','Conserva el primer tono al decir la cifra sola, al final de un número o en un ordinal.'],
  examples:[['一','yī','one','uno','chart-initials-6-0'],['十一','shí yī','eleven','once','course-word-2-12'],['第一','dì yī','first','primero']],
 },
 {
  heading:['Before tone 4','Antes del cuarto tono'],
  rule:['Say yí, with a rising tone.','Di yí, con tono ascendente.'],
  examples:[['一遍','yí biàn','once (through an action)','una vez (una acción entera)','course-word-11-4'],['一次','yí cì','one time','una vez']],
 },
 {
  heading:['Before tones 1, 2 or 3','Antes del primer, segundo o tercer tono'],
  rule:['Say yì, with a falling tone.','Di yì, con tono descendente.'],
  examples:[['一杯','yì bēi','one cup · next tone 1','una taza · sigue el tono 1','word-0-0'],['一天','yì tiān','one day · next tone 1','un día · sigue el tono 1','rule-yi-tian'],['一年','yì nián','one year · next tone 2','un año · sigue el tono 2'],['一起','yì qǐ','together · next tone 3','juntos · sigue el tono 3','rule-yi-qi']],
 },
 {
  heading:['Between two copies of a verb','Entre las dos partes de un verbo repetido'],
  rule:['Say a short, unstressed yi.','Di yi de manera breve y sin acento.'],
  examples:[['看一看','kàn yi kàn','take a look','echar un vistazo'],['想一想','xiǎng yi xiǎng','think about it','pensarlo un poco']],
 },
];
const lightToneCases = [
 {
  heading:['Particles','Partículas'],
  examples:[['吗','ma','yes/no questions','preguntas de sí o no','ma0'],['的','de','possession or description','posesión o descripción','course-word-3-7'],['了','le','completion or change','finalización o cambio','particle-le'],['呢','ne','follow-up questions','preguntas de seguimiento','particle-ne'],['你喝咖啡吗？','nǐ hē kā fēi ma','Do you drink coffee?','¿Tomas café?','question']],
 },
 {
  heading:['The second syllable in some everyday words','La segunda sílaba de algunas palabras comunes'],
  examples:[['妈妈','mā ma','mom','mamá','course-word-3-0'],['爸爸','bà ba','dad','papá','course-word-3-1'],['什么','shén me','what','qué','course-word-0-12'],['我们','wǒ men','we','nosotros','word-2-5']],
 },
 {
  heading:['A common classifier in speech','Un clasificador común al hablar'],
  rule:['Read gè by itself. After a number it often sounds like the light ge.','Lee gè cuando va solo. Después de un número a menudo suena como el ge neutro.'],
  examples:[['个','gè','classifier · alone','clasificador · solo','course-word-3-6'],['三个人','sān ge rén','three people','tres personas','word-0-3']],
 },
];
const erhuaCases = [
 {
  heading:['Place words','Palabras de lugar'],
  examples:[[[['这儿','zhèr']],'','here','aquí','course-word-7-1'],[[['那儿','nàr']],'','there','allí','course-word-7-2'],[[['哪儿','nǎr']],'','where','dónde','course-word-1-5']],
 },
 {
  heading:['Quantity and time','Cantidad y tiempo'],
  examples:[[[['一','yì'],['点儿','diǎnr']],'','a little','un poco','course-word-9-8'],[[['一','yí'],['会儿','huìr']],'','a short while','un ratito','rule-yi-huir']],
 },
 {
  heading:['When ér is its own syllable','Cuando ér forma su propia sílaba'],
  examples:[['儿子','ér zi','son','hijo'],['二','èr','two · the final er','dos · la final er','chart-finals-1-4']],
 },
];
function ruleExample([glyph,pinyin,en,es,id]) {
 const han=Array.isArray(glyph)
  ? '<span class="han annotated-han" lang="zh-CN">'+glyph.map(([word,reading])=>`<ruby>${word}<rt lang="zh-Latn">${reading}</rt></ruby>`).join('')+'</span>'
  : annotatedHan(glyph,pinyin);
 const label=`<span class="pinyin-rule-sample-text">${han}<small>${t(en,es)}</small></span>`;
 if(id) return pinyinSpeech(id,label);
 const text=Array.isArray(glyph)?glyph.map(([word])=>word).join(''):glyph;
 return mandarinButton(text,pinyin,null,pinyinIcon+label);
}
function ruleCases(cases) {
 return `<div class="pinyin-rule-cases">${cases.map(({heading,rule,examples})=>`<div class="pinyin-rule-case">
  <div><h4>${pair(heading)}</h4>${rule?`<p>${pair(rule)}</p>`:''}</div>
  <div class="pinyin-rule-examples">${examples.map(ruleExample).join('')}</div>
 </div>`).join('')}</div>`;
}
function pinyinRules() {
 const thirdToneExamples=[
  ['你好','nǐ hǎo','ní hǎo','hello','hola','hello'],
  ['很好','hěn hǎo','hén hǎo','very good','muy bien'],
 ];
 return `<div class="pinyin-rules">
 <section class="pinyin-note pinyin-sandhi">
  <h2>${term('变调','biàn diào')} <span>${t('Tone changes','Cambios de tono')}</span></h2>
  <div class="pinyin-yi"><h3>${term('一','yī')} <span>${t('How the tone changes','Cómo cambia el tono')}</span></h3>
   ${ruleCases(yiCases)}
  </div>
  <div class="pinyin-rule-pair">
   <section><h3>${t('Two third tones in a row','Dos terceros tonos seguidos')}</h3>
    <p>${t('In one phrase, the first sounds like a second tone. Pinyin usually keeps both original marks.','En una misma frase, el primero suena como un segundo tono. El pinyin suele conservar las dos marcas originales.')}</p>
    <div class="pinyin-sandhi-compare" aria-label="${t('Written and spoken pinyin','Pinyin escrito y pronunciado')}">${thirdToneExamples.map(([word,written,spoken,en,es,id])=>`<div class="pinyin-sandhi-example">
     ${annotatedHan(word,written)} <span aria-hidden="true">→</span> ${ruleExample([word,spoken,en,es,id])}
    </div>`).join('')}</div>
   </section>
   <section><h3>${term('不','bù')} <span>${t('Before tone 4','Antes del cuarto tono')}</span></h3>
    <p>${t('Say bú before a fourth tone. In other ordinary combinations, use bù.','Di bú antes de un cuarto tono. En las demás combinaciones habituales, usa bù.')}</p>
    <div class="pinyin-rule-examples">${[
      ['不客气','bú kè qi','you’re welcome','de nada','course-word-0-13'],
      ['不是','bú shì','is not','no es'],
      ['不舒服','bù shū fu','feel unwell','sentirse mal','course-word-11-6'],
     ].map(ruleExample).join('')}</div>
   </section>
  </div>
 </section>
 <section class="pinyin-note">
  <h2>${term('轻声','qīng shēng')} <span>${t('Neutral tone','Tono neutro')}</span></h2>
  <p>${t('Say these syllables quickly and lightly. Their pitch depends on what comes before, and pinyin leaves them without a tone mark.','Pronuncia estas sílabas de forma breve y ligera. Su altura depende de la sílaba anterior y en pinyin se escriben sin marca de tono.')}</p>
  ${ruleCases(lightToneCases)}
 </section>
 <section class="pinyin-note">
  <h2>${term('儿化音','ér huà yīn')} <span>${t('The -r ending','La terminación -r')}</span></h2>
  <p>${t('In some words, especially in northern Mandarin,','En algunas palabras, sobre todo en el mandarín del norte,')} ${term('儿','ér')} ${t('adds an r sound to the previous syllable. Keep it in the same syllable, and keep that syllable’s tone.','añade un sonido de r a la sílaba anterior. Pronúncialo en la misma sílaba y conserva su tono.')}</p>
  ${ruleCases(erhuaCases)}
 </section>
 </div>`;
}
function pinyin() {
 const panel=[pinyinSoundPanel,pinyinTonePanel,pinyinRules][pinyinTab];
 return `<div class="pinyin-page">
 <section class="intro" aria-labelledby="pinyin-title">
  <div class="eyebrow">${t('Pronunciation','Pronunciación')}</div>
  <h1 id="pinyin-title" tabindex="-1">${t('Pinyin &amp; tones','Pinyin y tonos')}</h1>
 </section>
 <div class="pinyin-main-tabs" role="tablist" aria-label="${t('Pronunciation lessons','Lecciones de pronunciación')}">
  ${pinyinTabs.map(([word,pinyin,en,es],index)=>`<button class="pinyin-main-tab" id="pinyin-tab-${index}" role="tab" data-pinyin-tab="${index}" aria-selected="${index===pinyinTab}" aria-controls="pinyin-panel-${index}" tabindex="${index===pinyinTab?0:-1}">${term(word,pinyin)}<span>${t(en,es)}</span></button>`).join('')}
 </div>
 ${pinyinTabs.map((_,index)=>`<div class="pinyin-panel" id="pinyin-panel-${index}" role="tabpanel" aria-labelledby="pinyin-tab-${index}" tabindex="0"${index===pinyinTab?'':' hidden'}>${index===pinyinTab?panel():''}</div>`).join('')}
 </div>`;
}
function sceneLine(x, role) {
 const [glyph, p, en, es, id, syllables] = x;
 const chinese=showPinyin ? annotatedHan(glyph,syllables || p) : han(glyph);
 return `<div class="example scene-line"><div>${role ? '<div class="speaker">' + pair(role) + '</div>' : ''}${chinese}${showTranslation ? '<p>' + t(en,es) + '</p>' : ''}</div>${mandarinButton(glyph,syllables || p,id)}</div>`;
}
const views = {home,pinyin};
function render(navigate = false) {
 if(navigate && location.hash==='#songs')songTranslations=false;
 if(activeAudio?.button && $('#main').contains?.(activeAudio.button)) stopAudio();
 if(strokeWriter)strokeWriter.pauseAnimation();
 document.documentElement.lang = language;
 route = location.hash.slice(1);
 if (route === 'scenes') route = 'course';
 if (!Object.hasOwn(views,route)) route = 'home';
 if(navigationLanguage!==language) {
  navigationLanguage=language;
  $('#nav').setAttribute('aria-label',t('Lessons','Lecciones'));
  $('.language').setAttribute('aria-label',t('Language','Idioma'));
  $('.language [data-lang="en"]').setAttribute('aria-label','English');
  $('.language [data-lang="es"]').setAttribute('aria-label','Español');
  $('#nav').innerHTML=modules.map(([key,,en,es])=>`<a href="#${key}">${t(en,es)}</a>`).join('');
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===language));
 }
 document.querySelectorAll('#nav a').forEach(link=>{
  if(link.hash==='#'+route) link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 });
 $('#main').innerHTML = views[route]() + '<p class="feedback" id="audio-status" role="status"></p>';
 const writing = $('#course-writing');
 if(route==='course' && courseStep===4 && writing) {
  writing.value=writingDrafts.get(unitIndex) ?? read('writing-'+unitIndex,'');
 }
 startStrokeDemo();
 if(typeof updateStudyProgressLanguage==='function') updateStudyProgressLanguage();
 $('#footer').textContent = t('Mandarin Steps · Standard Mandarin · Simplified characters','Mandarin Steps · Mandarín estándar · Caracteres simplificados');
 if (navigate) { window.scrollTo(0,0); $('#main h1[tabindex], #main h2[tabindex]')?.focus({preventScroll:true}); }
}
function redraw(button) {
 const attribute = [...button.attributes].find(x=>x.name.startsWith('data-'));
 render();
 [...document.querySelectorAll('button['+attribute.name+']')].find(b=>b.getAttribute(attribute.name)===attribute.value && !b.disabled)?.focus();
}
function mark(button, right, message) {
 button.parentElement.querySelectorAll('.choice').forEach(b=>b.classList.remove('correct','wrong'));
 button.classList.add(right?'correct':'wrong');
 $('#feedback').textContent = message;
}
function shuffledIndex(order,count,previous) {
 if(!order.length) {
  order.push(...Array.from({length:count},(_,index)=>index));
  for(let i=order.length-1;i>0;i--) {
   const j=Math.floor(Math.random()*(i+1));
   [order[i],order[j]]=[order[j],order[i]];
  }
  if(count>1 && order.at(-1)===previous) [order[0],order[count-1]]=[order[count-1],order[0]];
 }
 return order.pop();
}
function nextTone() {
 if(toneMode==='pair') {
  lastPair=shuffledIndex(pairOrder,tonePairs.length,lastPair);
  const [word,pinyin,answer]=tonePairs[lastPair];
  toneQuestion={word,pinyin,answer,id:'tone-pair-'+lastPair};
 } else {
  lastSingleTone=shuffledIndex(toneOrder,4,lastSingleTone);
  const examples=singleToneExamples[lastSingleTone];
  const index=shuffledIndex(toneExampleOrders[lastSingleTone],examples.length);
  toneQuestion={...examples[index],answer:lastSingleTone};
 }
 toneAnswered=false;
}
document.addEventListener('keydown',event=>{
 const button=event.target.closest('[data-pinyin-tab]');
 if(!button) return;
 const step={ArrowRight:1,ArrowLeft:-1,Home:-pinyinTab,End:pinyinTabs.length-1-pinyinTab}[event.key];
 if(step===undefined) return;
 event.preventDefault();
 const target=(pinyinTabs.length+pinyinTab+step)%pinyinTabs.length;
 document.querySelector('[data-pinyin-tab="'+target+'"]').click();
});
document.addEventListener('click', event => {
 const b = event.target.closest('button');
 if (!b) return;
 const d = b.dataset;
 if (d.labJump) {
  const heading=document.getElementById(d.labJump);
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'start'});
  return;
 }
 if (['cultureStory','cultureGloss','unit','courseStep','flip','labMode','labLesson','cardNext','cardPrev','cardGrade','unitAnswer','saveWriting','finishUnit'].some(key=>Object.hasOwn(d,key))) return;
 if (d.lang) { stopAudio(); language=d.lang; save('lang',language); render(); return; }
 if (d.audio) { play(d.audio,b,d.audioSlow!==undefined); return; }
 if (d.pronounce) { playDeviceVoice(d.pronounce,b); return; }
 if (d.pinyinTab !== undefined) {
  if(pinyinTab!==Number(d.pinyinTab)) {
   pinyinTab=Number(d.pinyinTab);
   stopAudio();
   redraw(b);
  }
  return;
 }
 if (d.chart !== undefined) {
  if (chartTab!==Number(d.chart)) {
   chartTab=Number(d.chart);
   selectedSound='';
   stopAudio();
   redraw(b);
  }
  return;
 }
 if (d.chartClip) {
  const id=d.pinyinCell || b.closest('[data-pinyin-card]').dataset.pinyinCard;
  const chart=soundGroups[chartTab];
  const row=chart.groups.findIndex(group=>group.cells.some(cell=>cell.id===id));
  const cell=chart.groups[row].cells.find(cell=>cell.id===id);
  if (selectedSound!==id) {
   selectedSound=id;
   document.querySelector('[data-pinyin-card][data-selected]')?.removeAttribute('data-selected');
   b.closest('[data-pinyin-card]')?.setAttribute('data-selected','');
   document.querySelectorAll('.pinyin-coach').forEach((coach,index)=>{
    coach.innerHTML=index===row?chartSelection(chart,row):'';
   });
  }
  play(d.chartClip==='both'?[cell.model,id]:d.chartClip==='model'?cell.model:id,b,d.chartClip==='example');
  return;
 }
 if (d.toneMode) {
  if (toneMode!==d.toneMode) {
   stopAudio();
   toneMode=d.toneMode;
   toneQuestion=undefined;
   toneAnswered=false;
   redraw(b);
  }
  return;
 }
 if (d.tone) {
  if (d.tone==='next' || !toneQuestion) {
   nextTone();
   $('#feedback').textContent='';
   document.querySelectorAll('[data-guess]').forEach(btn=>btn.classList.remove('correct','wrong'));
  }
  play(toneQuestion.id,b);
  return;
 }
 if (d.guess !== undefined) {
  if (!toneQuestion) {
   $('#feedback').textContent=t('Play the sound first.','Escucha primero el sonido.');
   return;
  }
  if (toneAnswered) {
   $('#feedback').innerHTML=toneAnswer()+' · '+t('Choose “Next sound” for another round.','Pulsa «Siguiente sonido» para otra ronda.');
   return;
  }
  const {answer}=toneQuestion;
  const isPair=toneMode==='pair';
  const right=Number(d.guess)===answer;
  if (right) {
   toneAnswered=true;
   toneRounds[toneMode]++;
   if(toneRounds[toneMode]>=3) finish('pinyin');
  }
  const message=right ? t('Correct!','¡Correcto!')
   : isPair ? t('Listen again. Notice the two tones in order.','Escucha de nuevo. Fíjate en el orden de los dos tonos.')
   : t('Listen again and follow the pitch.','Escucha de nuevo y fíjate en la melodía.');
  mark(b,right,message);
  if(right) $('#feedback').innerHTML=toneAnswer();
  $('#tone-score').textContent=toneScore();
  return;
 }
 if (d.build !== undefined) { build=Number(d.build); parts=[]; }
 if (d.reset !== undefined) parts=[];
 if (d.piece) {
  if (parts.length===2) parts=[];
  parts.push(d.piece);
  if (parts.length===2 && parts.every((value,index)=>value===builds[build].parts[index])) finish('characters');
 }
 if (d.toggle==='pinyin') showPinyin=!showPinyin;
 if (d.toggle==='translation') showTranslation=!showTranslation;
 if (d.build !== undefined || d.reset !== undefined || d.piece || d.toggle) redraw(b);
});
window.addEventListener('hashchange',()=>{stopAudio();render(true);});
