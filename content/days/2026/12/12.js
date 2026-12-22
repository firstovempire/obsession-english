/* 12 декабря 2026, суббота (день погружения). Источник: отчёт за 11.12 (112 из 100 мин, день закрыт; перевод 2/8, разминка 1/3, тест дня 13/15,
   тесты темы 86/100/100, повторение 42%, к повтору 68).
   Ошибки: It's the book about (a: что это за вещь), Cat is sleeping (без the), My phone in the shelfs, My sister need, who rights, it's interesting question,
   is lives (тест), to collect (тест), письмо: I don't know studying… (if), thinks global, my favorite are change meaning, somebody change love to…,
   but is too simple (нет it), main character is not general (general ≠ главный), монолог: invalid billionaire, search yourself, stay be happy.
   Опечатки при знании правила: very night, quit, One of my friend, the are (= they). Отмечать как опечатки (память feedback-slips-vs-rules).
   Чисто: My favorite thing is my computer. I use it every day. (вчерашняя ошибка), Sartre's ideas, studying English is…, I'll give it a try.
   Вопрос ученика: правильно ли на втором просмотре с субтитрами переводить непонятные слова и фразы. Слова из письма по-русски → в vocab. */
export default {
type: 'regular',
id: '2026-12-12', date: '2026-12-12',
related: ['plurals/endings', 'present-simple/s', 'articles-1/the'],
title: 'Это книга, полки и уловки',
focus: 'It\'s a… = что это за вещь · the = слушатель знает, какая · shelf → shelves · she needs · It has a lot of… · Mr. X: первая книга',

fix: {ru:'(про фильм) В нём много смыслов, но он слишком простой.', bad:'A lot of meanings but is too simple', a:["It has a lot of meanings, but it's too simple.", "It has a lot of meanings, but it is too simple.", "It has a lot of meanings but it's too simple.", "It has many meanings, but it's too simple.", "It has lots of meanings, but it's too simple.", "There are a lot of meanings in it, but it's too simple."], note:'Две вещи. 1) «В нём много смыслов» = у него есть → It has a lot of meanings. 2) «Но он простой»: фильм назван → it\'s. Без it фраза остаётся без подлежащего.', from:'письма Mr. X, 11 декабря'},

tasks: [
{block:'Видео: экстенсив', min:40, d:`Infinity Train, <b>серия 3 с 4:05 до конца и серия 4</b>. С английскими субтитрами, <b>без пауз</b>. Не понял фразу: смотри дальше, сюжет подскажет.<br><br>
После каждой серии 2–3 предложения вслух, потом запиши их в поле. Опоры:<br>
<i>In this episode Tulip… · There is a… · The ending is… · I like the part where…</i><br><br>
Слова сегодня не выписывай. Это экстенсив: цель — много понятного английского подряд.`, field:'Серия 3 (с 4:05), 2–3 предложения:\n\nСерия 4, 2–3 предложения:\n\nСколько понял примерно, %:', rows:8},
{block:'Чтение для удовольствия', min:20, d:`The Phantom of the Opera, <b>с того места, где остановился</b>. 20 минут подряд, ничего не выписывай. Незнакомое слово пропускай, если понятно, что происходит.<br><br>
В конце два предложения: что случилось в прочитанном куске. Начни с <i>In this part…</i>`, field:'Где начал и где закончил (глава, страница):\n\nIn this part…', rows:5}
],

warmup: [
{ru:'Мой отец не пьёт кофе вечером.', a:["My father doesn't drink coffee in the evening.", "My dad doesn't drink coffee in the evening.", "In the evening my father doesn't drink coffee.", "In the evening my dad doesn't drink coffee.", "My father doesn't drink coffee in the evenings.", "My dad doesn't drink coffee in the evenings.", 'My father does not drink coffee in the evening.'], topic:'present-simple/s', note:'Father = he → doesn\'t. После doesn\'t глагол без -s: drink. Вечером = in the evening.'},
{ru:'Ключи у меня в сумке.', a:['The keys are in my bag.', 'My keys are in my bag.', 'My keys are in the bag.'], topic:'prepositions-1/place', note:'Ключей много → are. Внутри сумки → in. Глагол are нельзя пропускать, даже если по-русски его нет.'},
{ru:'Эти чашки очень старые.', a:['These cups are very old.', 'These mugs are very old.', 'Those cups are very old.', 'Those mugs are very old.'], topic:'demonstratives', note:'Чашек много → these и are. Old прилагательное, без -s.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 11 декабря.</b> 112 минут из 100, день закрыт, все блоки сделаны. Тест дня 13 из 15. Перевод 2 из 8 с первой попытки, и почти все промахи там из-за опечаток. Повторение фраз: вспомнил 42%, к повтору 68.</p>
<p><b>Письмо тебе.</b> Вчера ты писал не упражнения, а мысли. Ты пишешь о тени Юнга в «Бойцовском клубе». Ты увидел, что в «Вечном муже» главная героиня — дочь. Ты спросил Mr. X, почему он начал читать. Это и есть английский, ради которого ты учишься. Монолог, 142 слова: <i>It's about freedom, God, guilt</i>, it про названную вещь везде верно. В диктовке <i>My favorite thing is my computer. I use it every day</i>: позавчера в этой фразе были две ошибки, вчера ни одной. Четыре ошибки побеждены разом, ниже список. Теперь прямо. 2 из 8 в переводе — худший результат за две недели. Правила ты знал почти везде: quit, very night, one of my friend, the are. Ты жмёшь «Проверить» раньше, чем дочитал до конца. По неделе выходит 13 из 32, 41%. Задача на сегодня: в переводе 6 из 8 с первой попытки. Перед каждой «Проверить» прочитай только последние буквы слов справа налево.</p></div>

<h2>Победы недели</h2>
<p class="mute">Три чистых отчёта подряд, и ошибка побеждена. Побеждены: this / that («этот»), there are вместо these are, два указателя (the my), простое время вместо -ing для «сейчас». Уходят, первый чистый отчёт: that / he вместо it, имя без 's (Sartre's ideas с первой попытки), голый глагол в начале (Studying English is my choice).</p>

<h2>Главное: It's a book — почему a</h2>
<div class="fix"><span><span class="was">It's <s>the</s> book about tricks in speech</span> → <span class="now">It's <b>a</b> book about tricks in speech.</span></span><span class="mute">Книгу ты уже назвал, поэтому стоит <b>it</b>. It и есть эта самая книга. После It's ты не называешь её второй раз. Ты говоришь, <b>что это за вещь</b>: «это книга про уловки». Так описывают вещь, и для этого нужен a. Так же: <i>It's a good film. She's a doctor.</i> Правило «сначала a, потом the» касается слова book, когда оно повторяется: <i>I read a book. The book is about tricks.</i></span></div>

<h2>Твой вопрос: The cat, the shelf</h2>
<div class="fix"><span><span class="was"><i class="miss">∧</i>Cat is sleeping on a shelf</span> → <span class="now"><b>The</b> cat is sleeping on <b>the</b> shelf now.</span></span><span class="mute">The не значит «единственная в мире». The = <b>слушатель понимает, какая именно</b>. Дома ты говоришь «кошка спит», и все знают, какая: ваша → the cat. On a shelf тоже верно, если полок много и неважно, на какой. Без артикля cat нельзя: одна кошка → a или the. Слово shedule вместо shelf — опечатка, shelf = полка, schedule = расписание.</span></div>

<h2>Опечатки: правило знаешь</h2>
<div class="fix"><span><span class="was"><s>very</s> night</span> → <span class="now"><b>every</b> night</span> · <span class="was"><s>quit</s></span> → <span class="now"><b>quiet</b></span> · <span class="was">One of my friend<i class="miss">∧</i></span> → <span class="now">One of my friend<b>s</b></span> · <span class="was"><s>the</s> are</span> → <span class="now"><b>they</b> are</span></span><span class="mute">Во всех четырёх правило ты знал: в том же отчёте есть верные friends и they. Пальцы обрывают слово в конце. Quit = «бросить», quiet = «тихий»: одна буква меняет слово. Приём: перед «Проверить» прочитай последние буквы каждого слова справа налево. Это три секунды.</span></div>

<h2>Разбор: перевод и тест</h2>
<div class="fix"><span><span class="was">My phone <i class="miss">∧</i><s>in</s> the <s>shelfs</s></span> → <span class="now">My phone <b>is on</b> the <b>shelf</b>.</span></span><span class="mute">Три ошибки. 1) Тире в русском = is. Без is нет глагола. 2) На полке = поверхность → on. 3) Полка одна → shelf. А если полок много: shel<b>ves</b>, не shelfs. Слова на -f / -fe меняют f на v: shelf → shelves, leaf → leaves, life → lives, knife → knives.</span></div>
<div class="fix"><span><span class="was">My sister need<i class="miss">∧</i> new glasses</span> → <span class="now">My sister need<b>s</b> new glasses.</span></span><span class="mute">Sister = she → need<b>s</b>. Это не опечатка: -s у he / she ты теряешь пятый отчёт подряд. Проверка: подлежащее один человек, не I и не you → у глагола -s.</span></div>
<div class="fix"><span><span class="was">I don't know who <s>rights</s> but it's <i class="miss">∧</i>interesting question</span> → <span class="now">I don't know who<b>'s right</b>, but it's <b>an</b> interesting question.</span></span><span class="mute">1) Right = «прав», прилагательное. Нужно is: who is right = who's right. Rights = «права» (human rights). 2) «Интересный вопрос», один из многих → a. Перед гласным звуком a становится an: an interesting question.</span></div>
<div class="fix"><span><span class="was">One of my brothers <s>is</s> lives</span> → <span class="now">One of my brothers lives in Hamburg.</span></span><span class="mute">Lives уже глагол. Is перед ним — второй глагол, лишний.</span></div>
<div class="fix"><span><span class="was">enjoys <s>to collect</s></span> → <span class="now">enjoys <b>collecting</b></span></span><span class="mute">После enjoy только -ing. С like можно оба: like to collect и like collecting. С enjoy нельзя to. Запомни парой: <i>I enjoy reading.</i></span></div>
<div class="fix"><span>✓ <b>I recommend this film. The ending is very good.</b> ✓ <b>She writes posts for Instagram in the morning.</b></span><span class="mute">Обе с первой попытки: recommend без to, ending вместо final, -s у writes, in the morning.</span></div>

