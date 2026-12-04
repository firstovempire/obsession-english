/* 5 декабря 2026, суббота (день погружения). Источник: отчёт за 04.12 (65 из 90 мин; перевод 7/8 = 88%, лучший результат; повторение 8%).
   Главное: is + глагол ушло (lives and works, works in a hospital). Боль ученика: «это» = it / this / that, путает во всех фразах повторения.
   Новые ошибки: There are my markers (= these are), he doesn't afraid / don't afraid, He don't like, he is power, another tasks, all what.
   На сайте: ситуация к фразам с «это» в повторении, чек-лист стал подсказкой, «This isn't fair!» убрана. Завтра воскресенье, обзор недели. */
export default {
type: 'regular',
id: '2026-12-05', date: '2026-12-05',
related: ['demonstratives/agreement', 'present-simple/negative', 'to-be/or-verb'],
title: 'Это: it, this, that',
focus: 'три вопроса для «это» · these are, а не there are · I\'m not afraid · he doesn\'t · another и other',

fix: {ru:'Он сильный и не боится врагов.', bad:"He is power, he doesn't afraid of enemies", a:["He's strong and he isn't afraid of enemies.", "He is strong and he isn't afraid of enemies.", "He's strong and isn't afraid of enemies.", "He is strong and isn't afraid of enemies.", "He's strong, and he isn't afraid of enemies.", "He's strong and he's not afraid of enemies.", "He is strong and he is not afraid of enemies.", "He's strong and he isn't afraid of his enemies.", "He's powerful and he isn't afraid of enemies.", "He is powerful and isn't afraid of enemies."], note:'Две ошибки. 1) Power = «сила», это существительное. «Он сильный» → strong или powerful. 2) Afraid = «испуганный», это состояние, как tired или sure. Поэтому isn\'t afraid, а не doesn\'t afraid.', from:'письма Mr. X, 4 декабря'},

tasks: [
{block:'Видео: экстенсив', min:40, d:`Infinity Train, <b>3 и 4 серии целиком</b>, с английскими субтитрами, <b>без пауз</b>. Не понял фразу, иди дальше. После каждой серии скажи вслух 2–3 предложения, о чём она, потом запиши их в поле. Заодно поймай одно место, где герой говорит <b>it</b>, <b>this</b> или <b>that</b>, и подумай: какой из трёх вопросов здесь сработал?`, field:'Серия 3: о чём (2–3 предложения):\n\nСерия 4: о чём (2–3 предложения):\n\nit / this / that в серии (фраза и почему):', rows:8},
{block:'Чтение для удовольствия', min:20, d:`Начни <b>Sherlock Holmes Short Stories</b> (Oxford Bookworms, Stage 2). Отметь книгу «читаю» на странице <a href="#/method/books">Что читать</a>. Только экстенсив: не останавливайся и ничего не выписывай. В книге будет прошедшее время (was, said, looked), его мы ещё не проходили: просто узнавай слова. Книги нет под рукой? Тогда перечитай последнюю главу The Elephant Man.`, field:'Сколько страниц прочитал:\n\nО чём первая история (2 предложения по-английски):', rows:4}
],

warmup: [
{ru:'Мой любимый сериал — «Офис».', a:['My favorite TV series is The Office.', 'My favourite TV series is The Office.', 'My favorite series is The Office.', 'My favourite series is The Office.', 'My favorite show is The Office.', 'My favourite show is The Office.', 'My favorite TV show is The Office.', 'My favourite TV show is The Office.'], topic:'to-be/need', note:'Тире = is, без it. The в названии остаётся.'},
{ru:'Она работает в больнице?', a:['Does she work in a hospital?', 'Does she work at a hospital?'], topic:'present-simple/questions', note:'Вопрос к глаголу-действию → does. После does work без -s.'},
{ru:'Эти люди живут в Вене.', a:['These people live in Vienna.'], topic:'demonstratives/agreement', note:'People = они → live без -s. Вена = Vienna.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 4 декабря.</b> Все пять блоков плана сделаны, 65 минут из 90. Перевод 7 из 8 с первой попытки, это 88%: лучший результат за всё время, цель недели 60%. Письмо Mr. X в 123 слова, минута говорения про Кратоса, монолог в поле. Слабое место: повторение фраз, вспомнил 8%, и всё из-за «это».</p>
<p><b>Письмо тебе.</b> Две недели ты писал «Erich is works», «He is lives», «is live». Вчера восемь переводов и письмо, и ни одного is перед глаголом. «My father lives in a small town and works at a factory» с первой попытки. Ты злился на «is + глагол», а он ушёл. С «это» будет так же. Злость понятна: по-русски одно слово, а по-английски три, и повторение требовало угадать, не объяснив. Это моя недоработка, и сегодня я её исправил. Теперь про монолог: «словарного запаса не хватило» не причина говорить одну минуту, а и есть сама тренировка. Четыре минуты на тех же 50 словах учат обходить дыры: «this thing», «I don't know the word, but…». Завтра воскресенье, обзор недели. Сегодня суббота: две серии и первая история про Шерлока.</p></div>

<h2>Что я поменял на сайте</h2>
<div class="fix"><span><b>Повторение: у фраз с «это» есть ситуация.</b></span><span class="mute">Под русской фразой теперь написано, где ты: «друг предложил план», «держишь вещь в руке», «вещь уже названа». Само слово (it / this / that) ты выбираешь сам по трём вопросам ниже. После ответа сайт покажет, какое слово и почему. В таблице перед повторением видно сразу всё.</span></div>
<div class="fix"><span><b>Чек-лист больше не блокирует «Проверить».</b></span><span class="mute">Под полем просто строка: глагол есть? на одно действие один глагол? -s и is / are? «это» = it / this / that? Наведи на пункт, и появится объяснение. Пункт «он один» переписан: «lives and works» можно, «is lives» нельзя.</span></div>
<div class="fix"><span><b>Фраза «This isn't fair!» убрана.</b></span><span class="mute">Пять раз подряд «не вспомнил», и ты сам сказал, что она тебе не нужна. Вернётся, если встретишь её сам.</span></div>

<h2>Разбор: письмо Mr. X</h2>
<div class="fix"><span><s>Is long to tell about this.</s> → <b>It's a long story.</b></span><span class="mute">Здесь сразу две ошибки. Первая: нет подлежащего. По-русски «долго рассказывать» обходится без него, а английскому предложению нужно, кто или что: <b>it</b>. Вторая: «долго рассказывать» по-английски говорят готовой фразой <b>It's a long story</b> («это долгая история»).</span></div>
<div class="fix"><span><s>I know is simple</s> → <b>I know it's simple.</b></span><span class="mute">Та же ошибка: «знаю, (это) просто». Is без подлежащего не стоит. Кто простой? Кратос, о нём уже сказано → it.</span></div>
<div class="fix"><span><s>I like paper books and ebooks the same.</s> → <b>I like paper books and e-books equally.</b></span><span class="mute">«Одинаково» = <b>equally</b>. The same = «такой же», это про вещи: the same book. Ещё проще: I like both: paper books and e-books.</span></div>
<div class="fix"><span><s>Kratos in God Of War</s> → <b>Kratos from God of War</b></span><span class="mute">Герой «из» игры, фильма, книги → from. Of в названии маленькой: короткие служебные слова в середине названий пишут с маленькой.</span></div>
<div class="fix"><span><s>I search at him many "качеств" those I haven't.</s> → <b>He has qualities I don't have.</b></span><span class="mute">Search = «искать» (в поиске, в интернете). «Вижу в нём» → I see in him, но проще перевернуть: «у него есть качества». Качества = <b>qualities</b>. «Которых у меня нет» → I don't have: have тут глагол-действие, поэтому don't. Слово «которых» можно вообще не переводить: qualities I don't have. Those здесь не подходит, это «те», про то, что далеко.</span></div>
<div class="fix"><span><s>He is power, he doesn't afraid and doesn't go out.</s> → <b>He is strong, he isn't afraid, and he never gives up.</b></span><span class="mute">1) <b>Power</b> = «сила», существительное. «Он сила» звучит как «он электричество». Сильный = <b>strong</b> или <b>powerful</b>. 2) <b>Afraid</b> не глагол, а состояние: «испуганный». Как tired, sure, ready. С состоянием только am / is / are: <b>I'm not afraid</b>, <b>he isn't afraid</b>. Doesn't ставят только перед глаголом-действием. 3) Go out = «выходить, идти гулять». «Не сдаётся» = <b>never gives up</b>.</span></div>
<div class="fix"><span><s>There are a lot of thinks for a work.</s> → <b>There are a lot of things for work here.</b></span><span class="mute">Think = «думать», thing = «вещь». Звучат почти одинаково, на конце k или g. Work в смысле «работа вообще» неисчисляемое: без a. There are здесь верно: «здесь есть много вещей».</span></div>
<div class="fix"><span>✓ <b>These days I'm working on a project called Workflow. · My room looks like a workspace. · These markers are for…</b></span><span class="mute">Три чистых предложения. «Project called Workflow» и «looks like» уровня A2, ты их не проходил, но поставил верно. These + are + много маркеров рядом, всё по правилу.</span></div>
<div class="fix"><span><s>these markers are for выделения tasks</s> → <b>these markers are for marking tasks</b></span><span class="mute">Выделять (маркером) = <b>mark</b> или <b>highlight</b>. После for глагол с -ing: for marking.</span></div>
<div class="fix"><span><s>I think your move is great.</s> → <b>That's very kind of you.</b></span><span class="mute">Move = «ход» (в игре) или «переезд». Поступок по-английски чаще не называют словом, а оценивают: <b>That's very kind of you</b> («это очень по-доброму с твоей стороны»). That, потому что ты отвечаешь на то, что он рассказал.</span></div>
<div class="fix"><span><s>Will you пригласить to meet that woman?</s> → <b>Will you invite that woman for a coffee?</b></span><span class="mute">Пригласить = <b>invite</b>. Will + глагол = будущее время, его мы ещё не проходили, но ты поставил его верно, и во втором вопросе тоже: <b>Will you buy a Christmas tree for your home?</b> После will глагол без to и без -s.</span></div>
<div class="fix"><span><s>And why you stop write for me about philosophy?</s> → <b>And why don't you write to me about philosophy anymore?</b></span><span class="mute">1) Вопрос к глаголу-действию строят через do: why <b>do</b> you…? why <b>don't</b> you…? 2) Писать кому-то = write <b>to</b> me. For me = «для меня, вместо меня». 3) «Больше не» = not … <b>anymore</b>. Можно и проще: Can you write to me about philosophy again?</span></div>
<div class="fix"><span>✓ <b>How old is Plato?</b></span><span class="mute">Идеально. How old + is + кто.</span></div>
<details><summary>Письмо целиком: исправленная версия</summary><p><b>These days I'm working on a project called Workflow. It's a workspace for creators. It's a long story. I like paper books and e-books equally. My favorite character is Kratos from God of War. I know it's simple, but he has qualities I don't have. He is strong, he isn't afraid, and he never gives up. My room looks like a workspace. There are a lot of things for work here. For example, these markers are for marking tasks. That's very kind of you. Will you invite that woman for a coffee? Will you buy a Christmas tree for your home? How old is Plato? And why don't you write to me about philosophy anymore?</b></p></details>

