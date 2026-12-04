/* 30 ноября 2026, понедельник. Источник: отчёт за 29.11.2026 (экзамены 96%, письменная часть не сделана) + ошибки недели (plural-verb, article-the, be-missing, do-be, verb-verb). Новая тема недели: this / that / these / those. */
export default {
type: 'regular',
retro: true,
id: '2026-11-30', date: '2026-11-30',
related: ['demonstratives/choice', 'demonstratives/agreement'],
title: 'Это и то',
focus: 'this / that / these / those · these keys are, не is · долги с воскресенья',

tasks: [
{block:'Долг 1: самоанализ недели', min:10, d:'Начни с него, пока свежо. 7 вопросов на странице <a href="#/method/retro"><b>самоанализа</b></a>, цифры бери со <a href="#/progress">страницы прогресса</a> и из «Итогов и динамики» вверху. Неделя та же, с 23.11: ответы попадут в отчёт <b>этого</b> модуля, копировать не надо.<br><span class="mute">Подсказка по цифрам: перевод с первой попытки 4/10 → 3/12 → 8/12 → воскресенье 0 (не делал). Минуты: 72 → 78 → 105 → 48.</span>'},
{block:'Долг 2: переписать письмо 28.11', min:10, d:'Письмо 27.11 списываю, а это перепиши обязательно: в нём живут все ошибки недели (I trying, Where does your shop, What\'s are, so small time). С нуля, не глядя в разбор. Что написать: что ты делаешь в субботу и воскресенье, где и когда; где работает и где гуляет Эрих; магазины в Германии; твоя мысль про Сизифа (3 предложения); 3 вопроса Mr. X. Потом открой <a href="#/day/2026-11-29/err">разбор 29.11</a>, сравни и допиши в конце: <i>Нашёл у себя ошибок: …</i>', field:'On Saturdays I…', rows:8},
{block:'Shadowing + транскрибация', min:20, d:'Over the Garden Wall, <b>последняя серия, которую ты вчера смотрел</b> (7 или 8). Возьми 30–40 секунд, где говорят Wirt и Greg. 1) Послушай 3 раза и запиши сюда всё, что услышал, без субтитров. 2) Сверь с субтитрами и подчеркни (обведи *звёздочками*) промахи. 3) 8–10 раз повтори вслух вместе с героем, в его темпе. В видео-полях внизу модуля отметь «ухо» и «слово».', field:'Что услышал (до сверки):\n\nПромахи после сверки:', rows:6},
{block:'Видео: интенсив', min:20, d:'Та же серия, одна сцена на 3–5 минут, полный цикл: 1) без субтитров, 2) с английскими, 3) с паузами и словарём, 4) снова без субтитров, 5) повтор с тенью за героем. Охота на тему недели: выпиши в поле «Фразы» внизу 3–5 реплик, и хотя бы одна должна быть с <b>this / that / these / those</b> (в мультике их полно: <i>What is this place? That\'s not…</i>).'}
],

warmup: [
{ru:'Моя сестра учительница, она работает в школе.', a:["My sister is a teacher. She works at a school.", "My sister is a teacher, she works at a school.", "My sister is a teacher and she works at a school.", "My sister is a teacher. She works in a school.", "My sister is a teacher, she works in a school.", "My sister is a teacher and she works in a school.", "My sister's a teacher. She works at a school.", "My sister's a teacher, she works at a school."], topic:'articles-1/a-use', note:'Профессия → a teacher. Место работы → at a school. И is в первой части.'},
{ru:'Поезд в восемь вечера.', a:['The train is at eight in the evening.', 'The train is at 8 in the evening.', 'The train is at 8 p.m.', 'The train is at eight p.m.', 'The train leaves at eight in the evening.', 'The train leaves at 8 p.m.'], topic:'prepositions-1/time', note:'Конкретный поезд → the. Час → at. И is: без него предложения нет.'},
{ru:'Почему ты не работаешь по пятницам?', a:["Why don't you work on Fridays?", 'Why do you not work on Fridays?'], topic:'present-simple/questions', note:'Вопрос с действием → do / don\'t. День недели → on Fridays.'},
{ru:'Где Эрих? Он дома.', a:["Where is Erich? He's at home.", "Where's Erich? He's at home.", "Where is Erich? He is at home.", "Where's Erich? He is at home.", "Where is Erich? He's home.", "Where's Erich? He's home."], topic:'to-be/or-verb', note:'Вчера ты писал «Where does your shop?». «Где находится» = where is. Дома → at home.'},
{ru:'Ему нравится читать по ночам.', a:['He likes reading at night.', 'He likes to read at night.', 'He loves reading at night.', 'He loves to read at night.'], topic:'present-simple/s', note:'После like: -ing или to. He → likes. Ночью → at night.'}
],

review: `
<p><b>Итог воскресенья.</b> Экзамены: предлоги <b>96%</b>, артикли <b>96%</b>. Это хорошо, правила ты знаешь. Но это я знал и раньше: тесты у тебя всю неделю 93–100%. Проблема в другом месте.</p>
<p>Письменная часть воскресенья: <b>0</b>. Разминка 0 из 5, перевод 0 из 10, ни одно письмо не переписано, самоанализ пустой. 48 минут из 85, и из них 25 мультик. То есть ты сделал ровно то, что у тебя и так получается (тесты), и пропустил всё, где ты ошибаешься (свой текст).</p>
<p>Вся неделя в цифрах: тесты 98–100%, а перевод с первой попытки 40% → 25% → 67%. Между «узнаю правило в тесте» и «пишу без ошибки» у тебя пропасть, и закрывается она только письмом и переводом. Поэтому из двух долгов сегодня главный не самоанализ, а <b>переписать письмо 28.11</b>.</p>
<p><b>Видео:</b> 25 минут вчера. Какие серии? В отчёте этого не было. Сегодня в видео-полях напиши номер серии.</p>
<p><b>Порядок сегодня:</b> самоанализ (10) → модуль → письмо Mr. X → переписать 28.11 → shadowing → видео. Получится около 110 минут. Не успеваешь всё? Тогда режь видео, но не письма.</p>
<div class="fix"><span><b>Ошибки, которые ещё активны:</b> пропуск is / are · the перед конкретной вещью · <s>keys is</s> → <b>keys are</b> · <s>Where does your shop?</s> → <b>Where is</b> · <s>like watch</s> → <b>like watching</b></span><span class="mute">Новая тема недели как раз про последнюю: <b>these / those</b> всегда с <b>are</b>. Если в предложении стоит these, а дальше is, ты ошибся. Это самая простая проверка на is / are из возможных.</span></div>`,

theory: `
<h2>Четыре слова, два вопроса</h2>
<table class="ex">
<tr><td>один, близко</td><td>[this] book · [this] is my phone</td></tr>
<tr><td>много, близко</td><td>[these] books · [these] are my keys</td></tr>
<tr><td>один, далеко</td><td>[that] house · [that] is Erich's car</td></tr>
<tr><td>много, далеко</td><td>[those] people · [those] are good questions</td></tr>
</table>
<p>Подробно и с тестами: <a href="#/g/demonstratives/choice">тема «This / that / these / those»</a>.</p>

<h2>Главное для тебя: these и those тянут за собой are</h2>
<div class="rule">[this] / [that] + <b>is</b> · [these] / [those] + <b>are</b>. Всегда, без исключений.<br>
[These] shoes <b>are</b> new. [Those] children <b>are</b> loud. [These] people <b>are</b> my friends.</div>
<div class="trap"><s>These cups is on the shelf.</s> → [These] cups <b>are</b> on the shelf.<br>
<s>This people are…</s> → [These] people are… (people = много людей, поэтому these)</div>

<h2>Как перевести «это»</h2>
<table class="ex">
<tr><td>«Это мой друг» (знакомлю, показываю)</td><td>[This] is my friend Erich.</td></tr>
<tr><td>«Это хорошая идея» (о том, что ты сейчас сказал)</td><td>[That]'s a good idea.</td></tr>
<tr><td>«Это интересно» (о вещи, уже названной)</td><td>It's interesting.</td></tr>
</table>
<p class="mute">Ответ на чужие слова почти всегда <b>that</b>: That's right. That's true. That sounds great. Ты услышал фразу, она уже «там», у собеседника.</p>`,

phrases: [
{ctx:'показываешь на предмет в стороне, слова не знаешь → that', en:"What's that called in English?", ru:'Как это называется по-английски?', note:'самая нужная фраза для разговора с носителем'},
{ctx:'ответ на вопрос собеседника → that', en:"That's a good question.", ru:'Хороший вопрос.'},
{ctx:'согласен с тем, что сказал собеседник → that', en:"That's right.", ru:'Верно. Да, именно так.'},
{ctx:'друг предложил план, отвечаешь на его слова → that', en:"That sounds great!", ru:'Звучит отлично!'},
{ctx:'знакомишь, друг стоит рядом → this', en:'This is my friend Erich.', ru:'Это мой друг Эрих.', note:'так знакомят'},
{ctx:'место прямо рядом с тобой → this', en:'Is this seat free?', ru:'Это место свободно?'},
{ctx:'держишь вещь в руке → this', en:'How much is this?', ru:'Сколько это стоит?'},
{en:"These days I'm reading a lot.", ru:'В последнее время я много читаю.', note:'these days = в последнее время'}
],

translate: [
{ru:'Эти ключи на столе.', a:['These keys are on the table.', 'These keys are on the desk.'], note:'These → are. Стол = поверхность → on.'},
{ru:'Тот магазин закрыт по воскресеньям.', a:['That shop is closed on Sundays.', 'That store is closed on Sundays.', 'On Sundays that shop is closed.', 'On Sundays, that shop is closed.', 'On Sundays that store is closed.'], note:'That → is. Closed это не глагол, перед ним нужен is.'},
{ru:'Эти книги очень старые.', a:['These books are very old.'], note:'Без a: very old, а не a very old. И are.'},
{ru:'Где находится этот парк?', a:['Where is this park?', "Where's this park?"], note:'«Где находится» = where is, не where does.'},
{ru:'Те люди работают на заводе.', a:['Those people work at a factory.', 'Those people work in a factory.', 'Those people work at the factory.', 'Those people work in the factory.'], note:'People = много → those. И work без -s: они.'},
{ru:'Мне нравится этот сериал.', a:['I like this series.', 'I like this TV series.', 'I like this show.', 'I like this TV show.', 'I love this series.', 'I love this TV series.', 'I love this show.'], note:'Сериал = series (не serial). Series одинаково в ед. и мн. числе, здесь один → this.'},
{ru:'Дети и собака в саду.', a:['The children and the dog are in the garden.', 'The kids and the dog are in the garden.', 'The children and the dog are in the yard.', 'The kids and the dog are in the yard.'], note:'Двое через and → are. Конкретные дети и собака → the.'},
{ru:'Этот кот любит спать на книгах.', a:['This cat likes sleeping on books.', 'This cat likes to sleep on books.', 'This cat loves sleeping on books.', 'This cat loves to sleep on books.', 'This cat likes sleeping on the books.', 'This cat likes to sleep on the books.', 'This cat loves sleeping on the books.', 'This cat loves to sleep on the books.'], note:'likes + -ing или to. Cat = it → likes.'}
],

letter: {
from: 'Mr. X',
text: `Hi!

Thank you for your letter and for all these questions. I love questions!

Where is my shop? It's in the North End, the old Italian part of Boston. It's on a small street near an old church. The shop is very small: two rooms, a lot of books and one cat.

Does Plato like dogs? No, he doesn't! There is a big dog next door. His name is Bruno. When Bruno walks past the window, Plato looks at him like a king. He doesn't run. He just looks. That cat is a real philosopher.

Emil Cioran? Yes, I know him. I have two of his books in the shop. I read one page, and then I need a long walk! He is very dark, but sometimes he is funny too. I think Cioran is good a little at a time.

My habits are simple. I get up at 6. I drink black coffee and read for twenty minutes. Then I walk to the shop. In the evening I don't watch TV. I write three lines in my notebook: what I did today, what I learned, and what is next. I do this every day.

About Sisyphus: that is a very interesting idea. Maybe he tells himself "I'm happy" because it helps him work. But you know what? I don't think that is a lie. When you say "I like this" every day, one day it becomes true. A little like your English, right?

Now my questions. What are those TV series you watch in the evening? Look at your desk right now: what is on it? Tell me about these things. And do you have a small habit every day, like my notebook?

Take care,
X`,
gloss: [['the North End','Норт-Энд, старый итальянский район Бостона'],['near an old church','рядом со старой церковью'],['next door','по соседству, в соседнем доме'],['walks past the window','проходит мимо окна'],['like a king','как король'],['a little at a time','понемногу, маленькими порциями'],['notebook','блокнот, тетрадь'],['what is next','что дальше'],['a lie','ложь'],['it becomes true','это становится правдой']]
},

write: {
task: 'Ответь Mr. X. 1) Какие сериалы ты смотришь вечером и о чём они (2–3 предложения). 2) Что сейчас у тебя на столе: минимум 5 предложений, и в них все четыре слова: this, that, these, those (This is my laptop. These are… That cup… Those books on the shelf…). После каждого these / those проверь, что дальше are. 3) Есть ли у тебя маленькая ежедневная привычка, как его блокнот? 4) Ответь на его мысль про Сизифа: согласен, что «I like this» каждый день однажды становится правдой? 5) Задай ему 2 вопроса.',
words: ['This is my…', 'These are…', 'That … is…', 'Those … are…', 'on my desk', 'every day', "That's a good question.", 'I think … because …']
},

speak: {
task: 'Говори 2 минуты через Win+H: «My room and my desk». Покажи рукой на вещи и называй их: что близко → this / these, что далеко → that / those. Потом найди в тексте диктовки каждое these и those и проверь, что за ним are.',
plan: ['This is my room. It\'s small / big…', 'This is my desk. On my desk there is… These are my…', 'That is my window. Those are my books on the shelf…', 'Where I work, where I read, at what time', 'Конец: That\'s my room. What\'s your room like?']
},

think: `
<div class="rule"><b>Привычка «указка».</b> Сегодня 10 раз за день покажи пальцем на вещь и назови её про себя: <i>This is my cup. That is the door. These are my keys. Those are clouds.</i><br>
Правило одно: these / those → are. Если сказал these is, повтори правильно 3 раза.</div>
<div class="rule"><b>Вопрос философу.</b> Mr. X говорит: если каждый день говорить «I like this», однажды это станет правдой. Это правда или самообман?<br>
4–6 предложений: <i>I think he is right / wrong, because… When I learn English every day… Maybe Sisyphus…</i> Одно предложение с <b>that</b> (That is true / That's a lie), одно с <b>these days</b>.</div>
<p class="mute">Запиши ответ в поле «Трудно / выписал», я проверю.</p>`
};