<h2>Разбор: письмо Mr. X</h2>
<p class="mute">Все русские слова из письма я перевёл и добавил в слова дня: surface, desire, development, influence, proof, weakness, shadow, plot, put up with, violence.</p>
<div class="fix"><span><span class="was">I don't know <i class="miss">∧</i>studying English is my choice or <i class="miss">∧</i>strings</span> → <span class="now">I don't know <b>if</b> studying English is my choice or <b>the</b> strings.</span></span><span class="mute">«Не знаю, … ли» = I don't know <b>if</b>. Без if по-английски не видно, что это вопрос. Studying English is… верно: действие в начале → -ing. The strings: те самые нити, о которых писал Mr. X.</span></div>
<div class="fix"><span><span class="was">Ligotti thinks <s>global</s> (глобально)</span> → <span class="now">Ligotti thinks <b>globally</b>.</span> или <span class="now">Ligotti thinks <b>big</b>.</span></span><span class="mute">Global = «глобальный», описывает вещь: a global problem. Как он думает? → наречие с -ly: globally.</span></div>
<div class="fix"><span><span class="was">But on the <s>(поверхности)</s> <i class="miss">∧</i>is my choice.</span> → <span class="now">But on the <b>surface</b>, <b>it's</b> my choice.</span></span><span class="mute">Поверхность = surface. On the surface = «на первый взгляд». И опять нужно it: что мой выбор? Учёба → it's.</span></div>
<div class="fix"><span><span class="was"><s>Okey</s>, I think you <s>must have a point</s> (for example <s>желание</s>)</span> → <span class="now"><b>Okay</b>. I think you <b>need a starting point</b>, for example <b>a desire</b>.</span></span><span class="mute">1) Okay или OK. 2) A point = «мысль, довод»: I see your point = «понимаю, о чём ты». Начальная точка = a starting point. 3) Желание = desire. Must = «обязан», здесь проще need.</span></div>
<div class="fix"><span><span class="was">And then <s>it развитие</s> can <s>повилять</s> your choice or <i class="miss">∧</i>strings.</span> → <span class="now">And then <b>its development</b> can <b>influence</b> your choice, or <b>the</b> strings.</span></span><span class="mute">Развитие = development. Повлиять = influence. Its = «его» (чьё развитие? желания) — без апострофа. It's = it is.</span></div>
<div class="fix"><span><span class="was">my favorite<i class="miss">∧</i> are <s>change</s> <i class="miss">∧</i>meaning and <s>постулирование</s> without <s>доказательства</s></span> → <span class="now">my favorite<b>s</b> are <b>changing the</b> meaning and <b>saying things</b> without <b>proof</b>.</span></span><span class="mute">1) Любимых две → my favorites are. 2) Уловка — это действие как вещь → -ing: changing, saying. 3) Доказательство = proof. Постулировать без доказательства проще сказать: say things without proof. У Аристотеля есть отдельное название этой уловки, о ней тебе пишет Mr. X.</span></div>
<div class="fix"><span><span class="was">somebody <s>change</s> love <s>to слабость</s></span> → <span class="now">somebody <b>calls</b> love <b>a weakness</b>.</span></span><span class="mute">1) Somebody = один человек → calls, с -s. 2) «Называет любовь слабостью» = calls love a weakness. 3) Слабость = weakness. Fearless = «бесстрашный», это другое слово.</span></div>
<div class="fix"><span><span class="was">Fight Club is about <s>тень Юнга</s> in <s>ours</s></span> → <span class="now">Fight Club is about <b>Jung's shadow</b> in <b>all of us</b>.</span></span><span class="mute">Тень = shadow. Чья тень? Юнга → Jung's. «В нас» = in us, «во всех нас» = in all of us. Ours = «наш» без слова после: It's ours.</span></div>
<div class="fix"><span><span class="was"><i class="miss">∧</i>main character is not <s>general</s>. I think <s>general is daughter main character</s>.</span> → <span class="now"><b>The</b> main character isn't <b>the husband</b>. I think <b>the real main character is the daughter</b>.</span></span><span class="mute">Ложный друг. General = «генерал» или «общий», а не «главный». Главный герой = the <b>main</b> character. The: главный герой в книге один, все понимают, какой. Real = «настоящий».</span></div>
<div class="fix"><span>(то, что ты не смог сказать) → <b>She had to put up with the weakness of the adults. They chose for her. All the pain fell on her, and she couldn't take it. At the end, one man asks the other: «Why did you want to kill me?» And he answers: «Because of my daughter.»</b></span><span class="mute">Это прошлое время: had, chose, fell, couldn't, did. Его мы ещё не проходили, поэтому читай как образец, учить не нужно. Новое слово: put up with = терпеть.</span></div>
<div class="fix"><span><span class="was">What <s>did you start for reading</s>?</span> → <span class="now">What <b>was your first book</b>?</span></span><span class="mute">For здесь лишнее. Так проще и звучит естественно. Was = прошлое от is.</span></div>
<div class="fix"><span>✓ <b>Why did you start reading?</b></span><span class="mute">Без единой ошибки, и -ing после start.</span></div>
<div class="fix"><span><span class="was">How old <s>are</s> you when you read your first <s>philosophical</s> book?</span> → <span class="now">How old <b>were</b> you when you read your first <b>philosophy</b> book?</span></span><span class="mute">Речь о прошлом → were, а не are. Read здесь тоже прошлое: пишется так же, читается «ред». Философская книга обычно: a philosophy book.</span></div>