<h2>Разбор: монолог и говорение</h2>
<div class="fix"><span><s>There are my markers. There are my glasses. There is my keyboard.</s> → <b>These are my markers. These are my glasses. This is my keyboard.</b></span><span class="mute">Главная ошибка монолога. <b>There is / there are</b> значит «есть, имеется, находится» и сообщает, что в каком-то месте что-то есть: <i>There are markers on my desk</i>. Когда ты показываешь свои вещи («это мои маркеры»), нужно <b>this is / these are</b>. Подсказка: после there is / there are почти никогда не бывает my. А «There are my glasses!» по-английски значит «вот где мои очки!», когда нашёл.</span></div>
<div class="fix"><span><b>looking at a screen</b> → <b>looking at the screen</b> (или <b>my screen</b>)</span><span class="mute">Твой вопрос. A = «какой-то один из многих, неважно какой». The = «понятно, какой». Экран у тебя перед глазами один, и оба знаем, какой → the. Ещё проще: my screen.</span></div>
<div class="fix"><span><b>That is a PlayStation</b>: верно.</span><span class="mute">Второй твой вопрос. Ты называешь, что это за вещь («это PlayStation, а не телевизор») → a. Хочешь сказать, что она твоя: That's my PlayStation.</span></div>
<div class="fix"><span><s>I wait to play GTA 6.</s> → <b>I'm waiting to play GTA 6.</b></span><span class="mute">Прямо сейчас (Right now в предыдущем предложении) → am + -ing. Здесь ошибка обратная обычной: раньше было «is sleeping» про привычку, теперь простое время про «сейчас».</span></div>
<div class="fix"><span><s>comfortable for work and another tasks</s> → <b>comfortable for work and other tasks</b></span><span class="mute">Another = an + other, «ещё один». Поэтому только с одним: another task. С многими: other tasks.</span></div>
<div class="fix"><span><s>That's all what I need to say.</s> → <b>That's all I have to say.</b></span><span class="mute">После all слово what не ставят: «всё, что» = all. Короче и тоже верно: That's all.</span></div>
<div class="fix"><span><s>it's comfortable for a walk</s> → если хотел «для работы»: <b>it's comfortable for work</b></span><span class="mute">Walk = «прогулка». Если Win+H расслышал work как walk, говори чётче «ворк» с коротким звуком.</span></div>
<div class="fix"><span><s>I like vibe Vikings. It's manpower. It's первобытное something.</s> → <b>I like the Viking vibe. It's pure power. It's something primal.</b></span><span class="mute">Слово, которое описывает, стоит перед главным: Viking vibe («викингский вайб»), как «coffee shop». <b>Manpower</b> = «рабочая сила», то есть число работников на заводе. Первобытный = <b>primal</b>.</span></div>

