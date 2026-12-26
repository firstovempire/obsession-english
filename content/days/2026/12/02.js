/* 2 декабря 2026, среда (день грамматики). Источник: отчёт за 01.12.2026 (100 мин, перевод 5/8 = 62%, разминка 0/5, тест дня 11/16, повторение 23%).
   Главное: в свободном письме like + -ing и «сейчас / обычно» стали верными, а в коротких переводах снова is works, is sleeping all day.
   Новые ошибки письма: listen an music, «сериал it is», What's do you, May you. Вопросы ученика: can + глагол, «Am I what» на слух, уровень книги. Тема недели: this / that / these / those. */
export default {
type: 'regular',
id: '2026-12-02', date: '2026-12-02',
related: ['demonstratives/agreement', 'to-be/or-verb'],
title: 'Один глагол, свой предлог',
focus: 'is + глагол не бывает · тире = is, без it · listen to, wait for · What do you think? · Can you…? · this is / these are',

fix: {ru:'Сейчас я слушаю эмбиент-музыку.', bad:'I am listening an ambient music', a:["I'm listening to ambient music now.", 'I am listening to ambient music now.', "Right now I'm listening to ambient music.", "Right now I am listening to ambient music.", "Now I'm listening to ambient music.", "I'm listening to ambient music right now.", "I'm listening to some ambient music now.", "I'm listening to ambient music."], note:'Две ошибки. 1) Listen всегда с to: listen to music, listen to me. 2) Music неисчисляемое, перед ним не бывает a / an, как перед «водой» или «работой».', from:'письма Mr. X, 1 декабря'},

tasks: [
{block:'Тренажёр автоматизма', min:20, d:'Открой <a href="#/grammar"><b>грамматику</b></a> → This / that / these / those → тренажёр на время. Гоняй, пока «на автомате» не станет больше половины вопросов. Вчера тест темы 86%: ошибки были в <b>these is</b> и <b>those peoples</b>. Если тренажёр уже на автомате, второй круг сделай по Present Simple.', field:'Сколько «на автомате» в начале → в конце:\n\nНа чём спотыкался:', rows:4},
{block:'5 своих предложений', min:10, d:'5 предложений о своей жизни на тему недели. Каждое по своему образцу, пиши про настоящие вещи вокруг тебя:<br>1) <i>This is my…</i> (то, что рядом, одно)<br>2) <i>These … are …</i> (рядом, много: these headphones, these books)<br>3) <i>That … is …</i> (далеко, одно, покажи рукой)<br>4) <i>Those … are …</i> (далеко, много)<br>5) реакция: <i>That\'s true / That\'s a good idea / That sounds great</i> на чью-то фразу (напиши и её).<br>Перед тем как вписать, найди в каждом главный глагол: он один? это is или are по числу?', field:'1.\n2.\n3.\n4.\n5.', rows:7},
{block:'Видео: охота на грамматику', min:20, d:'Infinity Train, <b>3 серия</b>, с английскими субтитрами. Выпиши 3 места, где встретились <b>this / that / these / those</b> (особенно that как реакция: That\'s…), и 2 места с <b>am / is / are + -ing</b> (что герой делает прямо сейчас). Рядом с каждым коротко: почему здесь именно это слово.<br><span class="mute">Shadowing сегодня по плану нет, он в четверг. Если хочется, повтори вчерашний отрывок со снеговиком 3 раза: в нём как раз «what she» = «вотч-ши» (разбор ниже).</span>', field:'this / that / these / those (3):\n\nis + -ing (2):', rows:7}
],

warmup: [
{ru:'Моя сестра живёт в Мюнхене и работает в банке.', a:['My sister lives in Munich and works in a bank.', 'My sister lives in Munich and works at a bank.', 'My sister lives in Munich and she works in a bank.', 'My sister lives in Munich and she works at a bank.', 'My sister lives in Munich, and she works in a bank.', 'My sister lives in Munich, and works in a bank.'], topic:'present-simple/s', note:'Вчера было «He is lives». Два глагола-действия (lives, works), и оба с -s. Никакого is: is не ставят перед глаголом-действием.'},
{ru:'Моя любимая игра — «Ведьмак 3».', a:['My favorite game is The Witcher 3.', 'My favourite game is The Witcher 3.', 'My favorite game is Witcher 3.', 'My favourite game is Witcher 3.'], topic:'to-be/need', note:'Русское тире = is. Подлежащее уже есть (my favorite game), второе it не нужно. Вчера было «My favourite TV series it is».'},
{ru:'Его собака спит на диване каждую ночь.', a:['His dog sleeps on the sofa every night.', 'His dog sleeps on the couch every night.', 'Every night his dog sleeps on the sofa.', 'Every night his dog sleeps on the couch.', 'Every night, his dog sleeps on the sofa.', 'Every night, his dog sleeps on the couch.'], topic:'present-simple/meaning', note:'Каждую ночь = привычка → sleeps. Не is sleeping: вчера «His cat is sleeping all day».'},
{ru:'Библиотека закрыта по понедельникам.', a:['The library is closed on Mondays.', 'On Mondays the library is closed.', 'On Mondays, the library is closed.'], topic:'to-be/need', note:'Closed = «закрытая», состояние → нужен is. The library: понятно какая, наша городская.'},
{ru:'Я обычно не работаю ночью.', a:["I don't usually work at night.", "I usually don't work at night.", 'I do not usually work at night.', 'I usually do not work at night.'], topic:'present-simple/negative', note:"Work глагол-действие → отрицание через don't, не через I'm not. At night без -s: вчера было «at nights»."}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 1 декабря.</b> Сильный день. 100 минут из 90, все блоки сделаны, перевод с первой попытки 62% — впервые выше цели недели. Письмо на 152 слова почти без вчерашних ошибок. Слабые места два: короткие переводы на скорости (разминка 0 из 5) и повторение фраз (23%).</p>
<p><b>Письмо тебе.</b> Неделю назад «like play» и «he is likes» были в каждом твоём тексте. Вчера в письме их не было ни разу: ты написал <i>I like working, I enjoy playing, I hate not understanding</i> — и сам этого, скорее всего, не заметил. Так и выглядит, как правило переезжает из головы в руку: сначала в длинном тексте, где есть время думать, потом в быстром переводе. Ты на середине этой дороги. Разминка 0 из 5 не значит «не умею», она значит «спешу». Сегодня одна задача: секунда паузы после каждого is. И ещё: ты споришь с Mr. X о Боэции по-английски через три недели после старта. Большинство людей за это время учит алфавит и названия фруктов. Держи темп.</p></div>
<p><b>Итог вчера.</b> 100 минут из 90, все блоки плана сделаны. Перевод с первой попытки <b>5 из 8 = 62%</b>. Это первый раз выше цели недели (60%). Разминка <b>0 из 5</b>, тест дня 11 из 16, повторение фраз 23%.</p>
<p><b>Главное открытие дня.</b> В письме и диктовке ты написал правильно всё, что мы разбирали вчера: <i>I like working, I enjoy playing, I like spending time, I hate not understanding</i>. Ни одного «like play» и ни одного «is likes». <i>I'm sitting at my desk</i> про сейчас, <i>Usually in the evenings I play</i> про привычку: оба верно. А в разминке те же темы провалены: <i>Erich is works</i>, <i>His cat is sleeping all day</i>, <i>I'm trying to read</i>. Вывод: когда ты думаешь о смысле (письмо), правило работает. Когда переводишь короткую фразу быстро, рука пишет «по-русски». Лечится только чек-листом перед «Проверить», без исключений.</p>

<h2>Разминка: что пошло не так</h2>
<div class="fix"><span><s>My friend Erich is works for an IT company</s> → <b>My friend Erich works in IT.</b></span><span class="mute"><b>is works</b> это два главных глагола. Works уже говорит «работает» и уже несёт -s. Is здесь лишний всегда, без исключений: <b>is + глагол-действие не бывает</b>. Is ставят перед состоянием (is tired), местом (is at home), профессией (is a programmer) или перед -ing. Потом ты написал <i>works in IT company</i>: если company, то <b>an</b> IT company, она одна из многих.</span></div>
<div class="fix"><span><s>Shops closes on Sundays</s> → <b>Shops are closed on Sundays.</b></span><span class="mute">Shops = много → -s у глагола не ставят (ты поставил его зеркально: closes). И «закрыты» здесь не действие «закрываются», а состояние «закрытые» → are closed.</span></div>
<div class="fix"><span><s>My favourite TV-series it is Breaking Bad</s> (ты отметил «считаю верным») → <b>My favourite TV series is Breaking Bad.</b></span><span class="mute">Это неверно, и важно понять почему. У предложения уже есть подлежащее: <b>my favourite TV series</b>. Ты добавил второе: <b>it</b>. Так получилось «мой любимый сериал он есть…». В русском тире заменяет «это есть», и рука пишет it is. По-английски тире = просто <b>is</b>. Ещё: TV series без дефиса. Кнопкой «мой вариант верный» пользуйся, только если уверен в каждом слове. Иначе ошибка не попадёт в повтор.</span></div>
<div class="fix"><span><s>His cat is sleeping an all day</s> → <b>His cat sleeps all day.</b></span><span class="mute">«Весь день» обычно, по жизни → привычка → sleeps. Is sleeping было бы, если бы кот спал прямо сейчас («Тише, кот спит»). И «an all day» не бывает: all day без артикля.</span></div>
<div class="fix"><span><s>I'm trying to read on the evening</s> → <b>I try to read in the evening.</b></span><span class="mute">По вечерам = регулярно → I try. Часть дня всегда с <b>in</b>: in the morning, in the evening. <b>at night</b> исключение: ночь с at.</span></div>
<div class="fix"><span><s>He is lives in Berlin</s> → <b>He lives in Berlin.</b></span><span class="mute">Тот же «is + глагол», третий раз за два дня. Зато <b>I'm not sure</b> с первой попытки: ошибка «I don't sure» уходит.</span></div>

<h2>Перевод</h2>
<div class="fix"><span><s>at nights</s> → <b>at night</b></span><span class="mute">At night устойчивое выражение и всегда без -s, даже если «по ночам» (каждую ночь).</span></div>
<div class="fix"><span><s>I have a new job! It's great</s> → <b>That's great!</b></span><span class="mute">Реакция на слова собеседника всегда <b>that</b>. It был бы, если бы ты описывал саму работу: I have a new job. It is in Hamburg.</span></div>
<div class="fix"><span><s>Who is you favorite phylosopher</s> → <b>Who is your favorite philosopher?</b></span><span class="mute">you = ты, your = твой. Philosopher через <b>ph-i</b>: phil-o-sopher (phil = любовь, soph = мудрость).</span></div>
<p class="mute">Верно с первой попытки и хорошо: <b>Look, Erich is walking near the river</b> (сейчас), <b>He reads books every evening</b> (привычка), <b>My cat hates these dogs</b>, <b>It's about war</b>, <b>Those shops don't work on Sundays</b>.</p>

<h2>Тест дня: 5 ошибок</h2>
<div class="fix"><span><s>Why does the shop closed?</s> → <b>Why is the shop closed?</b></span><span class="mute">Does помогает только глаголу-действию. Closed это «закрытый», состояние, его вопрос строится через is.</span></div>
<div class="fix"><span><s>He works as the teacher.</s> → <b>He works as a teacher.</b></span><span class="mute">Профессия = один из многих → a. The только если все знают, о каком единственном учителе речь.</span></div>
<div class="fix"><span><s>These is my friend Erich.</s> → <b>This is my friend Erich.</b></span><span class="mute">These = эти, много, и после него только are. Один человек → this is. Пара всегда вместе: <b>this is</b>, <b>these are</b>.</span></div>
<div class="fix"><span><s>in noon</s> → <b>at noon</b> · <s>Those peoples</s> → <b>Those people</b></span><span class="mute">Точка на часах (noon, 6 o'clock, midnight) → at. People уже множественное число («люди»), peoples значит «народы».</span></div>

<h2>Твоё письмо: каждая ошибка и почему</h2>
<p class="mute">Сначала хорошее: <b>I like working on my projects. I enjoy playing GTA 6. I like spending time with my friends.</b> Все три идеально. <b>I hate not understanding something new</b>: сильная фраза, и грамматика верная. <b>Games are a new kind of art</b>: верно.</p>
<div class="fix"><span><s>I am listening an ambient music which album is called…</s> → <b>I'm listening to ambient music. The album is called…</b></span><span class="mute">1) <b>listen to</b>: у listen свой предлог, без него нельзя (как по-русски «слушать» без него можно, а по-английски нет). 2) <b>music</b> неисчисляемое: нельзя посчитать «одна музыка, две музыки», поэтому a / an перед ним не ставят. 3) <i>which album is called</i> по-английски так не связывают. Проще двумя предложениями: The album is called… или одним: …music from an album called «…».</span></div>
<div class="fix"><span><s>GTA 6 погружает нас to criminal atmosphere that we feel mad situations</s> → <b>GTA 6 takes us into a criminal world, where we live through crazy situations.</b></span><span class="mute">«Погружает» проще всего сказать <b>takes us into</b> (берёт нас внутрь). Книжный вариант: immerses us in. «Где мы переживаем» про место → <b>where</b>, не that. Mad по-британски «безумный», но чаще скажут <b>crazy</b>. Ещё: <i>usually our life is boring</i> → <b>our life is usually boring</b>: usually ставят после is.</span></div>
<div class="fix"><span><s>you've got to watch about RDR2</s> → <b>you've got to watch a video about RDR2</b> / <b>you've got to see RDR2</b></span><span class="mute">Watch about не бывает. Watch что-то: watch a video, watch a film. About идёт после того, что смотришь: a video about RDR2.</span></div>
<div class="fix"><span><s>It's hard and takes your time.</s> → <b>It's hard and takes a lot of time.</b></span><span class="mute">Грамматика верная. Takes your time по-английски значит «не спешишь» (take your time = не торопись). Отнимает много времени → takes a lot of time.</span></div>
<div class="fix"><span><s>So I по уши in tasks.</s> → <b>So I'm up to my ears in work.</b></span><span class="mute">Есть точно такое же выражение: <b>up to my ears</b> = «по уши». С to be: I<b>'m</b> up to my ears. Добавил в фразы дня.</span></div>
<div class="fix"><span><s>That's thought about money and your mind is simple.</s> → <b>His idea about money and the mind is too simple.</b></span><span class="mute"><b>That's thought</b> значит «это думается», грамматически сломано. Мысль = <b>idea</b> или <b>thought</b> как существительное: his idea, this thought. Слишком простая → <b>too simple</b>. Mr. X сегодня отвечает на это.</span></div>
<div class="fix"><span><s>May you write more sentences about Boethius?</s> → <b>Can you write more about Boethius?</b></span><span class="mute">Просьба к другому человеку: <b>Can you…?</b> или вежливее <b>Could you…?</b> May используется только с I / we: May I come in? «May you» никто не говорит.</span></div>
<div class="fix"><span><s>What's do you think about electronic books?</s> → <b>What do you think about e-books?</b></span><span class="mute">What's = what is. А думать (think) глагол-действие, вопрос к нему через do. Is и do в одном вопросе не встречаются, это та же пара «is + глагол». Электронные книги чаще называют <b>e-books</b>.</span></div>

<h2>Диктовка</h2>
<p class="mute">Простое и Continuous выбраны идеально: <i>Usually in the evenings I play… But right now I'm sitting…</i> Это ровно задание. Две правки: <b>meeting with my friends</b> → <b>meeting my friends</b> (meet без with, если просто «встречаться с друзьями») и снова <b>listening to music</b>, <b>The album is called…</b> (у тебя «album called» без is).</p>

<h2>Чтение: твои ответы и вопрос про can</h2>
<p class="mute">Все четыре наблюдения верные. <b>You and the nurses are very kind</b> особенно хорошо: подлежащее из двух (you + nurses) → are, и после are прилагательное. Это та самая ошибка «The keys is», которую ты теперь видишь в чужом тексте. <b>I want them to help you</b>: после want кто-то + to + глагол, точно.</p>
<div class="fix"><span><b>Вопрос: после can всегда инфинитив?</b> Да.</span><span class="mute">После can всегда голый глагол, без to и без -s: I can stay, he can stay (не can stays, не can to stay). Can сам ни Simple, ни Continuous, у него нет -ing. Поэтому «I can't stay here anymore» значит и «вообще больше не могу», и «сейчас больше не могу»: смысл даёт ситуация. Can отдельная тема у нас скоро, после this / these.</span></div>
<div class="fix"><span><b>Повышать уровень книги?</b> Да.</span><span class="mute">Ты почти не переводишь слова, значит Stage 1 для тебя уже лёгкое чтение. По правилу этапа нужно две книги, но правило про скорость, а не про ритуал. Дочитай The Elephant Man (осталось немного) и бери <b>Sherlock Holmes Short Stories</b>, Oxford Bookworms Stage 2. Каждый рассказ на 2–3 дня, в нём уже есть прошедшее время и диалоги.</span></div>
<div class="fix"><span><s>This chapter about how…</s> → <b>This chapter is about how…</b> · <s>everything wasn't talking to him</s> → <b>nobody talked to him</b> · <s>he was an ugly</s> → <b>he was ugly</b> · <s>Queen was visited him</s> → <b>the Queen visited him</b> · <s>a letter with present</s> → <b>a letter with a present</b></span><span class="mute">1) Снова пропуск is: «глава о том» → chapter <b>is</b> about. 2) Everything = «всё» (вещи), про людей nobody = «никто». 3) Ugly прилагательное, a не нужно (как was sad). 4) <b>was visited</b> значит «был посещён» (его посетили), а с подлежащим Queen нужно просто visited. The Queen: королева одна, все знают какая. 5) Present = подарок, один → a present.</span></div>

<h2>Shadowing: транскрибатор прав</h2>
<div class="fix"><span>Ты слышишь «I didn't watch you looks like», а написано <b>I don't know what she looks like, though</b>.</span><span class="mute">Слышишь ты верно, а понимаешь неверно, и это лучший урок за неделю. В быстрой речи звуки сливаются. <b>t + sh</b> (what she) звучит как «вотч-ши»: отсюда твоё «watch». <b>don't know</b> сжимается до «доно» / «динэ»: отсюда «didn't». А смысл «я не знаю, как она выглядит» = I don't know <b>what she looks like</b>. Он ищет маму и не знает, как она выглядит, поэтому спрашивает каждого встречного: «Are you my mom?» Your «you» не сходится с looks: было бы «what you look like», без -s. Значит, там she.</span></div>
<div class="fix"><span><b>Am I what?</b> → последний звук «ть→ч»</span><span class="mute">Так и есть: <b>t + y</b> и <b>t + sh</b> в американской речи дают «ч». What you → «вотчу» (отсюда Whatcha), Don't you → «доунчу», Got you → «гоча». Запомни это правило, оно откроет тебе половину быстрой речи.</span></div>
<p class="mute">Промахи <b>release of</b>, <b>have</b>, <b>I'm</b>: всё это безударные служебные слова, как мы и говорили. Тактика та же: достраивай их по грамматике (You ___ really good speech recognition: нужен глагол → have).</p>

<h2>Повторение фраз: 23%</h2>
<p class="mute">13 из 30 не вспомнил, и время 26 минут вместо 10. Половина «не вспомнил» это фразы с грамматикой, которую мы не проходили: won't, gonna, didn't, can't put up with. Твою претензию я помню, и таблицу перед повторением сделаю. А пока самые трудные разобраны в теории ниже, в пункте 6: прочитай перед повторением, станет легче.</p>`,

theory: `
<h2>1. Is + глагол не бывает. Никогда</h2>
<p>У тебя за два дня: <i>is works, is lives, are work, is likes</i>. Причина одна: русское «он есть работает» не существует, но рука ставит is «для надёжности».</p>
<table class="ex">
<tr><td>is + <b>кто / какой / где</b></td><td>Paul <b>is</b> a doctor. · The room <b>is</b> cold. · Mum <b>is</b> in the kitchen.</td></tr>
<tr><td>is + глагол с <b>-ing</b></td><td>Paul <b>is</b> cooking right now.</td></tr>
<tr><td>глагол-действие <b>без is</b></td><td>Paul <b>cooks</b> every Sunday.</td></tr>
</table>
<div class="rule">Проверка перед «Проверить»: после is стоит глагол? У него есть -ing? Нет → <b>убери is</b>.</div>

<h2>2. Русское тире = is, без it</h2>
<p>«Мой город — Мюнхен». По-английски тире превращается в <b>is</b>, а подлежащее уже есть, второе не нужно.</p>
<table class="ex">
<tr><td>Мой любимый цвет — чёрный.</td><td>My favorite color <b>is</b> black. <span class="mute">(не <s>color it is</s>)</span></td></tr>
<tr><td>Это — «Ведьмак».</td><td><b>It's</b> The Witcher. <span class="mute">(подлежащего нет, тогда it нужен)</span></td></tr>
</table>
<div class="rule">Перед is уже есть подлежащее (существительное)? Тогда никакого it.</div>

<h2>3. Глаголы со своим предлогом</h2>
<p>Некоторые глаголы без своего предлога не стоят. Учи их парой, как одно слово:</p>
<table class="ex">
<tr><td><b>listen to</b></td><td>I listen <b>to</b> podcasts in the car.</td></tr>
<tr><td><b>look at</b></td><td>Look <b>at</b> this photo!</td></tr>
<tr><td><b>wait for</b></td><td>We wait <b>for</b> the tram here.</td></tr>
<tr><td><b>think about</b></td><td>I often think <b>about</b> my future.</td></tr>
<tr><td><b>talk to / about</b></td><td>She talks <b>to</b> her cat. · Let's talk <b>about</b> games.</td></tr>
</table>
<div class="trap"><b>watch</b> и <b>see</b> без предлога: watch a film, see a doctor. «Смотреть про» = watch a video <b>about</b>…</div>

<h2>4. Неисчисляемые: без a / an и без -s</h2>
<p>То, что нельзя посчитать штуками: <b>music, water, work, advice, information, money</b>. Перед ними не бывает a / an, и -s у них нет.</p>
<table class="ex">
<tr><td>Мне нравится спокойная музыка.</td><td>I like calm <b>music</b>. <span class="mute">(не <s>a calm music</s>)</span></td></tr>
<tr><td>Это хороший совет.</td><td>That's good <b>advice</b>. <span class="mute">(не <s>a good advice</s>)</span></td></tr>
</table>
<p class="mute">Можно сказать «эта музыка»: <b>this music</b> (this, не these: она одна масса). Подробно тема some / any / much будет на уровне A2.</p>

<h2>5. Вопрос и просьба</h2>
<table class="ex">
<tr><td>Что ты думаешь о…?</td><td><b>What do you think about</b> e-readers? <span class="mute">(think действие → do; is и do вместе не ставят)</span></td></tr>
<tr><td>Можешь…? (просьба)</td><td><b>Can you</b> help me? · вежливее <b>Could you</b> help me?</td></tr>
<tr><td>Можно мне…?</td><td><b>May I</b> ask a question? <span class="mute">(may только с I / we)</span></td></tr>
</table>
<div class="trap"><s>What's do you…</s> · <s>Are you think…</s> · <s>May you…</s> Все три неверны.</div>

<h2>6. Трудные фразы из повторения: что в них за конструкция</h2>
<p class="mute">Их грамматику мы ещё не проходили, поэтому они и не запоминаются. Не учи их как набор звуков: пойми, из чего они сделаны.</p>
<table class="ex">
<tr><td>I can't put up with this anymore.</td><td><b>put up with</b> = терпеть, один глагол из трёх слов. can't + голый глагол. anymore = «больше (не)».</td></tr>
<tr><td>You won't have to wait.</td><td><b>won't</b> = will not, будущее «не будет». have to = «надо». Целиком: «тебе не придётся ждать».</td></tr>
<tr><td>I'm gonna work.</td><td><b>gonna</b> = going to, разговорное «собираюсь». «Я собираюсь работать».</td></tr>
<tr><td>You didn't have anything to do with that.</td><td><b>didn't</b> = did not, прошедшее. have nothing / anything to do with = «не иметь отношения к». «Ты тут был ни при чём».</td></tr>
<tr><td>What does your day look like?</td><td><b>look like</b> = выглядеть как. Day = it → does. «Как выглядит твой день?»</td></tr>
<tr><td>Learning a language takes time.</td><td><b>Learning</b> = «изучение» (-ing как существительное, как вчера). takes time = «требует времени».</td></tr>
<tr><td>What's that called in English?</td><td>is called = «называется». «Как это называется по-английски?»</td></tr>
</table>

<h2>7. This is, these are: всегда парой</h2>
<table class="ex">
<tr><td>одно</td><td><b>This is</b> my laptop. · <b>That is</b> our neighbor.</td></tr>
<tr><td>много</td><td><b>These are</b> my notes. · <b>Those are</b> old maps.</td></tr>
</table>
<div class="rule">These / those → только are. People, children уже множественное: <b>those people are</b>, <b>these children are</b>.</div>`,

quiz: [
{q:'My neighbor ___ in a hospital at night.', ru:'Мой сосед работает в больнице по ночам.', err:'be-verb', a:'works', w:{
 'works':'Сосед = he, работает регулярно → Present Simple с -s. Никакого is: перед глаголом-действием is не ставят.',
 'is works':'Два главных глагола: is и works. Is + глагол-действие не бывает никогда. Ровно твоя вчерашняя ошибка «Erich is works».',
 'is work':'Is и голый глагол тоже нельзя. Либо works (обычно), либо is working (прямо сейчас).',
 'is working':'Is working значит «прямо сейчас, в эту минуту». At night здесь про привычку: он вообще работает по ночам → works.',
 'work':'Без -s только для I / you / we / they. Сосед один = he → works.',
 'are works':'Are для нескольких, и снова два глагола. Нужно просто works.',
 'does works':'Does ставят в вопросе и отрицании, и тогда глагол без -s. В обычном утверждении does не нужен.'}},

{q:'Какое предложение верное?', ru:'Мой любимый напиток — кофе.', err:'double-subject', a:'My favorite drink is coffee.', w:{
 'My favorite drink is coffee.':'Подлежащее my favorite drink, тире превращается в is. Всё.',
 'My favorite drink it is coffee.':'Два подлежащих: drink и it. «Мой любимый напиток он есть кофе». Русское тире даёт соблазн вставить it. Твоя ошибка «TV series it is».',
 'My favorite drink — coffee.':'Без глагола. В английском предложении всегда есть глагол, тире его не заменяет.',
 'My favorite drink is a coffee.':'Coffee как напиток вообще неисчисляемое, без a. «A coffee» говорят, только заказывая одну чашку.',
 'My favorites drink is coffee.':'Favorite прилагательное, -s у него не бывает.',
 'It is my favorite drink coffee.':'Порядок слов сломан: подлежащее, потом is, потом остальное. My favorite drink is coffee.',
 'My favorite drink are coffee.':'Drink один → is, не are.'}},

{q:'Please be quiet. I ___ to a podcast.', ru:'Пожалуйста, тише. Я слушаю подкаст.', err:'verb-prep', a:"'m listening", w:{
 "'m listening":'Прямо сейчас → am + -ing. И listen всегда с to: listening to a podcast.',
 "'m listening at":'Listen at не бывает. Listen to, look at: у каждого глагола свой предлог.',
 'listen':'Без am: это была бы привычка (I listen to podcasts every day). «Тише» значит сейчас.',
 "'m listen":'Am + голый глагол нельзя. Am + listening.',
 "'m hearing":'Hear = слышать (звук сам приходит), listen = слушать (специально). Подкаст слушают: listen.',
 'listening':'Без am в предложении нет главного глагола. Нужно I am listening.',
 "'m listening on":'On здесь лишний: listening to a podcast.'}},

{q:'I like ___ music when I work.', ru:'Я люблю спокойную музыку, когда работаю.', err:'uncount-a', a:'calm', w:{
 'calm':'Music неисчисляемое: без a и без -s. Просто calm music.',
 'a calm':'A перед music не ставят: музыку не считают штуками. Как не говорят «a water». Твоя ошибка «an ambient music».',
 'calm musics':'Music не бывает во множественном числе. И ты уже написал music после пропуска: тут лишнее слово.',
 'the calm':'The = «та самая, конкретная». Говоришь о музыке вообще, какая нравится → без the.',
 'an calm':'An ставят перед гласным звуком, и вообще артикль перед music не нужен.',
 'calms':'Calm прилагательное, -s у прилагательных не бывает.',
 'one calm':'One = «одну штуку». Музыку штуками не считают.'}},

{q:'What ___ about my new haircut?', ru:'Что ты думаешь о моей новой стрижке?', err:'question-form', a:'do you think', w:{
 'do you think':'Think глагол-действие → вопрос через do: What do you think…?',
 "'s do you think":'What\'s = what is. Is и do в одном вопросе не бывают. Твоя ошибка «What\'s do you think».',
 'are you think':'Are + голый глагол нельзя. С think только do.',
 'you think':'Без do это утверждение, не вопрос. В вопросе do встаёт перед you.',
 'does you think':'Does для he / she / it. С you → do.',
 'is you thinking':'Is для he / she / it, и «what are you thinking» значит «о чём ты сейчас думаешь», не мнение.',
 'do you thinks':'После do глагол всегда голый: think, без -s.'}},

{q:'___ help me with this box, please?', ru:'Можешь помочь мне с этой коробкой?', err:'question-form', a:'Can you', w:{
 'Can you':'Просьба к другому → Can you…? Вежливее Could you…?',
 'May you':'May только с I / we: May I come in? «May you» по-английски не говорят. Твоя ошибка из письма.',
 'Do you can':'Can сам строит вопрос, do ему не нужен: Can you…?',
 'You can':'Это утверждение «ты можешь». В вопросе can встаёт первым.',
 'Are you can':'Are и can вместе не бывают. Просто Can you…?',
 'Can you to':'После can голый глагол без to: can help.',
 'Could you to':'Could тоже без to: Could you help…?'}},

{q:'Look! The children ___ in the snow.', ru:'Смотри! Дети играют в снегу.', err:'cont-habit / plural-verb', a:'are playing', w:{
 'are playing':'Look! = прямо сейчас → are + -ing. Children уже множественное (дети) → are.',
 'is playing':'Children = они, много → are. Is только для одного.',
 'play':'Play без are: это привычка «играют вообще». А Look! значит прямо сейчас.',
 'plays':'Plays для одного и для привычки. Здесь много детей и сейчас.',
 'are play':'Are + голый глагол нельзя. Are + playing.',
 'playing':'Без are нет главного глагола.',
 'is plays':'Два глагола и не то число.'}},

{q:'My sister ___ coffee. She drinks only tea.', ru:'Моя сестра не пьёт кофе. Она пьёт только чай.', err:'do-be / be-verb', a:"doesn't drink", w:{
 "doesn't drink":'Drink действие → отрицание через doesn\'t. Sister = she → does, а -s уходит в does: drink без -s.',
 "isn't drink":'Isn\'t для состояний (She isn\'t tired). С действием только doesn\'t.',
 "doesn't drinks":'После doesn\'t глагол голый. -s уже в does.',
 "don't drink":'Don\'t для I / you / we / they. She → doesn\'t.',
 'not drinks':'Not сам по себе не строит отрицание глагола-действия. Нужен doesn\'t.',
 "isn't drinking":'Isn\'t drinking = «прямо сейчас не пьёт». А «она только чай пьёт» про привычку → doesn\'t drink.',
 'no drink':'No ставят перед существительным (no coffee), не перед глаголом.'}},

{q:'Какое предложение верное?', ru:'Те люди — мои соседи.', err:'plural-verb / demonstratives', a:'Those people are my neighbors.', w:{
 'Those people are my neighbors.':'People = они → those и are. Neighbors с -s: соседей много.',
 'Those people is my neighbors.':'People множественное → are.',
 'That people are my neighbors.':'That для одного. People всегда много → those.',
 'Those peoples are my neighbors.':'Peoples = народы. Люди = people, без -s.',
 'Those people are my neighbor.':'Людей много, значит и соседей много: neighbors.',
 'These people is my neighbors.':'These + is не бывает. These / those только с are. И «те» это далеко → those.',
 'Those people they are my neighbors.':'Лишнее they: подлежащее уже есть (those people).'}},

{q:'We meet ___ 7 o\'clock ___ the evening.', ru:'Мы встречаемся в 7 вечера.', err:'prep', a:'at / in', w:{
 'at / in':'Точка на часах → at 7. Часть дня → in the evening.',
 'in / in':'7 o\'clock это точка, не период → at.',
 'at / at':'At the evening неверно. Части дня с in: in the morning, in the evening. Только at night.',
 'on / in':'On для дней (on Monday). Для времени на часах at.',
 'at / on':'On the evening говорят только про конкретный вечер с днём: on Monday evening. Просто «вечером» → in the evening.',
 'in / at':'Наоборот: at для часов, in для части дня.',
 'on / at':'Оба неверно: at 7, in the evening.'}},

{q:'Who is your favorite ___?', ru:'Кто твой любимый писатель?', err:'typos', a:'writer', w:{
 'writer':'Writer: wr в начале, w не читается. Кто = who, верно.',
 'wraiter':'Лишняя a: так звучит, но пишется writer.',
 'writter':'Одна t: writer. Двойная только в written.',
 'riter':'W в начале пишется, хоть и не читается: writer, write, wrong.',
 'writers':'Любимый один → writer. И is в вопросе стоит для одного.',
 'write':'Write = писать (глагол). Писатель = writer.'}},

{q:'Look ___ this photo! That\'s my old school.', ru:'Посмотри на это фото! Это моя старая школа.', err:'verb-prep', a:'at', w:{
 'at':'Look at = смотреть на что-то. Свой предлог у look всегда at.',
 'on':'По-русски «на», и рука пишет on. Но look on не значит «посмотри на фото». Только look at.',
 'to':'To у listen (listen to). У look at.',
 '—':'Look без предлога значит «смотри!» само по себе. Если есть на что, нужен at.',
 'for':'Look for = искать. Посмотреть на фото → look at.',
 'in':'Look in = заглянуть внутрь (look in the box). На фото → at.'}},

{q:'This book is very long, ___ really interesting.', ru:'Эта книга очень длинная, но очень интересная.', err:'no-subject / be-missing', a:"but it's", w:{
 "but it's":'После but новая часть предложения: нужно подлежащее (it = книга) и is. But it\'s really interesting.',
 'but is':'Is без подлежащего. По-русски «но интересная» можно, по-английски нужно it.',
 'but it':'It без is: нет глагола.',
 "but that's":'That для реакции и указания. Книгу уже назвали, она тут «она» → it.',
 'but its':'Its = «её, его» (принадлежность). It\'s = it is.',
 'but':'Нет ни подлежащего, ни глагола: «но очень интересная». Нужно it\'s.',
 "but it's a":'A перед really interesting не нужен: тут нет существительного (a really interesting book было бы можно).'}},

{q:'These shoes ___ very comfortable.', ru:'Эти ботинки очень удобные.', err:'demonstratives / plural-verb', a:'are', w:{
 'are':'Shoes множественное, these → are. Comfortable прилагательное, перед ним нужен глагол to be.',
 'is':'These не бывает с is. Ботинки (пара) по-английски всегда множественное: shoes.',
 '—':'Без are нет глагола. По-русски «ботинки удобные» можно, по-английски нет.',
 'am':'Am только с I.',
 'are a':'A перед прилагательным без существительного не ставят: they are comfortable.',
 'be':'Be сам не стоит: нужна форма по числу → are.'}}
],

phrases: [
{en:"I'm up to my ears in work.", ru:'Я по уши в работе.', note:'up to my ears = по уши, с to be: I\'m'},
{en:"What's your opinion?", ru:'Каково твоё мнение?', note:"what's = what is; с opinion нужен is, а с think нужен do"},
{ctx:'тема уже названа → it', en:'Could you tell me more about it?', ru:'Не мог бы ты рассказать об этом подробнее?', note:'«не мог бы» → could you, «можешь» → can you; may you не бывает'},
{en:'I usually listen to music when I work.', ru:'Обычно я слушаю музыку, когда работаю.', note:'listen to; music без a'},
{en:'Take your time.', ru:'Не торопись.', note:'не «отнимает время»'},
{en:"I don't know what she looks like.", ru:'Я не знаю, как она выглядит.', note:'на слух: «ай доно вотч-ши лукс лайк»'}
],

translate: [
{ru:'Мой брат сейчас слушает музыку.', a:['My brother is listening to music now.', 'My brother is listening to music right now.', 'Right now my brother is listening to music.', 'Now my brother is listening to music.', "My brother's listening to music now.", 'Right now, my brother is listening to music.'], note:'Сейчас → is + -ing. Listen to, и без a перед music.'},
{ru:'Каждое утро я слушаю подкасты.', a:['Every morning I listen to podcasts.', 'I listen to podcasts every morning.', 'Every morning, I listen to podcasts.'], note:'Каждое утро = привычка → I listen, без am. Предлог to обязателен.'},
{ru:'Мой любимый город — Бостон.', a:['My favorite city is Boston.', 'My favourite city is Boston.', 'My favorite town is Boston.', 'My favourite town is Boston.'], note:'Тире = is. Никакого it после city.'},
{ru:'Он живёт в Гамбурге и учит немецкий.', a:['He lives in Hamburg and learns German.', 'He lives in Hamburg and studies German.', 'He lives in Hamburg and is learning German.', 'He lives in Hamburg and is studying German.', 'He lives in Hamburg, and he learns German.', 'He lives in Hamburg, and he studies German.', 'He lives in Hamburg and he is learning German.'], note:'Lives и learns, оба с -s, без is. «Is learning» тоже верно, если в эти дни (временно).'},
{ru:'Что ты думаешь об этой книге?', a:['What do you think about this book?', 'What do you think of this book?'], note:'Think действие → do. Не what\'s do. This book: одна и рядом.'},
{ru:'Можешь написать мне больше об этом?', a:['Can you write me more about it?', 'Could you write me more about it?', 'Can you write more about it?', 'Could you write more about it?', 'Can you write more about this?', 'Could you write more about this?', 'Can you write to me more about it?', 'Could you write to me more about it?'], note:'Просьба → can / could you. May you не говорят.'},
{ru:'Эти люди всегда ждут автобус здесь.', a:['These people always wait for the bus here.', 'These people always wait for a bus here.', 'These people always wait here for the bus.', 'These people always wait here for a bus.'], note:'People = они → wait без -s. Wait for: свой предлог. Always перед глаголом.'},
{ru:'Эта музыка очень спокойная.', a:['This music is very calm.', 'This music is very quiet.', 'This music is very peaceful.', 'This music is very relaxing.'], note:'Music одна масса → this и is. Без a.'}
],

letter: {
from: 'Mr. X',
text: `Hi!

You like GTA 6 and you don't hate English. Good! I'm happy about the second one.

So, e-books. Here is a secret: I have an e-reader. My sister gives it to me every birthday, a new one, and every year I say "no, thank you". But at night, in bed, I use it. It's light and it has a little lamp. Please don't tell my customers. In my shop I sell paper books, and paper books smell like old wood and coffee. An e-reader smells like nothing.

Now, Boethius. You say his idea is too simple. Maybe you're right. But simple is not easy. "Money goes away, your mind stays" is very simple. To live like that, when you lose your money, is very hard.

He is my favorite for a personal reason. Ten years ago I lost my job. I worked in a big office, with a lot of money and no free time. One day, no job. I was very angry. A friend gave me Boethius, a little old book. I read it in one night. After that I opened my bookshop. So Boethius gave me this life, in a way.

Your music sounds interesting: "The Universe owes you nothing". That's very stoic! Seneca and Boethius say the same thing.

Now my questions. What is your project? What are you working on these days? Do you read paper books or e-books? And in your games, who is your favorite character, and why?

Take care,
X

P.S. Plato is looking at me right now. He wants his dinner. That's all for today!`,
gloss: [['the second one','второе (из двух)'],['an e-reader','электронная читалка'],['every birthday','на каждый день рождения'],['light','лёгкий'],['customers','покупатели'],['smell like','пахнуть как'],['simple is not easy','простое не значит лёгкое'],['stays','остаётся'],['for a personal reason','по личной причине'],['lost · worked · was · gave · read · opened','потерял · работал · был · дал · прочитал · открыл (прошедшее время, тема впереди)'],['in a way','в каком-то смысле'],['owes you nothing','ничего тебе не должна'],['P.S.','постскриптум, приписка в конце']]
},

write: {
task: 'Ответь Mr. X. 1) Твой проект: что это, что ты делаешь в нём обычно и над чем работаешь в эти дни (I usually… · These days I\'m working on…). 2) Бумажные книги или электронные: что ты читаешь и почему (минимум одна фраза с listen to или look at). 3) Твой любимый персонаж игры: кто он, какой он, почему нравится (про уже названного персонажа пиши he / she, не that). 4) Ответь на «simple is not easy»: That\'s true / That\'s not true + почему. 5) 2 вопроса ему, оба с do you или can you. Перед отправкой проверь каждое предложение: нет ли is перед глаголом-действием и нет ли it после подлежащего.',
words: ["These days I'm working on…", 'I usually…', 'I listen to…', 'What do you think about…?', 'Could you…?', "That's true / That's not true", "I'm up to my ears in…"]
},

speak: {
task: 'Говори 2 минуты через Win+H: «My project». Что это за проект, что ты делаешь в нём обычно (Present Simple), над чем работаешь сейчас (am + -ing), что в нём трудно. В тексте диктовки проверь: нет ли is перед обычным глаголом, есть ли to после listen и at после look.',
plan: ['My project is…', 'Usually I… every day.', "These days I'm working on…", "It's hard because…", 'What do you think about my idea?']
},

think: `
<div class="rule"><b>Охота на «is + глагол».</b> Сегодня, когда пишешь что угодно по-английски (перевод, письмо, сообщения), после каждого is / are / am бери паузу на секунду: что дальше? Существительное, прилагательное, место или -ing → оставляешь. Обычный глагол → стираешь is. Цель на сегодня: ни одного «is works» в отчёте.</div>
<div class="rule"><b>Вопрос философу.</b> Mr. X говорит: «simple is not easy». Вспомни что-то простое, что тебе даётся трудно (рано вставать, учить каждый день, не спешить в переводе).<br>
3–4 предложения: <i>For me, … is simple, but it isn't easy, because… I think Mr. X is right / wrong.</i></div>
<p class="mute">Ответ запиши в поле «Трудно / выписал», я проверю.</p>`
};
