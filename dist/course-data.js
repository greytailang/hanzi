const units = [
 ['Meet someone','Conocer a alguien','👋',[
   ["我", "wǒ", "I", "yo"],
   ["你", "nǐ", "you", "tú"],
   ["他", "tā", "he; him", "él"],
   ["她", "tā", "she; her", "ella"],
   ["叫", "jiào", "be called", "llamarse"],
   ["姓", "xìng", "surname; have the surname", "apellido; apellidarse"],
   ["名", "míng", "name (as in 名字)", "nombre (como en 名字)"],
   ["你好", "nǐ hǎo", "hello", "hola"],
   ["谢谢", "xièxie", "thank you", "gracias"],
   ["再见", "zàijiàn", "goodbye", "adiós"],
   ["对不起", "duìbuqǐ", "sorry", "lo siento"],
   ["名字", "míngzi", "name", "nombre"],
   ["什么", "shénme", "what", "qué"],
   ["不客气", "bú kèqi", "you’re welcome", "de nada"],
   ["叫什么名字", "jiào shénme míngzi", "what someone is called", "cómo se llama alguien"]
  ],
  [
   ["我叫安娜。", "Wǒ jiào Ānnà.", "My name is Ana.", "Me llamo Ana."],
   ["你叫什么名字？", "Nǐ jiào shénme míngzi?", "What is your name?", "¿Cómo te llamas?"]
  ],
 ['叫 introduces a name. Put 什么名字 after 叫 to ask for a name.','叫 introduce un nombre. Pon 什么名字 después de 叫 para preguntar el nombre.'],
 '我 ___ 安娜。',[["叫", "叫"], ["喝", "喝"], ["去", "去"]],0,['Say hello, give your name and ask for the other person’s name.','Saluda, di tu nombre y pregunta el de la otra persona.']],
 ['Where are you from?','¿De dónde eres?','🌎',[
   ["是", "shì", "to be", "ser"],
   ["中国", "Zhōngguó", "China", "China"],
   ["美国", "Měiguó", "United States", "Estados Unidos"],
   ["西班牙", "Xībānyá", "Spain", "España"],
   ["墨西哥", "Mòxīgē", "Mexico", "México"],
   ["哪儿", "nǎr", "where", "dónde"],
   ["人", "rén", "person", "persona"],
   ["哪国", "nǎ guó", "which country", "qué país"],
   ["哥伦比亚", "Gēlúnbǐyà", "Colombia", "Colombia"],
   ["国家", "guójiā", "country", "país"],
   ["国", "guó", "country; nation", "país; nación"]
  ],
  [
   ["你是哪国人？", "Nǐ shì nǎ guó rén?", "Which country are you from?", "¿De qué país eres?"],
   ["我是墨西哥人。", "Wǒ shì Mòxīgē rén.", "I am Mexican.", "Soy de México."]
  ],
 ['Use 是 to connect a person with an identity. Country + 人 describes nationality.','Usa 是 para relacionar una persona con su identidad. País + 人 indica nacionalidad.'],
 '我 ___ 墨西哥人。',[["有", "有"], ["是", "是"], ["在", "在"]],1,['Say your nationality and ask where someone is from.','Di tu nacionalidad y pregunta de dónde es alguien.']],
 ['Numbers and age','Números y edad','🔢',[
   ["一", "yī", "one", "uno"],
   ["二", "èr", "two", "dos"],
   ["三", "sān", "three", "tres"],
   ["四", "sì", "four", "cuatro"],
   ["五", "wǔ", "five", "cinco"],
   ["六", "liù", "six", "seis"],
   ["七", "qī", "seven", "siete"],
   ["八", "bā", "eight", "ocho"],
   ["九", "jiǔ", "nine", "nueve"],
   ["十", "shí", "ten", "diez"],
   ["零", "líng", "zero", "cero"],
   ["岁", "suì", "years old", "años de edad"],
   ["十一", "shíyī", "eleven", "once"],
   ["二十", "èrshí", "twenty", "veinte"],
   ["二十五", "èrshíwǔ", "twenty-five", "veinticinco"]
  ],
  [
   ["你多大？", "Nǐ duō dà?", "How old are you?", "¿Cuántos años tienes?"],
   ["我二十五岁。", "Wǒ èrshíwǔ suì.", "I am twenty-five.", "Tengo veinticinco años."]
  ],
 ['Age is subject + number + 岁. 十一 is 11, 二十 is 20, 二十五 is 25. Read phone numbers digit by digit.','La edad se expresa con sujeto + número + 岁. 十一 es 11, 二十 es 20 y 二十五 es 25. Lee el teléfono cifra por cifra.'],
 '我二十五 ___ 。',[["人", "人"], ["岁", "岁"], ["个", "个"]],1,['Say your age and read a made-up phone number aloud.','Di tu edad y lee en voz alta un teléfono inventado.']],
 ['Family and people','Familia y personas','👪',[
   ["妈妈", "māma", "mother", "madre"],
   ["爸爸", "bàba", "father", "padre"],
   ["哥哥", "gēge", "older brother", "hermano mayor"],
   ["姐姐", "jiějie", "older sister", "hermana mayor"],
   ["家", "jiā", "home; family", "casa; familia"],
   ["有", "yǒu", "have", "tener"],
   ["个", "gè", "general classifier (often ge in phrases)", "clasificador general (a menudo ge en frases)"],
   ["的", "de", "possessive marker", "partícula posesiva"],
   ["弟弟", "dìdi", "younger brother", "hermano menor"],
   ["妹妹", "mèimei", "younger sister", "hermana menor"],
   ["男朋友", "nán péngyou", "boyfriend", "novio"],
   ["女朋友", "nǚ péngyou", "girlfriend", "novia"],
   ["老公", "lǎogōng", "husband (informal)", "esposo (informal)"],
   ["老婆", "lǎopó", "wife (informal)", "esposa (informal)"],
   ["家人", "jiārén", "family members", "familiares"],
   ["没有", "méiyǒu", "not have; there isn’t", "no tener; no hay"]
  ],
  [
   ["你家有几个人？", "Nǐ jiā yǒu jǐ ge rén?", "How many people are in your family?", "¿Cuántas personas hay en tu familia?"],
   ["我家有三个人。", "Wǒ jiā yǒu sān ge rén.", "There are three people in my family.", "Hay tres personas en mi familia."]
  ],
 ['Use 有 for possession or existence and 没有 for its negative form. Number + 个 + 人 counts people. 的 links a possessor to a noun: 我的姐姐.','Usa 有 para posesión o existencia y 没有 para negarla. Número + 个 + 人 cuenta personas. 的 une el poseedor con el sustantivo: 我的姐姐.'],
 '我 ___ 有哥哥。',[["不", "不"], ["没", "没"], ["是", "是"]],1,['Introduce two people in your family or an imaginary family.','Presenta a dos personas de tu familia o de una familia imaginaria.']],
 ['Food and drink','Comida y bebida','🍵',[
   ["水", "shuǐ", "water", "agua"],
   ["茶", "chá", "tea", "té"],
   ["咖啡", "kāfēi", "coffee", "café"],
   ["米饭", "mǐfàn", "cooked rice", "arroz cocido"],
   ["面条", "miàntiáo", "noodles", "fideos"],
   ["喝", "hē", "drink", "beber"],
   ["吃", "chī", "eat", "comer"],
   ["要", "yào", "want", "querer"],
   ["杯", "bēi", "cup classifier", "clasificador para tazas"],
   ["一杯", "yì bēi", "a cup of", "una taza de"]
  ],
  [
   ["你要喝什么？", "Nǐ yào hē shénme?", "What would you like to drink?", "¿Qué quieres tomar?"],
   ["我要一杯茶。", "Wǒ yào yì bēi chá.", "I would like a cup of tea.", "Quiero una taza de té."]
  ],
 ['Order with 我要 + quantity + classifier + item. 一 becomes yì before a first, second or third tone; before a fourth tone it becomes yí.','Pide con 我要 + cantidad + clasificador + producto. 一 se pronuncia yì antes de tono primero, segundo o tercero; antes del cuarto, yí.'],
 '一 ___ 茶',[["个", "个"], ["岁", "岁"], ["杯", "杯"]],2,['Order a drink and a food, then say thank you.','Pide una bebida y una comida y da las gracias.']],
 ['Shopping and prices','Compras y precios','🛒',[
   ["钱", "qián", "money", "dinero"],
   ["块", "kuài", "yuan (colloquial)", "yuan (coloquial)"],
   ["多少", "duōshao", "how many; how much", "cuánto"],
   ["这个", "zhège", "this one", "este"],
   ["那个", "nàge", "that one", "ese"],
   ["两", "liǎng", "two (before classifiers)", "dos (ante clasificadores)"],
   ["买", "mǎi", "buy", "comprar"],
   ["太", "tài", "too; very", "demasiado; muy"],
   ["贵", "guì", "expensive", "caro"],
   ["便宜", "piányi", "inexpensive", "barato"],
   ["多少钱", "duōshao qián", "how much does it cost?", "¿cuánto cuesta?"]
  ],
  [
   ["这个多少钱？", "Zhège duōshao qián?", "How much is this?", "¿Cuánto cuesta esto?"],
   ["十块。你要几个？", "Shí kuài. Nǐ yào jǐ ge?", "Ten yuan. How many would you like?", "Diez yuanes. ¿Cuántos quieres?"]
  ],
 ['Use 多少 to ask a price. Use 两 before a classifier: 两个. 太贵了 means “too expensive”.','Usa 多少 para preguntar el precio. Usa 两 ante un clasificador: 两个. 太贵了 significa «demasiado caro».'],
 '我要 ___ 个。',[["两", "两"], ["二十岁", "二十岁"], ["的", "的"]],0,['Ask the price of two items and order two of one item.','Pregunta el precio de dos productos y pide dos unidades de uno.']],
 ['Time and dates','Hora y fechas','🕒',[
   ["今天", "jīntiān", "today", "hoy"],
   ["明天", "míngtiān", "tomorrow", "mañana"],
   ["昨天", "zuótiān", "yesterday", "ayer"],
   ["年", "nián", "year", "año"],
   ["月", "yuè", "month", "mes"],
   ["号", "hào", "day of month", "día del mes"],
   ["点", "diǎn", "o’clock", "en punto"],
   ["半", "bàn", "half", "mitad"],
   ["星期", "xīngqī", "week", "semana"],
   ["现在", "xiànzài", "now", "ahora"],
   ["几点", "jǐ diǎn", "what time", "a qué hora"],
   ["三点半", "sān diǎn bàn", "half past three", "tres y media"]
  ],
  [
   ["现在几点？", "Xiànzài jǐ diǎn?", "What time is it now?", "¿Qué hora es?"],
   ["现在三点半。", "Xiànzài sān diǎn bàn.", "It is half past three.", "Son las tres y media."]
  ],
 ['Dates go year → month → day. Time words often come before the verb: 我明天去学校. 星期一 is Monday; 星期天 is Sunday.','Las fechas van de año a mes y día. El tiempo suele ir antes del verbo: 我明天去学校. 星期一 es lunes; 星期天 es domingo.'],
 '三点半',[["three thirty","tres y media"],["three days","tres días"],["three people","tres personas"]],0,['Say today’s date and arrange a meeting tomorrow at a time you choose.','Di la fecha de hoy y acuerda una hora para mañana.']],
 ['Places and directions','Lugares e indicaciones','📍',[
   ["在", "zài", "be located at", "estar en"],
   ["这儿", "zhèr", "here", "aquí"],
   ["那儿", "nàr", "there", "allí"],
   ["左边", "zuǒbian", "left side", "izquierda"],
   ["右边", "yòubian", "right side", "derecha"],
   ["前面", "qiánmiàn", "in front", "delante"],
   ["后面", "hòumiàn", "behind", "detrás"],
   ["学校", "xuéxiào", "school", "escuela"],
   ["商店", "shāngdiàn", "shop", "tienda"],
   ["请问", "qǐngwèn", "excuse me (before a question)", "disculpa (antes de preguntar)"],
   ["边", "biān", "side", "lado"]
  ],
  [
   ["请问，商店在哪儿？", "Qǐngwèn, shāngdiàn zài nǎr?", "Excuse me, where is the shop?", "Disculpa, ¿dónde está la tienda?"],
   ["在学校的右边。", "Zài xuéxiào de yòubian.", "To the right of the school.", "A la derecha de la escuela."]
  ],
 ['Use 在 + place to locate something. A position word follows the landmark: 学校的右边.','Usa 在 + lugar para ubicar algo. La posición sigue al punto de referencia: 学校的右边.'],
 '商店 ___ 哪儿？',[["是", "是"], ["在", "在"], ["叫", "叫"]],1,['Ask where a shop is and describe a place to its left or right.','Pregunta dónde está una tienda y describe qué hay a su izquierda o derecha.']],
 ['Daily life','Vida cotidiana','🏠',[
   ["起床", "qǐchuáng", "get up", "levantarse"],
   ["睡觉", "shuìjiào", "sleep", "dormir"],
   ["工作", "gōngzuò", "work", "trabajar"],
   ["学", "xué", "learn; study", "aprender; estudiar"],
   ["学习", "xuéxí", "study", "estudiar"],
   ["中文", "Zhōngwén", "Chinese language", "chino"],
   ["每天", "měitiān", "every day", "cada día"],
   ["上午", "shàngwǔ", "morning", "mañana"],
   ["下午", "xiàwǔ", "afternoon", "tarde"],
   ["回家", "huí jiā", "go home", "volver a casa"],
   ["上班", "shàngbān", "go to work; be at work", "ir al trabajo; estar trabajando"]
  ],
  [
   ["你每天几点起床？", "Nǐ měitiān jǐ diǎn qǐchuáng?", "What time do you get up every day?", "¿A qué hora te levantas cada día?"],
   ["我每天七点起床。", "Wǒ měitiān qī diǎn qǐchuáng.", "I get up at seven every day.", "Me levanto a las siete cada día."]
  ],
 ['Use subject + time + action. Verbs keep the same form with 我, 你 and 他.','Usa sujeto + tiempo + acción. El verbo conserva su forma con 我, 你 y 他.'],
 '我每天七点 ___ 。',[["起床", "起床"], ["个人", "个人"], ["多少钱", "多少钱"]],0,['Describe three parts of your day with times.','Describe tres momentos de tu día con sus horas.']],
 ['Likes and abilities','Gustos y habilidades','🎵',[
   ["喜欢", "xǐhuan", "like", "gustar"],
   ["看", "kàn", "watch; read", "ver; leer"],
   ["书", "shū", "book", "libro"],
   ["电影", "diànyǐng", "film", "película"],
   ["听", "tīng", "listen", "escuchar"],
   ["音乐", "yīnyuè", "music", "música"],
   ["会", "huì", "know how to", "saber hacer"],
   ["说", "shuō", "speak", "hablar"],
   ["一点儿", "yìdiǎnr", "a little", "un poco"],
   ["吗", "ma", "yes/no question particle", "partícula de pregunta de sí o no"],
   ["看书", "kàn shū", "read a book", "leer un libro"],
   ["看电影", "kàn diànyǐng", "watch a movie", "ver una película"],
   ["听音乐", "tīng yīnyuè", "listen to music", "escuchar música"]
  ],
  [
   ["你会说中文吗？", "Nǐ huì shuō Zhōngwén ma?", "Can you speak Chinese?", "¿Sabes hablar chino?"],
   ["我会说一点儿中文。", "Wǒ huì shuō yìdiǎnr Zhōngwén.", "I can speak a little Chinese.", "Sé hablar un poco de chino."]
  ],
 ['喜欢 can take a noun or an action. 会 goes before a learned skill. 吗 makes a yes/no question.','喜欢 admite sustantivo o acción. 会 va antes de una habilidad aprendida. 吗 forma preguntas de sí o no.'],
 '你会说中文 ___ ？',[["吗", "吗"], ["的", "的"], ["个", "个"]],0,['Say two things you like, one you dislike and something you can do.','Di dos cosas que te gustan, una que no y algo que sabes hacer.']],
 ['Travel and weather','Viajes y tiempo','🚌',[
   ["去", "qù", "go", "ir"],
   ["来", "lái", "come", "venir"],
   ["坐", "zuò", "sit; travel by", "sentarse; ir en"],
   ["公交车", "gōngjiāochē", "bus", "autobús"],
   ["出租车", "chūzūchē", "taxi", "taxi"],
   ["天气", "tiānqì", "weather", "tiempo"],
   ["热", "rè", "hot", "caluroso"],
   ["冷", "lěng", "cold", "frío"],
   ["下雨", "xià yǔ", "rain", "llover"],
   ["怎么", "zěnme", "how", "cómo"],
   ["坐公交车", "zuò gōngjiāochē", "take the bus", "ir en autobús"],
   ["坐出租车", "zuò chūzūchē", "take a taxi", "ir en taxi"]
  ],
  [
   ["你怎么去学校？", "Nǐ zěnme qù xuéxiào?", "How do you get to school?", "¿Cómo vas a la escuela?"],
   ["我坐公交车去。", "Wǒ zuò gōngjiāochē qù.", "I go by bus.", "Voy en autobús."]
  ],
 ['Use 怎么 to ask how. A transport phrase comes before 去. Say 今天很热 to describe hot weather. 很 often links a subject to a descriptive adjective.','Usa 怎么 para preguntar cómo. El transporte va antes de 去. 今天很热 describe un día caluroso. 很 suele enlazar sujeto y adjetivo descriptivo.'],
 '我 ___ 公交车去。',[["坐", "坐"], ["喝", "喝"], ["叫", "叫"]],0,['Describe the weather and say how you will go somewhere.','Describe el tiempo y di cómo vas a ir a algún lugar.']],
 ['Ask for help','Pedir ayuda','🤝',[
   ["请", "qǐng", "please", "por favor"],
   ["帮助", "bāngzhù", "help", "ayudar"],
   ["慢", "màn", "slow", "lento"],
   ["再", "zài", "again", "otra vez"],
   ["一遍", "yí biàn", "once (an action)", "una vez"],
   ["懂", "dǒng", "understand", "entender"],
   ["不舒服", "bù shūfu", "feel unwell", "sentirse mal"],
   ["医院", "yīyuàn", "hospital", "hospital"],
   ["医生", "yīshēng", "doctor", "médico"],
   ["听懂", "tīngdǒng", "understand what you hear", "entender lo que oyes"],
   ["不懂", "bù dǒng", "not understand", "no entender"]
  ],
  [
   ["请说慢一点儿。", "Qǐng shuō màn yìdiǎnr.", "Please speak a little more slowly.", "Por favor, habla un poco más despacio."],
   ["好的。你听懂了吗？", "Hǎo de. Nǐ tīngdǒng le ma?", "Okay. Did you understand?", "De acuerdo. ¿Entendiste?"]
  ],
 ['请 introduces a polite request. 请再说一遍 asks for repetition. Say 我不舒服 when you feel unwell.','请 introduce una petición cortés. 请再说一遍 pide repetición. Di 我不舒服 si te encuentras mal.'],
 '请 ___ 说一遍。',[["再", "再"], ["的", "的"], ["几", "几"]],0,['Ask for repetition, explain that you do not understand and ask where the hospital is.','Pide que repitan, explica que no entiendes y pregunta dónde está el hospital.']]
];
const courseDialogues = [
 [
  ["你好！你叫什么名字？", "Nǐ hǎo Nǐ jiào shén me míng zi", "Hello! What’s your name?", "¡Hola! ¿Cómo te llamas?"],
  ["我姓王，叫王小明。你呢？", "Wǒ xìng Wáng jiào Wáng Xiǎo míng Nǐ ne", "My last name is Wang. I’m Wang Xiaoming. And you?", "Me apellido Wang. Me llamo Wang Xiaoming. ¿Y tú?"],
  ["我叫安娜。他是小李，她叫小美。", "Wǒ jiào Ān nà Tā shì Xiǎo Lǐ tā jiào Xiǎo měi", "I’m Ana. He’s Xiao Li, and she’s Xiaomei.", "Me llamo Ana. Él es Xiao Li y ella se llama Xiaomei."],
  ["对不起，你能再说一遍她的名字吗？", "Duì bu qǐ nǐ néng zài shuō yí biàn tā de míng zi ma", "Sorry, can you say her name again?", "Perdón, ¿puedes repetir su nombre?"],
  ["她叫小美。", "Tā jiào Xiǎo měi", "Her name is Xiaomei.", "Se llama Xiaomei."],
  ["谢谢！再见！", "Xiè xie Zài jiàn", "Thank you! Goodbye!", "¡Gracias! ¡Hasta luego!"],
  ["不客气！再见！", "Bú kè qi Zài jiàn", "You’re welcome! Goodbye!", "¡De nada! ¡Hasta luego!"]
 ],
 [
  ["你是哪国人？", "Nǐ shì nǎ guó rén", "What country are you from?", "¿De qué país eres?"],
  ["我是哥伦比亚人。他来自墨西哥。你从哪儿来？", "Wǒ shì Gē lún bǐ yà rén Tā lái zì Mò xī gē Nǐ cóng nǎ r lái", "I’m Colombian. He’s from Mexico. Where are you from?", "Soy de Colombia. Él es de México. ¿De dónde eres?"],
  ["我从中国来。你的同学呢？", "Wǒ cóng Zhōng guó lái Nǐ de tóng xué ne", "I’m from China. What about your classmates?", "Soy de China. ¿Y tus compañeros de clase?"],
  ["一个来自美国，一个来自西班牙。", "Yí ge lái zì Měi guó yí ge lái zì Xī bān yá", "One is from the United States and one is from Spain.", "Uno es de Estados Unidos y otro de España."],
  ["我们来自不同的国家，可是都在这儿学中文。", "Wǒ men lái zì bù tóng de guó jiā kě shì dōu zài zhè r xué Zhōng wén", "We’re from different countries, but we all study Mandarin here.", "Somos de distintos países, pero todos estudiamos chino aquí."]
 ],
 [
  ["你多大？", "Nǐ duō dà", "How old are you?", "¿Cuántos años tienes?"],
  ["我二十五岁。我妹妹十一岁。你呢？", "Wǒ èr shí wǔ suì Wǒ mèi mei shí yī suì Nǐ ne", "I’m twenty-five. My little sister is eleven. And you?", "Tengo veinticinco años. Mi hermana menor tiene once. ¿Y tú?"],
  ["我二十岁。你的电话号码是多少？", "Wǒ èr shí suì Nǐ de diàn huà hào mǎ shì duō shao", "I’m twenty. What’s your phone number?", "Tengo veinte. ¿Cuál es tu número de teléfono?"],
  ["零二三，四五六，七八九一。", "Líng èr sān sì wǔ liù qī bā jiǔ yī", "023, 456, 7891.", "023, 456, 7891."],
  ["好，我记下来了。", "Hǎo wǒ jì xià lai le", "Okay, I’ve written it down.", "Bien, ya lo anoté."]
 ],
 [
  ["这是我的家人。", "Zhè shì wǒ de jiā rén", "This is my family.", "Esta es mi familia."],
  ["你家有几个人？", "Nǐ jiā yǒu jǐ ge rén", "How many people are in your family?", "¿Cuántas personas hay en tu familia?"],
  ["六个。这是我爸爸、我妈妈、我哥哥、我姐姐和我妹妹。", "Liù ge Zhè shì wǒ bà ba wǒ mā ma wǒ gē ge wǒ jiě jie hé wǒ mèi mei", "Six. This is my dad, my mom, my older brother, my older sister, and my younger sister.", "Seis. Él es mi papá, ella es mi mamá, y ellos son mi hermano mayor, mi hermana mayor y mi hermana menor."],
  ["你有弟弟吗？", "Nǐ yǒu dì di ma", "Do you have a younger brother?", "¿Tienes un hermano menor?"],
  ["我没有弟弟。", "Wǒ méi yǒu dì di", "I don’t have a younger brother.", "No tengo hermano menor."]
 ],
 [
  ["你要喝什么？水、茶还是咖啡？", "Nǐ yào hē shén me Shuǐ chá hái shi kā fēi", "What would you like to drink? Water, tea, or coffee?", "¿Qué quieres tomar? ¿Agua, té o café?"],
  ["我要一杯茶，也要一杯水。", "Wǒ yào yì bēi chá yě yào yì bēi shuǐ", "I’d like a cup of tea and a glass of water.", "Quiero una taza de té y también un vaso de agua."],
  ["你要吃米饭还是面条？", "Nǐ yào chī mǐ fàn hái shi miàn tiáo", "Would you like rice or noodles?", "¿Quieres comer arroz o fideos?"],
  ["我要面条，谢谢。", "Wǒ yào miàn tiáo xiè xie", "I’d like noodles, please.", "Quiero fideos, gracias."]
 ],
 [
  ["你好，这个多少钱？", "Nǐ hǎo zhè ge duō shao qián", "Hello, how much is this one?", "Hola, ¿cuánto cuesta este?"],
  ["这个二十块。", "Zhè ge èr shí kuài", "This one is twenty yuan.", "Este cuesta veinte yuanes."],
  ["太贵了。那个呢？", "Tài guì le Nà ge ne", "That’s too expensive. What about that one?", "Está muy caro. ¿Y ese?"],
  ["那个便宜一点儿，十块。", "Nà ge pián yi yì diǎn r shí kuài", "That one is a little cheaper, ten yuan.", "Ese está un poco más barato. Cuesta diez yuanes."],
  ["好，我买两个。", "Hǎo wǒ mǎi liǎng ge", "Okay, I’ll buy two.", "Bien, me llevo dos."]
 ],
 [
  ["今天是二零二六年十一月十八号，星期三。", "Jīn tiān shì èr líng èr liù nián shí yī yuè shí bā hào xīng qī sān", "Today is Wednesday, November 18, 2026.", "Hoy es miércoles 18 de noviembre de 2026."],
  ["昨天我们没见面，明天见吧。", "Zuó tiān wǒ men méi jiàn miàn míng tiān jiàn ba", "We didn’t meet yesterday. Let’s meet tomorrow.", "Ayer no nos vimos. Veámonos mañana."],
  ["明天几点见？", "Míng tiān jǐ diǎn jiàn", "What time shall we meet tomorrow?", "¿A qué hora nos vemos mañana?"],
  ["下午三点半，可以吗？", "Xià wǔ sān diǎn bàn kě yǐ ma", "How about half past three in the afternoon?", "¿Te parece a las tres y media de la tarde?"],
  ["可以。对了，现在几点？", "Kě yǐ Duì le xiàn zài jǐ diǎn", "Sure. By the way, what time is it now?", "Sí. Por cierto, ¿qué hora es?"],
  ["现在两点半。", "Xiàn zài liǎng diǎn bàn", "It’s half past two.", "Son las dos y media."]
 ],
 [
  ["请问，学校在哪儿？", "Qǐng wèn xué xiào zài nǎ r", "Excuse me, where is the school?", "Disculpa, ¿dónde está la escuela?"],
  ["不在这儿，在那儿，商店的右边。", "Bú zài zhè r zài nà r shāng diàn de yòu bian", "It’s not here. It’s over there, to the right of the shop.", "No está aquí. Está allá, a la derecha de la tienda."],
  ["右边？我只看到商店左边有一个门。", "Yòu bian Wǒ zhǐ kàn dào shāng diàn zuǒ bian yǒu yí ge mén", "On the right? I only see a door to the left of the shop.", "¿A la derecha? Solo veo una puerta a la izquierda de la tienda."],
  ["站到商店前面看。学校的门在那棵树后面。", "Zhàn dào shāng diàn qián miàn kàn Xué xiào de mén zài nà kē shù hòu miàn", "Look from in front of the shop. The school gate is behind that tree.", "Mira desde enfrente de la tienda. La entrada de la escuela está detrás de ese árbol."]
 ],
 [
  ["你每天几点起床？", "Nǐ měi tiān jǐ diǎn qǐ chuáng", "What time do you get up every day?", "¿A qué hora te levantas todos los días?"],
  ["七点。我上午八点去上班。你呢？", "Qī diǎn Wǒ shàng wǔ bā diǎn qù shàng bān Nǐ ne", "At seven. I go to work at eight in the morning. And you?", "A las siete. Voy al trabajo a las ocho de la mañana. ¿Y tú?"],
  ["我上午学习中文，下午工作。", "Wǒ shàng wǔ xué xí Zhōng wén xià wǔ gōng zuò", "I study Mandarin in the morning and work in the afternoon.", "Estudio chino en la mañana y trabajo en la tarde."],
  ["你几点回家？", "Nǐ jǐ diǎn huí jiā", "What time do you go home?", "¿A qué hora regresas a casa?"],
  ["六点回家。晚上我再学一会儿中文，十点睡觉。", "Liù diǎn huí jiā Wǎn shang wǒ zài xué yí huì r Zhōng wén shí diǎn shuì jiào", "I get home at six. In the evening I study a little more Mandarin and go to sleep at ten.", "Regreso a las seis. En la noche estudio un poco más de chino y me duermo a las diez."]
 ],
 [
  ["你平时喜欢做什么？", "Nǐ píng shí xǐ huan zuò shén me", "What do you like doing in your free time?", "¿Qué te gusta hacer en tu tiempo libre?"],
  ["我喜欢看书、看电影，也喜欢听音乐。", "Wǒ xǐ huan kàn shū kàn diàn yǐng yě xǐ huan tīng yīn yuè", "I like reading, watching movies, and listening to music.", "Me gusta leer, ver películas y escuchar música."],
  ["你喜欢看中文电影吗？", "Nǐ xǐ huan kàn Zhōng wén diàn yǐng ma", "Do you like watching movies in Mandarin?", "¿Te gusta ver películas en chino?"],
  ["喜欢！我会说一点儿中文，可是有些话听不懂。", "Xǐ huan Wǒ huì shuō yì diǎn r Zhōng wén kě shì yǒu xiē huà tīng bu dǒng", "I do! I can speak a little Mandarin, but some lines are hard to understand.", "¡Sí! Sé hablar un poco de chino, pero hay frases que no entiendo."]
 ],
 [
  ["你怎么来学校？", "Nǐ zěn me lái xué xiào", "How do you get to school?", "¿Cómo llegas a la escuela?"],
  ["天气好的时候，我坐公交车来。今天下雨，我坐出租车来。", "Tiān qì hǎo de shí hou wǒ zuò gōng jiāo chē lái Jīn tiān xià yǔ wǒ zuò chū zū chē lái", "When the weather is nice, I take the bus. Today it’s raining, so I took a taxi.", "Cuando hace buen tiempo, vengo en autobús. Hoy llueve, así que vine en taxi."],
  ["昨天很热，今天有点儿冷。", "Zuó tiān hěn rè jīn tiān yǒu diǎn r lěng", "Yesterday was hot. Today it’s a little cold.", "Ayer hizo calor. Hoy hace un poco de frío."],
  ["是啊。放学以后你去哪儿？", "Shì a Fàng xué yǐ hòu nǐ qù nǎ r", "Yeah. Where are you going after school?", "Sí. ¿Adónde vas después de clases?"],
  ["我坐公交车去商店。", "Wǒ zuò gōng jiāo chē qù shāng diàn", "I’m taking the bus to the shop.", "Voy a la tienda en autobús."]
 ],
 [
  ["你好，我不舒服。你能帮助我吗？", "Nǐ hǎo wǒ bù shū fu Nǐ néng bāng zhù wǒ ma", "Hello, I don’t feel well. Can you help me?", "Hola, no me siento bien. ¿Puedes ayudarme?"],
  ["可以。前面有一家医院，那儿有医生。", "Kě yǐ Qián miàn yǒu yì jiā yī yuàn nà r yǒu yī shēng", "Of course. There’s a hospital up ahead. There are doctors there.", "Claro. Hay un hospital más adelante. Ahí hay médicos."],
  ["我不懂。请说慢一点儿，再说一遍。", "Wǒ bù dǒng Qǐng shuō màn yì diǎn r zài shuō yí biàn", "I don’t understand. Please say it again, a little more slowly.", "No entiendo. Por favor, repítelo un poco más despacio."],
  ["医院在前面。你听懂了吗？", "Yī yuàn zài qián miàn Nǐ tīng dǒng le ma", "The hospital is up ahead. Did you understand?", "El hospital está más adelante. ¿Entendiste?"],
  ["听懂了，谢谢！", "Tīng dǒng le xiè xie", "I understood, thank you!", "¡Entendí, gracias!"]
 ]
];
for(const [i,u] of units.entries()){
 u.words=u[3];
 u.lines=u[4].map((line,j)=>{
  const audio='course-line-'+i+'-'+j;
  audioText[audio]=line[0];
  return [...line,audio];
 });
 u.dialogue=courseDialogues[i].map(([text,syllables,en,es],j)=>{
  const audio='course-dialogue-'+i+'-'+j;
  audioText[audio]=text;
  return [text,'',en,es,audio,syllables.split(' ')];
 });
 u.words.forEach(([word,pinyin],j)=>{
  // The relationship cards were inserted before the last two recorded cards.
  if(i===3 && j>=10 && j<14) return;
  const id='course-word-'+i+'-'+(i===3 && j>=14 ? j-4 : j);
  audioText[id]=word;
  audioReading.set(id,pinyin);
 });
}
const wordRecording = new Map(Object.entries(audioText)
 .filter(([id])=>audioFiles[id]).map(([id,han])=>[han,id]));
