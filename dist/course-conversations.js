// Situation, speakers and turns for the course dialogue step.
const courseConversations = {
 "Meet someone": [
  {title: ["Two students meet before class","Dos estudiantes se conocen antes de clase"], speakers: [["Student A","Estudiante A"],["Student B","Estudiante B"]], lines: [
   ["你好！你叫什么名字？","nǐ hǎo nǐ jiào shén me míng zi","Hi! What's your name?","¡Hola! ¿Cómo te llamas?"],
   ["我姓王，叫王小明。你呢？","wǒ xìng wáng jiào wáng xiǎo míng nǐ ne","My surname is Wang. I'm Wang Xiaoming. And you?","Me apellido Wang. Me llamo Wang Xiaoming. ¿Y tú?"],
   ["我叫安娜。很高兴认识你！","wǒ jiào ān nà hěn gāo xìng rèn shi nǐ","I'm Ana. Nice to meet you!","Me llamo Ana. ¡Mucho gusto!"],
   ["我也很高兴认识你。你也是新同学吗？","wǒ yě hěn gāo xìng rèn shi nǐ nǐ yě shì xīn tóng xué ma","Nice to meet you too. Are you a new student too?","Igualmente. ¿Tú también eres nueva en la clase?"],
   ["是的。我们一起进去吧。","shì de wǒ men yì qǐ jìn qù ba","Yes. Let's go in together.","Sí. Entremos juntos."],
   ["好，走吧。","hǎo zǒu ba","Okay, let's go.","Sí, vámonos."]
  ]}
 ],
 "Where are you from?": [
  {title: ["Classmates talk about where they are from","Dos compañeros hablan de dónde vienen"], speakers: [["Student A","Estudiante A"],["Student B","Estudiante B"]], lines: [
   ["你是哪国人？","nǐ shì nǎ guó rén","What country are you from?","¿De qué país eres?"],
   ["我是哥伦比亚人。你呢？","wǒ shì gē lún bǐ yà rén nǐ ne","I'm from Colombia. How about you?","Soy de Colombia. ¿Y tú?"],
   ["我是墨西哥人。你在哪儿学中文？","wǒ shì mò xī gē rén nǐ zài nǎ r xué zhōng wén","I'm from Mexico. Where do you study Chinese?","Soy de México. ¿Dónde estudias chino?"],
   ["我在这儿学中文。你也是这儿的学生吗？","wǒ zài zhè r xué zhōng wén nǐ yě shì zhè r de xué sheng ma","I study Chinese here. Are you a student here too?","Estudio chino aquí. ¿Tú también estudias aquí?"],
   ["是的。我们是同学！","shì de wǒ men shì tóng xué","Yes. We're classmates!","Sí. ¡Somos compañeros de clase!"]
  ]}
 ],
 "Numbers and age": [
  {title: ["Two classmates exchange contact details","Dos compañeros intercambian sus datos"], speakers: [["Student A","Estudiante A"],["Student B","Estudiante B"]], lines: [
   ["你多大？","nǐ duō dà","How old are you?","¿Cuántos años tienes?"],
   ["我二十五岁。你呢？","wǒ èr shí wǔ suì nǐ ne","I'm twenty-five. How about you?","Tengo veinticinco años. ¿Y tú?"],
   ["我二十岁。你有微信吗？","wǒ èr shí suì nǐ yǒu wēi xìn ma","I'm twenty. Do you have WeChat?","Tengo veinte. ¿Tienes WeChat?"],
   ["有。你可以用我的电话号码加我。","yǒu nǐ kě yǐ yòng wǒ de diàn huà hào mǎ jiā wǒ","Yes. You can add me using my phone number.","Sí. Me puedes agregar con mi número de teléfono."],
   ["好，你的电话号码是多少？","hǎo nǐ de diàn huà hào mǎ shì duō shao","Okay, what's your phone number?","Bien, ¿cuál es tu número de teléfono?"],
   ["零二三，四五六，七八九一。","líng èr sān sì wǔ liù qī bā jiǔ yī","Zero two three, four five six, seven eight nine one.","Cero dos tres, cuatro cinco seis, siete ocho nueve uno."],
   ["好，我记下来了。","hǎo wǒ jì xià lái le","Okay, I wrote it down.","Listo, ya lo anoté."]
  ]}
 ],
 "Shopping and prices": [
  {title: ["Buying fruit at a market","Comprando fruta en un mercado"], speakers: [["Customer","Cliente"],["Seller","Vendedor"]], lines: [
   ["你好，这个多少钱？","nǐ hǎo zhè ge duō shao qián","Hi, how much is this one?","Hola, ¿cuánto cuesta este?"],
   ["这个二十块。","zhè ge èr shí kuài","This one is twenty yuan.","Este cuesta veinte yuanes."],
   ["太贵了。那个呢？","tài guì le nà ge ne","That's too expensive. What about that one?","Está demasiado caro. ¿Y ese?"],
   ["那个便宜一点儿，十块。","nà ge pián yi yì diǎn r shí kuài","That one's a little cheaper: ten yuan.","Ese está un poco más barato: diez yuanes."],
   ["好，我买两个。","hǎo wǒ mǎi liǎng gè","Okay, I'll take two.","Bien, me llevo dos."],
   ["好，一共二十块。","hǎo yī gòng èr shí kuài","Okay, twenty yuan in total.","Muy bien, son veinte yuanes en total."]
  ]}
 ],
 "Family and people": [
  {title: ["Looking at a family photo","Mirando una foto familiar"], speakers: [["Student A","Estudiante A"],["Student B","Estudiante B"]], lines: [
   ["你家有几个人？","nǐ jiā yǒu jǐ gè rén","How many people are in your family?","¿Cuántas personas hay en tu familia?"],
   ["六个。这是我爸爸、我妈妈、我哥哥、我姐姐和我妹妹。","liù gè zhè shì wǒ bà ba wǒ mā ma wǒ gē ge wǒ jiě jie hé wǒ mèi mei","Six. Here are my dad, my mom, my older brother, my older sister and my younger sister.","Seis. Aquí están mi papá, mi mamá, mi hermano mayor, mi hermana mayor y mi hermana menor."],
   ["还有你，正好六个。你有弟弟吗？","hái yǒu nǐ zhèng hǎo liù gè nǐ yǒu dì di ma","And you make six. Do you have a younger brother?","Y contigo son seis. ¿Tienes un hermano menor?"],
   ["我没有弟弟。你呢？","wǒ méi yǒu dì di nǐ ne","I don't have a younger brother. How about you?","No tengo ningún hermano varón menor. ¿Y tú?"],
   ["我有一个弟弟。下次我给你看他的照片。","wǒ yǒu yí gè dì di xià cì wǒ gěi nǐ kàn tā de zhào piàn","I have one younger brother. I'll show you his photo next time.","Tengo un hermano menor. La próxima vez te enseño su foto."]
  ]}
 ],
 "House and rooms": [
  {title: ["Visiting a friend's home","De visita en casa de un amigo"], speakers: [["Visitor","Visita"],["Host","Anfitrión"]], lines: [
   ["你家有几间卧室？","nǐ jiā yǒu jǐ jiān wò shì","How many bedrooms are there in your house?","¿Cuántas recámaras hay en tu casa?"],
   ["我家有三间卧室。我住一楼，爸爸妈妈住二楼。","wǒ jiā yǒu sān jiān wò shì wǒ zhù yī lóu bà ba mā ma zhù èr lóu","There are three bedrooms. I sleep on the ground floor, and my parents are upstairs.","Hay tres recámaras. Yo duermo en la planta baja y mis papás en el piso de arriba."],
   ["客厅也在一楼吗？","kè tīng yě zài yī lóu ma","Is the living room on the ground floor too?","¿La sala también está en la planta baja?"],
   ["对，就在厨房旁边。我们去客厅坐吧。","duì jiù zài chú fáng páng biān wǒ men qù kè tīng zuò ba","Yes, right next to the kitchen. Let's go sit in the living room.","Sí, está justo al lado de la cocina. Vamos a sentarnos en la sala."],
   ["客厅真大！从这里可以看到院子吗？","kè tīng zhēn dà cóng zhè lǐ kě yǐ kàn dào yuàn zi ma","What a big living room! Can you see the yard from here?","¡Qué grande está la sala! ¿Desde aquí se ve el patio?"],
   ["可以。你看，窗外就是我们的小院子。","kě yǐ nǐ kàn chuāng wài jiù shì wǒ men de xiǎo yuàn zi","Yes. Look, that's our little yard outside the window.","Sí. Mira, nuestro patio está justo afuera de la ventana."]
  ]}
 ],
 "Food and drink": [
  {title: ["Ordering noodles and tea","Pidiendo fideos y té"], speakers: [["Server","Mesero"],["Customer","Cliente"]], lines: [
   ["你要喝什么？水、茶还是咖啡？","nǐ yào hē shén me shuǐ chá hái shi kā fēi","What would you like to drink? Water, tea or coffee?","¿Qué quieres tomar? ¿Agua, té o café?"],
   ["我要一杯茶，也要一杯水。","wǒ yào yì bēi chá yě yào yì bēi shuǐ","I'd like a cup of tea and a glass of water.","Quiero una taza de té y también un vaso de agua."],
   ["你要吃米饭还是面条？","nǐ yào chī mǐ fàn hái shi miàn tiáo","Would you like rice or noodles?","¿Quieres comer arroz o fideos?"],
   ["我要面条，谢谢。你们有牛肉面吗？","wǒ yào miàn tiáo xiè xie nǐ men yǒu niú ròu miàn ma","Noodles, please. Do you have beef noodles?","Fideos, por favor. ¿Tienen fideos con carne de res?"],
   ["有。你还要别的吗？","yǒu nǐ hái yào bié de ma","Yes. Would you like anything else?","Sí. ¿Quieres algo más?"],
   ["不用了。就一碗牛肉面，谢谢。","bú yòng le jiù yì wǎn niú ròu miàn xiè xie","Nothing else. Just a bowl of beef noodles, thanks.","Nada más. Solo un tazón de fideos con carne de res, gracias."]
  ]}
 ],
 "Time, dates and routines": [
  {title: ["Making plans for tomorrow","Haciendo planes para mañana"], speakers: [["Friend A","Amigo A"],["Friend B","Amigo B"]], lines: [
   ["今天星期三。我们明天见面，好吗？","jīn tiān xīng qī sān wǒ men míng tiān jiàn miàn hǎo ma","It's Wednesday today. Let's meet tomorrow, okay?","Hoy es miércoles. ¿Nos vemos mañana?"],
   ["好。明天几点见？","hǎo míng tiān jǐ diǎn jiàn","Sure. What time should we meet tomorrow?","Sí. ¿A qué hora nos vemos mañana?"],
   ["下午三点半，可以吗？","xià wǔ sān diǎn bàn kě yǐ ma","Three thirty in the afternoon. Does that work?","A las tres y media de la tarde. ¿Te parece?"],
   ["可以。我们在学校门口见吧。","kě yǐ wǒ men zài xué xiào mén kǒu jiàn ba","That works. Let's meet at the school entrance.","Me parece bien. Nos vemos en la entrada de la escuela."]
  ]},
  {title: ["Talking about a typical day","Hablando de la rutina diaria"], speakers: [["Friend A","Amigo A"],["Friend B","Amigo B"]], lines: [
   ["你每天几点起床？","nǐ měi tiān jǐ diǎn qǐ chuáng","What time do you get up every day?","¿A qué hora te levantas todos los días?"],
   ["七点。我上午八点去上班。你呢？","qī diǎn wǒ shàng wǔ bā diǎn qù shàng bān nǐ ne","Seven. I go to work at eight in the morning. How about you?","A las siete. Voy a trabajar a las ocho de la mañana. ¿Y tú?"],
   ["我六点半起床。你下班以后几点回家？","wǒ liù diǎn bàn qǐ chuáng nǐ xià bān yǐ hòu jǐ diǎn huí jiā","I get up at six thirty. What time do you get home after work?","Me levanto a las seis y media. ¿A qué hora llegas a casa después del trabajo?"],
   ["六点回家。晚上我再学一会儿中文，十点睡觉。","liù diǎn huí jiā wǎn shang wǒ zài xué yí huì r zhōng wén shí diǎn shuì jiào","I get home at six. Then I study Chinese for a while in the evening and go to bed at ten.","Regreso a casa a las seis. En la noche estudio chino un rato y me duermo a las diez."]
  ]}
 ],
 "Directions and asking for help": [
  {title: ["Finding the school entrance","Buscando la entrada de la escuela"], speakers: [["Visitor","Visitante"],["Passerby","Persona en la calle"]], lines: [
   ["请问，学校在哪儿？","qǐng wèn xué xiào zài nǎ r","Excuse me, where's the school?","Disculpe, ¿dónde está la escuela?"],
   ["学校在那家商店的右边。","xué xiào zài nà jiā shāng diàn de yòu bian","The school is to the right of that shop.","La escuela está a la derecha de esa tienda."],
   ["我看到商店了。学校的门在哪儿？","wǒ kàn dào shāng diàn le xué xiào de mén zài nǎ r","I see the shop. Where's the school entrance?","Ya vi la tienda. ¿Dónde está la entrada de la escuela?"],
   ["你看那棵树。学校的门就在树后面。","nǐ kàn nà kē shù xué xiào de mén jiù zài shù hòu mian","See that tree? The school entrance is right behind it.","¿Ves ese árbol? La entrada de la escuela está justo detrás."],
   ["看到了，谢谢！","kàn dào le xiè xie","I see it now. Thanks!","Ya la vi. ¡Gracias!"]
  ]},
  {title: ["Feeling unwell and finding a hospital","Buscando un hospital porque no te sientes bien"], speakers: [["Visitor","Visitante"],["Passerby","Persona en la calle"]], lines: [
   ["你好，我不舒服。请问，这附近有医院吗？","nǐ hǎo wǒ bù shū fu qǐng wèn zhè fù jìn yǒu yī yuàn ma","Hello, I'm not feeling well. Is there a hospital nearby?","Hola, no me siento bien. Disculpe, ¿hay un hospital cerca?"],
   ["有，就在前面。你可以走过去。","yǒu jiù zài qián mian nǐ kě yǐ zǒu guò qù","Yes, there's one just up ahead. You can walk there.","Sí, hay uno más adelante. Puedes llegar caminando."],
   ["我没听懂。请说慢一点儿。","wǒ méi tīng dǒng qǐng shuō màn yì diǎn r","I didn't catch that. Please speak a little more slowly.","No entendí. ¿Puedes hablar un poco más despacio?"],
   ["医院在前面。你听懂了吗？","yī yuàn zài qián mian nǐ tīng dǒng le ma","The hospital is up ahead. Did you get that?","El hospital está más adelante. ¿Entendiste?"],
   ["听懂了，谢谢！","tīng dǒng le xiè xie","I got it, thank you!","Ahora sí entendí, ¡gracias!"]
  ]}
 ],
 "Transport": [
  {title: ["Two classmates make plans after school","Dos compañeros hacen planes después de clase"], speakers: [["Classmate A","Compañero A"],["Classmate B","Compañero B"]], lines: [
   ["你怎么来学校？","nǐ zěn me lái xué xiào","How do you get to school?","¿Cómo llegas a la escuela?"],
   ["我坐公交车来。你呢？","wǒ zuò gōng jiāo chē lái nǐ ne","I come by bus. How about you?","Vengo en autobús. ¿Y tú?"],
   ["我走路来，我家离学校很近。放学以后你去哪儿？","wǒ zǒu lù lái wǒ jiā lí xué xiào hěn jìn fàng xué yǐ hòu nǐ qù nǎ r","I walk. I live close to the school. Where are you going after class?","Vengo caminando. Vivo cerca de la escuela. ¿A dónde vas después de clase?"],
   ["我坐公交车去商店。","wǒ zuò gōng jiāo chē qù shāng diàn","I'm taking the bus to the shop.","Voy a la tienda en autobús."],
   ["我也想去买东西。我们一起去吧。","wǒ yě xiǎng qù mǎi dōng xi wǒ men yì qǐ qù ba","I want to buy something too. Let's go together.","Yo también quiero comprar algo. Vamos juntos."],
   ["好，公交车站就在学校门口。","hǎo gōng jiāo chē zhàn jiù zài xué xiào mén kǒu","Sure. The bus stop is right outside the school.","Va. La parada del autobús está justo en la entrada de la escuela."]
  ]}
 ],
 "Likes and abilities": [
  {title: ["Talking about movies and learning Chinese","Hablando de películas y de aprender chino"], speakers: [["Friend A","Amigo A"],["Friend B","Amigo B"]], lines: [
   ["你平时喜欢做什么？","nǐ píng shí xǐ huan zuò shén me","What do you like to do in your free time?","¿Qué te gusta hacer en tu tiempo libre?"],
   ["我喜欢看书、看电影，也喜欢听音乐。","wǒ xǐ huan kàn shū kàn diàn yǐng yě xǐ huan tīng yīn yuè","I like reading, watching movies and listening to music.","Me gusta leer, ver películas y escuchar música."],
   ["你喜欢看中文电影吗？","nǐ xǐ huan kàn zhòng wén diàn yǐng ma","Do you like watching Chinese-language movies?","¿Te gusta ver películas en chino?"],
   ["喜欢！我会说一点儿中文，可是有些话听不懂。","xǐ huan wǒ huì shuō yì diǎn r zhōng wén kě shì yǒu xiē huà tīng bù dǒng","Yes! I can speak a little Chinese, but I don't understand some of what people say.","¡Sí! Hablo un poco de chino, pero hay cosas que no entiendo."],
   ["我也在学中文。周末我们一起看一部吧。","wǒ yě zài xué zhōng wén zhōu mò wǒ men yì qǐ kàn yī bù ba","I'm learning Chinese too. Let's watch one together this weekend.","Yo también estoy aprendiendo chino. Veamos una juntos el fin de semana."],
   ["好啊，我们可以开字幕。","hǎo a wǒ men kě yǐ kāi zì mù","Sure! We can turn on the subtitles.","¡Va! Podemos poner subtítulos."]
  ]}
 ],
 "Weather": [
  {title: ["Deciding whether to go to the park","Decidiendo si ir al parque"], speakers: [["Friend A","Amigo A"],["Friend B","Amigo B"]], lines: [
   ["今天天气怎么样？","jīn tiān tiān qì zěn me yàng","What's the weather like today?","¿Cómo está el clima hoy?"],
   ["昨天很热，今天有点儿冷。","zuó tiān hěn rè jīn tiān yǒu diǎn r lěng","It was hot yesterday. It's a little cold today.","Ayer hizo calor. Hoy hace un poco de frío."],
   ["明天会下雨吗？我想去公园。","míng tiān huì xià yǔ ma wǒ xiǎng qù gōng yuán","Will it rain tomorrow? I'd like to go to the park.","¿Va a llover mañana? Quiero ir al parque."],
   ["天气预报说明天下午有雨，上午不下。","tiān qì yù bào shuō míng tiān xià wǔ yǒu yǔ shàng wǔ bú xià","The forecast says it'll rain tomorrow afternoon, with no rain in the morning.","El pronóstico dice que mañana lloverá en la tarde y que en la mañana no."],
   ["那我们上午去吧。","nà wǒ men shàng wǔ qù ba","Let's go in the morning then.","Entonces vayamos en la mañana."],
   ["好，上午十点见。","hǎo shàng wǔ shí diǎn jiàn","Okay, see you at ten in the morning.","Sale, nos vemos a las diez de la mañana."]
  ]}
 ],
 "Work and occupations": [
  {title: ["Two people talk about work","Dos personas hablan del trabajo"], speakers: [["Friend A","Amigo A"],["Friend B","Amigo B"]], lines: [
   ["你做什么工作？","nǐ zuò shén me gōng zuò","What do you do for work?","¿En qué trabajas?"],
   ["我是老师，我在学校工作。","wǒ shì lǎo shī wǒ zài xué xiào gōng zuò","I'm a teacher. I work at a school.","Soy docente. Trabajo en una escuela."],
   ["你教什么？","nǐ jiào shén me","What do you teach?","¿Qué enseñas?"],
   ["我教中文。你呢？","wǒ jiào zhōng wén nǐ ne","I teach Chinese. How about you?","Enseño chino. ¿Y tú?"],
   ["我是医生，在医院工作。","wǒ shì yī shēng zài yī yuàn gōng zuò","I'm a doctor. I work at a hospital.","Soy médico. Trabajo en un hospital."],
   ["真巧，我爸爸也是医生。","zhēn qiǎo wǒ bà ba yě shì yī shēng","What a coincidence: my dad's a doctor too.","Qué coincidencia, mi papá también es médico."]
  ]}
 ],
 "School and study": [
  {title: ["Classmates arrange to review for a test","Dos compañeros quedan para repasar para un examen"], speakers: [["Classmate A","Compañero A"],["Classmate B","Compañero B"]], lines: [
   ["你今天上什么课？","nǐ jīn tiān shàng shén me kè","What classes do you have today?","¿Qué clases tienes hoy?"],
   ["上午上中文课，下午上历史课。","shàng wǔ shàng zhōng wén kè xià wǔ shàng lì shǐ kè","Chinese in the morning and history in the afternoon.","Chino en la mañana e historia en la tarde."],
   ["你知道明天考什么吗？","nǐ zhī dào míng tiān kǎo shén me ma","Do you know what tomorrow's test is on?","¿Sabes de qué es el examen de mañana?"],
   ["知道，是中文考试。你想一起复习吗？","zhī dào shì zhōng wén kǎo shì nǐ xiǎng yì qǐ fù xí ma","Yes, it's a Chinese test. Do you want to review together?","Sí, es de chino. ¿Quieres repasar conmigo?"],
   ["想。你下午几点下课？","xiǎng nǐ xià wǔ jǐ diǎn xià kè","Yes. What time does your class finish this afternoon?","Sí. ¿A qué hora sales de clase en la tarde?"],
   ["四点。我们四点半在图书馆见吧。","sì diǎn wǒ men sì diǎn bàn zài tú shū guǎn jiàn ba","At four. Let's meet at the library at four thirty.","A las cuatro. Nos vemos en la biblioteca a las cuatro y media."]
  ]}
 ],
 "Clothes and appearance": [
  {title: ["Trying on a shirt and asking for shoes","Probándose una camisa y pidiendo zapatos"], speakers: [["Shop assistant","Vendedor"],["Customer","Cliente"]], lines: [
   ["这件衣服怎么样？","zhè jiàn yī fu zěn me yàng","How do you like this piece of clothing?","¿Qué te parece esta prenda?"],
   ["很漂亮，但是太大了。","hěn piào liang dàn shì tài dà le","It's really nice, but it's too big.","Está muy bonita, pero me queda demasiado grande."],
   ["你要小的吗？","nǐ yào xiǎo de ma","Would you like a smaller one?","¿Quieres una más pequeña?"],
   ["要。小一号的有吗？","yào xiǎo yī hào de yǒu ma","Yes, please. Do you have it one size smaller?","Sí, por favor. ¿Hay una talla menos?"],
   ["有。你试试这件。","yǒu nǐ shì shi zhè jiàn","Yes. Try this one on.","Sí. Pruébate esta."],
   ["这件正合适。我还想买一双鞋。","zhè jiàn zhèng hé shì wǒ hái xiǎng mǎi yì shuāng xié","This one fits just right. I'd also like to buy a pair of shoes.","Esta me queda bien. También quiero comprar un par de zapatos."]
  ]}
 ],
 "Grammar words": [
  {title: ["Finding the owner of a book","Buscando al dueño de un libro"], speakers: [["Student A","Estudiante A"],["Student B","Estudiante B"]], lines: [
   ["这是你的书吗？","zhè shì nǐ de shū ma","Is this your book?","¿Este libro es tuyo?"],
   ["是我的。你的书呢？","shì wǒ de nǐ de shū ne","It's mine. Where's yours?","Sí, es mío. ¿Y el tuyo?"],
   ["我的在桌上。给，这本是你的。","wǒ de zài zhuō shàng gěi zhè běn shì nǐ de","Mine is on the table. Here's yours.","El mío está en la mesa. Aquí tienes el tuyo."],
   ["谢谢！","xiè xie","Thanks!","¡Gracias!"]
  ]},
  {title: ["Practising Chinese with a partner","Practicando chino con otra persona"], speakers: [["Student A","Estudiante A"],["Student B","Estudiante B"]], lines: [
   ["你今天学中文了吗？","nǐ jīn tiān xué zhōng wén le ma","Have you studied Chinese today?","¿Ya estudiaste chino hoy?"],
   ["学了。可是这句话我还不会说。","xué le kě shì zhè jù huà wǒ hái bú huì shuō","Yes, but I still don't know how to say this sentence.","Sí, pero todavía no sé decir esta frase."],
   ["我说一遍，你听一听。","wǒ shuō yí biàn nǐ tīng yi tīng","I'll say it once. Listen to how it sounds.","Lo digo una vez para que lo escuches."],
   ["请慢慢地说。","qǐng màn màn de shuō","Please say it slowly.","Por favor, dilo despacio."],
   ["好。现在你也说一遍吧。","hǎo xiàn zài nǐ yě shuō yí biàn ba","Okay. Now you try saying it once.","Bien. Ahora dilo tú una vez."],
   ["这样说对吗？","zhè yàng shuō duì ma","Am I saying it right?","¿Así está bien?"],
   ["对，你说得很好！","duì nǐ shuō de hěn hǎo","Yes, you said it very well!","¡Sí, lo dijiste muy bien!"]
  ]},
  {title: ["Choosing where to study","Eligiendo dónde estudiar"], speakers: [["Student A","Estudiante A"],["Student B","Estudiante B"]], lines: [
   ["门开着，外面很冷。你能把门关上吗？","mén kāi zhe wài mian hěn lěng nǐ néng bǎ mén guān shàng ma","The door is open and it's cold outside. Can you close it?","La puerta está abierta y afuera hace frío. ¿Puedes cerrarla?"],
   ["好，我关上了。你今天还去图书馆吗？","hǎo wǒ guān shàng le nǐ jīn tiān hái qù tú shū guǎn ma","Okay, I've closed it. Are you still going to the library today?","Listo, ya la cerré. ¿Todavía vas a ir a la biblioteca hoy?"],
   ["因为外面很冷，所以我在家学习。","yīn wèi wài mian hěn lěng suǒ yǐ wǒ zài jiā xué xí","Because it's cold outside, I'm studying at home.","Como hace frío afuera, estudio en casa."],
   ["好。如果明天有时间，我们一起去图书馆吧。","hǎo rú guǒ míng tiān yǒu shí jiān wǒ men yì qǐ qù tú shū guǎn ba","Okay. If we have time tomorrow, let's go to the library together.","Está bien. Si tenemos tiempo mañana, vayamos juntos a la biblioteca."]
  ]}
 ]
};
