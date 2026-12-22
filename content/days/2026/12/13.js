/* 13 декабря 2026, воскресенье: обзор недели + долги субботы. Источник: отчёт за 12.12 (36 из 120 мин, перевод 2/8 с учётом засчитанного
   This book is good…, разминка 0/3, тест дня 12/14, тесты темы 100/100/100, повторение 75%, тренажёр 157 ответов).
   Не сделано 12.12: письмо Mr. X, диктовка, видео-экстенсив, чтение → сюда; письмо Mr. X 12.12 повторено целиком (просьба ученика).
   Ошибки: but are too simple (нет it), doesen't ×2 + «мой вариант верный», There are keys (the keys are), too old (= very), For me is hard speak,
   on shelves (the), I looking, Our the cat likes sleep, This game have, тест: globaly, I don't know it's true (if).
   Опечатки: intresting, schelf, veryold, Munchen. Новая ошибка: too вместо very. Экзамен недели = тест дня, 16 новых вопросов. */
export default {
type: 'review',
id: '2026-12-13', date: '2026-12-13',
related: ['plurals/exam', 'articles-1/exam', 'present-simple/s'],
title: 'Обзор недели: экзамен и долги субботы',
focus: 'экзамен недели (16 новых вопросов) · экзамены тем · письмо Mr. X субботы · видео и чтение из субботы · too / very · It\'s hard for me to…',

fix: {ru:'Мне сложно говорить быстро.', bad:'For me is hard speak fast', a:["It's hard for me to speak fast.", "It is hard for me to speak fast.", "It's hard for me to speak quickly.", "It is hard for me to speak quickly.", "Speaking fast is hard for me.", "Speaking quickly is hard for me.", "It's difficult for me to speak fast.", "It's difficult for me to speak quickly."], note:'Готовая рамка: It\'s hard for me to + глагол. По-английски нужно подлежащее it в начале. После for me глагол идёт с to.', from:'повтора своих ошибок, 12 декабря'},

plan: {theme:'Обзор недели + долги субботы', note:'Сегодня два дня в одном: воскресный обзор и то, что не сделано в субботу. Порядок важен: экзамен и письмо первыми, видео и чтение в конце.', blocks:[
  {min:10, t:'Повторение фраз', d:'Норма карточек. Потом трудные: That sounds great!, What\'s that called in English? — каждую вслух 5 раз.', g:'srs', href:'#/review'},
  {min:10, t:'Слова', d:'Норма тренажёра. Потом «гонять не угаданные», пока список не опустеет: вчера их было 19.', href:'#/vocab'},
  {min:30, t:'Экзамен недели', d:'Тест дня (16 новых вопросов) → экзамен темы → перевод модуля.', g:'grammar', href:'#/day/qz'},
  {min:20, t:'Mr. X: письмо субботы + говорение', d:'Долг с субботы. Письмо то же, ответ и 1 минута голосом.', g:'writing', href:'#/day/let'},
  {min:15, t:'Переписать 2 своих текста', d:'Письма 10 и 11 декабря заново с нуля, не подглядывая.', g:'writing'},
  {min:10, t:'Самоанализ недели', d:'Вопросы ретро на странице недели.', g:'retro', href:'#/method/retro'},
  {min:25, t:'Видео: экстенсив', d:'Долг с субботы: Infinity Train, серия 3 с 4:05 и серия 4.', g:'video'},
  {min:15, t:'Чтение для удовольствия', d:'Долг с субботы: The Phantom of the Opera.', g:'reading', href:'#/method/books'},
]},

tasks: [
{block:'Экзамен недели', min:30, d:`Три части, по порядку.<br>
1) <b>Тест дня ниже</b>: 16 новых вопросов по ошибкам недели. Это и есть экзамен недели, он новый, таких вопросов ещё не было.<br>
2) <a href="#/g/plurals/exam"><b>Экзамен «Множественное число»</b></a>: тема этой недели, 25 случайных вопросов. Меньше 85%? Тогда <a href="#/g/plurals/drill">тренажёр темы</a>, пока не закрепишь вопросы с ошибкой. Остались силы: <a href="#/g/articles-1/exam">экзамен «Articles I»</a>, the у тебя активна шестой отчёт подряд.<br>
3) <b>Разминка и перевод ниже</b>: письменная часть экзамена. Перед каждой «Проверить» читай концы слов справа налево.`},
{block:'Переписать 2 своих текста', min:15, d:`С нуля, не открывая разборы 11 и 12 декабря. По 4–5 предложений.<br>
<b>Текст 1 (письмо 10 декабря):</b> читаешь ли ты русскую классику, каких писателей; кто решает, какие идеи остаются в голове; что ты читаешь сейчас и о чём книга.<br>
<b>Текст 2 (письмо 11 декабря):</b> английский каждый день — твой выбор или нити; одна уловка из спора или интернета; о чём для тебя «Бойцовский клуб»; кто главный герой «Вечного мужа».<br>
Потом открой разборы и найди у себя 3 ошибки, которые повторились.`, field:'Текст 1:\n\nТекст 2:\n\nОшибки, которые повторились (3):', rows:12},
{block:'Видео: экстенсив', min:25, d:`Долг с субботы. Infinity Train, <b>серия 3 с 4:05 до конца и серия 4</b>. С английскими субтитрами, <b>без пауз</b>. Не понял фразу: смотри дальше, сюжет подскажет.<br><br>
После каждой серии 2–3 предложения вслух, потом запиши их в поле. Опоры:<br>
<i>In this episode Tulip… · There is a… · The ending is… · I like the part where…</i><br><br>
Слова не выписывай. Это экстенсив: цель — много понятного английского подряд.`, field:'Серия 3 (с 4:05), 2–3 предложения:\n\nСерия 4, 2–3 предложения:\n\nСколько понял примерно, %:', rows:8},
{block:'Чтение для удовольствия', min:15, d:`Долг с субботы. The Phantom of the Opera, <b>с того места, где остановился</b>. 15 минут подряд, ничего не выписывай. Незнакомое слово пропускай, если понятно, что происходит.<br><br>
В конце два предложения: что случилось в прочитанном куске. Начни с <i>In this part…</i>`, field:'Где начал и где закончил (глава, страница):\n\nIn this part…', rows:5}
],

warmup: [
{ru:'Где твой телефон? — Он на столе.', a:["Where's your phone? — It's on the table.", "Where is your phone? — It is on the table.", "Where is your phone? — It's on the table.", "Where's your phone? It's on the table.", "Where is your phone? It's on the table.", "Where is your phone? It is on the table."], topic:'to-be/which', note:'Телефон уже назван → it\'s. Стол — поверхность → on. Конкретный стол → the.'},
{ru:'Одна из моих сестёр живёт в Вене.', a:['One of my sisters lives in Vienna.'], topic:'present-simple/s', note:'Два -s: сестёр много → sisters, живёт одна → lives. Перечитай концы слов.'},
{ru:'Твои очки на полке у окна.', a:['Your glasses are on the shelf by the window.', 'Your glasses are on the shelf near the window.', 'Your glasses are on the shelf next to the window.'], topic:'to-be/which', note:'Glasses всегда во множественном → are. Полка конкретная, у окна → the shelf.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 12 декабря.</b> 36 минут из 120. Сделано только основное: модуль, повторение, слова. Тест дня 12 из 14, тесты темы все по 100%, повторение 75%: лучший процент за две недели. Перевод 2 из 8 с первой попытки, разминка 0 из 3. Письмо Mr. X, диктовка, видео и чтение не сделаны: всё это перенесено сюда.</p>
<p><b>Письмо тебе.</b> Хорошее вчера тоже было. В тренажёре 157 ответов, и в «пишу» 14 из 16. Повторение 75%: фразы начали держаться. Ты сам спросил про This book is good, и ты был прав: вариант верный, его просто не было в ответах. Теперь честно. Суббота должна была быть днём погружения, а погружения не было вовсе. И три раза ты нажал «мой вариант верный» на словах с ошибкой: doesen't, intresting, Munchen. Эта кнопка — для другого порядка слов или другого слова, не для своего написания. Неверное слово она не исправит, она только прячет ошибку от тебя самого. Задача на сегодня: экзамен недели не ниже 14 из 16 и письмо Mr. X отправлено. Видео и чтение после них, сколько успеешь.</p></div>

<h2>Главное: два новых слова в старых ошибках</h2>
<div class="fix"><span><span class="was">These cups are <s>too</s> old</span> → <span class="now">These cups are <b>very</b> old.</span></span><span class="mute"><b>Новая ошибка.</b> Too = <b>слишком</b>, больше, чем нужно или можно: <i>too old to use</i> = «слишком старые, пользоваться нельзя». Very = <b>очень</b>, просто сильнее обычного. В задании «очень старые» → very. Проверка: можно сказать «слишком»? Нет → very. Таблица в «Грамматике дня».</span></div>
<div class="fix"><span><span class="was">My father <s>doesen't</s> drink coffee in the evening</span> → <span class="now">My father <b>doesn't</b> drink coffee in the evening.</span></span><span class="mute">Это не опечатка: в отчёте doesen't два раза, и оба с «мой вариант верный». Значит, ты так его и запомнил. Doesn't = does + not. Буквы o нет, на её месте апостроф: does → doesn't. Без лишней e. Остальное предложение верное: father → doesn't, in the evening.</span></div>

<h2>Разбор: ошибка дня, разминка, повтор</h2>
<div class="fix"><span><span class="was">There are a lot of meanings but <i class="miss">∧</i><s>are</s> too simple</span> → <span class="now">There are a lot of meanings <b>in it</b>, but <b>it's</b> too simple.</span></span><span class="mute">Начало верное: there are a lot of meanings. Но вторая половина без подлежащего: <b>что</b> слишком простое? Фильм → it's. Are здесь не к чему отнести. Финальный ответ ты исправил сам, и он верный.</span></div>
<div class="fix"><span><span class="was"><s>There are</s> keys in my <s>case</s></span> → <span class="now"><b>The</b> keys <b>are</b> in my <b>bag</b>.</span></span><span class="mute">1) There are = «там есть какие-то ключи», это новость. «Ключи у меня в сумке» отвечает, где лежат известные ключи: the keys are in… 2) Case = чехол, футляр: a phone case. Сумка = bag.</span></div>
<div class="fix"><span><span class="was">Mr. X doesn't like <s>spaces</s></span> → <span class="now">Mr. X doesn't like <b>noisy places</b>.</span></span><span class="mute">Spaces = пространства, свободное место. Места = places. И «шумные» пропало: шумный = noisy. Doesn't здесь пишешь верно, а в разминке doesen't. Посмотри разницу ещё раз.</span></div>
<div class="fix"><span><span class="was"><s>For me is</s> hard <i class="miss">∧</i>speak fast</span> → <span class="now"><b>It's</b> hard for me <b>to</b> speak fast.</span></span><span class="mute">Русский порядок «мне трудно» по-английски не работает: нет подлежащего. Рамка: <b>It's hard for me to</b> + глагол. To обязательно: два глагола подряд (is hard speak) не ставят. Это ошибка дня сегодня.</span></div>

<h2>Разбор: перевод</h2>
<div class="fix"><span>✓ <b>This book is good, but the ending is sad.</b></span><span class="mute">Твой первый ответ верный. Его не было в списке, это моя ошибка, теперь он засчитывается. Разница: It's a good book = «это хорошая книга» (что это за вещь). This book is good = «эта книга хорошая» (оценка).</span></div>
<div class="fix"><span><span class="was">My books are on <i class="miss">∧</i>shelves near the window</span> → <span class="now">My books are on <b>the</b> shelves near the window.</span></span><span class="mute">Полки конкретные, у окна. Слушатель понимает, какие → the. Shelves верно: f → ves.</span></div>
<div class="fix"><span><span class="was">This is an <s>intresting</s> idea</span> → <span class="now">This is an <b>interesting</b> idea.</span></span><span class="mute">Опечатка, правило знаешь: an перед гласным верно, this is для «это» верно. Но «мой вариант верный» на неверном написании — минус 10. Interesting: in-ter-est-ing, четыре слога.</span></div>
<div class="fix"><span><span class="was">One of my sisters works in <s>Munchen</s></span> → <span class="now">One of my sisters works in <b>Munich</b>.</span></span><span class="mute">Оба -s на месте, это главное. Но у города английское имя: Munich («мьюник»). München — немецкое, а Munchen без ü неверно и по-немецки. Так же: Köln → Cologne, Wien → Vienna.</span></div>
<div class="fix"><span><span class="was">I <i class="miss">∧</i>looking for my phone</span> → <span class="now">I<b>'m</b> looking for my phone.</span></span><span class="mute">-ing без am не работает. Looking — не глагол сам по себе, глагол здесь am.</span></div>
<div class="fix"><span><span class="was">Our <s>the</s> cat likes <s>sleep</s> on the <s>schelf</s></span> → <span class="now">Our cat likes <b>sleeping</b> on the <b>shelf</b>.</span></span><span class="mute">Три ошибки. 1) Our и the вместе нельзя: один указатель. Эта ошибка была побеждена, теперь вернулась. 2) После likes второй глагол не голый: likes sleeping или likes to sleep. 3) Shelf без c: schelf — опечатка.</span></div>
<div class="fix"><span><span class="was">This game <s>have</s> a <s>good</s> plot</span> → <span class="now">This game <b>has</b> a <b>very interesting</b> plot.</span></span><span class="mute">Game = it → has. Это -s у he / she / it, шестой отчёт подряд. И переводи то, что написано: «очень интересный», а не good.</span></div>

