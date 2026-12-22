/* 23 декабря 2026, среда (день грамматики). Отчёт 22.12: 57 мин из 85, перевод 3/8, разминка 0/3, тест 12/14, «Почему the» 79% → 100%,
   письмо 143 слова, говорение 65 слов. Ошибки: is пропал 5 раз (The father in the garage, That shop closed, her husband a teacher,
   King Fish about people, this book about those times), the our village, An ending of book, about the boy, engeneer.
   Чисто: -s, like + -ing (I like playing), too hot / too sweet, общие books / cartoons без артикля.
   Тема по дорожной карте: there is / there are (pronouns ученик знает, пропущены по его слову 23.12). Много теории — просьба ученика.
   Письмо Mr. X отвечает на первую философскую книгу (уже рассказывал 12.12) и немецкий экспрессионизм. */
export default {
type: 'regular',
id: '2026-12-23', date: '2026-12-23',
related: ['there-is/idea', 'there-is/is-are', 'there-is/negative'],
title: 'There is / there are',
focus: 'где-то есть новое → there is · is или are — по тому, что дальше · isn\'t a / aren\'t any / no · место в конце',

fix: {ru:'Папа в гараже, а мама на кухне.', bad:'The father in the garage, the mom in the kitchen.', a:['My dad is in the garage, and my mom is in the kitchen.', 'My dad is in the garage and my mom is in the kitchen.', 'Dad is in the garage, and Mom is in the kitchen.', 'Dad is in the garage and Mom is in the kitchen.', 'My dad is in the garage, and my mum is in the kitchen.', "My dad's in the garage, and my mom's in the kitchen.", 'My father is in the garage, and my mother is in the kitchen.'], note:'Два подлежащих — два is. По-русски «в гараже» без глагола, по-английски глагол обязателен. «Папа» = my dad, не the father.', from:'разминки, 22 декабря'},

plan: {theme:'День грамматики: there is, около часа', note:'Тема новая, теории много — читай её не торопясь, с примерами вслух. Чтение и видео — только если останутся силы.', blocks:[
  {min:20, t:'Модуль дня: there is / there are', d:'Разбор → большая теория → тест дня с подсказками → разминка → 8 переводов.', g:'grammar', href:'#/day/next'},
  {min:10, t:'Тренажёр автоматизма', d:'Тема there is: сначала раздел «Зачем нужен there is» на 80%+, потом тренажёр на время.', g:'grammar', href:'#/g/there-is'},
  {min:8, t:'Повторение фраз', d:'Норма карточек. Не вспомнил — скажи вслух 3 раза.', g:'srs', href:'#/review'},
  {min:5, t:'Слова', d:'Только норма тренажёра.', href:'#/vocab'},
  {min:15, t:'Mr. X: письмо + говорение', d:'Ответить полноценным письмом из 5 частей, потом 1 минута голосом через Win+H.', g:'writing', href:'#/day/let'},
]},

tasks: [
{block:'Сверх плана: чтение', min:15, d:`<b>The Phantom of the Opera</b>, следующая глава. Экстенсив: не останавливаться, ничего не выписывать.<br>
В конце 3 предложения по-английски о месте, где идёт действие, — через there is / there are.<br>
Пример формы: <i>There is a lake under the opera house. There are a lot of dancers in the theatre.</i>`, field:'Глава:\n\n3 предложения с there is / there are:', rows:5},
{block:'Сверх плана: экстенсив-просмотр', min:20, d:`Infinity Train, следующая серия целиком, <b>с английскими субтитрами, без пауз</b>.<br>
Охота: поймай <b>2 фразы с there is / there are</b> (часто звучит как «зэрз»). Если не поймал — опиши вагон сам: что там есть.<br>
Пример: <i>There's a door at the end of the car.</i>`, field:'Серия:\n\n1.\n2.\n\nСколько понял примерно, %:', rows:6}
],

warmup: [
{ru:'Этот магазин закрыт по воскресеньям.', a:['This shop is closed on Sundays.', "This shop's closed on Sundays.", 'This store is closed on Sundays.'], topic:'to-be/which', note:'Closed = «закрыт» (какой?) → нужен is. Без is выйдет «закрыл».'},
{ru:'Эта книга о людях в тайге.', a:['This book is about people in the taiga.', "This book's about people in the taiga.", 'This book is about the people in the taiga.', 'This book is about people in taiga.'], topic:'to-be/which', note:'«Книга о…» = is about. Без is нет глагола.'},
{ru:'Мой брат — врач, а его жена — учитель.', a:['My brother is a doctor, and his wife is a teacher.', 'My brother is a doctor and his wife is a teacher.', "My brother's a doctor, and his wife's a teacher.", 'My brother is a doctor, but his wife is a teacher.'], topic:'articles-1/a-use', note:'Два подлежащих — два is. Профессия → a. Его жена → his, без артикля.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 22 декабря.</b> 57 минут из 85: модуль, тест, письмо, говорение. Тест 12 из 14 — цель 11 взята, «Почему the» добит до 100%. Перевод 3 из 8, разминка 0 из 3: is пропадал пять раз.</p>
<p><b>Письмо тебе.</b> Ты вернулся и сделал почти час — после трёх пустых дней это главное. Письмо на 143 слова — самое длинное за месяц, и в нём есть живые мысли: про ложь, которая не всегда зло, про маленькие шаги после выгорания. Артикли сдвинулись: «a small burnout», «tiny steps», «It's a very old house» — с первой попытки. А теперь честно: самая дорогая твоя ошибка не артикль, а пропавший <b>is</b>. Ты пишешь по-русски: «папа в гараже», «книга о людях», «магазин закрыт» — без глагола. Сегодняшняя тема ровно про это: в английском у предложения всегда есть глагол, даже когда по-русски его нет. Задача на сегодня: в переводе и письме ни одного предложения без глагола.</p></div>

<h2>Пропавший is: пять раз за день</h2>
<div class="fix"><span><span class="was">The father <i class="miss">∧</i> in the garage, the mom <i class="miss">∧</i> in the kitchen</span> → <span class="now">My dad <b>is</b> in the garage, and my mom <b>is</b> in the kitchen.</span></span><span class="mute">«Папа в гараже» — по-русски глагола нет, по-английски нужен is. Два подлежащих (папа, мама) — два is. «Папа» = my dad: the father звучит как «тот самый отец» из книги.</span></div>
<div class="fix"><span><span class="was">That shop <i class="miss">∧</i> closed on Sundays</span> → <span class="now">That shop <b>is</b> closed on Sundays.</span></span><span class="mute">Closed здесь = «закрытый» (какой?). Перед таким словом нужен is, как перед big, tired. Без is closed становится глаголом «закрыл».</span></div>
<div class="fix"><span><span class="was">and her husband <i class="miss">∧</i> a teacher</span> → <span class="now">and her husband <b>is</b> a teacher.</span></span><span class="mute">Тест дня. Вторая половина — новое предложение: у husband свой is.</span></div>
<div class="fix"><span><span class="was">King Fish <i class="miss">∧</i> about people in <s>Tayga</s></span> → <span class="now"><b>The</b> King Fish <b>is</b> about people in <b>the taiga</b>.</span></span><span class="mute">«Книга о…» = is about. Название книги с The — The King Fish. Тайга пишется taiga, с маленькой буквы, и с the: одна такая (как the sea, the forest).</span></div>
<div class="fix"><span><span class="was">So this book <i class="miss">∧</i> about those times</span> → <span class="now">So this book <b>is</b> about those times.</span></span><span class="mute">Говорение. Та же ошибка: about — не глагол, перед ним нужен is.</span></div>

<h2>Артикли и слова перед существительным</h2>
<div class="fix"><span><span class="was"><s>An</s> ending of <i class="miss">∧</i>book is very sad</span> → <span class="now"><b>The</b> ending of <b>the</b> book is very sad.</span></span><span class="mute">Ending of the book — уточнили через of (причина 4) → the. Книга — та, о которой говорим → the book.</span></div>
<div class="fix"><span><span class="was">This is the <s>one</s> shop <s>of the</s> our village</span> → <span class="now">This is the <b>only</b> shop <b>in</b> our village.</span></span><span class="mute">«Единственный» = only (one = «один», счёт). Магазин находится <b>в</b> деревне → in. Перед our артикль не ставят: the our нельзя.</span></div>
<div class="fix"><span><span class="was">Where are <i class="miss">∧</i>keys?</span> → <span class="now">Where are <b>the</b> keys?</span></span><span class="mute">Ключи наши, оба знаем какие (причина 2) → the.</span></div>
<div class="fix"><span><span class="was">a film about <s>the</s> boy</span> → <span class="now">a film about <b>a</b> boy</span></span><span class="mute">Тест дня. Мальчика называют впервые → a.</span></div>

<h2>Мелкое</h2>
<div class="fix"><span><span class="was">This tea is too hot. I <s>don't</s> drink it</span> → <span class="now">I <b>can't</b> drink it.</span></span><span class="mute">«Не могу» = can't. Don't drink = «не пью» (вообще).</span></div>
<div class="fix"><span><span class="was">My sister doesn't <s>like</s> work on Mondays</span> → <span class="now">My sister doesn't work on Mondays.</span></span><span class="mute">В задании не было «любит». Лишнее слово меняет смысл.</span></div>
<div class="fix"><span><span class="was"><s>engeneer</s></span> → <span class="now">engineer</span></span><span class="mute">Опечатка, слово знаешь: en-gi-neer.</span></div>

<h2>Твоё письмо: как сказать по-английски</h2>
<p class="mute">Русские слова и кальки из письма. Прошедшее время (I haven't finished, Those were) — образец, учить не нужно.</p>
<div class="fix"><span><span class="was">sorry for my <s>missing</s></span> → <span class="now">sorry for my <b>silence</b> / sorry I was away</span></span><span class="mute">Missing = «пропавший», про вещи и людей, которых ищут. «Пропал из переписки» → silence (молчание).</span></div>
<div class="fix"><span><span class="was">I <s>scare</s> because I often <s>бросаю which</s> I start</span> → <span class="now">I<b>'m scared</b> because I often <b>give up</b> things I start.</span></span><span class="mute">Scare = «пугать» кого-то. «Я боюсь» = I'm scared / I'm afraid — опять с am. «Бросать начатое» = give up (сдаться, бросить). «То, что начинаю» = things I start, which тут не нужен.</span></div>
<div class="fix"><span><span class="was">I won't <s>брошу</s> learning English</span> → <span class="now">I won't <b>give up</b> learning English.</span></span><span class="mute">Won't + глагол = «не буду» (будущее, образец). Give up + -ing — бросить делать.</span></div>
<div class="fix"><span><span class="was">the story about the <s>madam</s></span> → <span class="now">the story about the <b>lady</b></span></span><span class="mute">Madam — вежливое обращение («мадам», «сударыня»). О пожилой женщине в рассказе → lady, old lady.</span></div>
<div class="fix"><span><span class="was">So I won't <s>support out dialogue</s> about it</span> → <span class="now">So I <b>can't talk</b> about it.</span></span><span class="mute">Support a dialogue — калька «поддержать диалог». По-английски проще: I can't talk about it / I can't discuss it. Out — опечатка вместо our.</span></div>
<div class="fix"><span><span class="was">But it's <s>не значит ещё что</s> it is a <s>зло</s></span> → <span class="now">But it <b>doesn't mean</b> it's <b>evil</b>.</span></span><span class="mute">«Это не значит, что…» = It doesn't mean (that)… «Зло» = evil, без a: это не одна штука, а качество.</span></div>
<div class="fix"><span><span class="was">I <s>don't read to ending</s> yet</span> → <span class="now">I <b>haven't finished</b> it yet.</span></span><span class="mute">«Не дочитал» = haven't finished (it). Образец, учить не нужно. Finish = заканчивать.</span></div>
<div class="fix"><span><span class="was">Astafiev wrote <s>naturalism</s>. I recommend <i class="miss">∧</i> you</span> → <span class="now">Astafiev wrote <b>in a naturalistic style</b>. I recommend <b>it</b>.</span></span><span class="mute">Naturalism — направление (сущ.). «Писал натурализмом» → in a naturalistic style. Recommend + что: I recommend it (to you). Без it непонятно, что советуешь.</span></div>
<div class="fix"><span><span class="was">Thanks for your <s>good</s> words</span> → <span class="now">Thanks for your <b>kind</b> words / <b>warm</b> words.</span></span><span class="mute">«Тёплые слова» = kind words или warm words. Good words — просто «хорошие слова».</span></div>
<div class="fix"><span><span class="was">Astafyev <s>чувствуется, как вдохновлялся</s> Достоевский</span> → <span class="now">You can feel that Astafyev <b>was inspired by</b> Dostoevsky.</span></span><span class="mute">Говорение. «Чувствуется, что…» = You can feel that… «Вдохновлён кем-то» = inspired by.</span></div>
<p class="mute">Опечатки: I like <s>like</s> playing — лишнее like. Это опечатка, правило знаешь: I like playing верно.</p>`,

theory: `
<h2>Главное: в английском у предложения всегда есть глагол</h2>
<p>Русский легко обходится без глагола: «В комнате — стол», «На улице холодно», «Магазин за углом». Английский — никогда. Когда мы сообщаем, что <b>где-то есть что-то новое</b>, английский ставит в начало пустое <b>There</b> и глагол <b>is / are</b>.</p>
<div class="rule"><b>Формула:</b> There is / There are + <b>что</b> + <b>где</b>. Читай русскую фразу с конца: «В углу — пианино» → There is a piano <b>in the corner</b>.</div>
<table class="ex">
<tr><td>В моём районе есть бассейн.</td><td>There is [a] swimming pool in my area.</td></tr>
<tr><td>На кухне три окна.</td><td>There are three windows in the kitchen.</td></tr>
<tr><td>В бутылке есть вода.</td><td>There is [—] water in the bottle.</td></tr>
</table>
<p>There здесь ничего не значит, его не переводят. «Там» — отдельным there в конце: There is a bench <b>there</b>.</p>

<h2>Новое или известное</h2>
<p>There is — для того, о чём слушатель <b>ещё не знает</b>. Если вещь известна и вопрос только «где» — there не нужен.</p>
<table class="ex">
<tr><td>Новое</td><td>There is [a] bakery next to my house.</td></tr>
<tr><td>Известное, где</td><td>[The] bakery is next to my house.</td></tr>
</table>
<div class="trap">После there is почти всегда [a], число, some, a lot of — знаки нового. [the] после there is — редкость. Связь с артиклями: there is вводит вещь (a), дальше она известна (the, it).</div>

<h2>Is или are: смотри, что стоит сразу после</h2>
<table class="ex">
<tr><td>одно</td><td>There <b>is</b> [a] sofa in the living room.</td></tr>
<tr><td>много</td><td>There <b>are</b> two sofas in the hall.</td></tr>
<tr><td>вещество (не считается)</td><td>There <b>is</b> a lot of dust here.</td></tr>
<tr><td>список</td><td>по первому: There <b>is</b> a desk and two lamps.</td></tr>
</table>
<div class="trap">«Много» не делает слово множественным: There <b>is</b> a lot of money / time / snow / furniture. Решает само слово. People — всегда <b>are</b>.</div>

<h2>Отрицание: два способа, одно «не»</h2>
<table class="ex">
<tr><td>одно</td><td>There isn't [a] lift. · There is no lift.</td></tr>
<tr><td>много</td><td>There aren't any parks. · There are no parks.</td></tr>
<tr><td>вещество</td><td>There isn't any salt. · There is no salt.</td></tr>
</table>
<div class="trap">Русское «нет никаких» — два отрицания, английское — одно. <s>There aren't no parks</s>. После no артикля нет: <s>no a lift</s>.</div>

<h2>Вопрос и краткий ответ</h2>
<table class="ex">
<tr><td>одно</td><td>Is there [a] post office near here? — Yes, there is. / No, there isn't.</td></tr>
<tr><td>много</td><td>Are there any cafés in the station? — Yes, there are. / No, there aren't.</td></tr>
<tr><td>сколько</td><td>How many bedrooms are there? · How much juice is there?</td></tr>
</table>
<div class="trap">«Да» не сокращают: <s>Yes, there's.</s> → Yes, there is.</div>

<h2>Четыре русских «есть»</h2>
<table class="ex">
<tr><td>«У меня есть» — моё</td><td>I have [a] guitar.</td></tr>
<tr><td>«Где-то есть» — новое</td><td>There is [a] guitar in the corner.</td></tr>
<tr><td>«Это…» — показываю</td><td>This is my guitar.</td></tr>
<tr><td>«Она какая» — описываю</td><td>It is old and loud.</td></tr>
</table>
<p>Обычная цепочка: <b>ввёл через there is → дальше it</b>. There is a guitar in the corner. It is old.</p>

<h2>Прошлое (образец, учить не нужно)</h2>
<p>Для писем про книги и прошлое: is → <b>was</b>, are → <b>were</b>. There was a small village by the river. There were no roads.</p>

<h2>Алгоритм</h2>
<div class="rule"><ol class="alg">
<li>Сообщаю, что где-то есть новое? → There is / are. Иначе: I have / This is / It is / The … is.</li>
<li>Что сразу после глагола: одно или вещество → is, много → are.</li>
<li>Отрицание: isn't a / aren't any или is no / are no. Одно «не».</li>
<li>Вопрос: Is there / Are there вперёд.</li>
<li>Место — в самом конце.</li>
</ol></div>`,

quiz: [
{hint:'Подсказка: сколько вещей сразу после пропуска? Одно или много?', q:'There ___ four chairs and a table in my kitchen.', ru:'На моей кухне четыре стула и стол.', err:'there-is', a:'are', w:{
  'are':'Первым идёт four chairs — много → are.',
  'is':'Is — если первым идёт одно. Тут первое — four chairs.',
  'have':'Have = «иметь». «Где-то есть» → there are.',
  'am':'Am только с I.',
  'be':'Be — начальная форма. В предложении нужно are.',
  "'s":"There's = there is. Для четырёх стульев нужно are."}},
{hint:'Подсказка: какое русское «есть» тут — «у меня» или «где-то»?', q:'Как сказать «На моей улице есть пекарня»?', ru:'На моей улице есть пекарня.', err:'have-there', a:'There is a bakery on my street.', w:{
  'There is a bakery on my street.':'Где-то есть новое → there is + a + место в конце.',
  'I have a bakery on my street.':'Пекарня не твоя. «Есть где-то» → there is.',
  'On my street is a bakery.':'Русский порядок. В английском так не начинают.',
  'There is the bakery on my street.':'Пекарня новая → a.',
  'There a bakery on my street.':'Пропал is.',
  'My street is a bakery.':'Улица не равна пекарне.'}},
{hint:'Подсказка: money можно посчитать штуками?', q:'There ___ a lot of money in his wallet.', ru:'В его кошельке много денег.', err:'there-is', a:'is', w:{
  'is':'Money не считается → is, даже если денег много.',
  'are':'«Много» не делает money множественным. Решает само слово.',
  'are a':'Лишнее a, и нужно is.',
  'has':'Has = «имеет». Тут «где-то есть».',
  'am':'Am только с I.',
  'be':'Нужна форма is.'}},
{hint:'Подсказка: сколько «не» можно поставить в одном английском предложении?', q:'Какое предложение верное?', ru:'В этом городе нет никаких музеев.', err:'there-is', a:"There aren't any museums in this town.", w:{
  "There aren't any museums in this town.":"Одно отрицание: aren't + any.",
  "There aren't no museums in this town.":"Два отрицания (aren't + no) — нельзя.",
  "There isn't any museums in this town.":"Museums — много → aren't.",
  "There are not museum in this town.":"Нужно museums (много) и any.",
  "There no museums in this town.":'Пропал are: There are no museums.',
  "In this town no museums.":'Нет ни there, ни глагола.'}},
{hint:'Подсказка: после no уже есть «указатель». Нужен ли ещё артикль?', q:'There is no ___ in our village.', ru:'В нашей деревне нет больницы.', err:'there-is', a:'hospital', w:{
  'hospital':'No занимает место артикля: no hospital.',
  'a hospital':'No и a вместе не ставят.',
  'the hospital':'No и the вместе не ставят.',
  'any hospital':'После no any не нужен.',
  'hospitals':'Можно сказать no hospitals, но с is нужно одно: no hospital.',
  'one hospital':'No one hospital — так не говорят.'}},
{hint:'Подсказка: в вопросе глагол меняется местами с there. И сколько ресторанов?', q:'___ any good restaurants near your office?', ru:'Рядом с твоим офисом есть хорошие рестораны?', err:'there-is', a:'Are there', w:{
  'Are there':'Много → are, в вопросе are вперёд.',
  'Is there':'Restaurants — много → are.',
  'There are':'Это утверждение. В вопросе are перед there.',
  'Have':'Have any restaurants? — так вопрос не строят.',
  'Do there':'Do с there is не используют.',
  'Are':'Пропало there.'}},
{hint:'Подсказка: в кратком ответе «да» сокращать нельзя.', q:'Is there a lift in your building? — Yes, ___.', ru:'В твоём доме есть лифт? — Да.', err:'there-is', a:'there is', w:{
  'there is':'Yes, there is — полная форма в конце.',
  "there's":'«Да» не сокращают: Yes, there is.',
  'it is':'Спрашивали «есть ли», а не «это ли».',
  'there are':'Лифт один → is.',
  'is':'Нужно there: there is.',
  'yes':'Yes, yes — повтор. Нужно there is.'}},
{hint:'Подсказка: кафе уже ввели. Как назвать его во втором предложении?', q:"There's a small café near the station. ___ open all night.", ru:'У вокзала есть маленькое кафе. Оно открыто всю ночь.', err:'it-thing', a:"It's", w:{
  "It's":'Кафе уже введено → дальше it.',
  "There's":"There's вводит новое. Кафе уже названо.",
  "It":'Пропал is: open — не глагол.',
  "This":'Пропал is.',
  "He's":'Кафе — вещь → it.',
  "They're":'Кафе одно → it.'}},
{hint:'Подсказка: closed здесь — «какой?». Чего не хватает?', q:'Какое предложение без ошибки?', ru:'Библиотека закрыта сегодня.', err:'be-missing', a:'The library is closed today.', w:{
  'The library is closed today.':'Closed = «закрытый» → перед ним is.',
  'The library closed today.':'Без is выходит «библиотека закрылась» (прошлое). Нужно is closed.',
  'Library is closed today.':'Голое library — библиотека известная → the.',
  'The library is close today.':'Close — «закрывать» или «близко». Нужно closed.',
  'There is closed library today.':'There is сообщает о новом. Тут описание.',
  'The library are closed today.':'Library — одна → is.'}},
{hint:'Подсказка: сколько подлежащих — столько и глаголов.', q:'Какое предложение без ошибки?', ru:'Мой папа дома, а брат на работе.', err:'be-missing', a:'My dad is at home, and my brother is at work.', w:{
  'My dad is at home, and my brother is at work.':'Два подлежащих — два is. At home, at work — без артикля.',
  'My dad is at home, and my brother at work.':'У brother пропал is.',
  'My dad at home, and my brother at work.':'Нет ни одного глагола.',
  'My dad is at the home, and my brother is at the work.':'At home, at work — устойчиво, без the.',
  'The dad is at home, and the brother is at work.':'«Мой папа» → my dad, не the.',
  'My dad is in home, and my brother is in work.':'Дома = at home, на работе = at work.'}},
{hint:'Подсказка: of + что-то уточняет. Какая из 5 причин?', q:'I love ___ smell of fresh bread.', ru:'Я люблю запах свежего хлеба.', err:'article-the', a:'the', w:{
  'the':'Smell of fresh bread — уточнили через of → the.',
  'a':'Запах уточнён (чего?) → the.',
  '—':'Smell одно и считается — голым не стоит.',
  'an':'Звук «с» не гласный. И нужен the.',
  'my':'My smell = «мой запах». Ты любишь запах хлеба.',
  'one':'One smell — будто выбираешь из нескольких запахов. Уточнён через of → the.'}},
{hint:'Подсказка: «единственный» — это only или one? И что уже стоит перед village?', q:'Какое предложение верное?', ru:'Это единственное кафе в нашей деревне.', err:'det-double', a:'This is the only café in our village.', w:{
  'This is the only café in our village.':'Only → the. Перед our артикля нет. В деревне → in.',
  'This is the one café in our village.':'One = «один» (счёт). «Единственный» = only.',
  'This is the only café of our village.':'Кафе находится в деревне → in, не of.',
  'This is the only café in the our village.':'The и our вместе не ставят.',
  'This is only café in our village.':'Only требует the.',
  'This is an only café in our village.':'Only → the, не an.'}},
{hint:'Подсказка: книга — про людей. Где глагол?', q:'Какое предложение без ошибки?', ru:'Этот фильм о старом рыбаке.', err:'be-missing', a:'This film is about an old fisherman.', w:{
  'This film is about an old fisherman.':'Is about — «о чём». Old — гласный звук → an.',
  'This film about an old fisherman.':'Пропал is: about — не глагол.',
  'This film is about a old fisherman.':'Old — гласный звук → an.',
  'This film is about the old fisherman.':'Рыбака называют впервые → an.',
  'This film has about an old fisherman.':'Has не нужен. «О чём» = is about.',
  'There is film about an old fisherman.':'Ты описываешь этот фильм, не сообщаешь о новом. И пропал a.'}},
{hint:'Подсказка: сколько людей? И как сказать «сколько» для того, что считается?', q:'How many people ___ in your family?', ru:'Сколько человек в твоей семье?', err:'there-is', a:'are there', w:{
  'are there':'How many + people (много) → are there.',
  'is there':'People — много → are.',
  'there are':'В вопросе are перед there.',
  'have':'Have = «иметь». «Сколько есть где-то» → are there.',
  'there is':'Порядок вопроса и число неверны.',
  'do':'Do с there is не используют.'}}
],

translate: [
{ru:'В моём городе есть старый кинотеатр.', a:['There is an old cinema in my city.', 'There is an old cinema in my town.', "There's an old cinema in my city.", "There's an old cinema in my town.", 'There is an old movie theater in my city.', 'There is an old movie theater in my town.'], note:'Новое → there is. Old — гласный звук → an. Место в конце.'},
{ru:'На полке нет книг.', a:["There aren't any books on the shelf.", 'There are no books on the shelf.', 'There are not any books on the shelf.', "There aren't books on the shelf."], note:'Много → aren\'t any или are no. Одно «не».'},
{ru:'В твоей комнате есть окно?', a:['Is there a window in your room?'], note:'Вопрос: Is there вперёд. Окно одно → a.'},
{ru:'Магазин закрыт по субботам.', a:['The shop is closed on Saturdays.', 'The store is closed on Saturdays.', "The shop's closed on Saturdays.", "The store's closed on Saturdays.", 'This shop is closed on Saturdays.', 'That shop is closed on Saturdays.'], note:'Closed = «закрытый» → is closed. Дни → on Saturdays.'},
{ru:'В холодильнике есть молоко.', a:['There is milk in the fridge.', 'There is some milk in the fridge.', "There's milk in the fridge.", "There's some milk in the fridge.", 'There is milk in the refrigerator.', 'There is some milk in the refrigerator.'], note:'Milk не считается → is. Холодильник на кухне один → the fridge.'},
{ru:'На этой улице много людей.', a:['There are a lot of people on this street.', 'There are many people on this street.', 'There are lots of people on this street.', 'There are a lot of people in this street.', 'There are many people in this street.'], note:'People — всегда много → are.'},
{ru:'В книге есть кот. Он очень умный.', a:['There is a cat in the book. It is very clever.', "There's a cat in the book. It's very clever.", 'There is a cat in the book. It is very smart.', "There's a cat in the book. It's very smart.", 'There is a cat in the book. He is very clever.', 'There is a cat in the book. He is very smart.'], note:'Ввёл через there is → дальше it (или he, если кот — герой).'},
{ru:'Сколько комнат в твоей квартире?', a:['How many rooms are there in your flat?', 'How many rooms are there in your apartment?', 'How many rooms are in your flat?', 'How many rooms are in your apartment?', 'How many rooms does your flat have?', 'How many rooms does your apartment have?'], note:'How many + rooms → are there. Квартира = flat / apartment.'}
],

phrases: [
{en:"There's no rush.", ru:'Спешить некуда.', note:'rush = спешка; no rush = «не торопись»', tag:'время'},
{en:'Is there anything I can do?', ru:'Я могу чем-то помочь?', note:'anything в вопросе = «что-нибудь»', tag:'люди'},
{en:"There's nothing to lose.", ru:'Терять нечего.', note:'nothing = ничего, уже отрицание', tag:'мысль'}
],

vocab: [
{en:'give up', pos:'pv', tag:'действия', ru:'бросать (дело), сдаваться', src:'письмо дня', ex:"Don't give up, you are almost there."},
{en:'evil', pos:'n/adj', tag:'мысль', ru:'зло; злой', src:'письмо дня', ex:'A small lie is not always evil.'},
{en:'warm', pos:'adj', tag:'чувства', ru:'тёплый', src:'письмо дня', ex:'Thank you for your warm words.'},
{en:'finish', pos:'v', tag:'действия', ru:'заканчивать, дочитывать', src:'письмо дня', ex:'I want to finish this book before New Year.'},
{en:'inspired', pos:'adj', tag:'чувства', ru:'вдохновлённый', src:'письмо дня', ex:'He was inspired by old films.'},
{en:'scared', pos:'adj', tag:'чувства', ru:'испуганный; I\'m scared = я боюсь', src:'письмо дня', ex:"I'm scared of dark rooms."},
{en:'silent', pos:'adj', tag:'книги и кино', ru:'немой (о кино), тихий', src:'письмо дня', ex:'Nosferatu is a silent film.'},
{en:'seat', pos:'n', tag:'дом и город', ru:'место (сиденье)', src:'письмо дня', ex:'There is only one free seat.'},
{en:'drawer', pos:'n', tag:'дом и город', ru:'ящик (стола, шкафа)', src:'тема дня', ex:'There are old letters in the drawer.'},
{en:'corner', pos:'n', tag:'место', ru:'угол', src:'тема дня', ex:'There is a lamp in the corner.'},
{en:'nearby', pos:'adv', tag:'место', ru:'поблизости, рядом', src:'тема дня', ex:'Is there a shop nearby?'},
{en:'empty', pos:'adj', tag:'место', ru:'пустой', src:'тема дня', ex:'The fridge is empty.'}
],

letter: {
from: 'Mr. X',
text: `Hi, my young bro!

Thank you for a long letter. 143 words! Plato read it with me. Well, he sat on it.

You are scared that you often give up. Listen: everybody gives up sometimes. The trick is to start again. You do it every winter, with tiny steps. That is not weakness. That is a method.

You asked about my first philosophy book. I think I told you, but letters get lost, like my answer about the fisherman. It was The Apology of Socrates. I was seventeen. There were a lot of words I didn't understand. But there was one man in the book who was not afraid. I liked him at once.

German expressionism? Oh, yes! There is a small old cinema in my town. There are only forty seats, and on Sundays there are silent films. Last winter I saw Nosferatu there. There is a long shadow on the stairs in that film. I still remember it. The houses in Caligari are strange too. There are no straight lines, everything is crooked, like a bad dream.

Your King Fish sounds hard but true. I want to read it. Is there an English translation?

My questions:

What is there in your room right now? Tell me about three things.
Is there a film you watch again and again?
Is there a place in your city where you feel calm?

Take care,
X`,
gloss: [['Plato read it with me. Well, he sat on it.','Платон читал его со мной. Ну, сидел на нём.'],['everybody gives up sometimes','все иногда сдаются'],['The trick is to start again','Секрет в том, чтобы начать снова'],['That is a method','Это метод'],['letters get lost','письма теряются'],['There were a lot of words I didn\'t understand','Там было много слов, которых я не понял (were — прошлое от are)'],['who was not afraid','который не боялся'],['I liked him at once','Он мне сразу понравился'],['forty seats','сорок мест'],['silent films','немое кино'],['Last winter I saw','Прошлой зимой я посмотрел'],['a long shadow on the stairs','длинная тень на лестнице'],['There are no straight lines, everything is crooked','Там нет прямых линий, всё кривое'],['like a bad dream','как плохой сон'],['sounds hard but true','звучит тяжело, но правдиво'],['an English translation','английский перевод'],['where you feel calm','где тебе спокойно']]
},

write: {
task: 'Полноценное письмо Mr. X, 80–120 слов, 5 частей. 1) Приветствие и как ты сегодня. 2) Ответ на его историю про кино: смотрел ли «Носферату» или «Калигари», что думаешь о тенях (I know this film / I don\'t know this film, but…). 3) Твоя комната: что там есть сейчас — минимум 3 предложения с there is / there are, одно с отрицанием (there isn\'t / there are no). 4) Фильм, который пересматриваешь, и место в городе, где спокойно (There is a park / a street…). 5) Один-два вопроса ему и подпись. Перед отправкой проверь: в каждом предложении есть глагол.',
words: ['In my room there is a…', 'There are two… on my desk.', "There isn't a… / There are no…", 'There is a film I watch again and again:', 'There is a place in my city where I feel calm.', "It's a…", 'Is there…?']
},

speak: {
task: '1 минута через Win+H: «My room». Что есть в твоей комнате, где что стоит, чего нет. Минимум пять there is / there are и одно there isn\'t / there are no.',
plan: ["Начни: In my room there is a…", 'Мебель: There is a desk by the window. There are two chairs.', 'На столе: On my desk there are… / there is a…', "Чего нет: There isn't a TV. / There are no plants.", "Итог: It's a small room, but I like it."]
},

think: `
<div class="rule"><b>Правило дня:</b> новое где-то → <b>There is / There are</b> + что + где. Is или are — по тому, что стоит сразу после. В английском у предложения всегда есть глагол.</div>
<p class="mute">Сегодня оглянись в комнате и скажи про себя три предложения: <i>There is a … There are … There isn't …</i></p>`
};
