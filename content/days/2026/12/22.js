/* 22 декабря 2026, вторник (день чтения). Перенос модуля 21.12: понедельник пропущен, модуль не открыт.
   Отчёта нет: последний — 18.12 (30/40 мин, перевод 4/5, тест 5/8).
   Модуль 19.12 и воскресный обзор 20.12 не пройдены. Ученик: «давно не занимался», готов ~60 минут, сверх — чтение и Infinity Train.
   Решение: полноценный урок на час, долги не догоняем. Главное из 19.12 (likes + -ing, good / well, play the) повторено в разборе.
   Тема выбрана учеником (me / him / them показалась лёгкой): артикли глубже. Почему слушатель знает, какая вещь (5 причин),
   описание «что это за» → a (It's a…, has a…), прилагательное не отменяет a, of / first / only / best → the, «вообще» → ничего.
   article-the — 9 отчётов, самая упрямая ошибка. Письмо Mr. X 19.12 без ответа: X повторяет два старых вопроса и задаёт новый. */
export default {
type: 'regular',
id: '2026-12-22', date: '2026-12-22',
related: ['articles-1/the-why', 'articles-1/the', 'articles-1/a-use', 'articles-1/zero'],
title: 'A или the: глубже',
focus: 'почему слушатель знает, какая → the · «что это за вещь» → a · of, first, only, best → the · вообще → ничего',

fix: {ru:'У этой книги грустная концовка.', bad:'This book has the sad ending.', a:['This book has a sad ending.', 'The book has a sad ending.', 'This book has a very sad ending.'], note:'Ты описываешь, какая концовка: «у неё грустная концовка» → a. The — когда концовку уже обсуждаем: The ending is sad.', from:'перевода, 13 декабря'},

plan: {theme:'Возвращение: полный урок на час с небольшим', note:'Это вчерашний модуль, перенесён на сегодня. Субботу, воскресенье и понедельник не догоняем. Модуль 19 декабря не открывай: его главное — в разборе сегодня. Тема трудная, поэтому модуль первым, пока голова свежая. Остались силы — задания «Сверх плана» внизу.', blocks:[
  {min:30, t:'Модуль дня: a или the', d:'Разбор → теория (5 причин для the и сигнальные слова) → тест дня с подсказками → разминка → 8 переводов.', g:'grammar', href:'#/day/next'},
  {min:15, t:'Тест: почему the', d:'Новый раздел в теме Articles I: 14 вопросов, на каждый — номер причины. Цель — 12 из 14.', g:'grammar', href:'#/g/articles-1/the-why'},
  {min:10, t:'Повторение фраз', d:'Норма карточек. После паузы трудных будет больше: не вспомнил — скажи вслух 3 раза.', g:'srs', href:'#/review'},
  {min:5, t:'Слова', d:'Только норма тренажёра.', href:'#/vocab'},
  {min:15, t:'Mr. X: письмо + говорение', d:'Прочитать письмо вслух, ответить полноценным письмом, проверить по чек-листу. Потом 1 минута голосом через Win+H.', g:'writing', href:'#/day/let'},
  {min:10, t:'Shadowing', d:'Infinity Train, 30 секунд. Задание и поле ниже.', g:'shadowing'},
]},

tasks: [
{block:'Shadowing', min:10, d:`Infinity Train, <b>серия, на которой остановился</b>. Возьми <b>первые 30 секунд с диалогом</b>.<br>
1) Послушай 2 раза <b>без субтитров</b>.<br>
2) Запиши в поле всё, что услышал. Пропуск — ставь «…».<br>
3) Включи английские субтитры, сверь. Отдельно проверь артикли: a и the на слух почти не слышны, ты их пропустил?<br>
4) 6–8 раз говори <b>одновременно</b> с героем, копируя темп и интонацию. Последний раз — без субтитров.`, field:'Серия и минута:\n\nЧто услышал:\n\nНе узнал на слух (знал слово, но не услышал):\n\nПропущенные a / the:', rows:9},
{block:'Сверх плана: чтение', min:15, d:`Только если остались силы. <b>The Phantom of the Opera</b>, следующая глава. Экстенсив: не останавливаться, ничего не выписывать.<br>
В конце 2–3 предложения по-английски: кто герои и что происходит. Одно с a («кто это такой»), одно с the («тот самый»).<br>
Пример формы: <i>Christine is a young singer. The Phantom lives under the opera house.</i>`, field:'Глава:\n\n2–3 предложения:', rows:5},
{block:'Сверх плана: Infinity Train', min:22, d:`Только после чтения или вместо него. Следующая серия целиком, <b>с английскими субтитрами, без пауз</b>.<br>
Охота: выпиши <b>2 фразы с a и 2 с the</b>. Рядом одним словом причина: «описание», «уже называли», «одна здесь», «of», «вообще».<br>
Пример: <i>Open the door! — одна здесь</i>.`, field:'Серия:\n\n1.\n2.\n3.\n4.\n\nСколько понял примерно, %:', rows:8}
],

warmup: [
{ru:'Папа в гараже, а мама на кухне.', a:['My dad is in the garage, and my mom is in the kitchen.', 'My dad is in the garage and my mom is in the kitchen.', 'My dad is in the garage, but my mom is in the kitchen.', 'My dad is in the garage, and my mum is in the kitchen.', 'My dad is in the garage and my mum is in the kitchen.', 'Dad is in the garage, and Mom is in the kitchen.', 'Dad is in the garage and mom is in the kitchen.', "My dad's in the garage, and my mom's in the kitchen."], topic:'to-be/which', note:'Два подлежащих — два is. Гараж и кухня в доме одни → the.'},
{ru:'Этот чай слишком горячий. Я не могу его пить.', a:["This tea is too hot. I can't drink it.", 'This tea is too hot. I cannot drink it.', "This tea is too hot, I can't drink it.", "This tea's too hot. I can't drink it.", "This tea is too hot and I can't drink it."], topic:'to-be/which', note:'Дальше проблема (не могу пить) → too. «Его» про чай = it: вещь уже названа.'},
{ru:'Моя сестра не работает по понедельникам.', a:["My sister doesn't work on Mondays.", 'My sister does not work on Mondays.'], topic:'present-simple/negative', note:"Sister = she → doesn't. После doesn't глагол без -s. Дни недели → on."}
],

review: `
<div class="rule daynote"><p><b>Коротко о паузе.</b> Модуль перенесён с понедельника: понедельник тоже пропущен, это уже третий день подряд. Последний отчёт — 18 декабря: 30 минут из 40, перевод 4 из 5 с первой попытки, тест 5 из 8. Суббота, воскресенье и понедельник пропущены. Промахи 18-го: likes walks, sings good, plays in the piano.</p>
<p><b>Письмо тебе.</b> Три дня без английского — граница. Четвёртый пропуск уже привычка, а не случай. Сегодня ты сам пришёл, попросил полный урок и сам отказался от лёгкой темы. Это правильный ход: артикли — твоя самая упрямая ошибка, the пропадал в 9 отчётах из 15. Правило «a — впервые, the — потом» ты знаешь. Ломается другое: ты не видишь, <b>почему</b> слушатель знает вещь. Сегодня этих причин будет пять, и к ним — твои собственные промахи. Долги не догоняем: всё главное из субботы — в разборе ниже. Задача на сегодня: тест не ниже 11 из 14 и в письме Mr. X ни одного голого существительного в единственном числе.</p></div>

<h2>Главное из пропущенной субботы</h2>
<div class="fix"><span>He likes <span class="was"><s>walks</s></span> → <span class="now">He likes <b>walking</b>.</span></span><span class="mute">Главный глагол — likes, на нём уже стоит -s. Второй глагол после like: <b>-ing</b> (walking) или <b>to</b> + голый (to walk). -s второй раз не ставят. Третий модуль подряд эта ошибка.</span></div>
<div class="fix"><span>She sings very <span class="was"><s>good</s></span> → <span class="now">She sings very <b>well</b>.</span></span><span class="mute">«Какая?» → good: a good singer. «Как поёт?» → well. После глагола-действия (sings, speaks, plays) почти всегда well.</span></div>
<div class="fix"><span>My friend plays <span class="was"><s>in</s> the</span> piano → <span class="now">My friend plays the piano.</span></span><span class="mute">Русское «на» не переводится. Инструмент = play <b>the</b> + инструмент. Спорт — без артикля: play football.</span></div>

<div class="fix"><span><span class="was">I'll ask you again what was the first book you <s>red</s> <s>in осознанном возрасте</s> which you <s>pick to yourself</s>?</span> → <span class="now">Let me ask again: what was the first book you <b>chose</b> yourself <b>as an adult</b>?</span></span><span class="mute">Твой вопрос из письма 18 декабря. «В осознанном возрасте» = <b>as an adult</b> (взрослым). «Выбрал сам» = <b>chose yourself</b>, pick to yourself так не говорят. Red = красный, «читал» пишется read (звучит «ред»). Was, chose — прошедшее время: это образец, учить не нужно. Mr. X ответил 19-го, модуль ты не открыл — ответ перенесён в сегодняшнее письмо.</span></div>

<h2>Твои артикли за месяц: в чём на самом деле ошибка</h2>
<p class="mute">Все промахи ниже — из твоих отчётов. Сломано не правило, а одна из пяти причин. Номер причины — из теории.</p>
<div class="fix"><span><span class="was"><i class="miss">∧</i>Meeting is on Friday</span> → <span class="now"><b>The</b> meeting is on Friday.</span></span><span class="mute">Причина 1: встречу уже обсуждаем, оба знаем какую. Голое meeting не бывает: оно считается (one meeting).</span></div>
<div class="fix"><span><span class="was"><i class="miss">∧</i>City is <s>a</s> very quiet</span> → <span class="now"><b>The</b> city is very quiet.</span></span><span class="mute">Две ошибки. Город, где ты живёшь, — один в ситуации (причина 2) → the. А после is стоит только quiet, без существительного: a не нужен. A very quiet <b>city</b> — тогда a есть.</span></div>
<div class="fix"><span><span class="was">This book has <s>the</s> sad ending</span> → <span class="now">This book has <b>a</b> sad ending.</span></span><span class="mute">Обратная ошибка. Has + описание = «что это за концовка» → a. The ending — когда говоришь о ней как об известной: The ending is sad.</span></div>
<div class="fix"><span><span class="was">works for <i class="miss">∧</i>IT company</span> → <span class="now">works for <b>an</b> IT company.</span></span><span class="mute">Одна из многих фирм, слушатель её не знает → a. Перед звуком «ай» → an.</span></div>
<div class="fix"><span><span class="was"><s>That's the</s> book about tricks in speech</span> → <span class="now"><b>It's a</b> book about tricks in speech.</span></span><span class="mute">Ты объясняешь, <b>что это за</b> книга. После It's / She's / He's + описание → a. Книга уже названа — поэтому <b>it</b>. Но артикль решает не «называл ли я», а «описываю я или указываю на известное».</span></div>
<div class="fix"><span><span class="was">on <s>the</s> my street</span> → <span class="now">on my street</span></span><span class="mute">Перед my, this, Tom's артикль не ставят: место уже занято.</span></div>`,

theory: `
<h2>Главный вопрос: слушатель знает, какая именно?</h2>
<p>Знает → <b>the</b>. Не знает, или ты описываешь «что это за» → <b>a / an</b>. Говоришь «вообще» о многих или о веществе → <b>ничего</b>.</p>
<p>Трудность не в правиле, а в слове «знает». Слушатель знает вещь по одной из пяти причин.</p>
<table class="ex">
<tr><td>1. Уже называли</td><td>Tom has [a] dog and [a] cat. [The] cat is lazy.</td></tr>
<tr><td>2. Одна в этой ситуации</td><td>Anna is in [the] bathroom. (в квартире одна) · Turn off [the] light.</td></tr>
<tr><td>3. Одна на свете</td><td>[the] moon · [the] internet · [the] sky</td></tr>
<tr><td>4. Уточнили: of, который, где</td><td>[the] colour of the sky · [the] man in the black hat</td></tr>
<tr><td>5. first, last, only, same, best</td><td>[the] last bus · [the] same shirt · [the] best day</td></tr>
</table>
<div class="trap">Нет ни одной причины → the нельзя, даже если вещь «важная» или «моя». Моя → my, а не the.</div>

<h2>«Что это за вещь» → a</h2>
<p>После It's, He's, She's, This is и после has часто идёт описание: <b>к какому виду</b> вещь относится. Это a, даже если вещь уже названа.</p>
<table class="ex">
<tr><td>Это что за вещь?</td><td>Look at this. It's [a] map of Rome.</td></tr>
<tr><td>Кто он такой?</td><td>Tom is [an] actor.</td></tr>
<tr><td>Какой у неё…?</td><td>Anna has [a] loud voice.</td></tr>
</table>
<div class="trap">Прилагательное артикль не отменяет: <s>It's old car</s> → It's <b>an</b> old car. Артикль встаёт перед прилагательным, a / an выбираешь по его звуку: <b>an</b> old car, <b>a</b> new car.</div>

<h2>Вообще → ничего</h2>
<table class="ex">
<tr><td>Много вообще</td><td>[—] Cats sleep a lot. · Anna hates [—] spiders.</td></tr>
<tr><td>Вещество, идея</td><td>[—] Milk is cheap here. · [—] Love is strange.</td></tr>
<tr><td>Но конкретные — the</td><td>[The] spiders in my garage are huge.</td></tr>
</table>
<div class="trap">Одна считаемая вещь голой не стоит никогда: <s>I have car</s>. Либо a car, либо the car, либо my car, либо cars.</div>

<h2>Сигнальные слова: подсказки до раздумий</h2>
<p>Часть решений видна по соседним словам. Увидел сигнал — артикль почти выбран.</p>
<table class="ex">
<tr><td>There is / There's …</td><td>новое → [a]: There's [a] cat in the garden.</td></tr>
<tr><td>has / have + описание</td><td>что за → [a]: She has [a] small flat.</td></tr>
<tr><td>It's / He's / She's + описание</td><td>кто такой → [a]: He's [a] nurse.</td></tr>
<tr><td>… of …</td><td>уточнили → [the]: [the] door of the car</td></tr>
<tr><td>first, last, next, only, same, best, -est</td><td>одна такая → [the]: [the] next stop</td></tr>
<tr><td>which / who / that после слова</td><td>уточнили → [the]: [the] girl who sings</td></tr>
<tr><td>my, your, this, Tom's</td><td>артикля нет: my phone</td></tr>
<tr><td>-s в конце, и речь «вообще»</td><td>ничего: [—] Dogs are loyal.</td></tr>
</table>
<div class="trap">Сигнал of работает не всегда: <i>a friend of mine</i>, <i>a cup of tea</i> — тут of не уточняет «какой именно». Проверка: можно спросить «а какой именно?» и ответа нет → a.</div>

<h2>Проверка вслух за 3 секунды</h2>
<div class="rule"><p>Скажи про себя перед словом: <b>«тот самый»</b> — звучит? → the. <b>«один какой-то» / «что за»</b> — звучит? → a. <b>«вообще»</b> — звучит? → ничего.</p>
<p class="mute">«Close тот самый window» — да, окно наше → the. «It's один какой-то old house» — да, описываю → a.</p></div>

<h2>Алгоритм перед каждым существительным</h2>
<div class="rule"><ol class="alg">
<li>Перед словом уже есть my, this, Tom's? → артикль не нужен.</li>
<li>Есть одна из 5 причин? → <b>the</b>.</li>
<li>Одна вещь, считается? → <b>a / an</b>.</li>
<li>Много или вещество, вообще → <b>ничего</b>.</li>
</ol></div>`,

quiz: [
{hint:'Подсказка: ты объясняешь, что это за фильм, или указываешь на известный? Мальчика до этого называли?', q:'Какое предложение верное?', ru:'(про фильм) Это фильм о мальчике и его собаке.', err:'article-a', a:"It's a film about a boy and his dog.", w:{
  "It's a film about a boy and his dog.":'Описываешь, что это за фильм → a. Мальчик впервые → a. Перед his артикля нет.',
  "It's the film about a boy and his dog.":'The = тот самый, известный обоим. Ты описываешь, что за фильм → a.',
  "It's film about a boy and his dog.":'Film один и считается — голым не стоит.',
  "It's a film about the boy and his dog.":'Мальчика ещё не называли → a boy.',
  "It's a film about a boy and the his dog.":'Перед his артикль не ставят.',
  "It's a film about boy and his dog.":'Boy один и считается — нужен a.'}},
{hint:'Подсказка: к первому пропуску слушатель о встрече ещё не слышал. А ко второму?', q:'We have ___ meeting on Monday. ___ meeting is at ten.', ru:'У нас встреча в понедельник. Встреча в десять.', err:'article-the', a:'a / The', w:{
  'a / The':'Впервые → a. Второй раз уже названа (причина 1) → The.',
  'the / The':'В первый раз слушатель ещё не знает о встрече → a.',
  'a / A':'Второй раз встреча уже названа → The.',
  '— / The':'Meeting одна и считается — голой не бывает.',
  'the / A':'Наоборот: сначала a, потом the.',
  'a / —':'Второе meeting голое — нужен the.'}},
{hint:'Подсказка: книги в начале — конкретные или вообще? Что уже стоит перед вторым book?', q:'Какое предложение верное?', ru:'Я люблю книги, но эта книга скучная.', err:'zero-article', a:'I love books, but this book is boring.', w:{
  'I love books, but this book is boring.':'Книги вообще → ничего. Перед this артикля нет.',
  'I love the books, but this book is boring.':'The books = конкретные книги. Ты говоришь о книгах вообще.',
  'I love a books, but this book is boring.':'A = «одна». С books не бывает.',
  'I love books, but the this book is boring.':'Перед this артикль не ставят.',
  'I love books, but this book boring.':'Пропал is: this book is boring.',
  'I love book, but this book is boring.':'Book одна вообще — нельзя. Вообще → books.'}},
{hint:'Подсказка: вы в одной комнате. Сколько окон вы оба сейчас имеете в виду?', q:"Can you close ___ window, please? It's cold.", ru:'Закрой окно, пожалуйста. Холодно.', err:'article-the', a:'the', w:{
  'the':'Открытое окно в комнате одно — оба знаем какое (причина 2).',
  'a':'A = «какое-нибудь окно». Ты просишь закрыть конкретное.',
  '—':'Window одно и считается — голым не стоит.',
  'an':'An — перед гласным звуком. И нужен the.',
  'a the':'Два артикля вместе не ставят.',
  'some':'Some — для многих или вещества: some windows.'}},
{hint:'Подсказка: музыка, которая сейчас играет, или музыка вообще? И можно ли сказать one music?', q:'___ music helps me relax.', ru:'Музыка помогает мне расслабиться.', err:'zero-article', a:'—', w:{
  '—':'Музыка вообще, не конкретная песня → ничего.',
  'The':'The music = конкретная музыка (которая сейчас играет). Тут — вообще.',
  'A':'Music не считается: one music не бывает.',
  'An':'Music не считается, и звук «м» — не гласный.',
  'One':'One music — так не говорят.',
  'Any':'Any music = «любая музыка», обычно в вопросе. Тут просто «музыка».'}},
{hint:'Подсказка: слушатель знает эту фирму? Произнеси IT вслух: первый звук гласный или нет?', q:'My brother works for ___ IT company in Berlin.', ru:'Мой брат работает в IT-компании в Берлине.', err:'article-a', a:'an', w:{
  'an':'Одна из многих фирм. IT звучит «ай-ти» → an.',
  'a':'Решает звук, а не буква: «ай-ти» → an.',
  'the':'Слушатель не знает эту фирму. Одна из многих → an.',
  '—':'Company одна и считается — голой не стоит.',
  'a an':'Два артикля вместе не ставят.',
  'one':'One = «одна, а не две». Тут просто «какая-то фирма».'}},
{hint:'Подсказка: ты описываешь, что это за город. Отменяет ли very артикль?', q:'Какое предложение без ошибки?', ru:'Москва — очень большой город.', err:'article-a', a:'Moscow is a very big city.', w:{
  'Moscow is a very big city.':'Что за город? → a. Very артикль не отменяет.',
  'Moscow is very big city.':'Прилагательное не отменяет a: a very big city.',
  'Moscow is the very big city.':'Ты описываешь, что это за город → a.',
  'The Moscow is a very big city.':'Перед названием города артикль не ставят.',
  'Moscow a very big city.':'Пропал is.',
  'Moscow is an very big city.':'Звук «в» не гласный → a very.'}},
{hint:'Подсказка: сразу после пропуска — name of… Какая это из 5 причин?', q:"What's ___ name of this street?", ru:'Как называется эта улица?', err:'article-the', a:'the', w:{
  'the':'Name of this street — уточнили через of (причина 4). Название одно.',
  'a':'У улицы одно название, и оно уточнено → the.',
  '—':'Name одно и считается — голым не стоит.',
  'an':'Звук «н» не гласный. И нужен the.',
  'this':'This name of this street — так не говорят. Of this street → the name.',
  'its':'Its name = «её название». Но of this street уже говорит чьё — its лишнее.'}},
{hint:'Подсказка: посмотри, какое слово уже стоит перед best friend.', q:'Какое предложение верное?', ru:'Это мой лучший друг.', err:'det-double', a:'This is my best friend.', w:{
  'This is my best friend.':'Перед my артикль не нужен — место занято.',
  'This is the my best friend.':'The и my вместе не ставят.',
  'This is a my best friend.':'A и my вместе не ставят.',
  'This is my the best friend.':'Артикль после my — так не бывает.',
  'This is best friend.':'Friend один — нужен my или the.',
  'This is the best my friend.':'Порядок: my best friend.'}},
{hint:'Подсказка: кто она такая — это описание. Профессия считается штуками?', q:'Какое предложение верное?', ru:'Она врач, а её муж учитель.', err:'article-a', a:'She is a doctor, and her husband is a teacher.', w:{
  'She is a doctor, and her husband is a teacher.':'Кто она такая → a doctor. Кто он → a teacher.',
  'She is doctor, and her husband is teacher.':'Профессия: одна и считается → a.',
  'She is the doctor, and her husband is the teacher.':'The doctor = тот самый врач, о котором говорили.',
  'She is an doctor, and her husband is a teacher.':'Звук «д» → a.',
  'She is a doctor, and her husband a teacher.':'У husband пропал is.',
  'She is a doctor, and the her husband is a teacher.':'The и her вместе не ставят.'}},
{hint:'Подсказка: посмотри, что идёт сразу после end. Сколько концов у фильма?', q:"I don't like ___ end of this film. It's too sad.", ru:'Мне не нравится конец этого фильма. Он слишком грустный.', err:'article-the', a:'the', w:{
  'the':'End of this film — уточнили через of. Конец один.',
  'a':'У фильма один конец, и он уточнён → the.',
  '—':'End один и считается — голым не стоит.',
  'my the':'My и the вместе не ставят.',
  'one':'One end — будто концов несколько.',
  'those':'Those — много. End один.'}},
{hint:'Подсказка: сколько солнц на нашем небе? И после is ли стоит существительное?', q:'Какое предложение верное?', ru:'Солнце сегодня очень яркое.', err:'article-the', a:'The sun is very bright today.', w:{
  'The sun is very bright today.':'Солнце одно на свете (причина 3) → the.',
  'Sun is very bright today.':'Sun одно и считается — голым не стоит.',
  'A sun is very bright today.':'A = «какое-то солнце». Оно у нас одно → the.',
  'The sun very bright today.':'Пропал is.',
  'The sun is very bright the today.':'Перед today артикль не ставят.',
  'The sun is a very bright today.':'После is нет существительного — a не нужен.'}},
{hint:'Подсказка: мясо можно посчитать штуками? Речь о куске на тарелке или о мясе вообще?', q:"She doesn't eat ___ meat.", ru:'Она не ест мясо.', err:'zero-article', a:'—', w:{
  '—':'Мясо вообще, вещество → ничего.',
  'a':'Meat не считается: one meat не бывает.',
  'the':'The meat = конкретное мясо (на этой тарелке). Тут вообще.',
  'an':'Meat не считается, и звук «м» — не гласный.',
  'one':'One meat — так не говорят.',
  'many':'Many — для того, что считается: many eggs.'}},
{hint:'Подсказка: какое слово стоит между пропуском и café? Это одна из 5 причин.', q:'This is ___ only café on my street.', ru:'Это единственное кафе на моей улице.', err:'article-the', a:'the', w:{
  'the':'Only = единственное → the (причина 5).',
  'a':'A = одно из многих. Only — оно одно → the.',
  'an':'An — одно из многих. Only → the.',
  '—':'Café одно и считается — голым не стоит.',
  'one':'One only — так не говорят.',
  'a only':'Only требует the: the only.'}}
],

translate: [
{ru:'Это очень старый дом.', a:["It's a very old house.", 'It is a very old house.', 'This is a very old house.', "It's a really old house.", 'This is a really old house.'], note:'Что за дом → a. Very не отменяет a: a very old house.'},
{ru:'Где ключи? — На столе.', a:['Where are the keys? — On the table.', 'Where are the keys? On the table.', "Where are the keys? — They're on the table.", "Where are the keys? They're on the table.", 'Where are the keys? — They are on the table.', 'Where are the keys? They are on the table.'], note:'Ключи наши, оба знаем какие → the keys. Стол в комнате один → the table.'},
{ru:'Я люблю кофе, но этот кофе слишком сладкий.', a:['I love coffee, but this coffee is too sweet.', 'I like coffee, but this coffee is too sweet.', 'I love coffee but this coffee is too sweet.', 'I like coffee but this coffee is too sweet.', "I love coffee, but this coffee's too sweet."], note:'Кофе вообще → ничего. Этот → this, без артикля. Слишком → too.'},
{ru:'Мой друг — инженер. Он работает на большом заводе.', a:['My friend is an engineer. He works at a big factory.', 'My friend is an engineer. He works in a big factory.', 'My friend is an engineer. He works for a big factory.', 'My friend is an engineer, he works at a big factory.', 'My friend is an engineer, he works in a big factory.', "My friend's an engineer. He works at a big factory."], note:'Кто он → an engineer (звук «э»). Завод один из многих → a big factory. Завод = factory, не fabric.'},
{ru:'Конец книги очень грустный.', a:['The end of the book is very sad.', 'The ending of the book is very sad.', "The book's ending is very sad.", 'The end of the book is really sad.', 'The ending of the book is really sad.'], note:'End of the book — уточнили через of → the. Книга известная, о ней говорим → the book.'},
{ru:'У этого фильма хорошая концовка.', a:['This film has a good ending.', 'This movie has a good ending.', 'The film has a good ending.', 'The movie has a good ending.'], note:'Has + описание → a good ending. Не the.'},
{ru:'Это единственный магазин в нашей деревне.', a:['This is the only shop in our village.', "It's the only shop in our village.", 'It is the only shop in our village.', 'This is the only store in our village.', "It's the only store in our village."], note:'Only → the. Перед our артикля нет.'},
{ru:'Дети любят мультики.', a:['Children love cartoons.', 'Kids love cartoons.', 'Children like cartoons.', 'Kids like cartoons.'], note:'Дети вообще и мультики вообще → без артикля.'}
],

phrases: [
{en:"I'm back.", ru:'Я вернулся.', note:'back = обратно; I\'m back = «я снова здесь»', tag:'люди'},
{en:"It's a long story.", ru:'Это долгая история.', note:'что за история → a; так отвечают, когда не хотят объяснять', tag:'мысль', ctx:'тебя спросили, почему пропал; «это» = вся ситуация → it'},
{en:"What's the point?", ru:'Какой в этом смысл?', note:'point = смысл; the — смысл этой ситуации, он один', tag:'мысль'}
],

vocab: [
{en:'miss', pos:'v', tag:'чувства', ru:'скучать (по кому-то)', src:'письмо дня', ex:'I miss my old school friends.'},
{en:'trust', pos:'v', tag:'чувства', ru:'доверять', src:'письмо дня', ex:'I trust my sister.'},
{en:'annoy', pos:'v', tag:'чувства', ru:'раздражать', src:'тема дня', ex:'Loud music annoys me.'},
{en:'invite', pos:'v', tag:'действия', ru:'приглашать', src:'тема дня', ex:'We invite our friends to dinner.'},
{en:'neighbour', pos:'n', tag:'люди', ru:'сосед, соседка', src:'письмо дня', ex:'Our neighbour feeds the cat when we travel.'},
{en:'lie', pos:'n/v', tag:'мысль', ru:'ложь; лгать', src:'письмо дня', ex:'A small lie is still a lie.'},
{en:'kindness', pos:'n', tag:'мысль', ru:'доброта', src:'письмо дня', ex:'Thank you for your kindness.'},
{en:'soup', pos:'n', tag:'дом и город', ru:'суп', src:'письмо дня', ex:'My mom makes soup on cold days.'},
{en:'umbrella', pos:'n', tag:'дом и город', ru:'зонт', src:'письмо дня', ex:"Take an umbrella, it's raining."},
{en:'lady', pos:'n', tag:'люди', ru:'дама, женщина', src:'письмо дня', ex:'An old lady lives next door.'},
{en:'strange', pos:'adj', tag:'мысль', ru:'странный', src:'письмо дня', ex:'He has a strange name.'},
{en:'village', pos:'n', tag:'дом и город', ru:'деревня', src:'тема дня', ex:'My grandma lives in a small village.'}
],

letter: {
from: 'Mr. X',
text: `Hi, my young bro!

No letter from you for some days. That's OK. "Big old bro" — I like it. Plato is not impressed. He sits by the door and looks at it. He is a cat, so he never says he misses you. But I know he does.

You asked me a good question, and my answer is in an old letter. So here it is again. My first book was a gift, Treasure Island. But the first book I chose myself as an adult? I was eighteen. I found an old copy of The Old Man and the Sea in a small shop, for one dollar. It's a short book about an old fisherman and a very big fish. The fisherman is alone in the sea, but he doesn't stop. Maybe that's why I like your King Fish already.

You wrote that you are burned out. Burned out is not the end. A tired man who keeps going is very strong. One page a day is enough, remember?

Now I have a small story for you. I have a neighbour, an old lady with a big red umbrella. The lady brings me soup every Monday. It's a strange soup, green and very salty. I don't like the soup. But I like the lady, so I eat it. Every week she asks me: "Do you like it?" And every week I say: "Yes! It's the best soup in the city!"

Is it a lie or a kindness? You like philosophy. Tell me.

My old questions still wait for you:

What is The King Fish about? Is it a sad book?
What do you like doing on a quiet evening?

And a new one: is a small lie to a kind person OK?

Take care,
X`,
gloss: [['No letter from you for some days','От тебя несколько дней нет письма'],['is not impressed','не впечатлён'],['my answer is in an old letter','мой ответ — в старом письме'],['a gift','подарок'],['the first book I chose myself as an adult','первая книга, которую я выбрал сам, уже взрослым'],['an old copy','старый экземпляр'],['fisherman','рыбак'],['alone in the sea','один в море'],['Burned out is not the end','Выгореть — это не конец'],['who keeps going','который продолжает идти'],['by the door','у двери'],['he never says he misses you','он никогда не скажет, что скучает'],['But I know he does','Но я знаю, что скучает'],['an old lady with a big red umbrella','пожилая дама с большим красным зонтом'],['The lady brings me soup','Эта дама приносит мне суп'],['a strange soup, green and very salty','странный суп, зелёный и очень солёный'],["It's the best soup in the city",'Это лучший суп в городе'],['a lie or a kindness','ложь или доброта'],['still wait for you','всё ещё ждут тебя'],['a small lie to a kind person','маленькая ложь доброму человеку']]
},

write: {
task: 'Полноценное письмо Mr. X, 80–120 слов, 5 частей. 1) Приветствие и почему ты пропал на несколько дней: как ты сейчас. Пара слов о его «Старике и море»: знаешь эту книгу? (I know this book… / I don\'t know this book, but…) 2) Его история про соседку и суп: ложь это или доброта, и почему. Пример из своей жизни, если есть. 3) О чём «Царь-рыба»: 2–3 предложения, кто главный герой (a… / the main character is…). 4) Что ты любишь делать тихим вечером (like + -ing). 5) Один-два вопроса ему, со знаком вопроса, и подпись. Перед отправкой пройди по каждому существительному: что перед ним — a, the, my или ничего, и почему. Голого существительного в единственном числе быть не должно.',
words: ["I'm back.", "It's a long story.", 'The King Fish is a book about…', 'The main character is a…', 'I think it is a kindness / a lie, because…', 'On a quiet evening I like …ing', "What's the point of…?"]
},

speak: {
task: '1 минута через Win+H: «A book I like». Любая книга. Что это за книга, о ком она, какой главный герой, какой конец. Минимум три раза a и три раза the.',
plan: ["Начни: It's a book about…", 'Герой: The main character is a… (кто он такой → a).', 'Где: The story happens in a small town / in the city of…', 'Конец: The end of the book is… (of → the).', "Итог: For me, it's the best book about…"]
},

think: `
<div class="rule"><b>Правило дня:</b> перед существительным спроси: слушатель знает, какая именно? Есть причина (называли, одна здесь, одна на свете, of, only / best) → <b>the</b>. Описываешь «что это за» → <b>a</b>. Вообще → ничего.</div>
<p class="mute">Сегодня в сериале заметь одно the и найди его причину. А про себя скажи: <i>The best part of the day is the evening.</i></p>`
};