<h2>Разбор: тест дня</h2>
<div class="fix"><span><span class="was">He thinks <s>globaly</s>.</span> → <span class="now">He thinks global<b>ly</b>.</span></span><span class="mute">Наречие ты выбрал верно, ошибка в написании. Global + ly = globally, два l. Так же: real → really, usual → usually.</span></div>
<div class="fix"><span><span class="was">I don't know <i class="miss">∧</i>it's true.</span> → <span class="now">I don't know <b>if</b> it's true.</span></span><span class="mute">Второй день подряд. «Не знаю, … ли» = I don't know <b>if</b>. Без if получается «не знаю: это правда» — бессмыслица. В экзамене сегодня будет ещё раз.</span></div>

<h2>Перенесено с субботы</h2>
<p class="mute">Письмо Mr. X (то же самое, ниже целиком), ответ ему и 1 минута голосом, видео-экстенсив, чтение. Всё это в плане дня. Mr. X по воскресеньям отдыхает, на твой ответ он напишет в понедельник.</p>

<h2>Неделя 7–13 декабря</h2>
<p class="mute">Перевод с первой попытки: 15 из 40, 38% (цель 70%) — не взята. Полный план: 2 дня из 6 (8 и 11 декабря), цель 5 — не взята. «Это»: this / that и these are вместо there are побеждены — цель взята. Полный отчёт словами и цели на следующую неделю напишу после твоего самоанализа.</p>`,

theory: `
<h2>Шпаргалка недели</h2>
<p class="mute">Новой грамматики почти нет. Это всё, где ты ошибался за неделю, в одном месте. Перед экзаменом прочитай один раз.</p>
<table class="ex">
<tr><td>It's + a: что это за вещь</td><td>It's [a] story about a boy. She's [a] teacher.</td></tr>
<tr><td>The: слушатель знает, какая</td><td>[the] door is open · on [the] table in the kitchen</td></tr>
<tr><td>Известная вещь где-то → The … is / are, а не there is</td><td>[The] money is in the box. ≠ There is money in the box (новость).</td></tr>
<tr><td>Один указатель перед словом</td><td>my house · the house · [—] my the house</td></tr>
<tr><td>he / she / it → -s, have → has</td><td>The film [has] a happy ending. My aunt need[s] help.</td></tr>
<tr><td>like / love / enjoy + второй глагол</td><td>likes [to read] / likes [reading]; enjoy только [reading]</td></tr>
<tr><td>«Сейчас» → am / is / are + -ing</td><td>She[’s] waiting for a bus.</td></tr>
<tr><td>«…ли» после I don't know</td><td>I don't know [if] he likes jazz.</td></tr>
<tr><td>-f → -ves</td><td>wolf → wol[ves], half → hal[ves]</td></tr>
</table>