const readingKey = value => (Array.isArray(value)?value.join(''):value || '')
 .toLowerCase().normalize('NFC').replace(/[^\p{L}\p{M}]/gu,'');
const recordingsByReading=new Map();
const syllableRecordings=new Map();
for(const [id,reading] of audioReading){
 const word=audioText[id];
 if(!word || !audioFiles[id]) continue;
 const key=readingKey(reading);
 recordingsByReading.set(word+'|'+key,id);
 if(word.length===1) syllableRecordings.set(key,id);
}
const contextualPronunciations={
 '地|de':'course-word-3-7','得|de':'course-word-3-7',
};
const unambiguousCharacters={
 '朝|cháo':'潮','为|wèi':'位','长|zhǎng':'掌','行|háng':'航',
 '重|chóng':'虫','还|huán':'环','数|shǔ':'鼠','都|dū':'督','只|zhī':'知',
};
function mandarinButton(text,reading,id,label=t('Listen','Escuchar')){
 const normalized=readingKey(reading);
 if(text.length===1 && typeof humanSyllables!=='undefined' && humanSyllables[normalized]){
  const humanId='human-'+normalized;audioFiles[humanId]=humanSyllables[normalized];return speech(humanId,label);
 }
 const key=text+'|'+normalized;
 const known=wordRecording.get(text);
 const matched=recordingsByReading.get(key) || contextualPronunciations[key];
 const recorded=(audioFiles[id] && (!normalized || !audioReading.has(id) || readingKey(audioReading.get(id))===normalized) ? id : null)
  || matched || (known && (!normalized || !audioReading.has(known)) ? known : null)
  || (text.length===1 ? syllableRecordings.get(normalized) : null);
 if(recorded) return speech(recorded,label);
 const spoken=unambiguousCharacters[key] || text;
 const safe=spoken.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
 return `<button class="btn" data-pronounce="${safe}">${label}</button>`;
}
const [meeting, origins, age, family, food, shopping, time, places, daily, likes, travel, help] = units;
const addWords = (unit, words) => {
 const existing = new Set(unit.words.map(([han])=>han));
 unit.words.push(...words.filter(([han])=>!existing.has(han)));
};
meeting.words=meeting.words.filter(([han])=>han!=='叫什么名字');
meeting.dialogue.splice(3,1);
addWords(meeting,[['是','shì','be','ser'],['呢','ne','and you? (follow-up particle)','partícula de seguimiento']]);
addWords(age,[['大','dà','big; old (in age questions)','grande; mayor'],['多','duō','how (before an adjective)','qué tan'],['电话','diàn huà','telephone','teléfono'],['号码','hào mǎ','number; code','número']]);
addWords(age,[['多少','duōshao','how many; how much','cuánto'],['妹妹','mèimei','younger sister','hermana menor']]);
const routine = new Set(['起床','睡觉','每天','上午','下午','回家','上班']);
addWords(time,[...daily.words.filter(([han])=>routine.has(han)),
 ['晚上','wǎn shang','evening','noche'],['两','liǎng','two (before a classifier)','dos'],
 ['见面','jiàn miàn','meet','verse'],['可以','kě yǐ','can; okay','poder; de acuerdo']]);
