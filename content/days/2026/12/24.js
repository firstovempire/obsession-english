/* 24 декабря 2026, четверг. Отчёт 23.12: 70 мин из 58, перевод 3/8, разминка 1/3, повтор 2/2, тест 14/14, темы 100 / 91 / 90% с первой попытки,
   письмо 120 слов, говорение 62 слова. Ошибки: is пропал (Dad in the garage, This book about, How many rooms in), Is there window, a milk,
   I very like it, I watch again and again a lot of films, a second day, there are all what I need, The Game of Thrones.
   Чисто: there is / there are в письме и говорении, my без the. Вопросы ученика в чате: «окно — это что, новое?», «почему Is there, а не What».
   Тема: вторая половина there is (вопросы; there is или it), плюс порядок слов после глагола. Слова и одна фраза взяты из запаса 23.12.
   Письмо: вопросы вырастают из рассказа, без списка «My questions» (просьба ученика 23.12). */
export default {
type: 'regular',
id: '2026-12-24', date: '2026-12-24',
related: ['there-is/questions', 'there-is/vs', 'there-is/mix'],
title: 'Is there…? · there is или it',
focus: 'есть ли → Is there a…? · какой, где → it is, where is · сколько → how many … are there · really like, а не very like',

fix: {ru:'Сколько комнат в твоей квартире?', bad:'How many rooms in your flat?', a:['How many rooms are there in your flat?', 'How many rooms are there in your apartment?', 'How many rooms are in your flat?', 'How many rooms are in your apartment?'], note:'В русском вопросе глагола нет, в английском он нужен: How many rooms + are there + где.', from:'перевода, 23 декабря'},

plan: {theme:'Чтение и вторая половина there is, около часа', note:'Сочельник. Если времени мало, сделай модуль и письмо, остальное подождёт.', blocks:[
  {min:25, t:'Модуль дня: Is there…? и порядок слов', d:'Разбор → теория → тест дня → разминка → 8 переводов.', g:'grammar', href:'#/day/next'},
  {min:8, t:'Повторение фраз', d:'Норма карточек. Не вспомнил — скажи вслух 3 раза.', g:'srs', href:'#/review'},
  {min:5, t:'Слова', d:'Только норма тренажёра: 6 слов и 2 фразы дня уже внутри.', href:'#/vocab'},
  {min:15, t:'Mr. X: письмо + говорение', d:'Ответить полноценным письмом из 5 частей, потом 1 минута голосом через Win+H.', g:'writing', href:'#/day/let'},
  {min:10, t:'Чтение', d:'The Phantom of the Opera, 10 минут без остановок. Потом 3 предложения.', g:'reading', href:'#/method/books'},
]},

tasks: [
{block:'Чтение', min:10, d:`<b>The Phantom of the Opera</b>, следующие страницы. Читай без остановок, слова не выписывай.<br>
Потом 3 предложения по-английски: <b>где</b> идёт действие, <b>что</b> там есть, <b>какое</b> оно.<br>
Пример формы: <i>They are in a big theatre. There is a secret door. It is behind the mirror.</i>`, field:'Глава, страницы:\n\n1. Где:\n2. Что там есть:\n3. Какое оно:', rows:6},
{block:'Сверх плана: shadowing', min:15, d:`Новый отрывок на 30 секунд из любого видео, где есть английский текст.<br>
1) Послушай. 2) Прочитай вслух. 3) Повторяй одновременно с диктором 5 раз. 4) Запиши последний раз.`, field:'Откуда отрывок:\nЧто было трудно произнести:', rows:4}
],

warmup: [
{ru:'Этот фильм о вампире.', a:['This film is about a vampire.', 'This movie is about a vampire.', "This film's about a vampire.", "This movie's about a vampire."], topic:'to-be/which', note:'«Фильм о…» = is about. Вампира называем впервые → a.'},
{ru:'Моя мама дома, а мой брат в школе.', a:['My mom is at home, and my brother is at school.', 'My mum is at home, and my brother is at school.', 'My mother is at home, and my brother is at school.', 'My mom is home, and my brother is at school.', 'My mom is at home, but my brother is at school.', 'My mum is at home, but my brother is at school.', 'My mother is at home, but my brother is at school.', "My mom's at home, and my brother's at school.", "My mum's at home, and my brother's at school."], topic:'to-be/which', note:'Два человека — два is. At home, at school — без артикля.'},
{ru:'Её муж не работает по пятницам.', a:["Her husband doesn't work on Fridays.", 'Her husband does not work on Fridays.'], topic:'present-simple/s', note:"He → doesn't + work без -s. По пятницам → on Fridays."}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 23 декабря.</b> 70 минут при плане 58. Тест дня 14 из 14, три раздела новой темы — 100%, 91% и 90%, все с первой попытки. Перевод слабее: 3 из 8.</p>
<p><b>Письмо тебе.</b> Ты встаёшь рано второй день подряд и начинаешь с английского. Месяц назад ты вставал в три часа дня. Новая тема зашла за один день: в письме и в рассказе о комнате ты использовал there is и there are больше десяти раз, и почти всё верно. «There isn't a crocodile» — отличный пример: ты не заполнял упражнение, ты шутил на английском. Теперь честно. В тесте ты видишь is и выбираешь его. Когда пишешь сам, is пропадает: Dad in the garage, This book about people, How many rooms in your flat. Правило ты знаешь, не хватает проверки. Задача на сегодня: перед кнопкой «Проверить» найди глагол и ткни в него пальцем. Нет глагола — предложение не готово.</p></div>

<h2>Твои вопросы из чата</h2>
<p><b>«Окно — это что, новое для комнаты?»</b> Нет. «Новое» значило «новое для разговора», и это слово было неудачным. Точнее так: there is отвечает на вопрос <b>«есть ли?»</b>. Подробно — в теории ниже.</p>
<p><b>«Почему Is there a film…, а не What film…?»</b> Is there a film = «<b>есть ли</b> такой фильм». Можно ответить «нет». What film = «<b>какой</b> фильм»: спрашивающий уже уверен, что он есть.</p>

<h2>Пропавший is / are: три раза</h2>
<div class="fix"><span><span class="was">Dad <i class="miss">∧</i> in the garage, Mom <i class="miss">∧</i> in the kitchen</span> → <span class="now">Dad <b>is</b> in the garage, and Mom <b>is</b> in the kitchen.</span></span><span class="mute">Два человека — два is. Со второй попытки ты исправил сам.</span></div>
<div class="fix"><span><span class="was">This book <i class="miss">∧</i> about people in <i class="miss">∧</i></span> → <span class="now">This book <b>is</b> about people in <b>the taiga</b>.</span></span><span class="mute">About — не глагол, перед ним нужен is. The taiga — с the: она одна, как the sea.</span></div>
<div class="fix"><span><span class="was">How many rooms <i class="miss">∧</i> in your <s>plat</s>?</span> → <span class="now">How many rooms <b>are there</b> in your <b>flat</b>?</span></span><span class="mute">Вопрос «сколько есть» тоже требует глагола. Комнат много → are. Можно и короче: How many rooms are in your flat? Plat — опечатка.</span></div>

<h2>a: поставить или убрать</h2>
<div class="fix"><span><span class="was">Is there <i class="miss">∧</i> window in your room?</span> → <span class="now">Is there <b>a</b> window in your room?</span></span><span class="mute">Окна считаются: одно окно, два окна. Одно → a.</span></div>
<div class="fix"><span><span class="was">There is <s>a</s> milk in the <s>fridje</s></span> → <span class="now">There is milk in the <b>fridge</b>.</span></span><span class="mute">Молоко не считают штуками → без a. Можно some milk. Fridge пишется с dge, как bridge.</span></div>
<div class="fix"><span><span class="was">Today is <s>a</s> second day when I get up early</span> → <span class="now">Today is <b>the</b> second day I'm up early.</span></span><span class="mute">Второй день в ряду только один → the. Так со всеми порядковыми: the first, the second, the third.</span></div>
<div class="fix"><span><span class="was"><s>The</s> Game of Thrones</span> → <span class="now">Game of Thrones</span></span><span class="mute">Название пишут так, как его дал автор. У этого сериала the нет. А у The King Fish — есть.</span></div>

<h2>Порядок слов: новое, разбор в теории</h2>
<div class="fix"><span><span class="was">I <s>very</s> like it</span> → <span class="now">I <b>really</b> like it. / I like it <b>very much</b>.</span></span><span class="mute">Very усиливает прилагательное: very good. Глагол усиливает really. Very much стоит в конце.</span></div>
<div class="fix"><span><span class="was">I watch <s>again and again</s> a lot of films</span> → <span class="now">I watch a lot of films <b>again and again</b>.</span></span><span class="mute">Сразу после глагола идёт «что»: watch → films. «Как часто» — в конце.</span></div>

<h2>Мелкое</h2>
<div class="fix"><span><span class="was">There is a cat <s>on</s> the book. It's very <s>kind</s></span> → <span class="now">There is a cat <b>in</b> the book. It's very <b>smart</b>.</span></span><span class="mute">On the book — кот лежит сверху на книге. Герой живёт внутри истории → in. Kind = добрый, умный = smart / clever.</span></div>
<div class="fix"><span><span class="was">There is a <s>new</s> cinema in my town</span> → <span class="now">There is <b>an old</b> cinema in my town.</span></span><span class="mute">Прочитал задание невнимательно: старый = old. Конструкция верная.</span></div>
<div class="fix"><span><span class="was">there <s>are all what</s> I need in my room</span> → <span class="now">there <b>is everything</b> I need in my room</span></span><span class="mute">Говорение. «Всё, что мне нужно» = everything I need. What тут не ставят. Everything для английского — одно → is.</span></div>
<p class="mute">Опечатки: <s>Sandays</s> → Sundays, <s>argements</s> → arguments. Слова ты знаешь.</p>

<h2>Твоё письмо: как сказать по-английски</h2>
<div class="fix"><span><span class="was">in those times <s>arts was creating concepteul, social argements, political</s></span> → <span class="now">in those times, <b>art was about ideas: social and political</b></span></span><span class="mute">Мысль сильная, но фраза переведена по словам. Проще: art was about ideas. «Искусство» = art, без артикля и без -s. Conceptual — «концептуальный». Was — прошлое, образец.</span></div>
<div class="fix"><span><span class="was"><i class="miss">∧</i> Not <s>a</s> just cinema. Those films are <s>искусство</s></span> → <span class="now"><b>It's</b> not just cinema. Those films are <b>art</b>.</span></span><span class="mute">Предложению нужны подлежащее и глагол: It's. «Не просто» = not just, без a.</span></div>
<div class="fix"><span><span class="was">I haven't <s>watch</s> <i class="miss">∧</i> yet</span> → <span class="now">I haven't <b>watched it</b> yet.</span></span><span class="mute">«Ещё не смотрел» — образец, учить не нужно. Как haven't finished it yet вчера.</span></div>
<div class="fix"><span><span class="was">But I forget <s>those</s></span> → <span class="now">But I forget <b>their titles</b>.</span></span><span class="mute">Those = «те», непонятно, что именно. Ты забываешь названия → titles.</span></div>
<p>А это сказано отлично, менять нечего: <b>Yes, there is a place in my city. But it is my secret.</b> Ввёл через there is, дальше сказал it. Ровно сегодняшняя тема.</p>`,

theory: `
<h2>There is отвечает на вопрос «есть ли?»</h2>
<p>Окну может быть сто лет. Важно не это, а <b>что ты хочешь узнать</b>.</p>
<table class="ex">
<tr><td>Есть ли вещь вообще?</td><td>Is there [a] garden behind your house?</td></tr>
<tr><td>Она есть. Какая она?</td><td>Is [the] garden big?</td></tr>
<tr><td>Она есть. Где она?</td><td>Where is [the] garden?</td></tr>
</table>
<div class="rule"><b>Проверка:</b> поставь в русскую фразу «есть ли» или «имеется». Смысл сохранился → <b>there is</b>. Не подходит → <b>it is</b> или <b>the … is</b>.</div>

<h2>Сначала there is, потом it</h2>
<p>Эти двое работают парой. Первое предложение сообщает, что вещь есть. Второе её описывает.</p>
<table class="ex">
<tr><td>одно</td><td>There is [a] bridge near the station. <b>It is</b> very long.</td></tr>
<tr><td>много</td><td>There are two dogs in the yard. <b>They are</b> loud.</td></tr>
</table>
<div class="trap"><s>There is a bridge. There is very long.</s> Во втором предложении уже не «есть», а «какой» → <b>It is</b>.</div>

<h2>Вопросы</h2>
<table class="ex">
<tr><td>одно</td><td>Is there [a] gym here? — Yes, there is. / No, there isn't.</td></tr>
<tr><td>много</td><td>Are there any gyms here? — Yes, there are. / No, there aren't.</td></tr>
<tr><td>вещество</td><td>Is there any sugar? — Yes, there is.</td></tr>
<tr><td>сколько штук</td><td>How many beds <b>are there</b> in the room?</td></tr>
<tr><td>сколько вещества</td><td>How much sugar <b>is there</b> in the tea?</td></tr>
</table>
<div class="trap">В русском «Сколько кроватей в комнате?» глагола нет. В английском без него нельзя: <s>How many beds in the room?</s></div>

<h2>Is there a…? или What…?</h2>
<table class="ex">
<tr><td>Есть ли? (можно ответить «нет»)</td><td>Is there [a] game you play every winter?</td></tr>
<tr><td>Какая? (точно есть)</td><td>What game do you play every winter?</td></tr>
</table>
<p>После game спрятано «которую»: a game (that) you play. Слово that можно не говорить. Подробно эту тему пройдём позже.</p>

<h2>Something, nothing, everything → is</h2>
<table class="ex">
<tr><td>что-то есть</td><td>There is something in my shoe.</td></tr>
<tr><td>ничего нет</td><td>There is nothing in the box.</td></tr>
<tr><td>всё, что нужно</td><td>There is everything we need in the car.</td></tr>
</table>
<div class="trap">Nothing уже значит «не»: <s>There isn't nothing</s>. «Всё, что» = everything, без what: <s>all what we need</s>.</div>

<h2>Порядок слов: глагол → что → как</h2>
<p>В русском слова можно переставлять. В английском «что» стоит <b>сразу после глагола</b>, и между ними ничего не ставят.</p>
<table class="ex">
<tr><td>Я часто-часто пью этот чай.</td><td>I drink <b>this tea</b> again and again.</td></tr>
<tr><td>Мне очень нравится этот город.</td><td>I like <b>this city</b> very much.</td></tr>
<tr><td>Она хорошо знает Берлин.</td><td>She knows <b>Berlin</b> well.</td></tr>
</table>
<p>Для «очень» с глаголом есть вариант проще: <b>really</b> перед глаголом.</p>
<table class="ex">
<tr><td>очень + какой</td><td>The city is <b>very</b> old.</td></tr>
<tr><td>очень + что делаю</td><td>I <b>really</b> love this city.</td></tr>
</table>
<div class="trap"><s>I very love</s> сказать нельзя. Very — для прилагательных, really — для глаголов.</div>

<h2>Алгоритм</h2>
<div class="rule"><ol class="alg">
<li>«Есть ли?» → there is / is there. «Какой? Где?» → it is / where is the…</li>
<li>Одно или вещество → is. Много → are. Everything, nothing → is.</li>
<li>Одна вещь, которую считают → a. Вещество → без a.</li>
<li>Порядок: кто → глагол → что → как, где, когда.</li>
<li>Перед «Проверить» найди глагол. Нет глагола — предложение не готово.</li>
</ol></div>`,

quiz: [
{hint:'Подсказка: где в этом вопросе глагол?', q:'How many windows ___ in your classroom?', ru:'Сколько окон в твоём классе?', err:'be-missing', a:'are there', w:{
  'are there':'Окон много → are, в вопросе are перед there.',
  '—':'Без глагола нельзя, даже если в русском его нет.',
  'there are':'Это порядок утверждения. В вопросе are вперёд.',
  'is there':'Windows — много → are.',
  'there':'Одного there мало: пропал are.',
  'have':'Have = «иметь». «Сколько есть где-то» → are there.'}},
{hint:'Подсказка: ты спрашиваешь «есть ли?» или «где?»', q:'Ты не знаешь, есть ли в здании лифт. Как спросить?', err:'there-is', a:'Is there a lift in this building?', w:{
  'Is there a lift in this building?':'«Есть ли?» → Is there + a.',
  'Is there lift in this building?':'Лифт один, его считают → нужен a.',
  'Where is the lift in this building?':'Так спрашивают, когда знают, что лифт есть.',
  'There is a lift in this building?':'Порядок утверждения. В вопросе is вперёд.',
  'Is it a lift in this building?':'Is it = «это лифт?».',
  'Is a lift in this building?':'Пропало there.'}},
{hint:'Подсказка: в ответе сказано место. Значит, лифт точно есть.', q:"___ the lift? — It's next to the stairs.", ru:'Где лифт? — Он рядом с лестницей.', err:'there-is', a:'Where is', w:{
  'Where is':'Лифт есть, спрашиваем место → Where is the…',
  'Is there':'Is there = «есть ли». И после него обычно a, а не the.',
  'Where there is':'There не нужен, порядок слов неверный.',
  'Where':'Пропал is.',
  'Where are':'Лифт один → is.',
  'What is':'What is the lift? = «что такое лифт?».'}},
{hint:'Подсказка: масло считают штуками?', q:'There is ___ on the bread.', ru:'На хлебе масло.', err:'uncount-a', a:'butter', w:{
  'butter':'Масло не считают → без a.',
  'a butter':'A — только для того, что считают штуками.',
  'an butter':'An — перед гласным звуком, а тут и a не нужен.',
  'butters':'У вещества нет множественного числа.',
  'one butter':'«Одно масло» не говорят.',
  'a butters':'Две ошибки сразу: a и -s.'}},
{hint:'Подсказка: второе предложение сообщает, что кот есть, или описывает его?', q:'There is a cat on the roof. ___ black.', ru:'На крыше кот. Он чёрный.', err:'there-is', a:'It is', w:{
  'It is':'Кот уже назван, теперь описываем → It is.',
  'There is':'There is — «есть». Тут «какой» → It is.',
  'It':'Пропал is.',
  'Is':'Пропало подлежащее it.',
  'There are':'Описание, и кот один.',
  'This':'Пропал is, и нужен it: кот уже назван.'}},
{hint:'Подсказка: like — это глагол или прилагательное?', q:'Как сказать «Мне очень нравится эта песня»?', err:'word-order', a:'I really like this song.', w:{
  'I really like this song.':'Глагол усиливает really.',
  'I very like this song.':'Very с глаголом не ставят.',
  'I like very much this song.':'Между like и song ничего не ставят: I like this song very much.',
  "I'm really like this song.":'Am и like вместе нельзя.',
  'Very I like this song.':'Very с глаголом не ставят, и место неверное.',
  'I like very this song.':'Very без much не усиливает глагол.'}},
{hint:'Подсказка: что должно стоять сразу после глагола?', q:'Какое предложение верное?', ru:'Я слушаю этот альбом снова и снова.', err:'word-order', a:'I listen to this album again and again.', w:{
  'I listen to this album again and again.':'Глагол → что → как часто.',
  'I listen to again and again this album.':'To и album разорваны: listen to this album стоит вместе.',
  'I listen again and again this album.':'Пропало to, и порядок неверный.',
  'I listen this album again and again.':'Listen требует to.',
  "I'm listen to this album again and again.":'Am + глагол без -ing нельзя.',
  'I again and again this album listen to.':'Русский порядок. Глагол идёт сразу после I.'}},
{hint:'Подсказка: сколько вторых дней бывает в одном отпуске?', q:'Today is ___ day of my holiday.', ru:'Сегодня второй день моего отпуска.', err:'article-the', a:'the second', w:{
  'the second':'Второй день только один → the.',
  'a second':'A second = «ещё один». В ряду второй один → the.',
  'second':'Пропал the.',
  'the two':'Two = «два», а нужно «второй».',
  'two':'Two = «два», а нужно «второй».',
  'an second':'Second начинается с согласного, и нужен the.'}},
{hint:'Подсказка: «всё, что» по-английски одним словом.', q:'There is ___ I need in this bag.', ru:'В этой сумке есть всё, что мне нужно.', err:'there-is', a:'everything', w:{
  'everything':'«Всё, что мне нужно» = everything I need.',
  'all what':'Калька с русского. All what не говорят.',
  'everything what':'What лишнее: everything I need.',
  'every':'Every = «каждый», после него нужно слово: every book.',
  'everythings':'Множественного числа у everything нет.',
  'all things what':'What тут не ставят.'}},
{hint:'Подсказка: можно ли сократить короткое «да»?', q:'Are there any free tables? — Yes, ___.', ru:'Свободные столики есть? — Да.', err:'there-is', a:'there are', w:{
  'there are':'Are there? → Yes, there are.',
  "there're":'Короткое «да» не сокращают.',
  'they are':'They — про известные столики. Спрашивали «есть ли».',
  'there is':'Столиков много → are.',
  'it is':'Спрашивали не «это ли», а «есть ли».',
  'are':'Пропало there.'}},
{hint:'Подсказка: about — это глагол?', q:'___ about a king and his three sons.', ru:'Эта книга о короле и его трёх сыновьях.', err:'be-missing', a:'This book is', w:{
  'This book is':'About — не глагол → нужен is.',
  'This book':'Пропал is.',
  'This is book':'Так выйдет «это книга», и пропал a.',
  'This book are':'Книга одна → is.',
  'This book there is':'There не нужен: говорим, о чём книга, а не «есть ли».',
  'This books is':'This + одно: book.'}},
{hint:'Подсказка: стихотворение лежит сверху или находится внутри?', q:'There is a short poem ___ this book.', ru:'В этой книге есть короткое стихотворение.', err:'prep', a:'in', w:{
  'in':'Внутри книги → in.',
  'on':'On this book — сверху на обложке.',
  'at':'At — точка на карте: at the station.',
  'to':'To — направление «куда».',
  'into':'Into — движение внутрь.',
  'by':'By — «автор» или «рядом».'}},
{hint:'Подсказка: чай — вещество. Is или are? Нужен ли a?', q:'Какой вопрос верный?', ru:'В чашке есть чай?', err:'uncount-a', a:'Is there any tea in the cup?', w:{
  'Is there any tea in the cup?':'Вещество → Is there any.',
  'Are there any tea in the cup?':'Чай не считают → is.',
  'Is there a tea in the cup?':'В чашке вещество → any, без a.',
  'There is any tea in the cup?':'В вопросе is вперёд.',
  'Is any tea in the cup there?':'There стоит сразу после is.',
  'Have any tea in the cup?':'«Есть ли где-то» → is there.'}},
{hint:'Подсказка: посчитай, сколько раз сказано «не».', q:'___ in my pocket.', ru:'В моём кармане ничего нет.', err:'there-is', a:'There is nothing', w:{
  'There is nothing':'Nothing = «ничего», «не» уже внутри. С ним is.',
  "There isn't nothing":'Два «не» сразу. Одно лишнее.',
  'There are nothing':'Nothing для английского — одно → is.',
  'There nothing':'Пропал is.',
  'It is nothing':'It is nothing = «это пустяк».',
  'Nothing there is':'Порядок неверный: There is вперёд.'}}
],

translate: [
{ru:'Рядом с твоим домом есть парк?', a:['Is there a park near your house?', 'Is there a park near your home?', 'Is there a park next to your house?', 'Is there a park next to your home?', 'Is there a park by your house?'], note:'«Есть ли?» → Is there. Парк один → a.'},
{ru:'Сколько книг на столе?', a:['How many books are there on the table?', 'How many books are there on the desk?', 'How many books are on the table?', 'How many books are on the desk?'], note:'Книг много → are. Без глагола вопрос не готов.'},
{ru:'В моём супе нет соли.', a:['There is no salt in my soup.', "There isn't any salt in my soup.", "There's no salt in my soup.", 'There is not any salt in my soup.'], note:"Соль не считают → is no salt / isn't any salt."},
{ru:'В городе есть маленький музей. Он очень старый.', a:['There is a small museum in the city. It is very old.', "There's a small museum in the city. It's very old.", 'There is a small museum in the town. It is very old.', "There's a small museum in the town. It's very old.", 'There is a small museum in town. It is very old.', 'There is a little museum in the city. It is very old.', 'There is a little museum in the town. It is very old.'], note:'Сначала «есть» → there is a. Потом «какой» → it is.'},
{ru:'Где моя сумка? Она под столом.', a:['Where is my bag? It is under the table.', "Where's my bag? It's under the table.", 'Where is my bag? It is under the desk.', "Where's my bag? It's under the desk."], note:'Сумка известна, спрашиваем «где» → Where is, It is. There не нужен.'},
{ru:'Мне очень нравится этот фильм.', a:['I really like this film.', 'I really like this movie.', 'I like this film very much.', 'I like this movie very much.', 'I like this film a lot.', 'I like this movie a lot.', 'I really like that film.', 'I really like that movie.'], note:'Really перед глаголом или very much в самом конце.'},
{ru:'У меня есть два брата.', a:['I have two brothers.', 'I have got two brothers.', "I've got two brothers."], note:'«У меня есть» → I have. There is тут не подходит.'},
{ru:'В этом магазине есть всё, что мне нужно.', a:['There is everything I need in this shop.', 'There is everything I need in this store.', "There's everything I need in this shop.", "There's everything I need in this store.", 'This shop has everything I need.', 'This store has everything I need.'], note:'«Всё, что мне нужно» = everything I need, без what. Everything → is.'}
],

phrases: [
{en:"There's nothing to lose.", ru:'Терять нечего.', note:'nothing = ничего, уже отрицание', tag:'мысль'},
{en:'I really like it.', ru:'Мне это очень нравится.', note:'really + глагол; very с глаголом не ставят', ctx:'друг спросил, как тебе «Носферату» → it', tag:'чувства'}
],

vocab: [
{en:'give up', pos:'pv', tag:'действия', ru:'бросать (дело), сдаваться', src:'письмо дня', ex:"Don't give up, you are almost there."},
{en:'evil', pos:'n/adj', tag:'мысль', ru:'зло; злой', src:'письмо дня', ex:'A small lie is not always evil.'},
{en:'warm', pos:'adj', tag:'чувства', ru:'тёплый', src:'письмо дня', ex:'Thank you for your warm words.'},
{en:'finish', pos:'v', tag:'действия', ru:'заканчивать, дочитывать', src:'письмо дня', ex:'I want to finish this book before New Year.'},
{en:'inspired', pos:'adj', tag:'чувства', ru:'вдохновлённый', src:'письмо дня', ex:'He was inspired by old films.'},
{en:'scared', pos:'adj', tag:'чувства', ru:'испуганный; I\'m scared = я боюсь', src:'письмо дня', ex:"I'm scared of dark rooms."}
],

letter: {
from: 'Mr. X',
text: `Hi, my young bro!

It's Christmas Eve, and the shop is full. There are children on the floor and wet coats on every chair. There isn't a free corner for me, so I'm writing this on the stairs. Plato is on the top shelf. He looks at us like a king at a bad party.

So you get up early now! Welcome to the club. At six there is nobody on my street, only snow and one yellow lamp. I really like that hour. It's quiet, and nobody wants anything from me. Is it the same for you, or are you still half asleep?

You are right about Nosferatu. It's not just cinema. There are no voices in it and there is no color, but I am scared every time. I think old films trust our eyes. New films often explain too much. Or am I just a grumpy man with a cat?

And you forget your films! I laughed, because I do the same with books. Sometimes I open a "new" book at home, and there are my own notes in it. So I ask myself: if I don't remember the story, is there anything left? I think there is. The story goes away, but a feeling stays. I don't remember the names in The Eternal Husband, but I still feel cold when I see it on my desk. Does that happen to you with films?

Keep your secret place. I don't need the address. I have one too: there is a bench behind the old church. That's all I can say.

One more thing. This morning the young woman with the book was here. Now there is a small box on my desk. There is a red ribbon on it, but there is no name. I'm not opening it before tomorrow. It's a rule. Plato knows who it is from, but he is silent.

Merry Christmas, and warm evenings to you,
X`,
gloss: [['Christmas Eve','сочельник, вечер перед Рождеством'],['wet coats','мокрые пальто'],['like a king at a bad party','как король на плохой вечеринке'],['Welcome to the club','Добро пожаловать в клуб («я такой же»)'],['there is nobody on my street','на моей улице никого нет'],['half asleep','полусонный'],['trust our eyes','доверяют нашим глазам'],['grumpy','ворчливый'],['I laughed','я засмеялся (прошлое)'],['is there anything left?','осталось ли что-нибудь?'],['The story goes away, but a feeling stays','История уходит, а чувство остаётся'],['The Eternal Husband','«Вечный муж»'],['a bench behind the old church','скамейка за старой церковью'],['was here','была здесь (прошлое от is)'],['a red ribbon','красная лента'],["I'm not opening it before tomorrow",'я не открою её до завтра']]
},

write: {
task: 'Полноценное письмо Mr. X, 80–120 слов, 5 частей. 1) Приветствие, поздравь с Рождеством. 2) Твоё раннее утро: тихо ли, хочешь ли ты спать. 3) Что остаётся с тобой после фильма или сериала, когда сюжет забыт. Согласен ли ты, что новые фильмы объясняют слишком много. 4) Коробка с лентой: от кого она, что внутри, как ты думаешь. 5) Твой вопрос ему и подпись. Перед отправкой найди глагол в каждом предложении.',
words: ['Merry Christmas!', 'I really like…', 'In the morning there is… / there are no…', "I don't remember the story, but…", 'I think new films…', 'I think the box is from…', 'Maybe there is a … in the box.']
},

speak: {
task: '1 минута через Win+H: фильм или сериал, который ты смотришь снова и снова. О чём он, кто там есть, почему он тебе нравится.',
plan: ['Начни: There is a series I watch again and again.', "О чём: It's about…", 'Кто там: There is a man who… / There are two…', 'Почему: I really like it because…', "Итог: I don't remember everything, but…"]
},

think: `
<div class="rule"><b>Правило дня:</b> «Есть ли?» → <b>Is there a…?</b> · «Какой? Где?» → <b>It is… / Where is the…?</b> · «Очень» с глаголом → <b>really</b>.</div>
<p class="mute">Сегодня на улице задай себе про себя три вопроса: <i>Is there a…? Are there any…? How many … are there?</i> И ответь на них.</p>`
};