<h2>Новое: too или very</h2>
<table class="ex">
<tr><td><b>very</b> = очень</td><td>The street is very quiet. — тихая, и это просто факт</td></tr>
<tr><td><b>too</b> = слишком (больше, чем можно)</td><td>The music is too loud. I can't sleep. — громче нормы, мешает</td></tr>
<tr><td><b>too</b> в конце = тоже</td><td>I like jazz too.</td></tr>
</table>
<div class="trap">Проверка: в русском можно сказать «слишком» и дальше идёт проблема (не могу, не влезает, не успеваю)? Тогда too. Нельзя → very.<br>
<s>The film is too good, I love it</s> → The film is <b>very</b> good. «Слишком хороший» тут не проблема.</div>

<h2>Рамка: мне трудно …</h2>
<table class="ex">
<tr><td>It's hard for me to + глагол</td><td>It's hard for me to wake up at seven.</td></tr>
<tr><td>It's easy for him to + глагол</td><td>It's easy for him to make friends.</td></tr>
<tr><td>Или действие в начале → -ing</td><td>Waking up at seven is hard for me.</td></tr>
</table>
<div class="trap"><s>For me is hard wake up</s>: нет подлежащего и нет to. Подлежащее — it, глагол — is, и после for me → to.</div>

<h2>Написание, которое путается</h2>
<table class="ex">
<tr><td>doesn't = does + not</td><td>не doesen't, не does'nt</td></tr>
<tr><td>interesting</td><td>in-ter-est-ing, не intresting</td></tr>
<tr><td>-ly после l</td><td>global → globally, real → really</td></tr>
<tr><td>Города по-английски</td><td>Munich, Vienna, Cologne, Moscow</td></tr>
</table>`,

quiz: [
{q:'These boxes are ___ heavy, but I can carry them.', ru:'Эти коробки очень тяжёлые, но я могу их нести.', err:'too-very', a:'very', w:{
  'very':'Очень = very. Тяжёлые, но нести можно: это не «слишком».',
  'too':'Too = слишком, больше, чем можно. «Слишком тяжёлые, но могу нести» — противоречие.',
  'too much':'Too much ставят перед существительным: too much coffee. Перед прилагательным — too.',
  'much':'Much не ставят перед прилагательным: much heavy неверно.',
  'a very':'A ставят только перед существительным: a very heavy box. Здесь box нет.',
  'more':'More = больше. Для коротких прилагательных сравнение через -er: heavier.'}},
{q:"This soup is ___ hot. I can't eat it.", ru:'Этот суп слишком горячий. Я не могу его есть.', err:'too-very', a:'too', w:{
  'too':'Слишком горячий, и поэтому есть нельзя → too.',
  'very':'Very = очень. Но «не могу есть» показывает проблему: горячий больше нормы → too.',
  'to':'To звучит так же, но это частица (to eat) или предлог (to Berlin). Слишком = too, две o.',
  'too much':'Too much — перед существительным: too much salt.',
  'a lot':'A lot не ставят перед прилагательным: a lot hot неверно.',
  'very much':'Very much ставят после глагола: I like it very much.'}},
{q:'Какое предложение верное?', ru:'Ключи у него в рюкзаке.', err:'article-the', a:'The keys are in his backpack.', w:{
  'The keys are in his backpack.':'Ключи конкретные, известные → the. Ключей много → are.',
  'There are keys in his backpack.':'There are = «в рюкзаке есть какие-то ключи», новость. А тут сказано, где лежат известные ключи.',
  'Keys are in his backpack.':'Без the это ключи вообще. Конкретные → the keys.',
  'The keys is in his backpack.':'Ключей много → are.',
  'The keys in his backpack.':'Нет глагола: «у него в рюкзаке» = are in his backpack.',
  'The keys are in his case.':'Case = чехол, футляр. Рюкзак = backpack.',
  'His the keys are in his backpack.':'His и the вместе не ставят: один указатель.'}},
{q:'___ hard for me to get up early.', ru:'Мне трудно рано вставать.', err:'no-subject', a:"It's", w:{
  "It's":'Рамка It\'s hard for me to… Подлежащее it, глагол is.',
  'Is':'Без it у предложения нет подлежащего.',
  'For me is':'Русский порядок. По-английски сначала it: It\'s hard for me…',
  "I'm":'I\'m hard = «я трудный». Трудно не тебе как человеку, а действие.',
  'This':'This hard — нет глагола is.',
  'It':'It hard — нет глагола is.'}},
{q:"It's hard for me ___ English every day.", ru:'Мне трудно говорить по-английски каждый день.', err:'verb-verb', a:'to speak', w:{
  'to speak':'После hard for me → to + глагол.',
  'speak':'Голый глагол после hard for me не ставят: нужен to.',
  'speaks':'-s ставят у главного глагола после he / she. Главный глагол тут is.',
  'speaking':'-ing ставят в начале: Speaking English is hard. После It\'s hard for me → to speak.',
  'to speaking':'После to глагол без -ing.',
  'for speak':'For перед глаголом не ставят.'}},
{q:'Какое предложение верное?', ru:'Мой кот любит лежать на диване.', err:'verb-verb', a:'My cat likes lying on the sofa.', w:{
  'My cat likes lying on the sofa.':'Likes — глагол времени (cat = it → -s). Второй глагол → lying.',
  'My cat likes lie on the sofa.':'Второй глагол голым не бывает: likes lying или likes to lie.',
  'My cat like lying on the sofa.':'Cat = it → likes.',
  'My cat is likes lying on the sofa.':'Is + likes — два глагола.',
  'My cat likes to lying on the sofa.':'После to глагол без -ing: to lie.',
  'My the cat likes lying on the sofa.':'My и the вместе не ставят.',
  'My cat likes lying in the sofa.':'Диван — поверхность, на нём → on.'}},
{q:"I don't know ___ he reads books.", ru:'Не знаю, читает ли он книги.', err:'question-form', a:'if', w:{
  'if':'«…ли» после I don\'t know = if.',
  '—':'Без if: «не знаю: он читает книги». Вопрос пропал.',
  'does':'Does внутри такого предложения не ставят: I don\'t know if he reads.',
  'is':'Is + reads — два глагола.',
  'that':'That = «что»: I know that he reads = «знаю, что читает». «Читает ли» → if.',
  'what':'What = что, какой. «Читает ли» — ответ да или нет → if.'}},
{q:'Какое предложение верное?', ru:'Мой брат не пьёт чай.', err:'typos', a:"My brother doesn't drink tea.", w:{
  "My brother doesn't drink tea.":'Brother = he → doesn\'t. После doesn\'t глагол без -s.',
  "My brother doesen't drink tea.":'Лишняя e: doesn\'t = does + not.',
  "My brother don't drink tea.":'He → doesn\'t, не don\'t.',
  "My brother doesn't drinks tea.":'После doesn\'t -s уже не нужно: оно в does.',
  "My brother isn't drink tea.":'Isn\'t + глагол не бывает. С обычным глаголом → doesn\'t.',
  "My brother doesnt drink tea.":'Без апострофа неверно: doesn\'t.',
  "My brother does'nt drink tea.":'Апостроф стоит на месте o: doesn\'t.'}},
{q:'One of my friends ___ in Munich.', ru:'Один из моих друзей живёт в Мюнхене.', err:'ps-s', a:'lives', w:{
  'lives':'Живёт один (one) → lives.',
  'live':'One of… = один человек → -s.',
  'is lives':'Is + lives — два глагола.',
  'are living':'Are — для многих. И это обычная жизнь, не «сейчас».',
  'living':'-ing без is — нет глагола.',
  'is live':'Is + глагол — лишний is.'}},
{q:'This game ___ a great plot.', ru:'У этой игры отличный сюжет.', err:'ps-s', a:'has', w:{
  'has':'Game = it → has (have + -s).',
  'have':'Have — для I / you / we / they. It → has.',
  'is have':'Is + have — два глагола.',
  'haves':'Такой формы нет: have → has.',
  'there is':'This game there is — два подлежащих.',
  'is':'This game is a great plot = «игра и есть сюжет». «У игры есть» → has.'}},
{q:'Какое предложение верное?', ru:'Я сейчас ищу свои ключи.', err:'be-missing', a:"I'm looking for my keys now.", w:{
  "I'm looking for my keys now.":'Сейчас → am + -ing. Искать = look for.',
  'I looking for my keys now.':'-ing без am не работает.',
  "I'm looking my keys now.":'Искать = look for, без for нельзя.',
  'I look for my keys now.':'«Сейчас» → am looking. I look — привычка.',
  "I'm look for my keys now.":'После am → -ing: looking.',
  "I'm looking for my key now.":'Ключи — много → keys.'}},
{q:'Какое предложение верное?', ru:'Смотри: наша собака спит на полу.', err:'det-double', a:'Our dog is sleeping on the floor.', w:{
  'Our dog is sleeping on the floor.':'Смотри → сейчас → is sleeping. Один указатель: our.',
  'Our the dog is sleeping on the floor.':'Our и the вместе не ставят.',
  'The our dog is sleeping on the floor.':'The и our вместе не ставят.',
  'Our dog sleeping on the floor.':'-ing без is — нет глагола.',
  'Our dog is sleeping on floor.':'Пол конкретный, в доме → the floor.',
  'Our dog is sleeps on the floor.':'Is + sleeps — два глагола.'}},
{q:"It's ___ interesting idea.", ru:'Это интересная идея.', err:'article-a', a:'an', w:{
  'an':'Говоришь, что это за идея → a. Interesting с гласного звука → an.',
  'a':'Перед гласным звуком a становится an.',
  'the':'The — та самая, известная. Ты описываешь идею → an.',
  '—':'Идею можно посчитать: одна → нужен артикль.',
  'this':'It\'s this — два указателя: it уже показывает на идею.',
  'one':'One = число «одна». Ты не считаешь идеи, а описываешь.'}},
{q:'There are three ___ on the wall.', ru:'На стене три полки.', err:'plural-noun', a:'shelves', w:{
  'shelves':'-f → -ves: shelf → shelves.',
  'shelfs':'Слова на -f меняют f на v: shelves.',
  'shelf':'Три → множественное число.',
  'shelfes':'Не shelfes: f меняется на v, потом -es.',
  'shelvs':'Пропущена e: shelves.',
  "shelf's":"'s — это «чей», не множественное."}},
{q:'He speaks English very ___.', ru:'Он очень хорошо говорит по-английски.', err:'adj-adv', a:'well', w:{
  'well':'Как говорит? → наречие. От good наречие well.',
  'good':'Good описывает вещь или человека: a good speaker. Как делает → well.',
  'goodly':'Так не говорят: наречие от good — well.',
  'nice':'Nice = приятный, описывает вещь.',
  'better':'Better = лучше. Very better неверно.',
  'best':'Best = лучше всех. После very не ставят.'}},
{q:'Какое предложение верное?', ru:'(про чашку) Это моя чашка. Она очень старая.', err:'it-thing', a:"This is my cup. It's very old.", w:{
  "This is my cup. It's very old.":'Чашка уже названа → it. Очень → very.',
  "This is my cup. She's very old.":'She — про женщину. Чашка → it.',
  "This is my cup. That's very old.":'That\'s — ответ на чужие слова. Про названную вещь → it\'s.',
  'This is my cup. Is very old.':'Нет подлежащего: it.',
  "This is my cup. It's too old.":'Too = слишком. В задании «очень» → very.',
  'This is my cup. It very old.':'Нет глагола is.',
  "This is my cup. It's a very old.":'A ставят только перед существительным: a very old cup.'}}
],

translate: [
{ru:'Мне трудно читать по-английски.', a:["It's hard for me to read in English.", "It is hard for me to read in English.", "It's difficult for me to read in English.", "It is difficult for me to read in English.", 'Reading in English is hard for me.', 'Reading in English is difficult for me.'], note:'Рамка: It\'s hard for me to + глагол. Или действие в начале → Reading… is hard.'},
{ru:'Этот чай слишком сладкий.', a:['This tea is too sweet.', "This tea's too sweet."], note:'Слишком = too. Чай перед тобой → this.'},
{ru:'Эти книги очень старые.', a:['These books are very old.', 'These books are really old.'], note:'Очень = very. Книг много → these, are.'},
{ru:'Моя сестра не любит шумные места.', a:["My sister doesn't like noisy places.", 'My sister does not like noisy places.', "My sister doesn't like loud places.", 'My sister does not like loud places.'], note:'Sister = she → doesn\'t. Doesn\'t без лишней e. Шумные = noisy.'},
{ru:'Я не знаю, читает ли она философию.', a:["I don't know if she reads philosophy.", 'I do not know if she reads philosophy.', "I don't know whether she reads philosophy."], note:'«…ли» = if. Она → reads, с -s.'},
{ru:'Мой друг сейчас ищет работу.', a:['My friend is looking for a job now.', 'My friend is looking for a job right now.', 'My friend is looking for work now.', 'Now my friend is looking for a job.', "My friend's looking for a job now.", 'My friend is searching for a job now.'], note:'Сейчас → is + -ing. Искать = look for. Работу (одну) → a job.'},
{ru:'Наш кот любит играть с ключами.', a:['Our cat likes playing with keys.', 'Our cat likes to play with keys.', 'Our cat loves playing with keys.', 'Our cat loves to play with keys.', 'Our cat likes playing with the keys.', 'Our cat likes to play with the keys.'], note:'Один указатель: our. Cat = it → likes. После likes → playing или to play.'},
{ru:'У этой книги грустная концовка.', a:['This book has a sad ending.', 'The book has a sad ending.', "This book's ending is sad.", 'The ending of this book is sad.'], note:'У книги есть → it has. Концовка одна, описываешь, какая → a sad ending.'}
],

vocab: [
{en:'noisy', pos:'adj', tag:'дом и город', ru:'шумный', src:'повтор ошибок', ex:'I live on a noisy street.'},
{en:'case', pos:'n', tag:'дом и город', ru:'чехол, футляр (сумка = bag)', src:'разминка', ex:'I need a new phone case.'},
{en:'too', pos:'adv', tag:'связки', ru:'слишком (перед прилагательным); тоже (в конце)', src:'разминка', ex:'This jacket is too small for me.'},
{en:'Munich', pos:'n', tag:'место', ru:'Мюнхен (München по-немецки)', src:'перевод', ex:'My cousin studies in Munich.'}
],

letter: {
from: 'Mr. X',
text: `Hi!

