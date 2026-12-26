/* 3 декабря 2026, четверг. Короткий день по просьбе ученика: среда (02.12) не сделана, был только 30 минут чтения (дочитал The Elephant Man).
   Задания среды, урезанные вдвое: свой план дня (plan) вместо четверга по расписанию, ~55 минут.
   Материал тот же, что в модуле 02.12 (is + глагол, тире = is, listen to / look at, вопрос и просьба, this is / these are), но тест, перевод и разминка новые. */
export default {
type: 'regular',
id: '2026-12-03', date: '2026-12-03',
related: ['demonstratives/agreement', 'to-be/or-verb'],
title: 'Половина среды',
focus: 'короткий день · is + глагол не бывает · тире = is · listen to, look at · What do you think? · Can you…?',

plan: {theme: 'Короткий день: половина среды', note: 'Задания среды вдвое короче. Лучше сделать половину, чем ничего.', blocks: [
  {min:10, t:'Повторение фраз', d:'Не больше 12 карточек: сайт сам остановит.', g:'srs', href:'#/review'},
  {min:12, t:'Модуль дня', d:'Разбор → грамматика → тест дня → перевод (4 предложения).', g:'grammar', href:'#/day/next'},
  {min:8, t:'Mr. X: письмо', d:'Прочитать письмо вслух и ответить на 3 вопроса. Говорение сегодня 1 минута.', g:'writing', href:'#/day/let'},
  {min:10, t:'Тренажёр автоматизма', d:'This / that / these / those на время, 10 минут.', g:'grammar', href:'#/drill'},
  {min:5, t:'3 своих предложения', d:'This is / these are / that\'s — про то, что вокруг тебя.', g:'grammar'},
  {min:10, t:'Видео: охота на грамматику', d:'Половина серии, найти 3 места с темой недели.', g:'video'},
]},

fix: {ru:'Что ты думаешь об электронных книгах?', bad:"What's do you think about electronic books?", a:['What do you think about e-books?', 'What do you think about electronic books?', 'What do you think of e-books?', 'What do you think of electronic books?', 'What do you think about ebooks?'], note:"What's = what is. Think глагол-действие, вопрос к нему через do. Is и do в одном вопросе не встречаются.", from:'письма Mr. X, 1 декабря'},

tasks: [
{block:'Тренажёр автоматизма', min:10, d:'<a class="btn sm" href="#/g/demonstratives/drill">Открыть тренажёр this / that / these / those →</a><br><br>10 минут, не больше. Перед стартом запиши, сколько «на автомате» (цифра вверху тренажёра), в конце запиши ещё раз. Главное: <b>these / those только с are</b>, <b>people</b> уже множественное.', field:'На автомате в начале → в конце:\n\nНа чём спотыкался:', rows:3},
{block:'3 своих предложения', min:5, d:'Про настоящие вещи вокруг тебя, каждое по своему образцу:<br>1) <i>This is my…</i> (одно, рядом)<br>2) <i>These … are …</i> (много, рядом)<br>3) реакция на чью-то фразу: <i>That\'s true / That sounds great</i> (напиши и саму фразу).<br>Перед тем как вписать: главный глагол один? is или are по числу?', field:'1.\n2.\n3.', rows:4},
{block:'Видео: охота на грамматику', min:10, d:'Infinity Train, <b>3 серия, первая половина</b> (минут 10), с английскими субтитрами. Выпиши <b>2 места</b> с this / that / these / those и <b>1 место</b> с am / is / are + -ing. Рядом коротко: почему здесь это слово.', field:'this / that / these / those (2):\n\nis + -ing (1):', rows:5}
],

warmup: [
{ru:'Мой друг живёт в Вене и работает в больнице.', a:['My friend lives in Vienna and works in a hospital.', 'My friend lives in Vienna and works at a hospital.', 'My friend lives in Vienna and he works in a hospital.', 'My friend lives in Vienna and he works at a hospital.', 'My friend lives in Vienna, and he works in a hospital.', 'My friend lives in Vienna, and works in a hospital.'], topic:'present-simple/s', note:'Два глагола-действия, оба с -s, и никакого is. Ошибка «Erich is works» была два дня подряд.'},
{ru:'Мой любимый фильм — «Матрица».', a:['My favorite film is The Matrix.', 'My favourite film is The Matrix.', 'My favorite movie is The Matrix.', 'My favourite movie is The Matrix.', 'My favorite film is Matrix.', 'My favorite movie is Matrix.'], topic:'to-be/need', note:'Тире = is. Подлежащее уже есть (my favorite film), it не нужен.'},
{ru:'Магазин закрыт по воскресеньям.', a:['The shop is closed on Sundays.', 'The store is closed on Sundays.', 'On Sundays the shop is closed.', 'On Sundays, the shop is closed.', 'On Sundays the store is closed.'], topic:'to-be/need', note:'Closed = «закрытый», состояние → is closed. Не closes и не is close.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о среде, 2 декабря.</b> Модуля не было: ты устал и вместо него читал 30 минут и дочитал <b>The Elephant Man</b>. Среду я закрыл за тебя: 30 минут «сверх плана», книга отмечена прочитанной. Сегодня задания среды, но вдвое короче: около 55 минут вместо 90.</p>
<p><b>Письмо тебе.</b> Уставший день, в который ты всё-таки открыл книгу и дочитал её до конца, стоит больше, чем кажется. Это первая книга на английском, которую ты прочитал целиком. Три недели назад ты не мог написать «I like reading» без ошибки, а теперь закрываешь книгу и спрашиваешь, не пора ли уровень выше. Пора. Но запомни, как это работает: тот, кто учит язык годами, не тот, у кого нет плохих дней, а тот, у кого плохой день — это 30 минут, а не ноль. Ты вчера так и сделал. Сегодня короткий день: сделай его целиком, все шесть блоков, и закрой. Половина плана, сделанная полностью, лучше полного плана, брошенного на середине.</p></div>

<h2>Что я поменял на сайте</h2>
<div class="fix"><span><b>Стрелка → в плане ведёт ровно к заданию.</b></span><span class="mute">Тренажёр сразу открывает тренажёр темы, а не список грамматики. Блок с заданием в модуле открывает это задание (оно подсвечивается). «Модуль дня» открывает первый несделанный раздел, «Mr. X» открывает письмо.</span></div>
<div class="fix"><span><b>Повторение фраз: не больше 12 в день.</b></span><span class="mute">12 карточек это примерно 10 минут (1 декабря 30 карточек заняли 26 минут). Остальные подождут до завтра, сначала идут давно просроченные. Есть силы, нажми в конце «ещё 6».</span></div>
<div class="fix"><span><b>Убрал 15 фраз, которые тебе не нужны.</b></span><span class="mute">Фразы с грамматикой, которую мы не проходили (won't, gonna, didn't, found out, slipped, messed up, supposed to), и редкие идиомы (two cents, last straw, gross palate, keep it together, act natural, handle the truth). Нужные вернутся, когда пройдём их тему. Если ещё какая-то фраза кажется лишней, в повторении под ответом есть кнопка «фраза не нужна → убрать».</span></div>

<h2>Главное из отчёта 1 декабря</h2>
<p class="mute">Полный разбор лежит в модуле 2 декабря. Здесь только то, что повторяется у тебя снова и снова.</p>
<div class="fix"><span><s>Erich is works</s> · <s>He is lives</s> → <b>Erich works.</b> · <b>He lives.</b></span><span class="mute">Is + глагол-действие не бывает. Works уже значит «работает». Is ставят перед состоянием, местом, профессией или перед -ing.</span></div>
<div class="fix"><span><s>My favourite TV series it is Breaking Bad</s> → <b>My favourite TV series is Breaking Bad.</b></span><span class="mute">Подлежащее уже есть (my favourite TV series). It добавляет второе. Русское тире = просто is.</span></div>
<div class="fix"><span><s>His cat is sleeping all day</s> → <b>His cat sleeps all day.</b></span><span class="mute">«Весь день, по жизни» = привычка → sleeps. Is sleeping только «прямо сейчас».</span></div>
<div class="fix"><span><s>I am listening an ambient music</s> → <b>I'm listening to ambient music.</b></span><span class="mute">Listen всегда с to. Music неисчисляемое: a / an перед ним не бывает.</span></div>
<div class="fix"><span><s>May you write more?</s> → <b>Can you write more?</b> · <s>What's do you think?</s> → <b>What do you think?</b></span><span class="mute">Просьба к другому: Can you / Could you. May только с I / we. What's = what is, а think требует do: is и do вместе не ставят.</span></div>
<div class="fix"><span><s>These is my friend</s> · <s>Those peoples</s> → <b>This is my friend.</b> · <b>Those people</b></span><span class="mute">These / those только с are. People уже «люди», peoples = «народы».</span></div>

<h2>Чтение: что дальше</h2>
<p class="mute">The Elephant Man прочитан. Следующая книга: <b>Sherlock Holmes Short Stories</b>, Oxford Bookworms Stage 2. В ней уже прошедшее время и много диалогов. Сегодня чтения в плане нет. Будут силы после всех блоков, прочитай первые 3–4 страницы «сверх плана» и отметь книгу «читаю» на странице <a href="#/method/books">Что читать</a>.</p>`,

theory: `
<h2>1. Is + глагол не бывает</h2>
<table class="ex">
<tr><td>is + <b>кто / какой / где</b></td><td>Anna <b>is</b> a nurse. · The soup <b>is</b> hot. · Dad <b>is</b> in the garage.</td></tr>
<tr><td>is + глагол с <b>-ing</b></td><td>Anna <b>is</b> sleeping right now.</td></tr>
<tr><td>глагол-действие <b>без is</b></td><td>Anna <b>sleeps</b> a lot.</td></tr>
</table>
<div class="rule">После is стоит обычный глагол без -ing? <b>Убери is.</b></div>

<h2>2. Русское тире = is, без it</h2>
<table class="ex">
<tr><td>Моя любимая еда — пицца.</td><td>My favorite food <b>is</b> pizza. <span class="mute">(не <s>food it is</s>)</span></td></tr>
<tr><td>Это — мой кот.</td><td><b>It's</b> my cat. <span class="mute">(подлежащего нет, тогда it нужен)</span></td></tr>
</table>

<h2>3. Глагол со своим предлогом</h2>
<table class="ex">
<tr><td><b>listen to</b></td><td>She listens <b>to</b> the radio.</td></tr>
<tr><td><b>look at</b></td><td>Look <b>at</b> the sky!</td></tr>
<tr><td><b>wait for</b></td><td>I'm waiting <b>for</b> my sister.</td></tr>
</table>
<div class="trap"><b>watch</b> и <b>see</b> без предлога: watch TV, see a friend. Music, water, advice неисчисляемые: без a / an.</div>

<h2>4. Вопрос и просьба</h2>
<table class="ex">
<tr><td>Что ты думаешь о…?</td><td><b>What do you think about</b> this song?</td></tr>
<tr><td>Можешь…? (просьба)</td><td><b>Can you</b> open the window? · вежливее <b>Could you</b>…?</td></tr>
<tr><td>Можно мне…?</td><td><b>May I</b> sit here? <span class="mute">(may только с I / we)</span></td></tr>
</table>

<h2>5. This is, these are: парой</h2>
<table class="ex">
<tr><td>одно</td><td><b>This is</b> my bag. · <b>That is</b> her car.</td></tr>
<tr><td>много</td><td><b>These are</b> my keys. · <b>Those are</b> his friends.</td></tr>
</table>`,

quiz: [
{q:'My brother ___ in a bank.', ru:'Мой брат работает в банке.', err:'be-verb', a:'works', w:{
 'works':'Брат = he, работает вообще (это его работа) → works. Никакого is.',
 'is works':'Два главных глагола: is и works. Is + глагол-действие не бывает. Твоя ошибка «Erich is works».',
 'is work':'Is + голый глагол тоже нельзя.',
 'work':'Брат один = he → нужно -s: works.',
 'is working':'Is working = прямо сейчас. «Работает в банке» это его профессия, всегда → works.',
 'does work':'Does только в вопросе и отрицании.',
 'are works':'Are для многих, и снова два глагола.'}},

{q:'Какое предложение верное?', ru:'Моя любимая книга — «Маленький принц».', err:'double-subject', a:'My favorite book is The Little Prince.', w:{
 'My favorite book is The Little Prince.':'Подлежащее my favorite book, тире превращается в is.',
 'My favorite book it is The Little Prince.':'Два подлежащих: book и it. Твоя ошибка «TV series it is».',
 'My favorite book — The Little Prince.':'Нет глагола. Тире по-английски не заменяет is.',
 'My favorite book are The Little Prince.':'Книга одна → is.',
 'My favorites book is The Little Prince.':'Favorite прилагательное, -s у него не бывает.',
 'It is my favorite book The Little Prince.':'Порядок сломан: сначала подлежащее, потом is.'}},

{q:'Shh! I ___ the news on the radio.', ru:'Тихо! Я слушаю новости по радио.', err:'verb-prep', a:"'m listening to", w:{
 "'m listening to":'Прямо сейчас → am + -ing. И listen всегда с to.',
 "'m listening":'Без to нельзя: listen to что-то.',
 'listen to':'Это привычка (обычно слушаю). Shh! значит прямо сейчас.',
 "'m listen to":'Am + голый глагол нельзя: am listening.',
 "'m hearing":'Hear = звук сам приходит. Новости слушают специально: listen to.',
 "'m listening at":'Listen at не бывает. At у look: look at.',
 'listening to':'Без am нет главного глагола.'}},

{q:'___ you think about this idea?', ru:'Что ты думаешь об этой идее?', err:'question-form', a:'What do', w:{
 'What do':'Think глагол-действие → вопрос через do.',
 "What's":'What\'s = what is. Is и think вместе не работают. Твоя ошибка «What\'s do you think».',
 "What's do":'Is и do в одном вопросе не бывают.',
 'What does':'Does для he / she / it. С you → do.',
 'What are':'Are + think нельзя. С think только do.',
 'What':'Без do нет вопроса: What do you think?',
 'How do':'How do you think = «каким способом ты думаешь». Мнение → What do you think.'}},

{q:'___ pass me the salt, please?', ru:'Можешь передать мне соль?', err:'question-form', a:'Could you', w:{
 'Could you':'Вежливая просьба к другому: Could you…? Можно и Can you…?',
 'May you':'May только с I / we: May I…? «May you» не говорят. Твоя ошибка из письма.',
 'Do you can':'Can / could сами строят вопрос, do не нужен.',
 'You could':'Это утверждение. В вопросе could встаёт первым.',
 'Could you to':'После could голый глагол без to.',
 'Are you can':'Are и can вместе не бывают.'}},

{q:'Какое предложение верное?', ru:'Эти дети — мои племянники.', err:'plural-verb / demonstratives', a:'These children are my nephews.', w:{
 'These children are my nephews.':'Children = много → these и are.',
 'These children is my nephews.':'These / those только с are.',
 'This children are my nephews.':'This для одного. Children всегда много → these.',
 'These childrens are my nephews.':'Children уже множественное, -s не нужен.',
 'These children they are my nephews.':'Лишнее they: подлежащее уже есть.',
 'Those children is my nephews.':'Those + is не бывает, и «эти» значит рядом → these.'}},

{q:'Her cat ___ on my bed every night.', ru:'Её кошка спит на моей кровати каждую ночь.', err:'cont-habit', a:'sleeps', w:{
 'sleeps':'Каждую ночь = привычка → Present Simple с -s.',
 'is sleeping':'Is sleeping = прямо сейчас. Every night значит привычка. Твоя ошибка «His cat is sleeping all day».',
 'is sleeps':'Is + глагол-действие не бывает.',
 'sleep':'Кошка одна = it → sleeps.',
 'are sleeping':'Are для многих, и это не «сейчас».',
 'sleeping':'Без глагола-помощника -ing не работает как время.'}}
],

phrases: [
{en:'Can you wait for me?', ru:'Можешь меня подождать?', note:'wait for = ждать кого-то; can you = просьба'},
{en:'Could you help me, please?', ru:'Не мог бы ты мне помочь, пожалуйста?', note:'«не мог бы» → could you, «можешь» → can you; may you не бывает'},
{ctx:'показываешь на что-то рядом с собой → this', en:'Look at this!', ru:'Посмотри на это!', note:'look всегда с at'}
],

translate: [
{ru:'Моя сестра сейчас слушает подкаст.', a:['My sister is listening to a podcast now.', 'My sister is listening to a podcast right now.', 'Right now my sister is listening to a podcast.', "My sister's listening to a podcast now.", 'Now my sister is listening to a podcast.', 'Right now, my sister is listening to a podcast.'], note:'Сейчас → is + -ing. Listen to.'},
{ru:'Мой любимый писатель — Толстой.', a:['My favorite writer is Tolstoy.', 'My favourite writer is Tolstoy.', 'My favorite author is Tolstoy.', 'My favourite author is Tolstoy.'], note:'Тире = is, без it.'},
{ru:'Что ты думаешь об этом фильме?', a:['What do you think about this film?', 'What do you think about this movie?', 'What do you think of this film?', 'What do you think of this movie?'], note:'Think → do. This film: один, о котором сейчас речь.'},
{ru:'Те люди работают в нашем офисе.', a:['Those people work in our office.', 'Those people work at our office.'], note:'People = они → work без -s, без are. Те = далеко → those.'}
],

letter: {
from: 'Mr. X',
text: `Hi!

You like GTA 6 and you don't hate English. Good! I'm happy about the second one.

So, e-books. Here is a secret: I have an e-reader. My sister gives it to me every birthday, a new one, and every year I say "no, thank you". But at night, in bed, I use it. It's light and it has a little lamp. Please don't tell my customers. In my shop I sell paper books, and paper books smell like old wood and coffee. An e-reader smells like nothing.

Now, Boethius. You say his idea is too simple. Maybe you're right. But simple is not easy. "Money goes away, your mind stays" is very simple. To live like that, when you lose your money, is very hard.

He is my favorite for a personal reason. Ten years ago I lost my job. I worked in a big office, with a lot of money and no free time. One day, no job. I was very angry. A friend gave me Boethius, a little old book. I read it in one night. After that I opened my bookshop. So Boethius gave me this life, in a way.

Now my questions. What is your project? Do you read paper books or e-books? And in your games, who is your favorite character?

Take care,
X

P.S. Plato is looking at me right now. He wants his dinner. That's all for today!`,
gloss: [['the second one','второе (из двух)'],['an e-reader','электронная читалка'],['every birthday','на каждый день рождения'],['light','лёгкий'],['customers','покупатели'],['smell like','пахнуть как'],['simple is not easy','простое не значит лёгкое'],['stays','остаётся'],['for a personal reason','по личной причине'],['lost · worked · was · gave · read · opened','потерял · работал · был · дал · прочитал · открыл (прошедшее время, тема впереди)'],['in a way','в каком-то смысле']]
},

write: {
task: 'Короткий ответ Mr. X, 3 пункта: 1) Твой проект: что это и над чем работаешь в эти дни (These days I\'m working on…). 2) Бумажные книги или электронные, и что ты только что дочитал (I read paper books / e-books…). 3) Один вопрос ему с do you или can you. Перед отправкой: нет ли is перед глаголом-действием, нет ли it после подлежащего.',
words: ["These days I'm working on…", 'I usually…', 'What do you think about…?', 'Could you…?']
},

speak: {
task: '1 минута через Win+H: «My project». Что это, что ты делаешь в нём обычно (Present Simple) и что сейчас (am + -ing).',
plan: ['My project is…', 'Usually I…', "These days I'm working on…"]
},

think: `
<div class="rule"><b>Пауза после is.</b> Сегодня после каждого is / are / am секунда паузы: дальше обычный глагол? Тогда стираешь is.</div>
<p class="mute">Ответ на «simple is not easy» не обязателен сегодня. Захочется, запиши 2 предложения в поле «Трудно / выписал».</p>`
};