<h2>Монолог: как говорить 4 минуты, когда слов мало</h2>
<p class="mute">Каждую вещь описывай тремя фразами: <b>что это</b> (This is my lamp), <b>какая она</b> (It's old and yellow), <b>зачем или почему</b> (I use it at night / I like it because…). Шесть вещей по три фразы, и вот уже две минуты. Не знаешь слово, обходи: <i>this thing for…</i>, <i>I don't know the word</i>. В следующую пятницу повторим, и я проверю, будет ли 4 минуты.</p>

<h2>Повторение фраз: 8%</h2>
<p class="mute">Из 12 фраз 9 были про «это». Причина не в памяти: в повторении не было ситуации. Теперь она есть. Перед повторением прочитай таблицу, там видно слово и причину. Три вопроса, по которым выбирать, ниже, в теории.</p>`,

theory: `
<h2>1. «Это»: три вопроса по порядку</h2>
<table class="ex">
<tr><td>1. Отвечаешь на чужие слова?</td><td><b>that</b>: — I'm moving to Spain! — <b>That's</b> exciting!</td></tr>
<tr><td>2. Показываешь рядом или говоришь о том, что происходит сейчас?</td><td><b>this</b>: <b>This</b> is my brother Tom. · <b>This</b> soup is hot.</td></tr>
<tr><td>3. Вещь уже названа, «это» = «оно»?</td><td><b>it</b>: I bought a jacket. <b>It's</b> warm.</td></tr>
</table>
<div class="rule">Погода, время, расстояние: всегда <b>it</b>. <i>It's raining. It's late. It's far.</i></div>

<h2>2. These are или there are</h2>
<table class="ex">
<tr><td>показываю свои вещи: «это мои…»</td><td><b>These are</b> my shoes. · <b>This is</b> my lamp.</td></tr>
<tr><td>сообщаю, что где-то что-то есть</td><td><b>There are</b> two chairs in the kitchen. · <b>There is</b> a lamp on the desk.</td></tr>
</table>
<div class="trap">После there is / there are почти никогда не бывает my, your, his.</div>

<h2>3. Afraid, sure, tired: состояния, а не действия</h2>
<table class="ex">
<tr><td>состояние → am / is / are</td><td>She <b>isn't</b> afraid of dogs. · <b>Are</b> you tired?</td></tr>
<tr><td>действие → do / does</td><td>She <b>doesn't</b> like dogs. · <b>Do</b> you sleep well?</td></tr>
</table>

<h2>4. He / she: doesn't, и дальше без -s</h2>
<p><b>He doesn't</b> eat meat. · <b>My mom doesn't</b> drink tea. <span class="mute">(не <s>he don't</s>, не <s>doesn't drinks</s>)</span></p>

<h2>5. Another или other</h2>
<table class="ex">
<tr><td><b>another</b> + один</td><td>Can I have <b>another</b> cookie?</td></tr>
<tr><td><b>other</b> + много</td><td>I have <b>other</b> plans.</td></tr>
</table>`,

quiz: [
{q:'— I passed my exam! — ___ great!', ru:'— Я сдал экзамен! — Это здорово!', err:'this-that', a:"That's", w:{
 "That's":'Отвечаешь на чужие слова (новость друга) → that. Вопрос 1.',
 'This is':'This = то, что рядом или происходит сейчас. Новость сказал другой → that.',
 "It's":'It = вещь, которую уже назвали. На чужую новость отвечают that: That\'s great!',
 'There is':'There is = «есть, имеется где-то». Здесь оценка чужих слов.',
 'That':'Нет is: that + great без глагола не работает.',
 'Those are':'Those для многих вещей вдали. Новость одна.',
 'Is that':'Это порядок вопроса («это здорово?»). Нужно утверждение.'}},

{q:'(держишь книгу в руке) ___ my favorite book.', ru:'Это моя любимая книга.', err:'this-that', a:'This is', w:{
 'This is':'Вещь в руке, рядом → this. Вопрос 2.',
 'That is':'That = далеко или ответ на чужие слова. Книга у тебя в руке.',
 'There is':'There is = «где-то есть». С my почти не бывает.',
 'It is':'It, если о книге уже говорили. Здесь ты её показываешь впервые → this.',
 'These are':'These для многих. Книга одна.',
 'This':'Нет is: нужен глагол.',
 'Here':'Here = «здесь». Here is my book = «вот моя книга» (протягиваешь), это другое.'}},

{q:'I have a new laptop. ___ very fast.', ru:'У меня новый ноутбук. Он очень быстрый.', err:'this-that', a:"It's", w:{
 "It's":'Ноутбук уже назван в первом предложении. «Он» про вещь → it. Вопрос 3.',
 'This is':'This, если показываешь. Здесь ноутбук уже назван → it.',
 "That's":'That, если отвечаешь на чужие слова. Тут твоё же предложение продолжается.',
 "He's":'He только про человека (иногда про животное). Вещь → it.',
 'There is':'There is = «где-то есть». Здесь «он быстрый».',
 'It':'Нет is: нужен глагол.',
 'Is':'Нет подлежащего. Твоя ошибка «Is long to tell».'}},

{q:'Какое предложение верное?', ru:'(показываешь на ручки на своём столе) Это мои ручки.', err:'there-this', a:'These are my pens.', w:{
 'These are my pens.':'Показываешь свои вещи, их много, они рядом → these are.',
 'There are my pens.':'There are = «есть, имеются где-то». С my так не говорят. Твоя ошибка из монолога.',
 'This is my pens.':'This для одной вещи. Ручек много → these.',
 'It is my pens.':'It для одной вещи, уже названной. Здесь много и показываешь → these.',
 'Those are my pens.':'Those = далеко. Ручки у тебя на столе → these.',
 'These is my pens.':'These только с are.',
 'There is my pens.':'Два промаха: there is + много, и there + my.'}},

{q:'___ a big cat in my kitchen.', ru:'У меня на кухне (сидит) большой кот.', err:'there-this', a:'There is', w:{
 'There is':'Сообщаешь, что где-то что-то есть → there is. Кот один → is.',
 'It is':'It, если кот уже назван. Здесь он появляется впервые: «на кухне есть кот».',
 'This is':'This is a big cat = «это большой кот» (показываешь). Здесь сообщение, что он где-то есть.',
 'There are':'Are для многих. Кот один.',
 'Is':'Нет подлежащего. В таких фразах подлежащее there.',
 'It has':'It has = «у него есть». Не про место.',
 'Have':'Have без подлежащего не работает, и «у меня на кухне» говорят через there is.'}},

{q:'Tom ___ afraid of the dark.', ru:'Том не боится темноты.', err:'do-be', a:"isn't", w:{
 "isn't":'Afraid состояние («испуганный») → is not.',
 "doesn't":'Doesn\'t только перед глаголом-действием. Afraid не глагол. Твоя ошибка «he doesn\'t afraid».',
 "don't":'Don\'t тоже для действий, и Том = he.',
 'not':'Без is нет глагола: isn\'t afraid.',
 "aren't":'Are для you / we / they. Том один → isn\'t.',
 "doesn't be":'Doesn\'t be не бывает. Is сам строит отрицание: isn\'t.',
 "isn't be":'Be лишнее: isn\'t уже глагол.'}},

{q:'My mom ___ coffee.', ru:'Моя мама не любит кофе.', err:'ps-s', a:"doesn't like", w:{
 "doesn't like":'Мама = she → doesn\'t, а like после него без -s.',
 "don't like":'Don\'t для I / you / we / they. Она → doesn\'t. Твоя ошибка «He don\'t like coffee».',
 "doesn't likes":'-s уже в doesn\'t. Второй раз не ставят.',
 "isn't like":'Like действие → doesn\'t. Is тут лишний.',
 'not like':'Нет вспомогательного глагола: doesn\'t like.',
 "don't likes":'И don\'t не то, и -s лишнее.'}},

{q:'Can I have ___ cup of tea?', ru:'Можно мне ещё одну чашку чая?', err:'another', a:'another', w:{
 'another':'«Ещё одна» + одна чашка → another (an + other).',
 'other':'Other для многих: other cups. С одной → another.',
 'an other':'Пишется слитно: another.',
 'others':'Others стоит без существительного: «другие». Здесь есть cup.',
 'more':'More cup нельзя. «Ещё одну» → another cup или one more cup.',
 'the another':'The и another вместе не ставят.'}},

{q:'I am sitting at my desk and looking at ___ screen.', ru:'Я сижу за столом и смотрю на экран.', err:'article-the', a:'the', w:{
 'the':'Экран перед тобой один, понятно какой → the. Твой вопрос из монолога.',
 'a':'A = «какой-то из многих». А экран твой, единственный перед глазами.',
 'an':'An только перед гласным звуком. И нужен the.',
 '—':'Screen исчисляемое, один → нужен артикль.',
 'these':'These для многих экранов.',
 'those':'Those для многих и далеко.'}}
],

phrases: [
{ctx:'тебе помогли или что-то подарили → that', en:"That's very kind of you.", ru:'Это очень мило с твоей стороны.', note:'that: отвечаешь на поступок собеседника'},
{ctx:'друг спрашивает, куда пойти, а тебе всё равно → it', en:"It's up to you.", ru:'Тебе решать.', note:'it без конкретной вещи: «решение за тобой»'},
{ctx:'держишь в руке незнакомую вещь → this', en:"What's this?", ru:'Что это?', note:'this: вещь рядом, в руке'}
],

translate: [
{ru:'(друг рассказал новость) Это здорово!', a:["That's great!", 'That is great!', "That's cool!", "That's wonderful!", "That's awesome!", "That's amazing!", "That's so great!", "Oh, that's great!", "Wow, that's great!"], note:'Отвечаешь на чужие слова → that.'},
{ru:'У меня новый телефон. Он очень лёгкий.', a:["I have a new phone. It's very light.", 'I have a new phone. It is very light.', "I've got a new phone. It's very light.", "I have a new phone, it's very light.", "I have a new phone and it's very light."], note:'Телефон уже назван → it. Он про вещь = it, не he.'},
{ru:'(показываешь фото) Это моя сестра.', a:['This is my sister.', "This's my sister."], note:'Показываешь впервые → this is.'},
{ru:'В моей комнате много книг.', a:['There are a lot of books in my room.', 'There are many books in my room.', 'In my room there are a lot of books.', 'In my room there are many books.', 'There are lots of books in my room.', 'My room has a lot of books.', 'I have a lot of books in my room.'], note:'«Где-то есть много чего-то» → there are.'},
{ru:'Я не боюсь темноты.', a:["I'm not afraid of the dark.", 'I am not afraid of the dark.', "I'm not scared of the dark.", 'I am not scared of the dark.'], note:'Afraid состояние → am not, не don\'t.'},
{ru:'Мой брат не играет в видеоигры.', a:["My brother doesn't play video games.", 'My brother does not play video games.', "My brother doesn't play videogames.", "My brother doesn't play computer games."], note:'Брат = he → doesn\'t play, play без -s.'},
{ru:'Сейчас я жду своего друга.', a:["I'm waiting for my friend now.", 'I am waiting for my friend now.', "I'm waiting for my friend right now.", "Right now I'm waiting for my friend.", "Now I'm waiting for my friend.", 'Now I am waiting for my friend.', 'I am waiting for my friend right now.'], note:'Сейчас → am + -ing. Wait for.'},
{ru:'Что это там, на стене?', a:["What's that on the wall?", 'What is that on the wall?', "What's that on the wall over there?", "What's that over there on the wall?", 'What is that over there on the wall?'], note:'Далеко, «там» → that. Стена понятно какая → the wall.'}
],

letter: {
from: 'Mr. X',
text: `Hi!

Thank you for your letter! I read it two times, with my coffee, like always.

Kratos! I don't play games, but I know the name. In old Greek stories, Kratos is the god of power. His name means "power". So you're right in a way: he is power. But in English we say "he is strong" or "he is powerful".

You ask about philosophy. You're right, I stopped. So here is some for you, about Kratos. Aristotle says: a man who is afraid of nothing is not brave. He is a little crazy. A brave man is afraid, but he does the right thing. What do you think? Is Kratos brave, or is he a little crazy?

Now your questions. That young woman is here again today, by the window, with her book. Now it's her book. Invite her? No, no. She is a customer, and I'm an old bookseller with a cat. But today I make two coffees, not one.

A tree at home? No. At home I have Plato, and a cat and a Christmas tree in one room is a bad idea. Plato is nine, and he is very interested in everything that shines.

"A workspace for creators": that sounds interesting, but I don't understand it. I'm not good with computers, you know. What does Workflow do? Who uses it?

And your room with the markers. Is it quiet at night?

Take care,
X

P.S. Your letter is long this time. That's very good. Long letters, long life.`,
gloss: [['two times','два раза'],['old Greek stories','древнегреческие мифы'],['means','значит'],['in a way','в каком-то смысле'],['I stopped','я перестал (прошедшее время)'],['a man who is afraid of nothing','человек, который ничего не боится'],['brave','смелый'],['crazy','сумасшедший'],['does the right thing','поступает правильно'],['a customer','покупатель'],['a bookseller','продавец книг'],['everything that shines','всё, что блестит'],['I\'m not good with computers','я не дружу с компьютерами']]
},