time[0]='Time, dates and routines';
time[1]='Hora, fechas y rutinas';
time.dialogue=[...time.dialogue.slice(0,4),...daily.dialogue.slice(0,2),...daily.dialogue.slice(3)];
time[9]=['Say today’s date, then describe two things you do every day and when.','Di la fecha de hoy y cuenta dos cosas que haces cada día y a qué hora.'];
addWords(likes,[...daily.words.filter(([han])=>!routine.has(han)),
 ['平时','píng shí','usually','normalmente'],['做','zuò','do','hacer']]);
likes.dialogue=[...likes.dialogue,daily.dialogue[2]];
addWords(shopping,[['百','bǎi','hundred','cien'],['千','qiān','thousand','mil'],['万','wàn','ten thousand','diez mil'],['要','yào','want','querer'],['个','gè','general classifier (often ge in phrases)','clasificador general (a menudo ge en frases)'],['几','jǐ','how many','cuántos']]);
shopping.words=shopping.words.filter(([han])=>han!=='多少钱');
shopping[5][0]+=' Say 一百 (100), 一千 (1,000) and 一万 (10,000). Use 零 for a gap, as in 一百零五 (105).';
shopping[5][1]+=' Di 一百 (100), 一千 (1000) y 一万 (10 000). Usa 零 para un salto, como en 一百零五 (105).';
shopping[9]=['Ask for a price and say these prices aloud: 105, 1,000 and 10,000 yuan.','Pregunta el precio y di en voz alta estos precios: 105, 1000 y 10 000 yuanes.'];
addWords(places,[['哪儿','nǎ r','where','dónde'],['门','mén','door; gate','puerta'],['树','shù','tree','árbol']]);
addWords(food,[['吗','ma','yes/no question particle','partícula de pregunta de sí o no']]);
addWords(origins,[['中文','Zhōngwén','Chinese language','chino'],['学','xué','study','estudiar']]);
const weatherWords=travel.words.filter(([han])=>['天气','热','冷','下雨'].includes(han));
const weatherLine=travel.dialogue[2];
travel.words=travel.words.filter(word=>!weatherWords.includes(word));
addWords(travel,[['地铁','dì tiě','metro','metro'],['火车','huǒ chē','train','tren'],['机场','jī chǎng','airport','aeropuerto'],['车站','chē zhàn','station','estación']]);
travel[0]='Travel and transport';
travel[1]='Viajes y transporte';
travel.dialogue=[travel.dialogue[0],travel.lines[1],travel.dialogue[3],travel.dialogue[4]];
travel[5]=['Use 怎么 to ask how. Put the transport before 去: 坐公交车去学校.','Usa 怎么 para preguntar cómo. Pon el transporte antes de 去: 坐公交车去学校.'];
travel[9]=['Ask how to get to the airport or station, then say how you’ll go.','Pregunta cómo llegar al aeropuerto o a la estación y di cómo vas a ir.'];
const weather=['Weather','El clima','🌦️',[],[],
 ['Use 很 + adjective for a description and 有点儿 for “a little”. 下雨 is a verb.','Usa 很 + adjetivo para describir y 有点儿 para «un poco». 下雨 es un verbo.'],
 '今天很 ___ 。',[['冷','冷'],['坐','坐'],['买','买']],0,
 ['Compare the weather yesterday and today, then say if you think it will rain tomorrow.','Compara el clima de ayer y de hoy y di si crees que lloverá mañana.']];
