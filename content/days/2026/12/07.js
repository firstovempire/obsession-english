/* 7 декабря 2026, понедельник (день слушания). Источник: слова ученика в чате. Суббота 05.12: только повтор ошибок и одна серия Infinity Train;
   перевод, тест дня, письмо Mr. X и чтение не сделаны. Воскресенье 06.12: пусто (два дня рождения). Отчёта нет, разбирать нечего.
   Поэтому сегодня: самоанализ недели (долг воскресенья), «это» на практике (теория субботы без практики) + новый угол: there → новое, it → дальше.
   Новая тема недели (plurals, по roadmap.js) стартует во вторник. */
export default {
type: 'regular',
retro: true,
id: '2026-12-07', date: '2026-12-07',
related: ['demonstratives/usage', 'to-be/or-verb', 'present-simple/negative'],
title: 'После выходных: «это» в деле',
focus: 'there is → потом it · What\'s this? — It\'s… · that\'s на чужие слова · these are · isn\'t afraid · долг: самоанализ недели',

plan: {theme: 'День слушания + долг воскресенья', note: 'Выходные выпали. Сначала самоанализ недели, потом обычный понедельник. Всего 100 минут.', blocks: [
  {min:10, t:'Самоанализ недели', d:'Долг воскресенья. 7 вопросов про неделю 30.11–6.12, первым делом, пока не начал модуль.', g:'retro', href:'#/method/retro'},
  {min:10, t:'Повторение фраз', d:'12 карточек, сайт сам остановит. Сначала таблица: там видно, где it, где this, где that.', g:'srs', href:'#/review'},
  {min:25, t:'Модуль дня', d:'Разбор → теория → тест дня → фразы вслух → перевод (8 предложений).', g:'grammar', href:'#/day/next'},
  {min:15, t:'Mr. X: письмо + говорение', d:'Ответ на два письма сразу: субботнее и сегодняшнее. Потом минута голосом через Win+H.', g:'writing', href:'#/day/let'},
  {min:20, t:'Shadowing + транскрибация', d:'Новый отрывок на 30–40 секунд, полный цикл.', g:'shadowing'},
  {min:20, t:'Видео: интенсив', d:'Сцена на 3–5 минут из субботней серии, 5 просмотров.', g:'video'},
]},

fix: {ru:'Это мои маркеры, а это моя клавиатура.', bad:'There are my markers. There is my keyboard.', a:['These are my markers, and this is my keyboard.', 'These are my markers and this is my keyboard.', 'These are my markers. This is my keyboard.', 'These are my markers, this is my keyboard.', 'These are my markers and this one is my keyboard.'], note:'Показываешь свои вещи → this is / these are. There is / there are значит «где-то есть» и с my почти не бывает.', from:'монолога «My room», 4 декабря'},

tasks: [
{block:'Самоанализ недели', min:10, d:`Неделя 30.11–6.12. Семь вопросов на странице <a href="#/method/retro"><b>самоанализа</b></a>, ответы сами попадут в отчёт <b>этого</b> модуля.<br><span class="mute">Цифры для ответов. Перевод с первой попытки: 1.12 — 5 из 8, 4.12 — 7 из 8, в остальные дни перевода не было. За неделю 12 из 16 = 75%, цель была 60%. Минуты: 100 → 30 → 22 → 65 → суббота (сколько?) → 0. Полный план: 2 дня из 7 при цели 5. В ответе про субботу напиши, сколько минут ушло.</span>`},
{block:'Shadowing + транскрибация', min:20, d:`The Pursuit of Happyness, <b>новый отрывок</b> на 30–40 секунд из приложения для транскрибации. 1) Послушай 3 раза и запиши в поле всё, что услышал, без текста. 2) Сверь с текстом. 3) Разбери промахи: не расслышал или не знал слово? 4) 8–10 повторов за героем, в его темпе. Охота: есть ли в отрывке <b>it</b>, <b>this</b> или <b>that</b>? Какой из трёх вопросов сработал?`, field:'Что услышал (до сверки):\n\nПромахи: что не услышал и почему (не расслышал / не знал слово):\n\nit / this / that в отрывке (фраза и почему):', rows:8},
{block:'Видео: интенсив', min:20, d:`Infinity Train, <b>серия, которую ты смотрел в субботу</b>. Выбери сцену на 3–5 минут, где больше всего разговоров. Полный цикл: 1) без субтитров, 2) с английскими, 3) с паузами и словарём, 4) снова без субтитров, 5) тень за героем: 3 реплики с его интонацией. Проценты понимания впиши в блок «Видео» на странице модуля, сюда только номер серии и фразы.`, field:'Серия №:\n\n3–5 фраз из сцены (английский → русский):\n', rows:6}
],

warmup: [
{ru:'Моя мама не пьёт кофе.', a:["My mom doesn't drink coffee.", 'My mom does not drink coffee.', "My mum doesn't drink coffee.", 'My mum does not drink coffee.', "My mother doesn't drink coffee.", 'My mother does not drink coffee.'], topic:'present-simple/negative', note:'Мама = she → doesn\'t, а drink после него без -s. В пятницу было «He don\'t like coffee».'},
{ru:'Он не боится собак.', a:["He isn't afraid of dogs.", "He's not afraid of dogs.", 'He is not afraid of dogs.', "He isn't scared of dogs.", "He's not scared of dogs.", 'He is not scared of dogs.'], topic:'to-be/or-verb', note:'Afraid = состояние, как tired → isn\'t. Не doesn\'t.'},
{ru:'Эти люди работают на заводе.', a:['These people work at a factory.', 'These people work in a factory.', 'These people work at the factory.', 'These people work in the factory.'], topic:'demonstratives/agreement', note:'People = они → work без -s. Завод = factory (не fabric).'}
],

review: `
<div class="rule daynote"><p><b>Коротко о 5 и 6 декабря.</b> Суббота: повтор своих ошибок и одна серия Infinity Train. Перевод, тест дня, письмо Mr. X и Шерлок не сделаны. Воскресенье: ноль, два дня рождения. Отчёта нет, поэтому разбора письма сегодня тоже нет.</p>
<p><b>Письмо тебе.</b> Два дня рождения важнее английского, и я не буду делать вид, что это не так. Но посмотри на цифры недели честно. Перевод 75% при цели 60%: ты впервые выполнил цель, и выполнил с запасом. А полный план 2 дня из 7 при цели 5. Слабое место не голова, а ритм: из семи дней четыре короткие или пустые. Пропущенные выходные ничего не ломают. Ломает второй пропуск подряд, когда он становится привычкой. Для таких дней есть минимальный день: 30 минут, повторение, перевод и минута говорения. В субботу ты его фактически сделал, и это уже не ноль. Сегодня задача одна: все шесть блоков, начиная с самоанализа. Новая тема завтра. Сегодня доводим «это», которое в субботу осталось только теорией.</p></div>

<h2>Что осталось с выходных</h2>
<div class="fix"><span><b>Теория субботы: «это» = it / this / that.</b></span><span class="mute">Без практики правило живёт в тесте, а в письме ты снова напишешь there are my. Поэтому сегодня перевод и тест дня целиком на «это». Освежи три вопроса: <a href="#/day/2026-12-05/th">теория 5 декабря</a>.</span></div>
<div class="fix"><span><b>Письмо Mr. X от 5 декабря без ответа.</b></span><span class="mute">Сегодня он написал короткое письмо и повторил свои вопросы. Отвечаешь на оба письма одним текстом, пункты в задании.</span></div>
<div class="fix"><span><b>Шерлок Холмс не начат.</b></span><span class="mute">Не переношу на сегодня: понедельник день слушания. Книга ждёт вторника, это день чтения.</span></div>
<div class="fix"><span><b>Обзор недели и экзамен темы не сделаны.</b></span><span class="mute">Экзамен по this / that списываю: тесты темы у тебя 100%, проблема не там. Самоанализ не списываю: он первым блоком сегодня.</span></div>

<h2>Цели недели 1–7 декабря: итог</h2>
<div class="fix"><span>✓ <b>Перевод с первой попытки 60%</b> → 75% (12 из 16)</span><span class="mute">Выполнено. На этой неделе планка 70%.</span></div>
<div class="fix"><span>✗ <b>Полный план 5 дней из 7</b> → 2 (1 и 4 декабря)</span><span class="mute">Не выполнено. Цель остаётся 5: она не завышена, она и есть план.</span></div>
<div class="fix"><span>✗ <b>Пропуск is и -s «уходят»</b></span><span class="mute">Пропуск is почти ушёл: в последнем письме его не было, кроме «Is long to tell». А -s нет: «He don\'t like coffee» в пятницу.</span></div>`,

theory: `
<h2>1. There is, потом it</h2>
<p>Когда вещь появляется в разговоре впервые, ты сообщаешь, что она есть: <b>there is</b>. Дальше ты говоришь о ней, и это уже <b>it</b>.</p>
<table class="ex">
<tr><td>впервые: «есть, имеется»</td><td><b>There's</b> a small park behind my house.</td></tr>
<tr><td>дальше: «он, она, оно»</td><td><b>It's</b> quiet in the morning.</td></tr>
<tr><td>много: впервые → дальше</td><td><b>There are</b> two shops on my street. <b>They're</b> open on Sundays.</td></tr>
</table>
<div class="trap">Частая ошибка: There is a park. <s>There is</s> very quiet. Второй раз there is не нужен: парк уже назван → it.</div>

<h2>2. Спрашиваешь this, отвечаешь it</h2>
<table class="ex">
<tr><td>вопрос про вещь рядом</td><td>— What's <b>this</b>? — <b>It's</b> a charger.</td></tr>
<tr><td>вопрос про вещи рядом</td><td>— What are <b>these</b>? — <b>They're</b> old tickets.</td></tr>
<tr><td>вопрос про вещь вдали</td><td>— What's <b>that</b>? — <b>It's</b> a bus stop.</td></tr>
</table>
<p class="mute">В вопросе ты показываешь (this / that). В ответе вещь уже названа вопросом, поэтому it, а для многих they.</p>

<h2>3. Три вопроса для «это» (повтор субботы)</h2>
<div class="rule"><ol class="alg">
<li>Отвечаешь на чужие слова? → <b>that</b></li>
<li>Показываешь рядом или говоришь о том, что сейчас? → <b>this</b> / <b>these</b></li>
<li>Вещь уже названа? → <b>it</b> / <b>they</b></li>
</ol></div>`,

quiz: [
{q:'— What\'s this? — ___ a pencil sharpener.', ru:'— Что это? — Это точилка.', err:'this-that', a:"It's", w:{
 "It's":'Вещь уже названа вопросом (this) → в ответе it. Раздел 2.',
 "Its":'Its без апострофа = «его, её» (its color). Нужно it is → it\'s.',
 "There's":'There\'s = «где-то есть». Тебя спросили, что это за вещь.',
 'It':'Нет is: нужен глагол.',
 "He's":'He про человека. Точилка → it.',
 'Is':'Нет подлежащего. Твоя ошибка «Is long to tell».',
 "They're":'They для многих вещей. Точилка одна.'}},

{q:'— What are these? — ___ my headphones.', ru:'— Что это? — Это мои наушники.', err:'there-this', a:"They're", w:{
 "They're":'Вопрос про многие вещи (these) → в ответе they. Headphones всегда много.',
 'There are':'There are = «где-то есть». С my так не говорят. Твоя ошибка из монолога.',
 "It's":'It для одной вещи. Headphones = много → they.',
 'These is':'These только с are.',
 'Their':'Their = «их» (their car). Нужно they are → they\'re. Звучат одинаково.',
 'Is':'Нет подлежащего, и наушников много → are.',
 'Those is':'Those только с are, и наушники у тебя в руке, не вдали.'}},

{q:'___ a big park near my house. It\'s very green.', ru:'Рядом с моим домом есть большой парк. Он очень зелёный.', err:'there-this', a:"There's", w:{
 "There's":'Парк появляется впервые: «есть парк» → there is. Дальше уже it. Раздел 1.',
 "It's":'It, когда парк уже назван. Здесь он появляется впервые.',
 'This is':'This is a big park = «это большой парк», когда ты стоишь в нём и показываешь. Здесь сообщение, что он есть рядом с домом.',
 'There are':'Are для многих. Парк один.',
 'Its':'Its = «его». Нужен глагол.',
 'Is':'Нет подлежащего: в таких фразах это there.',
 'Have':'Have без подлежащего не работает, а «рядом есть» говорят через there is.'}},

{q:'I have a new chair. ___ very comfortable.', ru:'У меня новый стул. Он очень удобный.', err:'this-that', a:"It's", w:{
 "It's":'Стул уже назван в первом предложении → it. Вопрос 3.',
 "There's":'There is ставят, когда вещь появляется впервые. Стул уже назван → it. Раздел 1.',
 "He's":'По-русски «он», но стул вещь → it.',
 'Its':'Its = «его» (its legs). Нужно it is.',
 'Is':'Нет подлежащего.',
 'There are':'И впервые не подходит, и стул один.',
 "They're":'They для многих. Стул один.'}},

{q:'— I read in English every day now. — ___ !', ru:'— Я теперь каждый день читаю по-английски. — Это круто!', err:'this-that', a:"That's cool", w:{
 "That's cool":'Отвечаешь на чужие слова → that. Вопрос 1.',
 'This is cool':'This про то, что рядом или происходит сейчас у тебя. Здесь оценка слов друга → that.',
 "It's cool":'It\'s cool чаще значит «всё нормально, не переживай». Оценка новости → that\'s.',
 "There's cool":'There is = «где-то есть». Здесь оценка.',
 'That cool':'Нет is: that\'s = that is.',
 'Is cool':'Нет подлежащего.',
 'Those are cool':'Those для многих вещей вдали. Новость одна.'}},

{q:'Какое предложение верное?', ru:'(показываешь гостю свою комнату) Это мой стол, а это мои книги.', err:'there-this', a:'This is my desk, and these are my books.', w:{
 'This is my desk, and these are my books.':'Показываешь: стол один → this is, книг много → these are.',
 'There is my desk, and there are my books.':'There is / there are = «где-то есть». С my так не говорят.',
 'This is my desk, and this is my books.':'Книг много → these are.',
 'This is my desk, and there are my books.':'Первая половина верная, вторая нет: there are + my.',
 'These is my desk, and these are my books.':'Стол один → this. These is не бывает.',
 'That is my desk, and those is my books.':'Those только с are, и ты стоишь рядом со своими вещами → this / these.'}},

{q:'I ___ sure about this plan.', ru:'Я не уверен в этом плане.', err:'do-be', a:'am not', w:{
 'am not':'Sure = состояние, как afraid и tired → am not.',
 "don't":'Don\'t только перед глаголом-действием. Sure не глагол. Твоя старая ошибка «I don\'t sure».',
 "doesn't":'Doesn\'t тоже для действий, и с I не ставится.',
 'not':'Нет глагола: am not.',
 "isn't":'Is для he / she / it. С I → am.',
 "am don't":'Два вспомогательных подряд не ставят.',
 'do not be':'Так не говорят. Am сам строит отрицание: am not.'}},

{q:'___ your brother like horror films?', ru:'Твой брат любит ужастики?', err:'question-form', a:'Does', w:{
 'Does':'Like = действие, брат = he → does. Дальше like без -s.',
 'Do':'Do для I / you / we / they. Брат = he → does.',
 'Is':'Is для состояний. Like действие → does.',
 'Are':'Are для многих и для состояний.',
 'Does he':'He лишний: подлежащее уже your brother.',
 'Has':'Has = «имеет». Вопрос строят через does.',
 'Doing':'-ing здесь не нужен: вопрос к привычке → does.'}},

{q:'My dad ___ in a bank.', ru:'Мой папа работает в банке.', err:'be-verb', a:'works', w:{
 'works':'Папа = he → works. Глагол один, is не нужен.',
 'work':'Нет -s: он один → works.',
 'is work':'Is + обычный глагол не бывает. Твоя ошибка «He is lives».',
 'is works':'Та же ошибка: is лишний, works сам главный глагол.',
 'working':'Без am / is / are -ing не работает. И это привычка, а не «сейчас».',
 'does works':'Does ставят в вопросе и отрицании. В утверждении просто works.',
 'worked':'Worked = прошедшее время, «работал». Папа работает сейчас → works.'}},

{q:'Найди предложение без ошибки.', ru:'Я слушаю музыку.', err:'verb-prep', a:"I'm listening to music.", w:{
 "I'm listening to music.":'Listen to: предлог to обязателен. Music неисчисляемое → без a.',
 "I'm listening music.":'Нет to: listen всегда с to, если дальше то, что слушаешь.',
 "I'm listening a music.":'Нет to, и music неисчисляемое: a не ставят. Твоя ошибка «listening an ambient music».',
 'I listening to music.':'Нет am: -ing без am / is / are не работает.',
 "I'm listen to music.":'После am нужен глагол с -ing: listening.',
 "I am listening to a music.":'Music неисчисляемое: без a.',
 "I'm listening for music.":'Listen for = «прислушиваться, ждать звука». Слушать музыку → listen to.'}}
],

phrases: [
{ctx:'друг объяснил, почему он так сделал → that', en:'That makes sense.', ru:'Это логично. / Понятно.', note:'that: оцениваешь чужие слова. Makes с -s: that = оно'},
{ctx:'друг извиняется, что опоздал, а тебе всё равно → it', en:"It doesn't matter.", ru:'Это неважно.', note:'it: про ситуацию вообще. Matter = иметь значение, действие → doesn\'t'},
{ctx:'показываешь гостю место в своей комнате → this', en:'This is my favorite place.', ru:'Это моё любимое место.', note:'this: показываешь рядом'}
],

translate: [
{ru:'(друг сказал, что нашёл работу) Это отличная новость!', a:["That's great news!", 'That is great news!', "That's good news!", 'That is good news!', "That's very good news!", "That's wonderful news!", "That's amazing news!", "Oh, that's great news!", "Wow, that's great news!"], note:'Отвечаешь на чужие слова → that. News неисчисляемое: без a.'},
{ru:'На моей улице есть маленькое кафе. Оно очень уютное.', a:["There's a small café on my street. It's very cozy.", "There is a small café on my street. It is very cozy.", "There's a small cafe on my street. It's very cozy.", "There is a small cafe on my street. It's very cozy.", "There is a small café on my street. It's very cozy.", "There's a small café on my street. It's very cosy.", "There's a small cafe on my street. It's very cosy.", "There's a little café on my street. It's very cozy.", "There's a little cafe on my street. It's very cozy.", "There's a small cafe on my street, it's very cozy.", "There's a small cafe on my street and it's very cozy."], note:'Впервые → there is. Дальше кафе уже названо → it. Уютный = cozy (брит. cosy).'},
{ru:'(показываешь гостю) Это мои кроссовки.', a:['These are my sneakers.', 'These are my trainers.', "These're my sneakers.", 'These are my running shoes.'], note:'Показываешь, их много → these are. Не there are.'},
{ru:'— Что это? — Это подарок для мамы. (держишь коробку)', a:["What's this? It's a present for my mom.", "What is this? It's a present for my mom.", "What's this? It's a gift for my mom.", "What is this? It is a present for my mom.", "What's this? It's a present for Mom.", "What's this? It's a gift for Mom.", "What's this? It's a present for my mum.", "What's this? It's a present for my mother.", "What's this? It's a gift for my mother.", "What is this? It's a gift for my mom."], note:'Спрашиваешь про вещь в руке → this. Отвечаешь, вещь уже названа → it.'},
{ru:'Моя сестра не боится пауков.', a:["My sister isn't afraid of spiders.", 'My sister is not afraid of spiders.', "My sister's not afraid of spiders.", "My sister isn't scared of spiders.", 'My sister is not scared of spiders.'], note:'Afraid = состояние → isn\'t. Не doesn\'t.'},
{ru:'Мой друг не смотрит сериалы.', a:["My friend doesn't watch TV series.", 'My friend does not watch TV series.', "My friend doesn't watch series.", "My friend doesn't watch TV shows.", 'My friend does not watch TV shows.', "My friend doesn't watch shows."], note:'Друг = he → doesn\'t watch, watch без -s. Сериал = TV series (не serial).'},
{ru:'Я сейчас не работаю, я смотрю мультик.', a:["I'm not working now, I'm watching a cartoon.", "I'm not working now. I'm watching a cartoon.", 'I am not working now. I am watching a cartoon.', 'I am not working now, I am watching a cartoon.', "I'm not working right now, I'm watching a cartoon.", "I'm not working right now. I'm watching a cartoon.", "Right now I'm not working, I'm watching a cartoon.", "I'm not working now. I'm watching cartoons.", "I'm not working now, I'm watching cartoons."], note:'Сейчас → am + -ing, и в отрицании тоже: am not working.'},
{ru:'Сколько стоят эти наушники?', a:['How much are these headphones?', 'How much do these headphones cost?', 'How much are these earphones?', 'How much do these earphones cost?'], note:'Headphones всегда много → these + are. Или do … cost.'}
],

letter: {
from: 'Mr. X',
text: `Hi!

No letter from you this weekend. That's OK. Life is not only English. I hope it's something good: friends, a party, a long night.

Today is Monday, and the shop is quiet. There's snow on the street. There's a little tree in the window, and Plato is under it again. He looks at the lights, but he doesn't touch them. A philosopher, like always.

The young woman with the book isn't here today. Maybe she's at work. Her cup is on my desk, and I'm drinking my coffee alone. It's strange. One week, and now I look at the door.

My questions from Saturday are still here, and I'm curious. Is Kratos brave, or is he a little crazy? And you: what are you afraid of?

And Workflow. I still don't understand it. Explain it to me like to an old man with a cat: what does it do?

Take care,
X

P.S. A short letter is better than no letter. Remember this.`,
gloss: [['Life is not only English','жизнь не только английский'],['a party','вечеринка'],['a long night','долгая ночь'],['touch','трогать'],['alone','один, в одиночестве'],['strange','странно'],['I look at the door','смотрю на дверь'],['still','всё ещё'],['curious','любопытно'],['brave','смелый'],['explain it to me','объясни мне'],['like to an old man','как старику']]
},

write: {
task: 'Ответ на два письма сразу, 5 пунктов по 2–3 предложения. 1) Где ты был в выходные: готовая фраза It was my friend\'s birthday (was = прошедшее от is, пока только как готовая фраза). Потом расскажи про этого друга в настоящем: кто он, сколько ему лет, где живёт, чем занимается, что любит. 2) Кратос смелый или «немного сумасшедший»? Почему. 3) Чего боишься ты и чего не боишься. 4) Workflow «для старика с котом»: 3 простых предложения. 5) Ответ на историю с девушкой (That\'s…) и один вопрос ему. Перед отправкой: there is → потом it; это мои… = these are; afraid / sure с am / is / are.',
words: ["It was my friend's birthday.", 'He is… years old.', 'I think Kratos is… because…', "I'm afraid of… / I'm not afraid of…", 'Workflow is an app. It helps…']
},

speak: {
task: '1 минута через Win+H: «My friend». Один из именинников выходных: кто он, где живёт, что делает, что любит и чего не любит. Каждое he → -s, каждое «не» → doesn\'t, а с afraid / tired → isn\'t.',
plan: ['This is my friend…', 'He is… years old.', 'He lives in… and works…', "He likes… but he doesn't like…", "He isn't afraid of…"]
},

think: `
<div class="rule"><b>Правило понедельника:</b> there знакомит, it продолжает. Впервые: there is a café. Дальше: it's cozy. Никогда: there are my…</div>
<p class="mute">Завтра вторник: новая тема недели (множественное число: -s, -es, people, children) и первая история про Шерлока.</p>`
};