write: {
task: 'Ответ Mr. X, 4 пункта по 2–3 предложения: 1) Кратос смелый или «немного сумасшедший»? Почему (I think he is… because…). 2) Что делает Workflow и кто им пользуется (Workflow helps… · Creators use it for…). 3) Твоя комната ночью: тихо или шумно, что ты слышишь (It\'s quiet at night. I can hear…). 4) Ответ на его поступок с кофе (That\'s…) и один вопрос ему. Перед отправкой: «это» по трём вопросам, afraid / tired / sure с am / is / are.',
words: ['I think he is… because…', 'Workflow helps…', "It's quiet / loud at night.", "That's…"]
},

speak: {
task: '1 минута через Win+H: «What I’m afraid of». Чего ты боишься и чего не боишься. Каждое предложение с am / is / are, никаких do с afraid.',
plan: ["I'm afraid of…", "I'm not afraid of…", 'My friend is afraid of…', 'I think a brave person is…']
},

think: `
<div class="rule"><b>Правило субботы:</b> перед каждым «это» в переводе секунда паузы и три вопроса: чужие слова → that, рядом и сейчас → this, уже названо → it.</div>
<p class="mute">Мысль Аристотеля про смелость (Никомахова этика, книга III): тот, кто ничего не боится, не смелый, а безрассудный. Смелый боится, но делает то, что нужно. С английским так же: страшно говорить 4 минуты, и это нормально.</p>`
};