weather.words=[...weatherWords,['很','hěn','very; common before adjectives','muy; frecuente ante adjetivos'],
 ['有点儿','yǒu diǎn r','a little','un poco'],['晴天','qíng tiān','sunny day','día soleado'],
 ['阴天','yīn tiān','cloudy day','día nublado'],['刮风','guā fēng','be windy','hacer viento'],
 ['下雪','xià xuě','snow','nevar']];
weather.lines=[weatherLine];
addWords(weather,[['怎么样','zěn me yàng','how is it?','qué tal']]);
weather.dialogue=[
 ['今天天气怎么样？','', 'How’s the weather today?','¿Cómo está el clima hoy?',null,['Jīn','tiān','tiān','qì','zěn','me','yàng']],
 weatherLine,
 ['明天会下雨吗？','','Will it rain tomorrow?','¿Lloverá mañana?',null,['Míng','tiān','huì','xià','yǔ','ma']]
];
const oldUnits=[...units];
const characterAdditions=[
 [meeting,[['字','zì','written character','carácter'],['什','shén','part of 什么 (what)','parte de 什么 (qué)'],['么','me','part of 什么 (what)','parte de 什么 (qué)']]],
 [origins,[['中','zhōng','middle; China in country names','centro; China en nombres'],['美','měi','beautiful; US in 美国','bello; EE. UU. en 美国'],['哪','nǎ','which','cuál'],['文','wén','writing; language','escritura; lengua']]],
 [age,[['电','diàn','electricity','electricidad'],['话','huà','speech','habla']]],
 [family,[['妈','mā','mum','mamá'],['爸','bà','dad','papá'],['哥','gē','older brother','hermano mayor'],['姐','jiě','older sister','hermana mayor'],['弟','dì','younger brother','hermano menor'],['妹','mèi','younger sister','hermana menor'],['男','nán','male','masculino'],['女','nǚ','female','femenino'],['老','lǎo','old; familiar prefix','viejo; prefijo familiar'],['没','méi','not have; negative marker','no tener; negación']]],
 [food,[['米','mǐ','rice (grain)','arroz (grano)'],['饭','fàn','meal; cooked rice','comida; arroz cocido'],['面','miàn','noodles; flour','fideos; harina']]],
 [shopping,[['这','zhè','this','este'],['那','nà','that','ese']]],
 [time,[['今','jīn','present; today in 今天','actual; hoy en 今天'],['明','míng','bright; next in 明天','brillante; siguiente en 明天'],['昨','zuó','previous; yesterday in 昨天','anterior; ayer en 昨天'],['天','tiān','day; sky','día; cielo'],['上','shàng','up; previous','arriba; anterior'],['下','xià','down; next','abajo; siguiente'],['午','wǔ','noon','mediodía'],['回','huí','return','volver'],['床','chuáng','bed','cama'],['睡','shuì','sleep','dormir'],['每','měi','each; every','cada']]],
 [places,[['左','zuǒ','left','izquierda'],['右','yòu','right','derecha'],['前','qián','front; before','delante; antes'],['后','hòu','back; after','detrás; después'],['校','xiào','school (in 学校)','escuela (en 学校)'],['店','diàn','shop','tienda']]],
 [likes,[['影','yǐng','image; shadow','imagen; sombra'],['音','yīn','sound','sonido'],['习','xí','practise','practicar'],['工','gōng','work (in 工作)','trabajo (en 工作)'],['作','zuò','do; make','hacer']]],
 [travel,[['车','chē','vehicle','vehículo'],['站','zhàn','station; stand','estación; estar de pie'],['机','jī','machine','máquina'],['场','chǎng','place; site','lugar'],['飞','fēi','fly','volar']]],
 [weather,[['雨','yǔ','rain','lluvia'],['雪','xuě','snow','nieve'],['风','fēng','wind','viento'],['晴','qíng','clear; sunny','despejado'],['阴','yīn','overcast; shaded','nublado'],['气','qì','air','aire']]],
 [help,[['帮','bāng','help','ayudar'],['助','zhù','assist','asistir'],['遍','biàn','time (a complete action)','vez (acción completa)'],['医','yī','medicine','medicina'],['生','shēng','life; born','vida; nacer']]]
];
characterAdditions.forEach(([unit,words])=>addWords(unit,words));
addWords(origins,[['英国','Yīng guó','United Kingdom','Reino Unido'],['法国','Fǎ guó','France','Francia'],['德国','Dé guó','Germany','Alemania'],['日本','Rì běn','Japan','Japón'],['韩国','Hán guó','South Korea','Corea del Sur'],['加拿大','Jiā ná dà','Canada','Canadá']]);
addWords(travel,[['飞机','fēi jī','airplane','avión']]);
for(const unit of [...oldUnits,weather]){
 unit.characters=unit.words.filter(([word])=>Array.from(word).length===1);
 unit.expansion=unit.words.filter(([word])=>Array.from(word).length>1);
}
units.splice(0,units.length,meeting,origins,age,shopping,family,food,time,places,likes,travel,weather,help);
if(!read('course-order-v2',false)){
 const remap = index => units.indexOf(oldUnits[index]===daily ? time : oldUnits[index]);
 const oldWriting=oldUnits.map((_,i)=>read('writing-'+i,''));
 const completed=read('course-done',[]).filter(i=>i!==8).map(remap).filter(i=>i>=0);
 save('course-done',[...new Set(completed)]);
 save('unit',Math.max(0,remap(read('unit',0))));
 units.forEach((unit,i)=>save('writing-'+i,unit===time ?
  [oldWriting[6],oldWriting[8]].filter(Boolean).join('\n\n') : oldWriting[oldUnits.indexOf(unit)] || ''));
 save('course-order-v2',true);
}
const previousCourseOrder=[...units];
travel[0]='Transport';
travel[1]='Transporte';
places[0]='Directions and asking for help';
places[1]='Indicaciones y pedir ayuda';
addWords(places,help.words);
places.characters=places.words.filter(([word])=>Array.from(word).length===1);
places.expansion=places.words.filter(([word])=>Array.from(word).length>1);
places.dialogue=[...places.dialogue,...help.dialogue];
places[5]=[
 places[5][0]+' '+help[5][0],
 places[5][1]+' '+help[5][1]
];
places[9]=[
 'Ask where the hospital is, request slower speech or repetition, then explain the directions to a friend.',
 'Pregunta dónde está el hospital, pide que hablen más despacio o repitan y luego explica las indicaciones a un amigo.'
];
units.splice(0,units.length,meeting,origins,age,shopping,family,food,time,places,travel,likes,weather);
if(!read('course-order-v3',false)){
 const remap=index=>units.indexOf(previousCourseOrder[index]===help?places:previousCourseOrder[index]);
 const writing=previousCourseOrder.map((_,i)=>read('writing-'+i,''));
 const completed=read('course-done',[]).filter(index=>index!==7 && index!==11).map(remap).filter(index=>index>=0);
 if(read('course-done',[]).includes(7)&&read('course-done',[]).includes(11))completed.push(7);
 save('course-done',[...new Set(completed)]);
 save('unit',Math.max(0,remap(read('unit',0))));
 units.forEach((unit,index)=>save('writing-'+index,unit===places?
  [writing[7],writing[11]].filter(Boolean).join('\n\n'):writing[previousCourseOrder.indexOf(unit)]||''));
 save('course-order-v3',true);
}
const houseLesson=['House and rooms','La casa y sus habitaciones','房',[],
 [],[
 'Use 家里有 to say what is in your home. Count bedrooms with 间: 三间卧室. Use 住在 + place for where someone lives. Say 在二楼 for “on the second floor”. 很 goes before descriptive adjectives: 客厅很大. 还 introduces an additional feature.',
 'Usa 家里有 para decir qué hay en casa. Cuenta dormitorios con 间: 三间卧室. Usa 住在 + lugar para decir dónde vive alguien. 在二楼 significa «en el segundo nivel». 很 precede a adjetivos descriptivos: 客厅很大. 还 añade otra característica.'
 ],'我家有三 ___ 卧室。',[['间','间'],['岁','岁'],['杯','杯']],0,[
 'Describe a real or imaginary home. Say how many bedrooms it has, who lives upstairs, what the living room is like and whether there is a yard.',
 'Describe una casa real o imaginaria. Di cuántos dormitorios tiene, quién vive arriba, cómo es la sala y si tiene patio.'
 ]];