<h2>Диктовка и монолог</h2>
<div class="fix"><span>✓ <b>On my shelf there are a lot of books. My favorite thing is my computer. I use it every day.</b></span><span class="mute">There are для новой вещи, my перед computer, it про названную вещь. Вчера здесь было «is computer» и «the very useful thing».</span></div>
<div class="fix"><span><span class="was">It's about <s>mad power</s>.</span> → <span class="now">It's about <b>power and madness</b>.</span></span><span class="mute">Mad power = «сумасшедшая сила». «Безумие власти» = power and madness. Power = «власть», madness = «безумие».</span></div>
<div class="fix"><span><span class="was">It's<s>, it</s> made in a <s>minimalism</s> style.</span> → <span class="now">It's made in a <b>minimalist</b> style.</span></span><span class="mute">«Сделан» = is made, it's made. Возьми как готовую фразу. Minimalism = минимализм (стиль вообще), а a minimalist style = минималистичный стиль.</span></div>
<div class="fix"><span><span class="was">One of my favorite books is <i class="miss">∧</i>Brothers Karamazov.</span> → <span class="now">One of my favorite books is <b>The</b> Brothers Karamazov.</span></span><span class="mute">The входит в название: The Brothers Karamazov. Братья конкретные, Карамазовы.</span></div>
<div class="fix"><span><span class="was">He wants to <s>decide</s> <i class="miss">∧</i>question <s>about допустимо ли насилие ради великой цели</s></span> → <span class="now">He wants to <b>answer the</b> question<b>: is violence okay for a great goal?</b></span></span><span class="mute">1) Вопрос решают через answer: answer the question. The: вопрос конкретный, ты его сразу называешь. 2) Насилие = violence. Допустимо = okay или acceptable.</span></div>
<div class="fix"><span><span class="was">It's about <s>взаимодействие</s> between <i class="miss">∧</i>poor French migrant and <s>invalid billionaire</s></span> → <span class="now">It's about <b>the friendship</b> between <b>a</b> poor French migrant and <b>a rich man in a wheelchair</b>.</span></span><span class="mute">1) Ложный друг: invalid = «недействительный» (an invalid password). Про человека говорят: a man in a wheelchair. 2) Взаимодействие = interaction, но здесь точнее friendship. 3) Мигрант один, впервые назван → a poor migrant.</span></div>
<div class="fix"><span><span class="was"><s>there is</s> <i class="miss">∧</i>very interesting <s>сюжет</s> and <i class="miss">∧</i><s>mediavel</s> atmosphere</span> → <span class="now"><b>it has a</b> very interesting <b>plot</b> and <b>a medieval</b> atmosphere.</span></span><span class="mute">Сюжет = plot. «В игре есть» = it has. A перед very interesting: один сюжет, описываешь, какой. Medieval пишется -ie-.</span></div>
<div class="fix"><span><span class="was">stay <s>be</s> happy</span> → <span class="now">stay happy</span> · <span class="was"><s>is</s> searching, search<i class="miss">∧</i> yourself, search<i class="miss">∧</i> God</span> → <span class="now">searching<b>:</b> searching <b>for</b> yourself, <b>for</b> God, <b>for</b> friends, <b>for</b> the meaning of life.</span></span><span class="mute">Stay уже глагол, be лишнее. Искать что-то = search <b>for</b> или look <b>for</b>. Search без for = «обыскать»: search the room. «Общее у них одно» = they have one thing in common.</span></div>

