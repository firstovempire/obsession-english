/* 26 декабря 2026, суббота. Отчёт 25.12: 21 мин из 55, ошибка дня 1/1, разминка 2/3, повтор 1/2, перевод 4/8, тест 13/14,
   can: разделы 90 / 89 / 100%. Письмо, говорение и слова не сделаны второй день подряд.
   Ошибки: Is there toilet, the ticket (= любой билет), There are children and the dog in the garden (= Дети и собака в саду), the sugars.
   «Нет места» вместо «нет масла» — прочитал задание не до конца. Опечатки: pharmacer, Mu, fridje, butterin.
   Чисто: can во всех переводах, likes sleeping, has, is нигде не пропал.
   Письмо пятничное (просьба ученика 26.12), субботнее лежит в content/characters/mr-x-draft.md. Новых слов и фраз нет: ученик хочет доучить старые.
   Тема: could (просьба ученика: в повторении путает can / could) и can/mix, конец темы can. Следующая по дорожной карте — present-continuous. Письмо стоит первым: два дня подряд до него не дошло. */
export default {
type: 'regular',
id: '2026-12-26', date: '2026-12-26',
related: ['can/could', 'can/mix', 'articles-1/a-use'],
title: 'Can или could, there is или have',
focus: 'можешь → can · не мог бы → could · есть где-то → there is · есть у меня → have · предмет один и любой → проверь артикль',

fix: {ru:'В этом парке есть туалет?', bad:'Is there toilet in this park?', a:['Is there a toilet in this park?', 'Is there a restroom in this park?', 'Is there a bathroom in this park?', 'Are there any toilets in this park?'], note:'Туалет можно посчитать, и он любой → a. После Is there почти всегда идёт a или any.', from:'перевода, 25 декабря'},

plan: {theme:'Письмо первым, час', note:'Письмо пятничное, про коробку и Анну. Новых слов и фраз сегодня нет, доучиваем старые. Долги сняты. Сил мало — сделай письмо и модуль.', blocks:[
  {min:15, t:'Mr. X: письмо + говорение', d:'Он открыл коробку. Ответить письмом из 5 частей, потом 1 минута голосом через Win+H.', g:'writing', href:'#/day/let'},
  {min:30, t:'Модуль дня: can / could, there is, have', d:'Разбор → теория → тест дня → разминка → 8 переводов.', g:'grammar', href:'#/day/next'},
  {min:8, t:'Повторение фраз', d:'Норма карточек. Не вспомнил — скажи вслух 3 раза.', g:'srs', href:'#/review'},
  {min:7, t:'Слова', d:'Норма тренажёра. Новых слов сегодня нет, только те, что ты уже учишь.', href:'#/vocab'},
]},

tasks: [
{block:'Сверх плана: видео', min:20, d:`Infinity Train, одна серия целиком с английскими субтитрами, без пауз.<br>
Потом 3 предложения: <b>кто</b> в серии, <b>где</b> они, <b>что</b> герой умеет или не может.<br>
Пример формы: <i>There is a girl on a train. She can't go home.</i>`, field:'Серия:\n\n1. Кто:\n2. Где:\n3. Умеет / не может:', rows:6},
{block:'Сверх плана: чтение', min:10, d:`<b>The Phantom of the Opera</b>, 10 минут без остановок и без словаря.<br>
Потом выпиши одно предложение с <b>can</b>, <b>can't</b> или <b>there is</b> из книги.`, field:'Глава, страницы:\n\nПредложение из книги:\n\nО чём было, одной фразой:', rows:5}
],

warmup: [
{ru:'Её сестра работает в школе.', a:['Her sister works at a school.', 'Her sister works in a school.'], topic:'present-simple/s', note:'She → works. Школа одна из многих → a.'},
{ru:'Эти книги очень старые.', a:['These books are very old.', 'These books are really old.'], topic:'to-be/which', note:'Книг много → these и are.'},
{ru:'Сейчас я читаю письмо.', a:["I'm reading a letter now.", "I'm reading a letter right now.", "Now I'm reading a letter.", "Right now I'm reading a letter.", "I'm reading a letter at the moment."], topic:'articles-1/a-use', note:'Прямо сейчас → am + reading. Письмо называем впервые → a.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 25 декабря.</b> 21 минута при плане 55. Тест дня 13 из 14, перевод 4 из 8 с первой попытки — лучший за неделю. Письмо, говорение и слова остались пустыми второй день подряд.</p>
<p><b>Письмо тебе.</b> Новая тема зашла сразу. В переводе было шесть предложений с can, и can в каждом стоит верно: ни одного to, -s или do. Месяц назад ты писал «This cat like sleeps on books», вчера с первой попытки написал likes sleeping. Эта ошибка побеждена. Теперь честно. Восемь переводов за две минуты — это пятнадцать секунд на предложение. Отсюда Mu, fridje и «нет места» вместо «нет масла»: ты не дочитал задание. И ещё: в тестах ты выбираешь готовое, а в письме строишь сам. Два дня без письма — это два дня без самой полезной работы. Поэтому сегодня письмо стоит первым. Задача одна: ответь Mr. X, хотя бы пятью предложениями.</p></div>

<h2>Артикль: пропал и лишний</h2>
<div class="fix"><span><span class="was">Is there <i class="miss">∧</i> toilet in this park?</span> → <span class="now">Is there <b>a</b> toilet in this park?</span></span><span class="mute">Туалеты можно посчитать: один, два. Тебе нужен любой → a. 24 декабря было то же самое с park, 23 декабря с window. Четвёртый отчёт подряд без a, поэтому сегодня это ошибка дня.</span></div>
<div class="fix"><span><span class="was">Where can I buy <s>the</s> ticket?</span> → <span class="now">Where can I buy <b>a</b> ticket?</span></span><span class="mute">The ticket = «тот самый билет», о котором мы оба знаем. Но билета у тебя ещё нет, подойдёт любой → a.</span></div>
<div class="fix"><span><span class="was">Is there <s>the sugars</s> in this coffee?</span> → <span class="now">Is there <b>any sugar</b> in this coffee?</span></span><span class="mute">Тест. Сахар — вещество, у него нет -s. The тоже не подходит: ты не спрашиваешь про известный сахар, ты спрашиваешь, есть ли он вообще. Вещество в вопросе → any.</span></div>

<h2>«Дети в саду» или «в саду дети»</h2>
<div class="fix"><span><span class="was"><s>There are children</s> and the dog <i class="miss">∧</i> in the garden</span> → <span class="now"><b>The children</b> and the dog <b>are</b> in the garden.</span></span><span class="mute">Русская фраза начинается с детей и собаки. Значит, мы их знаем и говорим, где они → The … are. There are подошло бы к фразе «В саду есть дети и собака»: там новость — кто в саду. Таблица ниже, в теории.</span></div>

<h2>Прочитал не то слово</h2>
<div class="fix"><span><span class="was">There is no <s>place</s> in the <s>fridje</s></span> → <span class="now">There is no <b>butter</b> in the <b>fridge</b>.</span></span><span class="mute">Ты перевёл «нет места», а в задании «нет масла». Конструкция при этом верная. На будущее: «нет места» про свободное пространство — <b>no room</b>, а не no place. Place — это место на карте.</span></div>

<h2>Мелкое</h2>
<div class="fix"><span><span class="was">There is a <s>pharmacer</s> near my house</span> → <span class="now">There is a <b>pharmacy</b> near my house.</span></span><span class="mute">Pharmacy — аптека. Аптекарь — pharmacist. Слова pharmacer нет. Артикль и there is верные.</span></div>
<p class="mute">Опечатки: <s>Mu</s> → My, <s>butterin</s> → butter in. Fridge пишется с <b>dg</b>, как bridge.</p>
<p><b>Тесты темы.</b> Полная форма can't — <b>cannot</b>, одним словом. На вопрос с can отвечает can: <i>Can you…? — No, I can't.</i> Второй раз ты прошёл этот раздел на 100%.</p>`,

theory: `
<h2>Can you или Could you</h2>
<p>Ты писал Can you help me, а карточка ждала Could you. <b>Твой вариант был верным.</b> Виновата карточка: в ней стояло «Можешь», а это can. Две такие карточки исправлены, теперь там «Не мог бы ты».</p>
<p>Смысл один — просьба. Разница в тоне.</p>
<table class="ex">
<tr><td>Можешь…? Другу, брату</td><td><b>Can you</b> close the door?</td></tr>
<tr><td>Не мог бы ты…? Не могли бы вы…? Незнакомому, на работе</td><td><b>Could you</b> close the door, please?</td></tr>
<tr><td>Можно мне…?</td><td><b>Can I</b> sit here?</td></tr>
<tr><td>Можно мне…? Вежливее</td><td><b>Could I</b> sit here?</td></tr>
</table>
<p>Грамматика та же, что у can: could вперёд, без do, дальше голый глагол.</p>
<div class="trap">В «<b>не</b> мог бы ты» есть «не», а в английском его нет. <s>Couldn't you close the door?</s> звучит как упрёк. <s>Could you to close</s> — лишнее to. <s>May you close</s> — так не просят.</div>
<p>На просьбу отвечают просто: <i>Sure. · Of course. · Sorry, I can't.</i> Не <s>Yes, I could</s>.</p>
<p class="mute">Could бывает и прошедшим: «мог, умел». Это будет позже, сейчас учи только просьбу.</p>

<h2>Русское «есть» и «можно»: четыре разных предложения</h2>
<p>Все куски ты уже знаешь. Сегодня учимся выбирать. Сначала пойми смысл, потом бери слово.</p>
<table class="ex">
<tr><td>есть <b>где-то</b></td><td><b>There is</b> a piano in the hall.</td></tr>
<tr><td>есть <b>у кого-то</b></td><td>We <b>have</b> a piano.</td></tr>
<tr><td>умею, могу, можно</td><td>She <b>can</b> play it.</td></tr>
<tr><td>какой он, где он</td><td>The piano <b>is</b> black.</td></tr>
</table>
<div class="trap">Не смешивай: <s>There can a piano</s> · <s>She is can play</s> · <s>It has a piano in the hall</s>. Одно предложение — одна строка таблицы.</div>

<h2>Что известно, стоит первым</h2>
<p>В русском «есть» и «the» не пишут. Смысл прячется в порядке слов. Посмотри, с чего начинается фраза.</p>
<table class="ex">
<tr><td><b>Гости</b> на балконе. (где гости?)</td><td><b>The guests are</b> on the balcony.</td></tr>
<tr><td><b>На балконе</b> гости. (кто там?)</td><td><b>There are guests</b> on the balcony.</td></tr>
</table>
<div class="rule"><b>Проверка:</b> фраза отвечает на «где?» → The … is / are. Фраза отвечает на «что там?» → There is / are.</div>

<h2>A, the или any</h2>
<p>Два вопроса к предмету. Можно сказать «два …»? Он любой или тот самый?</p>
<table class="ex">
<tr><td>считаем, любой</td><td>I need <b>a</b> taxi.</td></tr>
<tr><td>считаем, тот самый</td><td><b>The</b> taxi is here. (которое мы вызвали)</td></tr>
<tr><td>вещество, вопрос</td><td>Is there <b>any</b> honey?</td></tr>
<tr><td>вещество, «нет»</td><td>There is <b>no</b> honey.</td></tr>
</table>
<p>После «где купить, где найти, есть ли тут, мне нужен» предмет обычно любой. Его ещё нет в руках → <b>a</b>.</p>

<h2>Can't, don't и can be</h2>
<table class="ex">
<tr><td>не получается</td><td>I <b>can't</b> open this jar.</td></tr>
<tr><td>нельзя</td><td>You <b>can't</b> park here.</td></tr>
<tr><td>просто не делаю</td><td>I <b>don't</b> wear hats.</td></tr>
<tr><td>бывает</td><td>Cats can <b>be</b> cruel.</td></tr>
</table>
<div class="trap">«Он сильный» → He <b>is</b> strong. Can тут не нужен. «Бывает сильным» → He can <b>be</b> strong. Слово be не теряй.</div>

<h2>Алгоритм</h2>
<div class="rule"><ol class="alg">
<li>Прочитай русскую фразу до конца. Вчера «масло» стало «местом».</li>
<li>Смысл: где-то есть, у кого-то есть, умею, какой? Возьми строку таблицы.</li>
<li>Посмотри на каждый предмет: любой → a, тот самый → the, вещество → без a.</li>
<li>Перечитай английскую фразу один раз. Только потом «Проверить».</li>
</ol></div>`,

quiz: [
{hint:'Подсказка: какой звук в начале слова ATM и сколько банкоматов тебе нужно?', q:'Excuse me, where can I find ___?', ru:'Извините, где здесь найти банкомат?', err:'article-a', a:'an ATM', w:{
  'an ATM':'Банкомат любой. ATM начинается со звука «эй» → an.',
  'the ATM':'The = тот самый, известный нам обоим.',
  'ATM':'Банкомат можно посчитать → нужен артикль.',
  'a ATM':'Перед гласным звуком a превращается в an.',
  'an ATMs':'An и -s вместе не ставят.',
  'a the ATM':'Два указателя сразу не ставят.'}},
{hint:'Подсказка: фраза отвечает на «где?» или на «что там?»', q:'Как сказать «Стаканы на кухне»?', err:'there-is', a:'The glasses are in the kitchen.', w:{
  'The glasses are in the kitchen.':'Говорим, где известные стаканы → The … are.',
  'There are glasses in the kitchen.':'Это «На кухне есть стаканы».',
  'The glasses in the kitchen.':'Пропал are.',
  'The glasses is in the kitchen.':'Стаканов много → are.',
  'There are the glasses in the kitchen.':'После there are известный предмет с the не ставят.',
  'In the kitchen the glasses.':'Русский порядок, и нет глагола.'}},
{hint:'Подсказка: в этой фразе новость — кто сидит.', q:'___ in your chair!', ru:'В твоём кресле кошка!', err:'there-is', a:'There is a cat', w:{
  'There is a cat':'Новость — кто там → There is a.',
  'The cat is':'Так говорят о знакомой кошке: «Кошка в твоём кресле».',
  'There is cat':'Кошек считают → нужен a.',
  'It has a cat':'It has = «у него есть кошка».',
  'There are a cat':'Кошка одна → is.',
  'Is there a cat':'Это вопрос, а тут восклицание.'}},
{hint:'Подсказка: мёд, молоко, сыр — можно сказать «два»?', q:'Is there ___ on this pizza?', ru:'На этой пицце есть сыр?', err:'uncount-a', a:'any cheese', w:{
  'any cheese':'Сыр здесь — вещество, вопрос → any.',
  'a cheese':'Сыр на пицце штуками не считают.',
  'the cheeses':'Ни the, ни -s: спрашиваем, есть ли он вообще.',
  'many cheese':'Many — для того, что считают.',
  'no any cheese':'No и any вместе не ставят.',
  'any cheeses':'У вещества нет -s.'}},
{hint:'Подсказка: есть место или есть хозяин?', q:'___ three phones, but she never answers.', ru:'У моей начальницы три телефона, но она никогда не отвечает.', err:'there-is', a:'My boss has', w:{
  'My boss has':'Есть хозяин → has.',
  'There are my boss':'There are — про место.',
  'My boss have':'Boss = she → has.',
  'My boss is':'Начальница не телефоны.',
  'At my boss there are':'Калька с русского «у начальницы».',
  'My boss can':'Can = «умеет», и пропал глагол.'}},
{hint:'Подсказка: русское «не» здесь отрицание или вежливость?', q:'Ты в поезде. Как вежливо сказать незнакомому: «Не могли бы вы передвинуть сумку?»', err:'can', a:'Could you move your bag, please?', w:{
  'Could you move your bag, please?':'«Не могли бы вы» → Could you + голый глагол.',
  "Couldn't you move your bag, please?":'Звучит как упрёк. Русское «не» тут не переводится.',
  'Could you to move your bag, please?':'После could нет to.',
  'Do you could move your bag, please?':'Do с could не ставят.',
  'May you move your bag, please?':'May you в просьбах не говорят.',
  'Could I move your bag, please?':'Так ты предлагаешь передвинуть сам.'}},
{hint:'Подсказка: есть ли в этом предложении действие?', q:'Winter nights here can ___ very long.', ru:'Зимние ночи здесь бывают очень длинными.', err:'be-missing', a:'be', w:{
  be:'Long — не действие. После can голая форма → be.',
  are:'После can голая форма, поэтому не are.',
  '—':'Пропал глагол.',
  'to be':'После can нет to.',
  'are be':'Хватит одного be.',
  have:'Have long = «имеют длинный».'}},
{hint:'Подсказка: сколько в предложении глаголов и что стоит после каждого?', q:'Какое предложение верное?', ru:'Он любит рисовать, но не умеет рисовать лошадей.', err:'verb-verb', a:"He likes drawing, but he can't draw horses.", w:{
  "He likes drawing, but he can't draw horses.":'После like — -ing, после can\'t — голый глагол.',
  "He likes draw, but he can't draw horses.":'После likes нужен -ing или to.',
  "He likes drawing, but he can't drawing horses.":'После can\'t голый глагол.',
  "He like drawing, but he can't draw horses.":'He → likes.',
  "He likes drawing, but he doesn't can draw horses.":'Doesn\'t и can вместе не ставят.',
  "He likes drawing, but can't he draw horses.":'Это порядок вопроса.'}},
{hint:'Подсказка: кто будет действовать и какой глагол идёт после could?', q:'___ your pen for a minute?', ru:'Можно мне вашу ручку на минуту? (вежливо)', err:'question-form', a:'Could I use', w:{
  'Could I use':'Действуешь ты → Could I + голый глагол.',
  'Could you use':'Так ты просишь его самого писать своей ручкой.',
  'I could use':'Порядок утверждения.',
  'Could I to use':'После could нет to.',
  'Could I using':'После could голый глагол.',
  'Do I could use':'Do с could не ставят.'}},
{hint:'Подсказка: сколько раз предмет уже назвали?', q:'There is a key in the box. ___ is very small.', ru:'В коробке есть ключ. Ключ очень маленький.', err:'article-the', a:'The key', w:{
  'The key':'Ключ уже назвали → тот самый → the.',
  'A key':'A = какой-то новый ключ.',
  'Key':'Ключи считают → нужен артикль.',
  'There key':'There тут не нужен: говорим, какой ключ.',
  'The keys':'Ключ один, и глагол is.',
  'An key':'Key начинается с согласного звука, и нужен the.'}},
{hint:'Подсказка: на просьбу отвечают согласием, а не временем глагола.', q:'Could you carry this box? — ___', ru:'Не мог бы ты отнести эту коробку? — Конечно.', err:'can', a:'Sure, no problem.', w:{
  'Sure, no problem.':'Обычный ответ на просьбу.',
  'Yes, I could.':'Так на просьбу не отвечают: выходит «да, мог бы».',
  'Yes, I do.':'Отвечает на Do you…?',
  'Yes, I am.':'Отвечает на Are you…?',
  'Yes, you could.':'Просили тебя, а не его.',
  'Yes, I can to.':'После can нет to, и глагол оборван.'}},
{hint:'Подсказка: проверь число у обоих слов.', q:'There ___ on my desk.', ru:'На моём столе две чашки и ноутбук.', err:'plural-noun', a:'are two cups and a laptop', w:{
  'are two cups and a laptop':'Первыми идут чашки, их две → are. Ноутбук один → a.',
  'are two cup and a laptop':'Две → cups.',
  'are two cups and laptop':'Ноутбук считают → a.',
  'two cups and a laptop':'Пропал are.',
  'have two cups and a laptop':'После there нужен be, а не have.',
  'can two cups and a laptop':'Can тут не нужен.'}},
{hint:'Подсказка: проверь артикль, а потом глагол need.', q:'Найди предложение БЕЗ ошибки.', err:'article-a', a:'I need a new jacket for the winter.', w:{
  'I need a new jacket for the winter.':'Куртка любая, одна → a.',
  'I need new jacket for the winter.':'Куртки считают → пропал a.',
  'I need buy a new jacket for the winter.':'После need нужен to: need to buy.',
  'I am need a new jacket for the winter.':'Need — глагол, am лишний.',
  'I need a new jackets for the winter.':'A и -s вместе не ставят.',
  'I needs a new jacket for the winter.':'Окончание -s только у he, she, it.'}},
{hint:'Подсказка: чем начался вопрос, тем и отвечай.', q:'Is there a bank near here? — Yes, ___.', ru:'Здесь рядом есть банк? — Да.', err:'there-is', a:'there is', w:{
  'there is':'Is there…? → Yes, there is.',
  'it is':'Отвечает на Is it…?',
  'there are':'Банк один → is.',
  'it can':'Отвечает на Can it…?',
  'is there':'Это порядок вопроса.',
  'it has':'Has — «имеет», вопрос был не об этом.'}}
],

translate: [
{ru:'Здесь рядом есть аптека?', a:['Is there a pharmacy near here?', 'Is there a pharmacy nearby?', 'Is there a pharmacy around here?', 'Is there a drugstore near here?', 'Is there a drugstore nearby?'], note:'«Есть ли?» → Is there. Аптека любая → a.'},
{ru:'Я хочу купить подарок для мамы.', a:['I want to buy a gift for my mom.', 'I want to buy a present for my mom.', 'I want to buy a gift for my mum.', 'I want to buy a present for my mum.', 'I want to buy a gift for my mother.', 'I want to buy a present for my mother.', 'I want to buy my mom a gift.', 'I want to buy my mom a present.'], note:'После want — to. Подарка ещё нет, он любой → a.'},
{ru:'Собака на кухне, а кошки на диване.', a:['The dog is in the kitchen, and the cats are on the sofa.', 'The dog is in the kitchen, and the cats are on the couch.', 'The dog is in the kitchen, but the cats are on the sofa.', 'The dog is in the kitchen, but the cats are on the couch.'], note:'Говорим, где они → The … is, the … are. У каждой половины свой глагол.'},
{ru:'Мой папа не умеет готовить, но он может заказать пиццу.', a:["My dad can't cook, but he can order a pizza.", "My dad can't cook, but he can order pizza.", "My father can't cook, but he can order a pizza.", "My father can't cook, but he can order pizza."], note:'После can и can\'t голый глагол, без -s.'},
{ru:'В этом чае нет сахара.', a:['There is no sugar in this tea.', "There isn't any sugar in this tea."], note:'Сахар — вещество → is, без -s.'},
{ru:'Не могли бы вы открыть окно, пожалуйста?', a:['Could you open the window, please?', 'Could you please open the window?', 'Please, could you open the window?'], note:'«Не могли бы вы» → Could you, без not. Окно в этой комнате → the.'},
{ru:'Я не ем мясо, но люблю рыбу.', a:["I don't eat meat, but I like fish.", "I don't eat meat, but I love fish."], note:'Это выбор → don\'t, а не can\'t. Мясо и рыба вообще → без артикля.'},
{ru:'Можешь подождать меня здесь?', a:['Can you wait for me here?', 'Could you wait for me here?'], note:'«Можешь» → Can you. Could тоже верно, только вежливее. Ждать кого-то → wait for.'}
],

letter: {
from: 'Mr. X',
text: `Hi, my young bro!

Merry Christmas! The shop is closed today, so I'm at home with Plato. There is snow on the window, and there is hot coffee in my cup. It's a good morning.

Now, the box. I know you want to know. I opened it very slowly, because Plato was on my knees and he can't wait for anything. Inside there is a small silver bell. And there is a note: "For Plato. Now you can always hear him. Anna."

Anna! So now I know her name. After three weeks of coffee.

Plato hates the bell. He can open doors, he can steal fish, he can sleep on any book in the shop. But he can't walk quietly now. He looks at me like I am the bad man in this story.

Anna doesn't talk much, but she sees everything. It's a small gift, and it's perfect. I think the best gifts are like that. They don't say "look how much money I have". They say "I see you". Do you have a gift like that at home, one you can't throw away?

But now I have a problem. Anna comes tomorrow at ten, and I have nothing for her. I can give her a book, of course. I have three thousand of them. But can a bookseller give a book? Or is it too easy? You can be honest with me.

I can't make anything with my hands. I can't cook, I can't dance, and you know about my guitar. But I can make good coffee, and I can listen. My grandfather always said: "One thing you do well is enough." I like that, but I'm not sure he was right. I still want to learn to dance. Don't laugh. What about you? You can do things with computers that look like magic to me. Is there something you can't do, but really want to?

My last letter is still with you. You can answer it, or you can leave it. No debts at Christmas.

Warm evenings to you,
X`,
gloss: [['I opened it very slowly','я открыл её очень медленно (прошлое)'],['on my knees','у меня на коленях'],['a small silver bell','маленький серебряный колокольчик'],['a note','записка'],['After three weeks of coffee','После трёх недель кофе'],['hates','ненавидит'],['quietly','тихо'],['like I am the bad man in this story','как будто я злодей в этой истории'],['look how much money I have','смотри, сколько у меня денег'],['one you can\'t throw away','такой, который ты не можешь выбросить'],['a bookseller','продавец книг'],['with my hands','своими руками'],['you know about my guitar','про мою гитару ты знаешь'],['One thing you do well is enough','Одного дела, которое ты делаешь хорошо, достаточно'],['I\'m not sure he was right','я не уверен, что он был прав'],['Don\'t laugh','Не смейся'],['that look like magic to me','которые для меня похожи на магию'],['No debts at Christmas','Никаких долгов в Рождество']]
},

write: {
task: 'Полноценное письмо Mr. X, 80–120 слов, 5 частей. 1) Приветствие, поздравь с Рождеством, как прошёл твой сочельник (можно в настоящем времени). 2) Коробка: что думаешь об Анне и колокольчике. 3) Подарок, который ты не можешь выбросить. 4) Совет: можно ли продавцу книг дарить книгу, что ещё он может ей подарить. 5) Чего ты не умеешь, но очень хочешь, твой вопрос ему и подпись. Перед отправкой проверь каждый can: после него голый глагол.',
words: ['Merry Christmas!', 'I think Anna is…', 'I have a … from my … I can\'t throw it away.', 'You can give her a…', 'I can …, but I can\'t …', 'I really want to learn to…', 'Can you…?']
},

speak: {
task: '1 минута через Win+H: «What I can and can\'t do». Что ты умеешь, чего не умеешь, чему хочешь научиться.',
plan: ['Начни: I can do some things well.', 'Умею: I can… I can also…', "Не умею: I can't… because…", 'Хочу: I really want to learn to…', 'Итог: I think one thing you do well is enough. / is not enough.']
},

think: `
<div class="rule"><b>Правило дня:</b> есть где-то → <b>there is</b> · есть у меня → <b>have</b> · умею, можно → <b>can</b> · предмет любой → <b>a</b>.</div>
<p class="mute">Сегодня посмотри вокруг и назови про себя: одну вещь, которая есть в комнате, одну, которая есть у тебя, и одно дело, которое ты умеешь. Три разных начала предложения.</p>`
};