houseLesson.words=[
 ['家','jiā','home; family','casa; familia'],['里','lǐ','inside','dentro'],['房','fáng','house; room (in compounds)','casa; habitación (en palabras compuestas)'],
 ['间','jiān','room; classifier for rooms','habitación; clasificador de habitaciones'],['室','shì','room (in compounds)','habitación (en palabras compuestas)'],
 ['楼','lóu','building; floor','edificio; nivel'],['住','zhù','live; reside','vivir'],['在','zài','at; in; on','en'],
 ['有','yǒu','have; there is','tener; haber'],['大','dà','big','grande'],['小','xiǎo','small','pequeño'],
 ['很','hěn','very; links a description','muy; enlaza una descripción'],['还','hái','also; in addition','también; además'],
 ['卧','wò','lie down','acostarse'],['客','kè','guest','invitado'],['厅','tīng','hall','sala'],['院','yuàn','courtyard; compound','patio; recinto'],
 ['房子','fáng zi','house','casa'],['房间','fáng jiān','room','habitación'],['卧室','wò shì','bedroom','dormitorio'],
 ['客厅','kè tīng','living room','sala'],['厨房','chú fáng','kitchen','cocina'],['卫生间','wèi shēng jiān','bathroom','baño'],
 ['沙发','shā fā','sofa','sofá'],['漂亮','piào liang','pretty; beautiful','bonito'],['院子','yuàn zi','yard; courtyard','patio'],
 ['一楼','yī lóu','first level (ground level)','primer nivel (a nivel de calle)'],['二楼','èr lóu','second level (one above ground)','segundo nivel (uno sobre la calle)']
];
houseLesson.characters=houseLesson.words.filter(([word])=>word.length===1);
houseLesson.expansion=houseLesson.words.filter(([word])=>word.length>1);
houseLesson.dialogue=[
 ['你家有几间卧室？','How many bedrooms are in your home?','¿Cuántos dormitorios tiene tu casa?','nǐ jiā yǒu jǐ jiān wò shì'],
 ['我家有三间卧室。','My home has three bedrooms.','Mi casa tiene tres dormitorios.','wǒ jiā yǒu sān jiān wò shì'],
 ['爸爸妈妈住在哪儿？','Where do your parents live?','¿Dónde viven tus padres?','bà ba mā ma zhù zài nǎ r'],
 ['爸爸妈妈住在二楼，我住在一楼。','My parents live on the second level. I live on the first level.','Mis padres viven en el segundo nivel. Yo vivo en el primero.','bà ba mā ma zhù zài èr lóu wǒ zhù zài yī lóu'],
 ['客厅怎么样？','What is the living room like?','¿Cómo es la sala?','kè tīng zěn me yàng'],
 ['客厅很大，沙发很漂亮。','The living room is big, and the sofa is beautiful.','La sala es grande y el sofá es bonito.','kè tīng hěn dà shā fā hěn piào liang'],
 ['你家还有院子吗？','Does your home also have a yard?','¿Tu casa también tiene patio?','nǐ jiā hái yǒu yuàn zi ma'],
 ['有，还有一个小院子。','Yes, there is also a small yard.','Sí, también hay un patio pequeño.','yǒu hái yǒu yí ge xiǎo yuàn zi']
].map(([text,en,es,py])=>[text,'',en,es,null,py.split(' ')]);
houseLesson.lines=[];
addWords(food,[
 ['肉','ròu','meat','carne'],['果','guǒ','fruit (in compounds)','fruta (en palabras compuestas)'],
 ['牛','niú','cow; cattle','vaca; ganado'],['猪','zhū','pig','cerdo'],['鸡','jī','chicken','pollo'],['鱼','yú','fish','pescado; pez'],
 ['牛肉','niú ròu','beef','carne de res'],['猪肉','zhū ròu','pork','carne de cerdo'],['鸡肉','jī ròu','chicken meat','carne de pollo'],
 ['水果','shuǐ guǒ','fruit','fruta'],['苹果','píng guǒ','apple','manzana'],['香蕉','xiāng jiāo','banana','plátano'],
 ['橙子','chéng zi','orange','naranja'],['西瓜','xī guā','watermelon','sandía']
]);
food.characters=food.words.filter(([word])=>Array.from(word).length===1);
food.expansion=food.words.filter(([word])=>Array.from(word).length>1);
food.dialogue.push(...[
 ['你要什么肉？','What meat would you like?','¿Qué carne quieres?','nǐ yào shén me ròu'],
 ['我要牛肉。你呢？','I’d like beef. And you?','Quiero carne de res. ¿Y tú?','wǒ yào niú ròu nǐ ne'],
 ['我要鸡肉，不要猪肉。','I’d like chicken, no pork.','Quiero pollo, sin cerdo.','wǒ yào jī ròu bú yào zhū ròu'],
 ['你要什么水果？','What fruit would you like?','¿Qué fruta quieres?','nǐ yào shén me shuǐ guǒ'],
 ['我要苹果和香蕉。','I’d like apples and bananas.','Quiero manzanas y plátanos.','wǒ yào píng guǒ hé xiāng jiāo'],
 ['好，我要橙子和西瓜。','Okay, I’d like oranges and watermelon.','Bien, yo quiero naranjas y sandía.','hǎo wǒ yào chéng zi hé xī guā']
].map(([text,en,es,py])=>[text,'',en,es,null,py.split(' ')]));
food[9]=['Order a drink, choose a meat and ask a friend what fruit they want.','Pide una bebida, elige una carne y pregunta a un amigo qué fruta quiere.'];
const beforeHouse=[...units];
units.splice(5,0,houseLesson);
if(!read('course-house-v1',false)){
 const completed=read('course-done',[]).map(i=>i>=5?i+1:i);
 const writing=beforeHouse.map((_,i)=>read('writing-'+i,''));
 const selected=read('unit',0);
 save('unit',selected>=5?selected+1:selected);
 save('course-done',completed);
 units.forEach((unit,i)=>save('writing-'+i,unit===houseLesson?'':writing[beforeHouse.indexOf(unit)]||''));
 save('course-house-v1',true);
}
const grammarLesson=['Grammar words','Palabras gramaticales','句',[],[],[
 '的 links a modifier or owner to a noun: 我的书. 地 links a manner expression to an action: 慢慢地说. 得 follows a verb and introduces a description of how it is done: 说得很好. All three are pronounced de here. 了 can mark a completed action or a new situation, rather than a general past tense. 着 zhe often marks an ongoing state, as in 门开着. 因为 gives a reason and 所以 introduces its result. 但 and 但是 introduce a contrast. 虽然…但是… links a concession and a contrast. These words express grammatical or logical relationships.',
 '的 une un modificador o poseedor con un sustantivo: 我的书. 地 enlaza el modo con la acción: 慢慢地说. 得 sigue al verbo e introduce cómo se realiza: 说得很好. Aquí los tres se pronuncian de. 了 puede marcar una acción completada o una situación nueva, en lugar de un pasado general. 着 zhe suele marcar un estado que continúa: 门开着. 因为 introduce una causa y 所以 su resultado. 但 y 但是 introducen un contraste. 虽然…但是… enlaza una concesión y un contraste. Estas palabras expresan relaciones gramaticales o lógicas.'
 ],'他说中文说 ___ 很好。',[['的','的'],['地','地'],['得','得']],2,[
 'Write three short examples: possession with 的, how an action is done with 得, and a reason and result with 因为…所以…. Then describe a new situation using 了.',
 'Escribe tres ejemplos breves: posesión con 的, cómo se realiza una acción con 得 y causa y resultado con 因为…所以…. Luego describe una situación nueva con 了.'
 ]];
