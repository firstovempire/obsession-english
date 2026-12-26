/* 27 декабря 2026, воскресенье, рождественские посиделки с друзьями. Короткий обычный урок на 30 минут (решение ученика 26.12), обзор недели в понедельник 28.12.
   Отчёт 26.12: 36 мин из 60, ошибка дня 1/1, разминка 1/3, повтор 1/2, перевод 3/8, тест 13/14, письмо 150 слов (20 мин). Повторение (75 к повтору), слова и говорение не сделаны.
   Ошибки: buy gift, the great gift, the happy person (вместо a), the sugur, is пропал дважды в одном предложении, the cat = кошки, at nights, want it learning, is create, in there work only.
   Чисто: the не пропадает 3-й отчёт (побеждено), could в письме сам, wait for, real love без артикля с верным объяснением.
   Вопросы ученика: «самые лучшие», «кусок (some?)», real love без артикля. Письма сегодня нет, ответ Mr. X — в следующем модуле с письмом (mr-x-draft.md).
   Тема: present-continuous, первая тема A2 по дорожной карте. Новых слов и фраз нет (пауза с 26.12). */
export default {
type: 'regular',
id: '2026-12-27', date: '2026-12-27',
related: ['present-continuous/idea', 'present-continuous/spelling', 'articles-1/a-use'],
title: 'Что происходит прямо сейчас: Present Continuous',
focus: 'прямо сейчас → глагол с -ing · каждый день → простой глагол · предмет один и любой → a',

fix: {ru:'Собака на кухне, а кошки на диване.', bad:'The dog in the kitchen and the cat on the sofa', a:['The dog is in the kitchen, and the cats are on the sofa.', 'The dog is in the kitchen, and the cats are on the couch.', 'The dog is in the kitchen, but the cats are on the sofa.', 'The dog is in the kitchen, but the cats are on the couch.'], note:'Две половины — два глагола. Собака одна → is, кошек несколько → cats are.', from:'перевода, 26 декабря'},

plan: {theme:'Полчаса и к друзьям', note:'Письма сегодня нет. Новых слов и фраз тоже нет. Повторение стоит первым: вчера до него не дошло. Обзор недели завтра.', blocks:[
  {min:8, t:'Повторение фраз', d:'Только норма дня, а не все 75. Не вспомнил — скажи вслух 3 раза.', g:'srs', href:'#/review'},
  {min:17, t:'Модуль дня: Present Continuous', d:'Разбор письма → теория → тест дня → разминка → 8 переводов.', g:'grammar', href:'#/day/next'},
  {min:5, t:'Слова', d:'Сколько успеешь за 5 минут, потом стоп.', href:'#/vocab'},
]},

tasks: [
{block:'Сверх плана: у друзей', min:5, d:`В гостях посмотри вокруг и скажи про себя три фразы: кто что делает <b>прямо сейчас</b>.<br>
Пример формы: <i>Stefan is cutting the bread.</i> Дома запиши их сюда, даже если их две.`, field:'1.\n2.\n3.', rows:4}
],

warmup: [
{ru:'Её муж любит готовить.', a:['Her husband likes cooking.', 'Her husband likes to cook.', 'Her husband loves cooking.', 'Her husband loves to cook.'], topic:'present-simple/s', note:'Муж = he → likes. Вчера в тесте -s пропала именно тут.'},
{ru:'Мне нужен новый телефон.', a:['I need a new phone.'], topic:'articles-1/a-use', note:'Телефон любой → a. Need без am.'},
{ru:'Ночью здесь очень тихо.', a:["It's very quiet here at night.", "It's really quiet here at night.", "At night it's very quiet here.", "It's very quiet at night here.", "At night, it's really quiet here."], topic:'prepositions-1/time', note:'At night — готовая фраза, без -s и без the. Погода и обстановка → It\'s.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 26 декабря.</b> 36 минут при плане 60. Письмо вернулось: 150 слов, 20 минут работы. Тест дня 13 из 14, перевод 3 из 8 с первой попытки. Повторение и слова пустые, к повтору накопилось 75 фраз.</p>
<p><b>Письмо тебе.</b> Вчерашнее письмо — лучшее, что ты сделал за неделю. Ты написал You could give her a book, хотя could учил в тот же день. Ты сам объяснил, почему у real love нет артикля, и объяснил верно. Пропуск the побеждён: три чистых отчёта подряд. Теперь слабое место. Is пропал дважды в одном предложении: The dog in the kitchen and the cat on the sofa. И пятый отчёт подряд ты теряешь a. Это не дыра в знаниях: со второй попытки ты исправляешь всё сам. Сегодня новая тема, и она целиком держится на is. Задача одна: в каждом переводе найди глагол до того, как нажмёшь «Проверить». Потом иди праздновать.</p></div>

<h2>Перевод: is и артикль</h2>
<div class="fix"><span><span class="was">The dog <i class="miss">∧</i> in the kitchen and the <s>cat</s> <i class="miss">∧</i> on the sofa</span> → <span class="now">The dog <b>is</b> in the kitchen, and the <b>cats are</b> on the sofa.</span></span><span class="mute">По-русски глагола нет, в английском он нужен в каждой половине. И «кошки» — их несколько → cats, а с ними are.</span></div>
<div class="fix"><span><span class="was">I want to buy <i class="miss">∧</i> gift for Mom</span> → <span class="now">I want to buy <b>a</b> gift for Mom.</span></span><span class="mute">Подарки считают, он пока любой → a. А <b>for Mom</b> у тебя было верно: Mom с большой буквы работает как имя. С my пишут с маленькой: for my mom.</span></div>
<div class="fix"><span><span class="was">This tea hasn't got <s>the sugur</s></span> → <span class="now">This tea hasn't got <b>any sugar</b>.</span></span><span class="mute">Hasn't got здесь возможно, ошибка в the. The sugar = «тот самый сахар». Ты говоришь, что его нет вообще → any. Проще и чаще: There's no sugar in it.</span></div>
<div class="fix"><span><span class="was">Is there a pharmacy near <s>there</s></span> → <span class="now">Is there a pharmacy near <b>here</b>?</span></span><span class="mute">Here = здесь, there = там. Первое there в Is there ничего не значит, «здесь» нужно сказать отдельно.</span></div>
<div class="fix"><span><span class="was">he can <s>dilever</s> a pizza</span> → <span class="now">he can <b>order</b> a pizza</span></span><span class="mute">Deliver = доставить, это делает курьер. Папа заказывает → order. Can + голый глагол верно.</span></div>

<h2>Разминка, повтор, тест</h2>
<div class="fix"><span><span class="was">Her sister works at <i class="miss">∧</i> school</span> → <span class="now">Her sister works at <b>a</b> school.</span></span><span class="mute">At school без артикля = «на учёбе», так говорят про ученика. Она там работает, школа одна из многих → a.</span></div>
<div class="fix"><span><span class="was">I am reading <s>the</s> letter now</span> → <span class="now">I am reading <b>a</b> letter now.</span></span><span class="mute">The верно, если собеседник знает, какое письмо. Здесь о нём говорят впервые → a. Форма am reading — готовая сегодняшняя тема.</span></div>
<div class="fix"><span><span class="was">Erich likes walking at <s>nights</s></span> → <span class="now">Erich likes walking at <b>night</b>.</span></span><span class="mute">«По ночам» множественное только в русском. At night — застывшая фраза, она уже значит «каждую ночь».</span></div>
<p class="mute">Тест: выбрал He <s>like</s> drawing. Правило знаешь: Her sister works и Erich works вчера верные. Ты смотрел на drawing и не проверил начало. <s>sugur</s> → sugar — опечатка.</p>

<h2>Письмо: что исправить</h2>
<div class="fix"><span><span class="was"><s>Marry</s> Christmas</span> → <span class="now"><b>Merry</b> Christmas</span></span><span class="mute">Merry = весёлый. Marry = жениться. Получилось «женись на Рождество».</span></div>
<div class="fix"><span><span class="was">I haven't <s>been праздновал</s> yet</span> → <span class="now">I haven't <b>celebrated</b> yet.</span></span><span class="mute">Образец, учить не нужно: это Present Perfect, тема B1. Простыми словами: <i>My party is on Sunday.</i></span></div>
<div class="fix"><span><span class="was">I think <s>general</s> is <s>внимание</s></span> → <span class="now">I think <b>the main thing</b> is <b>attention</b>.</span></span><span class="mute">Ложный друг. General = «общий» или «генерал». «Главное» = the main thing.</span></div>
<div class="fix"><span><span class="was">Some women think that <s>them</s> men must buy expensive gifts <s>likes in Instagramm</s></span> → <span class="now">Some women think that <b>their</b> men must buy expensive gifts, <b>like on Instagram</b>.</span></span><span class="mute">Them = «им, их» (кого?), their = «их» (чьи?). Like здесь «как», это не глагол, поэтому без -s. Сайты и соцсети → on.</span></div>
<div class="fix"><span><span class="was">they are <s>simple</s> and haven't got <s>вкус</s></span> → <span class="now">they are <b>shallow</b> and have no <b>taste</b></span></span><span class="mute">Simple = простой, и это часто похвала. Ниже ты сам пишешь real love is simple. «Недалёкий, поверхностный» = shallow.</span></div>
<div class="fix"><span><span class="was"><s>The best gifts I think are with love</s></span> → <span class="now"><b>I think the best gifts are from the heart</b>.</span></span><span class="mute">Слова верные, порядок русский: I think ставят в начало. Подарок «с любовью, от души» = from the heart.</span></div>
<div class="fix"><span><span class="was">The task is <i class="miss">∧</i> create something with your <s>spirit</s></span> → <span class="now">The task is <b>to</b> create something with your <b>soul</b>.</span></span><span class="mute">Is и голый глагол рядом не стоят. Задача какая? Создать → to create. Spirit = дух, soul = душа.</span></div>
<div class="fix"><span><span class="was">Anna created <s>the</s> great gift. You are <s>the</s> happy person. <s>my congratulations</s></span> → <span class="now">Anna created <b>a</b> great gift. You are <b>a</b> happy person. <b>Congratulations!</b></span></span><span class="mute">Ты говоришь, какой это подарок и какой он человек → a. The happy person = «тот самый единственный счастливый». «Поздравляю» = одно слово Congratulations, всегда с -s, без my.</span></div>
<div class="fix"><span><span class="was">but <i class="miss">∧</i> book with <s>кусок</s> <i class="miss">∧</i> your <s>spirit</s></span> → <span class="now">but <b>a</b> book with <b>a piece of</b> your <b>soul</b></span></span><span class="mute">Кусок чего-то = a piece of. Some = «немного, какой-то», для «куска» не подходит.</span></div>
<div class="fix"><span><span class="was"><s>in there work only чувства и томления but not money</s></span> → <span class="now"><b>There are only feelings and longing in it, not money</b>.</span></span><span class="mute">Порядок русский: «в ней работают чувства». Смысл «в ней есть» → There are. Томление = longing.</span></div>
<div class="fix"><span><span class="was">I can't draw <s>and</s> sing but I really want <s>it learning</s></span> → <span class="now">I can't draw <b>or</b> sing, but I really want <b>to learn</b>.</span></span><span class="mute">После «не» список идёт через or. После want нужен to + голый глагол. Рядом ты написал I want to talk — там верно.</span></div>
<div class="fix"><span><span class="was">talk with you about <s>интеллектуальные темы</s></span> → <span class="now">talk with you about <b>deep topics</b></span></span><span class="mute">Intellectual topics тоже верно, но звучит сухо. В живой речи говорят deep.</span></div>
<div class="fix"><span><span class="was">What is <s>you</s> favorite <s>picture</s>?</span> → <span class="now">What is <b>your</b> favorite <b>painting</b>?</span></span><span class="mute">Чья? → your. Picture — любая картинка или фото, картина художника → painting.</span></div>
<div class="fix"><span><span class="was">How do you like <s>ноктюрн синий</s> in the sky?</span> → <span class="now">How do you like <b>the blue nocturne</b> in the sky?</span></span><span class="mute">Цвет стоит перед предметом. Ты говоришь о конкретном ноктюрне → the. How do you like…? верно.</span></div>
<p>Без ошибок: <i>I think you could give her a book · I think real love is simple · I want to talk with you… every day · it is my favorite vibe</i>.</p>

<h2>Твои вопросы</h2>
<p><b>«Как сказать самые лучшие?»</b> Одно слово: <b>the best</b>. «Самый» отдельно не переводят. <i>The best content</i> = самый лучший контент. Перед best всегда the: лучший — единственный такой.</p>
<p><b>«Real love без артикля, потому что любовь не исчисляется»</b> Верно. И про last и first ты прав: с ними почти всегда the, а real просто описывает. The появится, если уточнить какая: <i>the love of my life</i>.</p>
<p><b>«Я рад за тебя»</b> = <b>I'm happy for you</b>.</p>
<p class="mute">Уистлера Mr. X прочитает и ответит в следующем письме.</p>`,

theory: `
<h2>Одно русское «читаю» — две английские формы</h2>
<p>Сегодня начинается уровень A2. Форму ты уже встречал и вчера написал сам: I am reading. Теперь разберём, как она устроена.</p>
<table class="ex">
<tr><td>каждый день, обычно</td><td>I <b>cook</b> on Sundays.</td></tr>
<tr><td>прямо сейчас</td><td>I <b>am</b> cook<b>ing</b> right now.</td></tr>
</table>
<div class="rule"><b>Формула:</b> кто + <b>am / is / are</b> + глагол с <b>-ing</b>.</div>
<table class="ex">
<tr><td>I</td><td>I<b>'m</b> cooking.</td></tr>
<tr><td>he, she, it</td><td>He<b>'s</b> cooking.</td></tr>
<tr><td>you, we, they</td><td>We<b>'re</b> cooking.</td></tr>
</table>

<h2>Две части, и обе обязательны</h2>
<table class="ex">
<tr><td>пропал is</td><td><s>The bus coming.</s> → The bus <b>is</b> coming.</td></tr>
<tr><td>пропал -ing</td><td><s>The bus is come.</s> → The bus is com<b>ing</b>.</td></tr>
<tr><td>-s вместо -ing</td><td><s>The bus is comes.</s> → The bus is com<b>ing</b>.</td></tr>
</table>
<div class="trap">Это та же ошибка, что «The dog <b>∧</b> in the kitchen». Русский глагол «быть» молчит, английский — никогда.</div>

<h2>Как узнать «прямо сейчас»</h2>
<p>Ищи слова <b>now, right now, at the moment, Look! Listen!</b> Если их нет, спроси себя: я могу это сейчас увидеть или услышать? Да → -ing.</p>
<p>Погода тоже сюда: <b>It's</b> raining. По-русски дождь «идёт», по-английски подлежащее — пустое it.</p>

<h2>-ing бывает и без «сейчас»</h2>
<table class="ex">
<tr><td>He <b>is</b> fishing.</td><td>Он сейчас рыбачит.</td></tr>
<tr><td>He <b>likes</b> fishing.</td><td>Он любит рыбачить. Сейчас, может быть, спит.</td></tr>
</table>
<p>Смотри на слово перед -ing. Is → сейчас. Likes → любимое дело.</p>

<h2>Как писать -ing</h2>
<table class="ex">
<tr><td>-e на конце уходит</td><td>come → coming, take → taking</td></tr>
<tr><td>короткое слово удваивает согласную</td><td>get → getting, stop → stopping</td></tr>
<tr><td>остальные просто + -ing</td><td>rain → raining, cry → crying</td></tr>
</table>

<h2>Алгоритм</h2>
<div class="rule"><ol class="alg">
<li>Сейчас или обычно? Сейчас → -ing.</li>
<li>Поставь am, is или are сразу после того, кто делает.</li>
<li>Проверь предметы: один и любой → a.</li>
<li>Нет действия, только «где» или «какой»? Всё равно нужен is или are, но без -ing.</li>
</ol></div>`,

quiz: [
{hint:'Подсказка: почему просят тишины именно сейчас?', q:'Be quiet, please! Grandma ___ to the radio.', ru:'Тише, пожалуйста! Бабушка слушает радио.', err:'simple-now', a:'is listening', w:{
  'is listening':'Прямо сейчас, бабушка = she → is + -ing.',
  'listening':'Пропал is.',
  'listens':'Listens = слушает обычно.',
  'is listen':'Пропал -ing.',
  'are listening':'Бабушка одна → is.',
  'is listens':'Is и -s у глагола вместе не ставят.'}},
{hint:'Подсказка: проверь и is, и написание.', q:'Oh no, he ___ on my hat!', ru:'О нет, он сидит на моей шляпе!', err:'typos', a:'is sitting', w:{
  'is sitting':'Короткое слово sit → удваиваем t.',
  'is siting':'Нужны две t.',
  'sitting':'Пропал is.',
  'is sit':'Пропал -ing.',
  'are sitting':'He → is.',
  'sits':'Sits = сидит обычно, а ты видишь это сейчас.'}},
{hint:'Подсказка: какая буква стоит в конце глагола make?', q:'Come in! We ___ a cake.', ru:'Заходи! Мы делаем торт.', err:'simple-now', a:'are making', w:{
  'are making':'Мы → are. Make теряет -e.',
  'are makeing':'Немую -e надо убрать.',
  'making':'Пропал are.',
  'is making':'We → are.',
  'are make':'Пропал -ing.',
  'are makking':'K не удваивают.'}},
{hint:'Подсказка: сколько здесь половин и есть ли в каждой глагол?', q:'Как сказать «Телефон на столе, а ключи в сумке»?', err:'be-missing', a:'The phone is on the table, and the keys are in the bag.', w:{
  'The phone is on the table, and the keys are in the bag.':'Телефон один → is, ключей несколько → are.',
  'The phone on the table, and the keys in the bag.':'Нет ни одного глагола.',
  'The phone is on the table, and the keys in the bag.':'Во второй половине пропал are.',
  'The phone is on the table, and the key is in the bag.':'Ключи, а не ключ → keys are.',
  'The phone is on the table, and the keys is in the bag.':'Keys → are.',
  'There is the phone on the table, and the keys in the bag.':'Говорим, где известный телефон → The phone is.'}},
{hint:'Подсказка: в предложении два разных времени.', q:'My dad ___ coffee every morning, but right now he ___ tea.', ru:'Мой папа каждое утро пьёт кофе, но сейчас он пьёт чай.', err:'cont-habit', a:'drinks / is drinking', w:{
  'drinks / is drinking':'Every morning → drinks. Right now → is drinking.',
  'is drinking / drinks':'Наоборот: привычка — простая форма.',
  'drink / is drinking':'Папа = he → drinks.',
  'drinks / drinking':'Во второй половине пропал is.',
  'is drinking / is drinking':'Every morning — привычка, там -ing не нужен.',
  'drinks / drinks':'Right now → is + -ing.'}},
{hint:'Подсказка: подарок уже выбран?', q:'I need ___ for my boss. Any ideas?', ru:'Мне нужен подарок для начальника. Есть идеи?', err:'article-a', a:'a gift', w:{
  'a gift':'Подарок ещё любой, один → a.',
  'gift':'Подарки считают → нужен a.',
  'the gift':'The = тот самый, а он ещё не выбран.',
  'an gift':'Gift начинается с согласного → a.',
  'a gifts':'A и -s вместе не ставят.',
  'to gift':'После need тут нужен предмет.'}},
{hint:'Подсказка: ты говоришь, какой он, или выбираешь одного из толпы?', q:'Друг получил работу мечты. Как сказать ему «Ты счастливый человек»?', err:'article-a', a:"You're a happy man.", w:{
  "You're a happy man.":'Описываем, какой он → a.',
  "You're the happy man.":'The = тот самый единственный счастливый.',
  "You're happy man.":'Перед man пропал a.',
  'You a happy man.':'Пропал are.',
  'Your a happy man.':'Your = «твой». Нужно you\'re = you are.',
  "You're an happy man.":'Happy начинается с согласного h → a.'}},
{hint:'Подсказка: можно сказать «две соли»?', q:"This soup is strange. There's ___ in it.", ru:'Странный суп. В нём нет соли.', err:'uncount-a', a:'no salt', w:{
  'no salt':'Вещество, «нет» → no без артикля.',
  'not salt':'После there\'s «нет» = no.',
  'no the salt':'No и the вместе не ставят.',
  'no salts':'У вещества нет -s.',
  "hasn't salt":'Здесь уже есть is, has не нужен.',
  'no a salt':'No и a вместе не ставят, и соль не считают.'}},
{hint:'Подсказка: что ставят между want и вторым глаголом?', q:'My sister really ___ the violin.', ru:'Моя сестра очень хочет научиться играть на скрипке.', err:'verb-verb', a:'wants to learn', w:{
  'wants to learn':'Сестра = she → wants. Потом to + голый глагол.',
  'wants learning':'После want нужен to, а не -ing.',
  'wants it learning':'It лишнее, и нужен to learn.',
  'want to learn':'Сестра = she → wants.',
  'wants learn':'Между двумя глаголами пропал to.',
  'is want to learn':'Is лишний.'}},
{hint:'Подсказка: русское «по ночам» множественное, а английское?', q:'Our neighbour plays the drums ___.', ru:'Наш сосед по ночам играет на барабанах.', err:'prep', a:'at night', w:{
  'at night':'Готовая фраза. Она уже значит «по ночам».',
  'at nights':'-s тут не ставят.',
  'at the night':'The в этой фразе нет.',
  'in night':'С night — at.',
  'on nights':'On — для дней недели.',
  'by night':'Обычное «ночью, по ночам» — at night.'}},
{hint:'Подсказка: смотри на слово перед -ing.', q:'Ты стоишь у бассейна и видишь брата в воде. Что ты скажешь?', err:'simple-now', a:"He's swimming.", w:{
  "He's swimming.":'Видишь это сейчас → is + swimming.',
  'He likes swimming.':'Это «он любит плавать». Не про то, что ты видишь.',
  'He swims.':'Это «он вообще плавает».',
  'He swimming.':'Пропал is.',
  "He's swiming.":'Нужны две m.',
  'He can swim.':'Это «он умеет плавать».'}},
{hint:'Подсказка: кто или что здесь подлежащее?', q:'Look out of the window! ___!', ru:'Посмотри в окно! Идёт снег!', err:'no-subject', a:"It's snowing", w:{
  "It's snowing":'Погода → пустое it + is + -ing.',
  'Is snowing':'Нет подлежащего it.',
  'Snowing':'Нет ни it, ни is.',
  'It snows':'Это «снег бывает», а он идёт сейчас.',
  'Snow is going':'Калька: снег по-английски не «идёт».',
  "It's snow":'Пропал -ing.'}},
{hint:'Подсказка: проверь каждый глагол, начиная с первого.', q:'Какое предложение верное?', ru:'Она любит петь, но сейчас она работает.', err:'ps-s', a:"She likes singing, but she's working now.", w:{
  "She likes singing, but she's working now.":'She → likes. Сейчас → is working.',
  "She like singing, but she's working now.":'She → likes. На этом ты попался вчера.',
  'She likes singing, but she working now.':'Пропал is.',
  "She likes sing, but she's working now.":'После likes нужен -ing или to.',
  "She's liking singing, but she's working now.":'Like в -ing обычно не ставят.',
  'She likes singing, but she works now.':'«Сейчас» как действие в эту минуту → is working.'}}
],

translate: [
{ru:'Смотри, идёт дождь!', a:["Look, it's raining!", "Look! It's raining!"], note:'Погода → it\'s + -ing.'},
{ru:'Я ищу подарок для друга.', a:["I'm looking for a gift for a friend.", "I'm looking for a present for a friend.", "I'm looking for a gift for my friend.", "I'm looking for a present for my friend.", "I'm looking for a gift for a friend of mine."], note:'Ищу сейчас → am looking for. Подарок любой → a.'},
{ru:'Дети играют на улице, а мы пьём чай.', a:['The children are playing outside, and we are drinking tea.', 'The kids are playing outside, and we are drinking tea.', 'The children are playing outside, but we are drinking tea.', 'The kids are playing outside, but we are drinking tea.', 'The children are playing outside, and we are having tea.', 'The kids are playing outside, and we are having tea.', 'The children are playing outside while we are drinking tea.', 'The kids are playing outside while we are drinking tea.'], note:'Две половины, в каждой are + -ing. Чай не считают → без артикля.'},
{ru:'Гости уже здесь, а пицца в духовке.', a:['The guests are already here, and the pizza is in the oven.', 'The guests are already here, but the pizza is in the oven.', 'The guests are here already, and the pizza is in the oven.', 'The guests are here already, but the pizza is in the oven.'], note:'Действия нет, но глагол нужен: guests are, pizza is.'},
{ru:'В моём кофе нет молока.', a:['There is no milk in my coffee.', "There isn't any milk in my coffee.", 'My coffee has no milk.', "My coffee doesn't have any milk."], note:'Вещество → no milk, без the.'},
{ru:'Она пишет письмо брату.', a:["She's writing a letter to her brother.", "She's writing a letter to her brother now.", "She's writing her brother a letter.", "She's writing a letter to her brother right now."], note:'Прямо сейчас → is writing, одна t. Письмо одно, называем впервые → a.'},
{ru:'Мой брат обычно работает дома, но сегодня он работает в офисе.', a:['My brother usually works at home, but today he is working in the office.', 'My brother usually works from home, but today he is working in the office.', 'My brother usually works at home, but today he is working at the office.', 'My brother usually works from home, but today he is working at the office.', 'My brother usually works at home, but today he is working in an office.', 'My brother usually works from home, but today he is working in an office.', 'My brother usually works at home, but he is working in the office today.', 'My brother usually works from home, but he is working in the office today.', 'My brother usually works from home, but he is working at the office today.', 'My brother usually works at home, but he is working at the office today.'], note:'Usually → works. Сегодня по-другому → is working.'},
{ru:'Я не умею рисовать, но хочу научиться.', a:["I can't draw, but I want to learn.", "I can't draw, but I want to learn how.", "I can't draw, but I want to learn it.", "I can't draw, but I'd like to learn.", "I can't draw, but I want to learn how to draw.", "I can't draw, but I want to learn to draw."], note:'После can\'t голый глагол, после want — to.'}
],

think: `
<div class="rule"><b>Правило дня:</b> прямо сейчас → <b>am / is / are + -ing</b>. Обе части. Потеряешь одну — предложения нет.</div>
<p class="mute">Сегодня у друзей назови про себя, что делают три человека в комнате. She is laughing. They are talking. Завтра обзор недели.</p>`
};