<h2>Видео: твой вопрос</h2>
<div class="fix"><span>Второй просмотр с субтитрами — переводить непонятное?</span><span class="mute">Да, это верное место. Три правила. 1) Сначала угадай по ситуации, потом проверь в переводчике. 2) Выписывай фразу целиком, не одно слово. 3) Не больше 5–7 фраз на 4 минуты, иначе ничего не запомнится. Твои четыре фразы:</span></div>
<div class="fix"><span><b>I extend to you my greetings.</b></span><span class="mute">«Приветствую вас» очень торжественно, так говорит король или робот. Extend = протягивать, продлевать: extend a visa = продлить визу. Добавил в слова дня.</span></div>
<div class="fix"><span><b>I'm actually in kind of a rush to find the exit.</b></span><span class="mute">«Вообще-то я немного спешу найти выход». Kind of = «немного, как бы». In a rush = спешу.</span></div>
<div class="fix"><span><b>You guys are doing pretty well for yourselves.</b></span><span class="mute">«А вы неплохо устроились». Pretty перед прилагательным = «довольно»: pretty good.</span></div>
<div class="fix"><span><b>The sun's gonna burn out one day. Enjoy this while you can.</b></span><span class="mute">«Однажды солнце погаснет. Радуйся, пока можешь». Gonna = going to, будущее время, его пройдём позже. Пока понимай: «когда-то будет».</span></div>