grammarLesson.words=[
 ['的','de','links a description or possessor to a noun','enlaza descripción o posesión con un sustantivo'],
 ['地','de','links manner to an action','enlaza el modo con una acción'],
 ['得','de','introduces a complement after a verb','introduce un complemento después de un verbo'],
 ['了','le','completed action; new situation','acción completada; situación nueva'],
 ['着','zhe','marks a continuing state','marca un estado que continúa'],
 ['但','dàn','but','pero'],['和','hé','and (joining nouns)','y (une sustantivos)'],
 ['吗','ma','yes/no question particle','partícula de pregunta de sí o no'],
 ['呢','ne','follow-up question or topic particle','partícula de seguimiento o tema'],
 ['也','yě','also; too','también'],['都','dōu','all; both','todos; ambos'],
 ['因为','yīn wèi','because','porque'],['所以','suǒ yǐ','so; therefore','por eso'],
 ['但是','dàn shì','but; however','pero; sin embargo'],['虽然','suī rán','although','aunque'],
 ['如果','rú guǒ','if','si']
];
grammarLesson.characters=grammarLesson.words.filter(([word])=>word.length===1);
grammarLesson.expansion=grammarLesson.words.filter(([word])=>word.length>1);
grammarLesson.dialogue=[
 ['这是你的书吗？','Is this your book?','¿Este es tu libro?','zhè shì nǐ de shū ma'],
 ['是我的。你的呢？','Yes, it’s mine. And yours?','Sí, es mío. ¿Y el tuyo?','shì wǒ de nǐ de ne'],
 ['我的书和你的书都在这里。','My book and your book are both here.','Mi libro y el tuyo están aquí.','wǒ de shū hé nǐ de shū dōu zài zhè lǐ'],
 ['你今天学中文了吗？','Have you studied Chinese today?','¿Ya estudiaste chino hoy?','nǐ jīn tiān xué zhōng wén le ma'],
 ['学了。我也听了音乐，但没看电影。','Yes. I also listened to music, but didn’t watch a film.','Sí. También escuché música, pero no vi una película.','xué le wǒ yě tīng le yīn yuè dàn méi kàn diàn yǐng'],
 ['门开着，外面冷了。','The door is open, and it has gotten cold outside.','La puerta está abierta y afuera ya hace frío.','mén kāi zhe wài miàn lěng le'],
 ['因为外面很冷，所以我在家学习。','Because it’s cold outside, I’m studying at home.','Como hace frío afuera, estudio en casa.','yīn wèi wài miàn hěn lěng suǒ yǐ wǒ zài jiā xué xí'],
 ['请慢慢地说。','Please speak slowly.','Por favor, habla despacio.','qǐng màn màn de shuō'],
 ['好。你说得很好！','Okay. You speak very well!','Bien. ¡Hablas muy bien!','hǎo nǐ shuō de hěn hǎo'],
 ['虽然我说得不快，但是我每天都练习。','Although I don’t speak quickly, I practise every day.','Aunque no hablo rápido, practico todos los días.','suī rán wǒ shuō de bú kuài dàn shì wǒ měi tiān dōu liàn xí'],
 ['如果明天有时间，我们一起学习。','If we have time tomorrow, let’s study together.','Si tenemos tiempo mañana, estudiemos juntos.','rú guǒ míng tiān yǒu shí jiān wǒ men yì qǐ xué xí']
].map(([text,en,es,py])=>[text,'',en,es,null,py.split(' ')]);
grammarLesson.lines=[];
units.push(grammarLesson);
// Teach bound components through their full words in the expansion step.
const boundCourseCharacters=new Set(['什','么','文','电','话','室','卧','厅','院','午','昨','今','校','影','习','工','作','机','助','医','生','果']);
for(const unit of units){
 unit.characters=unit.characters.filter(([character])=>!boundCourseCharacters.has(character));
}
let unitIndex=Math.min(units.length-1,read('unit',0)), courseStep=0, cardIndex=0, cardBack=false, labMode='basics', labLesson=0;
const writingDrafts=new Map();
const courseDone=new Set(read('course-done',[]));
const reviewCards=new Set(read('review-cards',[]));
const knownCards=new Set(read('known-cards',[]));
const foundationCards=[
 ['上','shàng',3,'above; up','arriba','指事 zhǐ shì · A short mark above a reference line indicates “above”. Notice the two horizontal strokes and one vertical stroke.','指事 zhǐ shì · Una marca encima de una línea indica «arriba». Observa dos trazos horizontales y uno vertical.','上午','shàng wǔ','morning','mañana'],
 ['下','xià',3,'below; down','abajo','指事 zhǐ shì · The mark below the reference line indicates “below”. Compare it with 上.','指事 zhǐ shì · La marca debajo de la línea indica «abajo». Compárala con 上.','下午','xià wǔ','afternoon','tarde'],
 ['休','xiū',6,'rest','descansar','会意 huì yì · 亻 (person) beside 木 (tree) combines meanings to suggest resting. It has a left–right structure.','会意 huì yì · 亻 (persona) junto a 木 (árbol) combina significados para sugerir descanso. Tiene estructura izquierda–derecha.','休息','xiū xi','rest','descansar'],
 ['林','lín',8,'woods','arboleda','会意 huì yì · Two 木 components combine to suggest woods. Each 木 has four strokes.','会意 huì yì · Dos componentes 木 sugieren una arboleda. Cada 木 tiene cuatro trazos.','树林','shù lín','woods','arboleda'],
 ['妈','mā',6,'mum','mamá','形声 xíng shēng · 女 gives a meaning clue, and 马 mǎ gives a sound clue. The tones differ. 女 is the dictionary radical.','形声 xíng shēng · 女 da una pista del significado y 马 mǎ del sonido. Los tonos difieren. 女 es el radical de diccionario.','妈妈','mā ma','mother','madre'],
 ['河','hé',8,'river','río','形声 xíng shēng · 氵, from 水, suggests water. 可 kě is a historical sound clue. 氵 has three strokes and is the dictionary radical.','形声 xíng shēng · 氵, de 水, sugiere agua. 可 kě da una pista histórica del sonido. 氵 tiene tres trazos y es el radical.','河水','hé shuǐ','river water','agua del río'],
 ['字','zì',6,'written character','carácter','Top–bottom structure: 宀 above 子. Find the dot at the top and the hook at the bottom. 宀 is the dictionary radical.','Estructura arriba–abajo: 宀 sobre 子. Busca el punto arriba y el gancho abajo. 宀 es el radical de diccionario.','名字','míng zi','name','nombre'],
 ['热','rè',10,'hot','caluroso','The bottom component 灬 is a form of 火 and suggests heat. Its four dots count as four strokes. This is a top–bottom structure.','El componente inferior 灬 es una forma de 火 y sugiere calor. Sus cuatro puntos cuentan como cuatro trazos. Tiene estructura arriba–abajo.','很热','hěn rè','very hot','muy caluroso']
];
const foundationNotes={
 山:['象形 xiàng xíng · Its early shape pictured mountain peaks. Today it is a single-unit character with three strokes.','象形 xiàng xíng · Su forma antigua representaba cumbres. Hoy es un carácter de una sola unidad con tres trazos.'],
 日:['象形 xiàng xíng · Its early shape pictured the sun. The outside box includes a turning stroke, so the whole character has four strokes.','象形 xiàng xíng · Su forma antigua representaba el sol. El marco incluye un trazo con giro: el carácter completo tiene cuatro trazos.'],
 木:['象形 xiàng xíng · Its early shape pictured a tree. 木 also works as a component in 林 and 休.','象形 xiàng xíng · Su forma antigua representaba un árbol. 木 también es componente de 林 y 休.'],
 水:['象形 xiàng xíng · Its early shape pictured flowing water. As a left-side component it often becomes 氵, as in 河. 水 has four strokes, 氵 has three.','象形 xiàng xíng · Su forma antigua representaba agua fluyendo. A la izquierda suele convertirse en 氵, como en 河. 水 tiene cuatro trazos y 氵 tres.'],
 人:['象形 xiàng xíng · An early picture of a person. It often changes to 亻 on the left, as in 你 and 休. Both forms have two strokes.','象形 xiàng xíng · Una representación antigua de una persona. Suele cambiar a 亻 a la izquierda, como en 你 y 休. Ambas formas tienen dos trazos.'],
 口:['象形 xiàng xíng · An outline of a mouth. Its three strokes include a horizontal turning stroke. As a component, it can suggest speaking or eating.','象形 xiàng xíng · Un contorno de boca. Sus tres trazos incluyen uno horizontal con giro. Como componente puede sugerir hablar o comer.']
};
function cardDeck(){
 const original=characterLessons.flatMap((lesson,i)=>lesson.entries.map((e,j)=>({key:i+'-'+j,lesson:i,glyph:e[0],pinyin:e[1],strokes:e[2],en:e[3],es:e[4],hint:foundationNotes[e[0]] || [e[5],e[6]],word:e[7],wordPinyin:e[8],wordMeaning:[e[9],e[10]],audio:'letter-'+i+'-'+j,wordAudio:'word-'+i+'-'+j})));
 return original.concat(foundationCards.map(([glyph,pinyin,strokes,en,es,he,hs,word,wordPinyin,we,ws])=>({
 key:'foundation-'+glyph,glyph,pinyin,strokes,en,es,hint:[he,hs],word,wordPinyin,wordMeaning:[we,ws],
 audio:wordRecording.get(glyph),wordAudio:wordRecording.get(word)
 })));
}
const cardPictures = {
 一:'━', 二:'━<br>━━', 人:'🚶', 三:'☰', 大:'🤸', 小:'· ◆ ·',
 山:'⛰️', 日:'☀️', 月:'🌙', 木:'🌳', 水:'💧', 火:'🔥',
 口:'👄', 门:'🚪', 不:'🚫', 好:'👩‍👦', 你:'🫵', 我:'🙋'
};
function cardPicture(glyph) {
 const picture = pictures.find(entry=>entry[0]===glyph);
 if(picture) return '<svg viewBox="0 0 122 115"><path d="'+picture[6]+'" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 return cardPictures[glyph];
}