Thank you for your questions. Nobody asks me about my first book! So here is the story. When I was ten, I was sick for a whole winter. My grandfather gave me Treasure Island. I read it in three days, and then I read it again. That's why I started reading: a sick boy, a long winter, and a good story. My first philosophy book was Plato's Apology. I was seventeen. A teacher at my school gave it to me. I didn't understand much, but I loved Socrates. He asks questions, and he isn't afraid.

You write: on the surface it's my choice, but first there is a desire. I like that. Aristotle starts one of his books with these words: "All people by nature desire to know." So maybe the desire is the starting point, and the choice comes after it. And maybe the strings are not always bad. A string can pull you to a book.

Your favorite trick, saying things without proof, is in Sophistical Refutations too. Aristotle has a name for it: "begging the question". The speaker hides the answer inside the question. "Love is a weakness, because love makes you weak." Where is the proof? There is none. Only the same words two times.

Jung's shadow in Fight Club! I know Jung a little. The shadow is the part of us that we don't want to see. I see your point. Maybe that's why the film is so angry.

And The Eternal Husband: you're right. I read the last pages again yesterday. The daughter is the real heart of the book. The adults are weak, and she pays for it.

Saturday is a busy day in the shop. Plato is sleeping on the top shelf, above all the people. The young woman isn't here today. Her coffee cup is on the table, clean and empty.