<h2>Слова и повторение</h2>
<p class="mute">Тренажёр: 8 из 12 с первого раза. Meaning, definitely, argument, I'll give it a try не угадал: сегодня погоняй их первыми в «Не угаданных». Повторение 42%. Не вспомнил «Could you say that again, please?» и «I don't have much free time»: обе уже три раза в трудных. Скажи каждую вслух по 5 раз.</p>`,

theory: `
<h2>1. It's a… = что это за вещь</h2>
<table class="ex">
<tr><td>назвал вещь → it</td><td>I'm reading Hamlet. <b>It's</b> very dark.</td></tr>
<tr><td>говоришь, что это такое → a</td><td>It's <b>a</b> play by Shakespeare.</td></tr>
<tr><td>то же про людей</td><td>Anna is my friend. She's <b>a</b> nurse.</td></tr>
<tr><td>то же слово повторяется → the</td><td>I have a new chair. <b>The</b> chair is very soft.</td></tr>
</table>
<div class="trap">После It's / She's a + описание отвечает на вопрос «что это такое?». The после It's бывает, только если слушатель уже знает эту вещь: It's <b>the</b> film I told you about.</div>

<h2>2. The = слушатель знает, какая</h2>
<table class="ex">
<tr><td>одна в этой обстановке</td><td>Close <b>the</b> door, please. <span class="mute">(в комнате одна дверь)</span></td></tr>
<tr><td>ваша общая, домашняя</td><td><b>The</b> dog is hungry. <span class="mute">(ваша собака)</span></td></tr>
<tr><td>неважно какая, одна из многих</td><td>I need <b>a</b> pen.</td></tr>
</table>
<p class="mute">Вопрос перед словом: «собеседник поймёт, какая именно?» Да → the. Нет или неважно → a.</p>

<h2>3. -f / -fe → -ves</h2>
<table class="ex">
<tr><td>shelf → shel<b>ves</b></td><td>wolf → wol<b>ves</b></td></tr>
<tr><td>leaf → lea<b>ves</b></td><td>wife → wi<b>ves</b></td></tr>
<tr><td>исключения</td><td>roof → roofs · chef → chefs</td></tr>
</table>

<h2>4. У него есть = it has</h2>
<table class="ex">
<tr><td>в вещи есть что-то</td><td>This story <b>has</b> a strange ending.</td></tr>
<tr><td>в месте есть что-то новое</td><td><b>There's</b> a bakery in our street.</td></tr>
</table>
<p class="mute">«В фильме много смыслов» = про сам фильм → it has. There is — когда знакомишь с новой вещью в месте.</p>

<h2>5. Искать и думать</h2>
<table class="ex">
<tr><td>искать = look for / search for</td><td>I'm looking <b>for</b> my glasses.</td></tr>
<tr><td>как делает → -ly</td><td>She speaks slowly. They work quickly.</td></tr>
<tr><td>«Не знаю, … ли»</td><td>I don't know <b>if</b> she is at home.</td></tr>
</table>

