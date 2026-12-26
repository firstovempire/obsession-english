/* 26 декабря 2026, суббота. Отчёт 25.12: 21 мин из 55, ошибка дня 1/1, разминка 2/3, повтор 1/2, перевод 4/8, тест 13/14,
   can: разделы 90 / 89 / 100%. Письмо, говорение и слова не сделаны второй день подряд.
   Ошибки: Is there toilet, the ticket (= любой билет), There are children and the dog in the garden (= Дети и собака в саду), the sugars.
   «Нет места» вместо «нет масла» — прочитал задание не до конца. Опечатки: pharmacer, Mu, fridje, butterin.
   Чисто: can во всех переводах, likes sleeping, has, is нигде не пропал.
   Тема: can/mix, конец темы can. Следующая по дорожной карте — present-continuous. Письмо стоит первым: два дня подряд до него не дошло. */
export default {
type: 'regular',
id: '2026-12-26', date: '2026-12-26',
related: ['can/mix', 'articles-1/a-use', 'there-is/vs'],
title: 'Can, there is, have: выбери по смыслу',
focus: 'умею → can · есть где-то → there is · есть у меня → have · предмет один и любой → проверь артикль',

fix: {ru:'В этом парке есть туалет?', bad:'Is there toilet in this park?', a:['Is there a toilet in this park?', 'Is there a restroom in this park?', 'Is there a bathroom in this park?', 'Are there any toilets in this park?'], note:'Туалет можно посчитать, и он любой → a. После Is there почти всегда идёт a или any.', from:'перевода, 25 декабря'},

plan: {theme:'Письмо первым, 55 минут', note:'Два дня подряд до письма не доходили руки, поэтому сегодня оно стоит первым. Долги сняты. Сил мало — сделай письмо и модуль.', blocks:[
  {min:15, t:'Mr. X: письмо + говорение', d:'Что он подарил Анне. Ответить письмом из 5 частей, потом 1 минута голосом через Win+H.', g:'writing', href:'#/day/let'},
  {min:25, t:'Модуль дня: can, there is, have', d:'Разбор → теория → тест дня → разминка → 8 переводов.', g:'grammar', href:'#/day/next'},
  {min:8, t:'Повторение фраз', d:'Норма карточек. Не вспомнил — скажи вслух 3 раза.', g:'srs', href:'#/review'},
  {min:7, t:'Слова', d:'Только норма тренажёра. Два дня пропуска, начни с неё, если не хочется писать.', href:'#/vocab'},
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
{hint:'Подсказка: у неё не получается или она так решила?', q:"My aunt ___ TV. She thinks it's boring.", ru:'Моя тётя не смотрит телевизор. Ей скучно.', err:'can', a:"doesn't watch", w:{
  "doesn't watch":'Это её выбор → doesn\'t + голый глагол.',
  "can't watch":'= «не может смотреть». А она просто не хочет.',
  "don't watch":'Aunt = she → doesn\'t.',
  "doesn't watches":'После doesn\'t нет -s.',
  "isn't watch":'Is и watch вместе не ставят.',
  "doesn't can watch":'Doesn\'t и can вместе не ставят.'}},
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
{hint:'Подсказка: где в вопросе стоит can и кто действует?', q:'Ты в кафе и ищешь, где зарядить телефон. Что спросишь?', err:'question-form', a:'Where can I charge my phone?', w:{
  'Where can I charge my phone?':'Where → can → I → глагол.',
  'Where I can charge my phone?':'Порядок утверждения.',
  'Where can charge my phone?':'Пропало I.',
  'Where do I can charge my phone?':'Do с can не ставят.',
  'Where can I charging my phone?':'После can голый глагол.',
  'Where is can I charge my phone?':'Is и can вместе не ставят.'}},
{hint:'Подсказка: сколько раз предмет уже назвали?', q:'There is a key in the box. ___ is very small.', ru:'В коробке есть ключ. Ключ очень маленький.', err:'article-the', a:'The key', w:{
  'The key':'Ключ уже назвали → тот самый → the.',
  'A key':'A = какой-то новый ключ.',
  'Key':'Ключи считают → нужен артикль.',
  'There key':'There тут не нужен: говорим, какой ключ.',
  'The keys':'Ключ один, и глагол is.',
  'An key':'Key начинается с согласного звука, и нужен the.'}},
{hint:'Подсказка: разрешают тебе или ты просишь другого?', q:'Соседи шумят. Ты просишь их говорить тише. Что скажешь?', err:'can', a:'Can you speak quietly, please?', w:{
  'Can you speak quietly, please?':'Действуют они → Can you. Как говорить → quietly.',
  'Can I speak quietly, please?':'Так ты просишь разрешения сам.',
  'Can you speak quiet, please?':'Как говорить? → quietly, с -ly.',
  'Can you to speak quietly, please?':'После can нет to.',
  'Do you can speak quietly, please?':'Do лишний.',
  'You can speak quietly, please?':'Порядок утверждения.'}},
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
{ru:'Летом здесь бывает очень жарко.', a:['It can be very hot here in summer.', 'It can be very hot here in the summer.', 'In summer it can be very hot here.', 'In the summer it can be very hot here.', 'It can be really hot here in summer.', 'Summer here can be very hot.', 'Summers here can be very hot.'], note:'«Бывает» → can be. Подлежащее для погоды — it.'},
{ru:'Я не ем мясо, но люблю рыбу.', a:["I don't eat meat, but I like fish.", "I don't eat meat, but I love fish."], note:'Это выбор → don\'t, а не can\'t. Мясо и рыба вообще → без артикля.'},
{ru:'Я не вижу твою машину. Где она?', a:["I can't see your car. Where is it?", "I don't see your car. Where is it?"], note:'Не получается увидеть → can\'t see. Машина уже названа → it.'}
],

phrases: [
{en:'Can you give me a hand?', ru:'Поможешь мне? (руками, с делом)', note:'дословно «можешь дать мне руку»; действуешь ты → Can you', tag:'люди'},
{en:'You never know.', ru:'Никогда не знаешь (как повернётся).', note:'так говорят, когда шанс есть; never без don\'t', tag:'мысль'}
],

vocab: [
{en:'own', pos:'adj', tag:'связки', ru:'собственный, свой', src:'письмо дня', ex:'I have my own room.'},
{en:'teach', pos:'v', tag:'действия', ru:'учить (кого-то), преподавать', src:'письмо дня', ex:'Can you teach me?'},
{en:'note', pos:'n', tag:'книги и кино', ru:'записка, заметка', src:'письмо дня', ex:'There is a note on the door.'},
{en:'crime', pos:'n', tag:'мысль', ru:'преступление', src:'письмо дня', ex:'Is it a crime to sleep all day?'},
{en:'pharmacy', pos:'n', tag:'дом и город', ru:'аптека', src:'твой перевод 25.12', ex:'The pharmacy is next to the bank.'},
{en:'fridge', pos:'n', tag:'дом и город', ru:'холодильник', src:'твой перевод 25.12', ex:'There is some milk in the fridge.'}
],

letter: {
from: 'Mr. X',
text: `Hi, my young bro!

It's Saturday, and the shop is full. People come back with books they already have. One man says: "My aunt gives me the same book every year." He isn't angry. He just wants coffee.

Now, Anna. It's six in the morning, and I still have no gift for her. I look at three thousand books, and I can't choose one. They all have a price. Then I look at my own shelf at home. There is an old book there: "The Old Man and the Sea", the one for a dollar. There are notes in it. A boy of eighteen wrote them, and he knows everything about life.

At ten Anna comes in. I give her the book and say: "You can't buy this one." She opens it and reads my notes. She doesn't say a word. Then she laughs. On page twenty there is a note: "This fish is my math teacher." I don't remember this at all, but I think the boy was right.

Do you write in your books? Some of my customers say it's a crime. For me, a book with notes is a letter from an old friend.

And here is the big news. Anna can dance. She teaches children in a small school near the church. I tell her that I can't dance at all. She looks at my shoes for a long time and says: "I can teach you. Monday, at seven." I say: "I'm 42, and I have two left feet." She says: "You never know."

So now I'm a little scared. You told me that you start again every winter, with small steps. I like that. What do you say to yourself on the first day, when nothing works?

Plato is under the table. He doesn't move, because then the bell can't ring. He is a smart cat.

There is no new letter from you on my table. It's OK, holidays are holidays. But my coffee is better with your letters. How are you these days? Five sentences are enough for me.

Your scared old bro,
X`,
gloss: [['books they already have','книги, которые у них уже есть'],['They all have a price','У них у всех есть цена'],['the one for a dollar','та, что за доллар'],['A boy of eighteen wrote them','их написал восемнадцатилетний парень (прошлое)'],["She doesn't say a word",'она не говорит ни слова'],['my math teacher','мой учитель математики'],["I don't remember this at all",'я совсем этого не помню'],['the boy was right','парень был прав (прошлое)'],['customers','покупатели'],['a crime','преступление'],['two left feet','«две левые ноги» — так говорят о том, кто не умеет танцевать'],['a little scared','немного напуган'],['You told me','ты говорил мне (прошлое)'],['when nothing works','когда ничего не получается'],["the bell can't ring",'колокольчик не может звенеть'],['holidays are holidays','праздники есть праздники']]
},

write: {
task: 'Письмо Mr. X, 80–120 слов, 5 частей. 1) Приветствие и как ты в эти дни. 2) Его подарок Анне: что ты об этом думаешь. 3) Пишешь ли ты в своих книгах и почему. 4) Что ты говоришь себе в первый день, когда начинаешь заново. Дай ему совет про танцы. 5) Твой вопрос ему и подпись. Нет сил — напиши пять предложений, по одному на часть. Это лучше пустого поля. Перед отправкой проверь каждый предмет: a, the или ничего.',
words: ['Sorry for the late reply.', 'I think your gift is…', 'I write / I don\'t write in my books, because…', 'On the first day I say to myself: …', 'You can start with…', 'You never know.', 'Can you…?']
},

speak: {
task: '1 минута через Win+H: «My first day of something new». Как ты начинаешь новое: что трудно, что помогает.',
plan: ['Начни: It\'s hard for me to start.', 'В первый день: On the first day I can\'t…', 'Что помогает: There is one thing that helps me: …', 'Что ты уже умеешь: Now I can…', 'Итог: Small steps are better than… ']
},

think: `
<div class="rule"><b>Правило дня:</b> есть где-то → <b>there is</b> · есть у меня → <b>have</b> · умею, можно → <b>can</b> · предмет любой → <b>a</b>.</div>
<p class="mute">Сегодня посмотри вокруг и назови про себя: одну вещь, которая есть в комнате, одну, которая есть у тебя, и одно дело, которое ты умеешь. Три разных начала предложения.</p>`
};