Now my questions for you. Do you read philosophy in Russian or in English? Who do you talk to about books? And be honest: do you use any of Aristotle's tricks yourself?

Take care,
X`,
gloss: [['Nobody asks me','Никто не спрашивает меня'],['When I was ten','Когда мне было десять'],['I was sick','я болел'],['a whole winter','целую зиму'],['gave me','подарил мне'],['I read it in three days','я прочитал её за три дня'],["That's why I started reading",'Вот почему я начал читать'],['I was seventeen','мне было семнадцать'],["I didn't understand much",'я мало что понял'],['by nature','по природе'],['desire to know','желают знать'],['pull','тянуть'],['begging the question','«предвосхищение основания»: ответ спрятан в вопросе'],['hides','прячет'],['There is none','Его нет'],['the real heart of the book','настоящее сердце книги'],['pays for it','платит за это'],['busy','оживлённый, занятой'],['above','над'],['empty','пустой']]
},

write: {
task: 'Долг с субботы. Ответ Mr. X, 4 пункта по 2–3 предложения. 1) Его три вопроса: на каком языке ты читаешь философию, с кем говоришь о книгах, пользуешься ли ты сам уловками Аристотеля. 2) Его мысль: «желание сначала, выбор потом». Ты согласен? Начни с I see your point, but… или I agree. 3) Расскажи о книге, которую советуешь ему, одной: It\'s a book about… The main character is… 4) Твоя первая книга. Можно готовыми фразами: My first book was… I was … years old. В конце один вопрос ему. Хотя бы одно предложение с It\'s hard for me to… и одно с very или too. Перед отправкой перечитай концы слов: -s у he / she, -s у множественного, doesn\'t без e.',
words: ['I read philosophy in…', 'I talk about books with…', 'I see your point, but…', "It's a book about…", 'My first book was… I was … years old.', "It's hard for me to…"]
},

speak: {
task: 'Долг с субботы. 1 минута через Win+H: «A book I recommend». Назови книгу, скажи, что это за книга (It\'s a…), кто главный герой, что тебе нравится. Минимум два раза It\'s a…, один раз the main character и один раз has (The book has…).',
plan: ['I want to recommend…', "It's a book about…", 'The main character is… He / She wants…', 'The book has a… ending.', 'I recommend it to people who…']
},

think: `
<div class="rule"><b>Правило дня:</b> «мой вариант верный» — только если ты уверен в каждой букве. Сомневаешься в написании — проверь слово в словаре, потом жми.</div>
<p class="mute">Сократ, о котором пишет Mr. X, говорил: «Я знаю, что ничего не знаю». Это не скромность, а метод: кто думает, что уже знает, перестаёт проверять. С doesen't было ровно так: ты был уверен и потому не проверил.</p>`
};
