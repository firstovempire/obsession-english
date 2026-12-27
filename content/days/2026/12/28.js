/* 28 декабря 2026, понедельник: обзор недели 21–27.12 (перенесён с воскресенья решением ученика 26.12). 40 минут, без письма и без новой грамматики.
   Отчёт 27.12: 26 мин из 30, план закрыт. Ошибка дня 0/1, разминка 2/3, повтор 2/2, перевод 1/8, тест 12/13, Present Continuous 92 и 100%, повторение 12 карточек (42%), слова 6 ответов.
   Ошибки: is / are пропали в ошибке дня, I looking, drinks / drinking, There is very quitly, It's no any milk, letter for brother, in office / in a office, can't drawing, on the street (= outside).
   Опечатки: todays. Перевод 4 отправлен случайно («s»).
   Чисто: -s у he / she, -ing про «сейчас» в каждом нужном месте, are со многими, want to learn, any milk без артикля.
   Жалобы 27.12: шесть вариантов в тесте теряются глазами → 4 варианта и «Проверить»; 40 слов на «5 минут» → норма по минутам плана. Новых слов и фраз нет (пауза с 26.12). */
export default {
type: 'review',
id: '2026-12-28', date: '2026-12-28',
related: ['present-continuous/idea', 'there-is/exam', 'articles-1/a-use'],
title: 'Обзор недели: экзамен и три твои дыры',
focus: 'где глагол? · это есть где-то или это какое-то? · предмет один и любой → проверь артикль',

fix: {ru:'Я ищу подарок для друга.', bad:'I looking for a gift for my friend', a:["I'm looking for a gift for a friend.", "I'm looking for a present for a friend.", "I'm looking for a gift for my friend.", "I'm looking for a present for my friend.", "I'm looking for a gift for a friend of mine."], note:'Looking сам по себе не глагол. Глагол здесь am: I\'m looking.', from:'перевода, 27 декабря'},

plan: {theme:'Обзор недели, 40 минут', note:'Письма сегодня нет, новой грамматики тоже. Mr. X ответит завтра.', blocks:[
  {min:8, t:'Повторение фраз', d:'Норма дня. Первым, как вчера: это сработало.', g:'srs', href:'#/review'},
  {min:20, t:'Экзамен недели', d:'Разбор → шпаргалка → тест дня → разминка → 8 переводов.', g:'grammar', href:'#/day/next'},
  {min:5, t:'Слова', d:'15 карточек, ровно под 5 минут.', href:'#/vocab'},
  {min:7, t:'Самоанализ недели', d:'Ответь только на два последних вопроса. Цифры я уже посчитал.', g:'retro', href:'#/method/retro'},
]},

warmup: [
{ru:'На кухне очень шумно.', a:["It's very noisy in the kitchen.", "It's really noisy in the kitchen.", "It's very loud in the kitchen.", "It's really loud in the kitchen.", 'The kitchen is very noisy.', "In the kitchen it's very noisy."], topic:'there-is/idea', note:'Говоришь, каково там → It\'s + прилагательное. There is нужен, когда там есть предмет.'},
{ru:'Моя сестра работает в банке.', a:['My sister works in a bank.', 'My sister works at a bank.'], topic:'articles-1/a-use', note:'Она → works. Банк один из многих → a.'},
{ru:'Ты умеешь плавать?', a:['Can you swim?', 'Do you know how to swim?', 'Are you able to swim?'], topic:'can/idea', note:'Can выходит вперёд, после него голый глагол.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 27 декабря.</b> 26 минут из 30, все три блока сделаны, хотя был праздник. Тест 12 из 13, новая тема 92 и 100%. Перевод 1 из 8 с первой попытки: худший результат за всё время.</p>
<p><b>Письмо тебе.</b> Начну с хорошего. Вчера ты сел заниматься в день, когда проще было не садиться, и закрыл план. Две свои ошибки с 1 декабря ты исправил с первой попытки: His cat sleeps all day теперь выходит само. В переводе ты каждый раз верно понял, где «сейчас», а где «обычно», и это в первый день темы. Теперь про 1 из 8. Правил ты знаешь достаточно: на второй попытке почти всё стало верным. Значит, теряется не знание, а одна проверка перед кнопкой. Задача на сегодня одна: в каждом переводе покажи пальцем на глагол, потом нажимай. Ещё ты вчера злился на 40 слов и на шесть вариантов в тесте. Ты был прав, я исправил и то и другое.</p></div>

<h2>Дыра первая: пропал глагол</h2>
<div class="fix"><span><span class="was">The dog <i class="miss">∧</i> in the kitchen and the cats <i class="miss">∧</i> on the sofa</span> → <span class="now">The dog <b>is</b> in the kitchen and the cats <b>are</b> on the sofa.</span></span><span class="mute">Второй день подряд то же место. Cats уже во множественном, это ты исправил. Но в обеих половинах нет глагола. По-русски «собака на кухне» — полное предложение, по-английски нет.</span></div>
<div class="fix"><span><span class="was">I <i class="miss">∧</i> looking for a gift</span> → <span class="now">I<b>'m</b> looking for a gift.</span></span><span class="mute">-ing не заменяет глагол. Без am это звучит как «я ищущий подарок». Рядом ты написал The children are playing и She is writing верно: правило есть, забыл проверить.</span></div>
<div class="fix"><span><span class="was">right now he <s>drinking</s> tea</span> → <span class="now">right now he <b>is</b> drinking tea</span></span><span class="mute">Из теста, та же потеря. Время ты выбрал верно, пропал только is.</span></div>

<h2>Дыра вторая: It's или There is</h2>
<div class="fix"><span><span class="was"><s>There is</s> very <s>quitly</s> here at night</span> → <span class="now"><b>It's</b> very <b>quiet</b> here at night.</span></span><span class="mute">There is ставят, когда там есть <b>предмет</b>: There is a cat here. «Тихо» — не предмет, а каково там → It's. И после is стоит прилагательное: quiet. Quietly отвечает на «как делает?»: He speaks quietly.</span></div>
<div class="fix"><span><span class="was"><s>It's no</s> any milk in my coffee</span> → <span class="now"><b>There isn't</b> any milk in my coffee.</span></span><span class="mute">Здесь наоборот: молоко — вещество, и ты говоришь, есть оно там или нет → There. И «нет» бывает одно: <b>There isn't any</b> milk или <b>There's no</b> milk. No и any вместе не ставят.</span></div>

<h2>Дыра третья: a и an</h2>
<div class="fix"><span><span class="was">he is working in <s>a</s> office</span> → <span class="now">he is working in <b>an</b> office</span></span><span class="mute">Office начинается с гласного звука → an. Во второй попытке ты артикль вообще убрал, но офис — предмет, который можно посчитать, голым он не стоит. Можно и in <b>the</b> office, если это его обычный офис.</span></div>

<h2>Остальное</h2>
<div class="fix"><span><span class="was">She is writing a letter <s>for</s> <i class="miss">∧</i> brother</span> → <span class="now">She is writing a letter <b>to her</b> brother.</span></span><span class="mute">Письмо идёт <b>к</b> человеку → to. For значило бы «вместо брата, за него». И брат чей-то: по-русски «брату» хватает, по-английски нужно her.</span></div>
<div class="fix"><span><span class="was">I can't <s>drawing</s></span> → <span class="now">I can't <b>draw</b>.</span></span><span class="mute">После can и can't глагол голый. -ing идёт после is и после like. Вчера была тема -ing, и он заехал сюда. Дальше ты написал want to learn — верно.</span></div>
<div class="fix"><span><span class="was">The children are playing <s>on the street</s></span> → <span class="now">The children are playing <b>outside</b>.</span></span><span class="mute">Грамматика верная. Но on the street = буквально на проезжей улице. Русское «на улице», то есть не дома, = outside.</span></div>
<p class="mute"><s>todays</s> → today: опечатка, дальше ты её убрал. Перевод про гостей и пиццу ушёл с одной буквой «s», это случайное нажатие. Второй ответ там был без единой ошибки.</p>

<h2>Неделя 21–27 декабря</h2>
<table class="ex">
<tr><td>Занимался</td><td>6 дней из 7, всего 3 часа 59 минут</td></tr>
<tr><td>Тест дня</td><td>74 из 83, это 89%</td></tr>
<tr><td>Перевод с первой попытки</td><td>17 из 48, это 35%. Цель была 50% — не взята</td></tr>
<tr><td>Письма Mr. X</td><td>3 письма, 413 слов</td></tr>
<tr><td>Победы вчера</td><td>is вместо are, is + глагол, пропуск it: три чистых отчёта подряд</td></tr>
<tr><td>Всё ещё болит</td><td>пропуск is, артикль a, there is</td></tr>
</table>
<p>89% и 35% — это про одно и то же. Когда правило перед глазами, ты его видишь. Когда пишешь сам, не проверяешь. Отчёт словами и цели на новую неделю напишу после твоего самоанализа.</p>`,

theory: `
<h2>Шпаргалка недели</h2>
<p class="mute">Новой темы нет. Прочитай один раз и иди в тест.</p>

<h3>1. Глагол есть в каждой половине</h3>
<table class="ex">
<tr><td>где</td><td>The lamp <b>is</b> on the desk, and the books <b>are</b> on the floor.</td></tr>
<tr><td>делает сейчас</td><td>She <b>is</b> read<b>ing</b>.</td></tr>
<tr><td>делает обычно</td><td>She read<b>s</b> in bed.</td></tr>
</table>

<h3>2. It's или There is</h3>
<table class="ex">
<tr><td>каково там? → <b>It's</b> + прилагательное</td><td><b>It's</b> cold in the garage.</td></tr>
<tr><td>что там есть? → <b>There is</b> + предмет</td><td><b>There's</b> a bike in the garage.</td></tr>
<tr><td>чего там нет? → одно «нет»</td><td><b>There's no</b> light. = <b>There isn't any</b> light.</td></tr>
<tr><td>где та самая вещь? → <b>The … is</b></td><td><b>The</b> bike <b>is</b> in the garage.</td></tr>
</table>

<h3>3. A или an</h3>
<table class="ex">
<tr><td>согласный звук → a</td><td><b>a</b> garden, <b>a</b> big apple</td></tr>
<tr><td>гласный звук → an</td><td><b>an</b> apple, <b>an</b> old garden</td></tr>
</table>
<p>Смотри на слово сразу после артикля, а не на предмет.</p>

<h3>4. Что идёт после глагола</h3>
<table class="ex">
<tr><td>can, can't</td><td>+ голый: I can <b>drive</b>.</td></tr>
<tr><td>want</td><td>+ to: I want <b>to drive</b>.</td></tr>
<tr><td>like</td><td>+ -ing или to: I like <b>driving</b>.</td></tr>
<tr><td>am / is / are</td><td>+ -ing: I'm <b>driving</b>.</td></tr>
</table>
<div class="trap">Перед «Проверить»: 1) палец на глагол; 2) палец на каждый предмет — есть a, an, the, my?</div>`,

quiz: [
{hint:'Подсказка: тарелок несколько.', q:'The soup is on the table, and the plates ___ in the kitchen.', ru:'Суп на столе, а тарелки на кухне.', err:'be-missing', a:'are', w:{
  'are':'Вторая половина — второй глагол. Тарелок много → are.',
  '—':'Без глагола вторая половина не предложение.',
  'is':'Тарелок много → are.',
  'there are':'Подлежащее уже есть: the plates. There лишнее.'}},
{hint:'Подсказка: почему просят тишины?', q:'Shh! The baby ___.', ru:'Тише! Малыш спит.', err:'be-missing', a:'is sleeping', w:{
  'is sleeping':'Прямо сейчас → is + -ing.',
  'sleeping':'Пропал is. Одного -ing мало.',
  'sleeps':'Sleeps = спит обычно.',
  'is sleep':'Пропал -ing.'}},
{hint:'Подсказка: два времени, в каждой половине свой глагол.', q:'My mom ___ fish, but today she ___ meat.', ru:'Мама обычно готовит рыбу, но сегодня она готовит мясо.', err:'be-missing', a:'usually cooks / is cooking', w:{
  'usually cooks / is cooking':'Обычно → cooks. Сегодня, сейчас → is cooking.',
  'usually cooks / cooking':'Во второй половине пропал is. Вчера в тесте ты потерял его так же.',
  'is usually cooking / cooks':'Наоборот: привычка — простая форма.',
  'usually cook / is cooking':'Мама = she → cooks.'}},
{hint:'Подсказка: с какого звука начинается слово?', q:'He has ___ in the city centre.', ru:'У него офис в центре города.', err:'article-a', a:'an office', w:{
  'an office':'Один, и начинается с гласного звука → an.',
  'a office':'Перед гласным звуком a превращается в an.',
  'office':'Офисы можно посчитать, голым слово не стоит.',
  'an offices':'An и -s вместе не ставят.'}},
{hint:'Подсказка: isn\'t — это уже «нет».', q:"There isn't ___ in the fridge.", ru:'В холодильнике нет сыра.', err:'there-is', a:'any cheese', w:{
  'any cheese':'Isn\'t + any: одно «нет» на предложение.',
  'no cheese':'Isn\'t и no — это два «нет». Верно There isn\'t any или There\'s no.',
  'any cheeses':'Сыр здесь вещество → без -s.',
  'the any cheese':'The и any вместе не ставят.'}},
{hint:'Подсказка: «темно» — это предмет или то, каково там?', q:'Как сказать «В комнате темно»?', err:'there-is', a:"It's dark in the room.", w:{
  "It's dark in the room.":'Каково там → It\'s + прилагательное.',
  'There is dark in the room.':'There is ставят, когда там есть предмет. «Темно» не предмет.',
  'In the room dark.':'Нет ни подлежащего, ни глагола.',
  "It's darkly in the room.":'После is стоит прилагательное: dark.'}},
{hint:'Подсказка: читай слова по буквам, они похожи.', q:'My street is very ___ on Sundays.', ru:'По воскресеньям на моей улице очень тихо.', err:'adj-adv', a:'quiet', w:{
  'quiet':'Улица какая? Тихая → quiet.',
  'quietly':'Quietly = тихо делать что-то: speak quietly. После is — quiet.',
  'quite':'Quite = «довольно». Другое слово, переставлены две буквы.',
  'quit':'Quit = бросить, уволиться.'}},
{hint:'Подсказка: письмо идёт к человеку.', q:"I'm writing an email ___ my teacher.", ru:'Я пишу письмо учителю.', err:'prep', a:'to', w:{
  'to':'Кому, к кому → to.',
  'for':'For = вместо учителя или по его просьбе.',
  '—':'Без предлога адресат ставят сразу после write: write my teacher an email.',
  'at':'At — про место и время.'}},
{hint:'Подсказка: какой глагол идёт после can\'t?', q:"My dad can't ___ at all.", ru:'Мой папа совсем не умеет танцевать.', err:'can', a:'dance', w:{
  'dance':'После can\'t голый глагол.',
  'dancing':'-ing идёт после is или like, не после can.',
  'to dance':'После can нет to.',
  'dances':'-s у глагола после can не ставят, даже у he.'}},
{hint:'Подсказка: чей это брат?', q:'Anna is on the phone. She is calling ___.', ru:'Анна говорит по телефону. Она звонит своему брату.', err:'prep', a:'her brother', w:{
  'her brother':'Брат её → her. После call предлога нет.',
  'brother':'Чей? По-английски нужно сказать: her.',
  'to her brother':'«Звонить кому» = call без to. А вот write — с to.',
  'his brother':'His = его. Анна → her.'}},
{hint:'Подсказка: этот ключ вы ищете вдвоём.', q:'Друг спрашивает: «Где ключ?» Как ответить «Ключ у меня в кармане»?', err:'there-is', a:'The key is in my pocket.', w:{
  'The key is in my pocket.':'Тот самый ключ → the. И есть глагол is.',
  'The key in my pocket.':'Пропал is.',
  'There is a key in my pocket.':'Это новость про какой-то ключ, а друг спрашивает о конкретном.',
  'There is the key in my pocket.':'После There is обычно идёт a или any, а не the.'}},
{hint:'Подсказка: сначала кто, потом что после want.', q:'My cousin Tom ___ Spanish.', ru:'Мой двоюродный брат Том хочет выучить испанский.', err:'ps-s', a:'wants to learn', w:{
  'wants to learn':'Tom = he → wants, потом to + глагол.',
  'want to learn':'Tom = he → wants.',
  'wants learn':'Между двумя глаголами пропал to.',
  'wants learning':'После want нужен to, а не -ing.'}},
{hint:'Подсказка: «сегодня» — одно слово без хвостов.', q:"___ I'm working at home.", ru:'Сегодня я работаю дома.', err:'typos', a:'Today', w:{
  'Today':'Сегодня = today. Ничего не добавляют.',
  'Todays':'Лишняя -s. Вчера она проскочила дважды.',
  "Today's":"Today's = «сегодняшний» или «today is».",
  'In today':'Перед today предлог не нужен.'}},
{hint:'Подсказка: проверь каждый глагол и каждый предмет.', q:'Какое предложение верное?', ru:'Он ест яблоко.', err:'article-a', a:"He's eating an apple.", w:{
  "He's eating an apple.":'Is на месте, apple с гласного → an.',
  "He's eating a apple.":'Перед гласным звуком → an.',
  'He eating an apple.':'Пропал is.',
  "He's eating apple.":'Яблоко одно, его считают → an.'}}
],

translate: [
{ru:'Он ждёт автобус.', a:["He's waiting for the bus.", "He's waiting for a bus.", "He's waiting for his bus."], note:'Прямо сейчас → is + waiting. Ждать кого, что → wait for.'},
{ru:'Мама на работе, а дети дома.', a:['Mom is at work, and the children are at home.', 'Mom is at work, and the kids are at home.', 'Mom is at work, but the children are at home.', 'Mom is at work, but the kids are at home.', 'My mom is at work, and the children are at home.', 'My mom is at work, and the kids are at home.', 'My mom is at work, but the kids are at home.', 'My mom is at work, but the children are at home.', 'Mum is at work, and the children are at home.', 'Mum is at work, and the kids are at home.'], note:'Две половины → is и are.'},
{ru:'Я не умею готовить, но люблю есть.', a:["I can't cook, but I like eating.", "I can't cook, but I like to eat.", "I can't cook, but I love eating.", "I can't cook, but I love to eat.", "I don't know how to cook, but I love to eat.", "I don't know how to cook, but I like to eat.", "I don't know how to cook, but I love eating.", "I don't know how to cook, but I like eating."], note:'После can\'t голый глагол, после like — -ing или to.'},
{ru:'Он пишет сообщение своей сестре.', a:["He's writing a message to his sister.", "He's writing his sister a message.", "He's writing a text to his sister.", "He's texting his sister.", "He's writing a message to his sister now.", "He's writing a message to his sister right now."], note:'Кому → to. Сестра его → his. И не потеряй is.'},
{ru:'В этом чае нет сахара.', a:["There's no sugar in this tea.", 'There is no sugar in this tea.', "There isn't any sugar in this tea.", 'There is not any sugar in this tea.', 'This tea has no sugar.', "This tea doesn't have any sugar.", "This tea hasn't got any sugar.", 'This tea has no sugar in it.'], note:'Чего-то нет → There\'s no или There isn\'t any. Одно «нет».'},
{ru:'Она обычно пьёт чай, но сейчас она пьёт кофе.', a:['She usually drinks tea, but now she is drinking coffee.', 'She usually drinks tea, but she is drinking coffee now.', 'She usually drinks tea, but right now she is drinking coffee.', 'She usually drinks tea, but she is drinking coffee right now.', 'Usually she drinks tea, but now she is drinking coffee.', 'Usually she drinks tea, but right now she is drinking coffee.', 'Usually she drinks tea, but she is drinking coffee now.'], note:'Обычно → drinks. Сейчас → is drinking, обе части.'},
{ru:'Её муж работает в офисе.', a:['Her husband works in an office.', 'Her husband works at an office.', 'Her husband works in the office.'], note:'Так всегда → works. Office с гласного → an.'},
{ru:'Сегодня очень холодно, а у меня нет шапки.', a:["It's very cold today, and I don't have a hat.", "It's very cold today, but I don't have a hat.", "It's very cold today, and I have no hat.", "It's very cold today, but I have no hat.", "It's very cold today, and I haven't got a hat.", "It's very cold today, but I haven't got a hat.", "Today it's very cold, and I don't have a hat.", "Today it's very cold, but I don't have a hat.", "It's really cold today, and I don't have a hat.", "It's really cold today, but I don't have a hat.", "Today it's very cold, and I have no hat.", "Today it's very cold, but I have no hat."], note:'Погода → It\'s. Шапка одна и любая → a hat.'}
],

think: `
<div class="rule"><b>Правило недели:</b> палец на глагол, потом «Проверить».</div>
<p class="mute">Сегодня три раза скажи про себя, что ты делаешь прямо сейчас: I'm making coffee. I'm walking home. Завтра отвечает Mr. X.</p>`
};