<h2>6. Вопросы о прошлом: пока готовые фразы</h2>
<table class="ex">
<tr><td>was / were = прошлое от is / are</td><td>How old <b>were</b> you then?</td></tr>
<tr><td>did = прошлое от do в вопросе</td><td>Why <b>did</b> you start running?</td></tr>
</table>
<p class="mute">Прошлое время будет отдельной темой. Пока бери эти вопросы целиком, как фразы.</p>`,

quiz: [
{q:'My uncle ___ a big garden behind his house.', ru:'У моего дяди большой сад за домом.', err:'ps-s', a:'has', w:{
 'has':'Uncle = he → has. У have форма с -s особая: has.',
 'have':'Have для I / you / we / they. Дядя один → has.',
 'haves':'Такой формы нет. He → has.',
 'is have':'Is + глагол: два глагола подряд.',
 'is having':'Is having = «сейчас что-то делает» (is having lunch). Сад у него всегда → has.',
 'are has':'Are для многих, и has уже глагол.',
 'having':'Без is -ing не работает.'}},

{q:'Our new laptop ___ on the kitchen table.', ru:'Наш новый ноутбук на кухонном столе.', err:'be-missing', a:'is', w:{
 'is':'Тире в русском = is. Ноутбук один → is.',
 '—':'Твоя ошибка «My phone in the shelfs». Без is нет глагола.',
 'are':'Ноутбук один → is.',
 'it is':'Подлежащее уже есть: our new laptop. Второе it лишнее.',
 'be':'Be после подлежащего не ставят. Нужна форма: is.',
 'does':'Does для вопросов и отрицаний с глаголом. Здесь нужен is.'}},

{q:'There are three ___ in my kitchen.', ru:'На моей кухне три полки.', err:'plural-noun', a:'shelves', w:{
 'shelves':'Shelf на -f → f меняется на v + es: shelves.',
 'shelfs':'Твоя форма из перевода. У shelf f меняется на v.',
 'shelf':'Полок три → множественное.',
 "shelf's":'Апостроф = «чей». Здесь просто несколько полок.',
 'shelve':'Нет -s в конце. Три полки → shelves.',
 'shelfes':'После f не добавляют -es. Правильно shelves.'}},

{q:'In October the ___ on the trees are red and yellow.', ru:'В октябре листья на деревьях красные и жёлтые.', err:'plural-noun', a:'leaves', w:{
 'leaves':'Leaf на -f → leaves. Как shelf → shelves.',
 'leafs':'У leaf f меняется на v: leaves.',
 'leaf':'Листьев много, и дальше стоит are.',
 'leave':'Leave = «уходить», глагол.',
 'leafes':'Такой формы нет. Правильно leaves.',
 "leaf's":'Апостроф = «чей». Здесь просто много листьев.'}},

{q:'— What\'s Hamlet? — ___ play by Shakespeare.', ru:'— Что такое «Гамлет»? — Это пьеса Шекспира.', err:'article-a', a:"It's a", w:{
 "It's a":'Hamlet назван → it. Ты объясняешь, что это за вещь → a play.',
 "It's the":'The = «та самая, которую мы оба знаем». Здесь ты говоришь, что это такое → a.',
 "It's":'Пьеса одна, нужен артикль: a play.',
 "He's a":'Hamlet здесь название пьесы, вещь → it.',
 'Is a':'Нет подлежащего. It выбросить нельзя.',
 "It's an":'An только перед гласным звуком. Play с согласного → a.',
 "That's the":'Пьеса уже названа → it, и описание → a.'}},

{q:'This is my friend Anna. She\'s ___ nurse at the city hospital.', ru:'Это моя подруга Анна. Она медсестра в городской больнице.', err:'article-a', a:'a', w:{
 'a':'Ты говоришь, кто она по профессии → a.',
 'the':'Анну уже назвали, но после She\'s ты говоришь, кто она → a.',
 'an':'Nurse с согласного звука → a.',
 '—':'По-английски профессия без артикля не ходит: She\'s a nurse.',
 'one':'One = «одна» (а не две). Профессию называют с a.',
 'her':'Her = «её». She\'s her nurse = «она её медсестра», другой смысл.'}},

{q:'Thank you! That\'s ___ unusual idea.', ru:'Спасибо! Это необычная идея.', err:'article-a', a:'an', w:{
 'an':'Unusual начинается с гласного звука → an.',
 'a':'Перед гласным звуком a становится an. Твоя ошибка: «it\'s interesting question» без артикля.',
 '—':'Идея одна → нужен артикль.',
 'the':'Ты не выбираешь из известных идей, а говоришь, какая эта → an.',
 'the an':'Два артикля вместе не стоят.',
 'any':'Any = «любая». Здесь одна конкретная идея.'}},

{q:'My cousin ___ the piano every Sunday.', ru:'Мой двоюродный брат играет на пианино каждое воскресенье.', err:'ps-s', a:'plays', w:{
 'plays':'Cousin = he → plays. После y с гласной перед ней просто -s.',
 'play':'Он один → -s. Твоя ошибка «My sister need».',
 'is plays':'Is лишнее, plays уже глагол.',
 'plaies':'Перед y гласная a → просто -s: plays.',
 'is play':'Два глагола подряд.',
 'playing':'Без is -ing не работает. А привычка → plays.',
 'does plays':'Does только в вопросах и отрицаниях.'}},

{q:'Where are my glasses? I\'m ___ them.', ru:'Где мои очки? Я их ищу.', err:'verb-prep', a:'looking for', w:{
 'looking for':'Искать = look for. Сейчас → I\'m looking for.',
 'looking':'Look без for = «выглядеть» или «смотреть». Искать → look for.',
 'search':'Без for search = «обыскивать». И после I\'m нужно -ing.',
 'looking at':'Look at = «смотреть на». Очки ты не видишь, ты их ищешь.',
 'look for':'После I\'m нужно -ing: looking for.',
 'finding':'Find = «найти» (результат). Ищешь сейчас → looking for.',
 'searching':'Нужен for: searching for them.'}},

{q:'In this series the ___ character is a young doctor.', ru:'В этом сериале главный герой — молодой врач.', err:'false-friend', a:'main', w:{
 'main':'Главный = main: the main character.',
 'general':'Ложный друг. General = «генерал» или «общий».',
 'head':'Head = «голова», «начальник»: the head of a company.',
 'first':'First = «первый» по порядку.',
 'big':'Big = «большой» по размеру.',
 'chef':'Chef = «шеф-повар».',
 'major':'Major = «крупный, важный» или «майор». С character так не говорят.'}},

{q:'My sister enjoys ___ in the rain.', ru:'Моей сестре нравится гулять под дождём.', err:'verb-verb', a:'walking', w:{
 'walking':'После enjoy только -ing.',
 'to walk':'С like можно, с enjoy нельзя. Твоя ошибка из теста: to collect.',
 'walk':'Два глагола подряд без -ing не ставят.',
 'walks':'-s уже стоит у enjoys.',
 'to walking':'To здесь лишнее.',
 'is walking':'Главный глагол уже есть: enjoys.'}},

{q:'I like this song, but ___ too long.', ru:'Мне нравится эта песня, но она слишком длинная.', err:'no-subject', a:"it's", w:{
 "it's":'Песня названа → it, и is перед прилагательным: it\'s.',
 'is':'Нет подлежащего. Твоя ошибка из письма: «but is too simple».',
 'it':'Нет is: long прилагательное.',
 'its':'Its = «её» (чья?). Нужно it\'s = it is.',
 "she's":'По-русски песня «она», по-английски вещь → it.',
 "there's":'There\'s = «где-то есть». Здесь ты описываешь песню.'}},

{q:'Какое предложение верное?', ru:'Он мыслит глобально.', err:'adj-adv', a:'He thinks globally.', w:{
 'He thinks globally.':'Как думает? → наречие с -ly. He → thinks.',
 'He thinks global.':'Global описывает вещь: a global problem. Как думает → globally.',
 'He think globally.':'He → thinks, с -s.',
 'He is thinks globally.':'Is + глагол: два глагола.',
 'He thinking globally.':'Без is -ing не работает.',
 'He thinks globaly.':'Пишется globally: global + ly, две l.'}},

{q:'Какое предложение верное?', ru:'Я не знаю, правда ли это.', err:'question-form', a:"I don't know if it's true.", w:{
 "I don't know if it's true.":'«…ли» после I don\'t know = if.',
 "I don't know it's true.":'Без if звучит как «не знаю, что это правда». Твоя ошибка из письма.',
 "I don't know is it true.":'После I don\'t know обычный порядок: it\'s, не is it.',
 "I'm not know if it's true.":'Know глагол → don\'t, не am not.',
 "I don't know if is true.":'Нет подлежащего: if it\'s.',
 "I don't knows if it's true.":'После don\'t глагол без -s.',
 "I doesn't know if it's true.":'С I → don\'t.'}}
],

phrases: [
{en:'I see your point.', ru:'Понимаю, о чём ты.', note:'point = мысль, довод. Можно спорить дальше: I see your point, but…', tag:'мысль'},
{ctx:'про выбор: на первый взгляд это (выбор) → it', en:"On the surface, it's my choice.", ru:'На первый взгляд это мой выбор.', note:'on the surface = на первый взгляд, из твоего письма', tag:'мысль'},
{en:'What was your first book?', ru:'Какая была твоя первая книга?', note:'was = прошлое от is, пока как готовая фраза', tag:'книги и кино'}
],

vocab: [
{en:'extend', pos:'v', tag:'действия', ru:'продлевать; протягивать', src:'Infinity Train', ex:'I need to extend my visa.'},
{en:'surface', pos:'n', tag:'мысль', ru:'поверхность; on the surface = на первый взгляд', src:'твоё письмо', ex:'On the surface, he is a happy man.'},
{en:'desire', pos:'n', tag:'чувства', ru:'желание', src:'твоё письмо', ex:'Every choice starts with a desire.'},
{en:'development', pos:'n', tag:'мысль', ru:'развитие', src:'твоё письмо', ex:'Reading is good for the development of children.'},
{en:'influence', pos:'v/n', tag:'действия', ru:'влиять; влияние', src:'твоё письмо', ex:'Friends influence our choices.'},
{en:'proof', pos:'n', tag:'мысль', ru:'доказательство', src:'твоё письмо', ex:'He says it, but he has no proof.'},
{en:'weakness', pos:'n', tag:'чувства', ru:'слабость', src:'твоё письмо', ex:'Love is not a weakness.'},
{en:'shadow', pos:'n', tag:'мысль', ru:'тень', src:'твоё письмо', ex:'Jung writes about the shadow in every person.'},
{en:'plot', pos:'n', tag:'книги и кино', ru:'сюжет', src:'монолог', ex:'The game has a very interesting plot.'},
{en:'put up with', pos:'pv', tag:'действия', ru:'терпеть, мириться с', src:'твоё письмо', ex:"I can't put up with this noise."},
{en:'violence', pos:'n', tag:'мысль', ru:'насилие', src:'монолог', ex:'Ivan asks: is violence okay for a great goal?'},
{en:'have a lot in common', pos:'phr', tag:'люди', ru:'иметь много общего', src:'монолог', ex:'My brother and I have a lot in common.'},
{en:'power and madness', pos:'phr', tag:'мысль', ru:'безумие власти (власть и безумие)', src:'монолог', ex:"Macbeth is a play about power and madness."}
],

translate: [
{ru:'Моему брату нужен новый ноутбук.', a:['My brother needs a new laptop.', 'My brother needs a new notebook.', 'My brother needs a new computer.'], note:'Brother = he → needs, без is. Ноутбук один → a.'},
{ru:'Мои книги на полках у окна.', a:['My books are on the shelves by the window.', 'My books are on the shelves near the window.', 'My books are on the shelves next to the window.', "My books're on the shelves by the window."], note:'Тире = are. Полок много → shelves. У окна = by / near the window.'},
{ru:'Это хорошая книга, но концовка грустная.', a:["It's a good book, but the ending is sad.", "It's a good book but the ending is sad.", 'It is a good book, but the ending is sad.', "This is a good book, but the ending is sad.", "It's a good book, but its ending is sad.", "It's a good book, but the ending is very sad.", 'This book is good, but the ending is sad.', 'This book is good but the ending is sad.', "This book's good, but the ending is sad."], note:'Говоришь, что это за вещь → a good book. Концовка этой книги, понятно какая → the ending. This book is good тоже верно: так ты говоришь «эта книга хорошая» — оцениваешь книгу, про которую уже идёт речь.'},
{ru:'Это интересная мысль.', a:["That's an interesting thought.", "It's an interesting thought.", "That's an interesting idea.", "It's an interesting idea.", 'That is an interesting thought.', "That's an interesting point.", "This is an interesting idea.", "This is an interesting thought."], note:'Interesting с гласного звука → an. Ответ на чужие слова → that\'s.'},
{ru:'Одна из моих сестёр работает в Мюнхене.', a:['One of my sisters works in Munich.'], note:'Сестёр много → sisters. Работает одна → works. Два -s, перечитай концы слов.'},
{ru:'Я ищу свой телефон.', a:["I'm looking for my phone.", 'I am looking for my phone.', "I'm searching for my phone.", 'I am searching for my phone.', "I'm looking for my mobile.", "I'm looking for my cell phone."], note:'Ищу сейчас → am + -ing. Искать = look for, с for.'},
{ru:'Наша кошка любит спать на полке.', a:['Our cat likes sleeping on the shelf.', 'Our cat likes to sleep on the shelf.', 'Our cat loves sleeping on the shelf.', 'Our cat loves to sleep on the shelf.', 'Our cat likes sleeping on a shelf.', 'Our cat likes to sleep on a shelf.', 'Our cat likes sleeping on the shelves.'], note:'Глагол времени тут один: likes (Present Simple, cat = it → -s). Второй глагол после like не может стоять голым: likes sleep — ошибка. Он идёт как to sleep или sleeping. Sleeping здесь не Continuous, а «спаньё»: любит что? спать. Полка — поверхность → on.'},
{ru:'У этой игры очень интересный сюжет.', a:['This game has a very interesting plot.', "This game's plot is very interesting.", 'The plot of this game is very interesting.', 'This game has a really interesting plot.', 'This game has a very interesting story.', 'The story of this game is very interesting.'], note:'У игры есть → it has, game = it → has. Сюжет один, описываешь, какой → a very interesting plot.'}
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
task: 'Ответ Mr. X, 4 пункта по 2–3 предложения. 1) Его три вопроса: на каком языке ты читаешь философию, с кем говоришь о книгах, пользуешься ли ты сам уловками Аристотеля. 2) Его мысль: «желание сначала, выбор потом». Ты согласен? Начни с I see your point, but… или I agree. 3) Расскажи о книге, которую советуешь ему, одной: It\'s a book about… The main character is… 4) Твоя первая книга. Можно готовыми фразами: My first book was… I was … years old. В конце один вопрос ему. Перед отправкой перечитай концы слов: -s у he / she, -s у множественного.',
words: ['I read philosophy in…', 'I talk about books with…', 'I see your point, but…', "It's a book about…", 'My first book was… I was … years old.']
},

speak: {
task: '1 минута через Win+H: «A book I recommend». Назови книгу, скажи, что это за книга (It\'s a…), кто главный герой, что тебе нравится. Минимум два раза It\'s a…, один раз the main character и один раз has (The book has…).',
plan: ['I want to recommend…', "It's a book about…", 'The main character is… He / She wants…', 'The book has a… ending.', 'I recommend it to people who…']
},

think: `
<div class="rule"><b>Правило дня:</b> перед «Проверить» прочитай последние буквы каждого слова справа налево. Вчера так нашлись бы четыре промаха из шести.</div>
<p class="mute">«Предвосхищение основания» (begging the question) — уловка, которую трудно заметить. Ответ уже спрятан в вопросе или в доводе. «Он врёт, потому что он лжец»: довод повторяет вывод другими словами. Аристотель советовал простой тест: убери вывод из довода. Если от довода ничего не осталось, доказательства не было.</p>`
};
