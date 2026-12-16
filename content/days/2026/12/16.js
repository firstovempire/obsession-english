/* 16 декабря 2026, среда (день грамматики). Отчёта за 13.12 нет: по словам ученика, воскресный план сделан не полностью.
   14 и 15 декабря пропущены. Письмо Mr. X (то же, что 12 и 13.12) перенесено сюда второй раз, вместе с долгами воскресенья.
   Вопрос ученика: почему «Как это называется?» = What's that called?, «Как выглядит твой день?» = What does your day look like?,
   а «Как дела?» = How are you? Русское «как» → what или how. Это тема дня. */
export default {
type: 'regular',
id: '2026-12-16', date: '2026-12-16',
related: ['present-simple/questions', 'to-be/neg-q', 'present-simple/s'],
title: 'Как = what или how',
focus: 'русское «как»: what, если ответ — слово или описание с like; how, если ответ — состояние или способ · долги воскресенья · письмо Mr. X',

fix: {ru:'Как ты думаешь, это правда?', bad:'How do you think, is it true?', a:["What do you think? Is it true?", "What do you think, is it true?", "Do you think it's true?", "Do you think it is true?", "What do you think? Is that true?", "Do you think that's true?"], note:'«Как ты думаешь» по-английски = «что ты думаешь»: What do you think? Ответ — мысль, то есть «что». How do you think = «каким способом ты думаешь».', from:'твоего вопроса, 16 декабря'},

plan: {theme:'День грамматики + долги воскресенья', note:'Воскресенье сделано не целиком, понедельник и вторник пропущены. Не догоняй всё сразу: сегодня один полный день. Порядок важен: модуль и письмо первыми.', blocks:[
  {min:10, t:'Повторение фраз', d:'Норма карточек. Трудные — вслух 5 раз.', g:'srs', href:'#/review'},
  {min:10, t:'Слова', d:'Норма тренажёра. Потом «гонять не угаданные».', href:'#/vocab'},
  {min:25, t:'Модуль дня: what или how', d:'Разбор → теория «как = what / how» → тест дня → разминка → перевод.', g:'grammar', href:'#/day/next'},
  {min:20, t:'Mr. X: письмо + говорение', d:'Долг с субботы, второй перенос. Письмо то же, ответ и 1 минута голосом. Сегодня — без переноса.', g:'writing', href:'#/day/let'},
  {min:10, t:'5 своих вопросов', d:'5 вопросов Mr. X: половина с what, половина с how. Поле в задании ниже.', g:'grammar'},
  {min:10, t:'Долг воскресенья: экзамен', d:'Только если в воскресенье не сделан тест дня 13.12. Сделан — блок закрыт сразу.', g:'grammar', href:'#/day/2026-12-13/qz'},
  {min:20, t:'Видео: охота на вопросы', d:'Infinity Train, следующая серия. Выпиши 3 вопроса с what или how.', g:'video'},
]},

tasks: [
{block:'5 своих вопросов', min:10, d:`Напиши <b>5 вопросов</b> Mr. X или другу. Минимум 2 с <b>what</b> и 2 с <b>how</b>. Перед каждым ответь себе: какой будет ответ?<br>
Ответ — слово, имя, мысль, описание с like → <b>what</b>. Ответ — «хорошо / плохо», способ, сколько → <b>how</b>.<br><br>
Опоры: <i>What do you think about…? · What's … like? · What do you call…? · How was…? · How do you…? · How often do you…?</i><br><br>
После каждого вопроса в скобках напиши ожидаемый ответ: <i>How was your weekend? (quiet)</i>.`, field:'1.\n2.\n3.\n4.\n5.', rows:7},
{block:'Долг воскресенья: экзамен', min:10, d:`Только если в воскресенье ты <b>не сделал</b> тест дня 13 декабря (16 вопросов). Открой <a href="#/day/2026-12-13/qz"><b>модуль 13.12, тест дня</b></a>. Сделал в воскресенье — отметь блок и иди дальше.<br>
Экзамен темы, «Переписать 2 текста» и самоанализ недели сегодня <b>не догоняй</b>: это прошлая неделя. Видео и чтение воскресенья заменяет видео ниже.`, field:'Сделал в воскресенье / сделал сегодня, результат:', rows:2},
{block:'Видео: охота на вопросы', min:20, d:`Infinity Train, <b>серия 4</b> (если в воскресенье её досмотрел — серия 5). С английскими субтитрами, без пауз.<br><br>
Охота: выпиши <b>3 вопроса</b> героев, где есть what или how. Рядом по-русски, как ты бы спросил. Увидишь, сколько раз русское «как» стало what.<br>
Пример: <i>What is this place? — Что это за место?</i>`, field:'Серия:\n\n1.\n2.\n3.\n\nСколько понял примерно, %:', rows:8}
],

warmup: [
{ru:'Мне трудно вставать рано.', a:["It's hard for me to get up early.", "It is hard for me to get up early.", "It's difficult for me to get up early.", "It is difficult for me to get up early.", 'Getting up early is hard for me.', 'Getting up early is difficult for me.', "It's hard for me to wake up early.", "It is hard for me to wake up early."], topic:'present-simple/s', note:'Ошибка дня 13.12. Рамка: It\'s hard for me to + глагол. Подлежащее it, после for me → to.'},
{ru:'Эта сумка слишком тяжёлая для меня.', a:['This bag is too heavy for me.', "This bag's too heavy for me."], topic:'to-be/which', note:'Слишком = too: тяжелее, чем можно нести. Очень = very.'},
{ru:'Мой брат не читает новости.', a:["My brother doesn't read the news.", "My brother doesn't read news.", 'My brother does not read the news.', 'My brother does not read news.'], topic:'present-simple/s', note:'Brother = he → doesn\'t, без лишней e. После doesn\'t глагол без -s. News — одно слово, -s в нём своё.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о днях 13–15 декабря.</b> Отчёта за воскресенье нет. Ты пишешь: план сделан не полностью. Понедельник и вторник пропущены целиком. Письмо Mr. X переносится уже второй раз.</p>
<p><b>Письмо тебе.</b> Стыдно — значит, тебе не всё равно. Это хороший знак, но не повод наказывать себя тройной нормой. Догонять три дня за вечер нельзя: сорвёшься снова, только уже на усталости. Правило простое: пропущенное не догоняем, кроме одного главного долга. Сегодня этот долг — письмо Mr. X. Оно ждёт с субботы. Второй пропуск подряд — уже привычка, третий не допускай. Ты сам задал сегодня отличный вопрос про what и how: значит, голова работает и замечает. Задача на сегодня: письмо Mr. X отправлено и тест дня не ниже 12 из 14. Минимум, если день совсем плохой: короткий день на 30 минут, но не ноль.</p></div>

<h2>Твой вопрос: почему «как» — это what</h2>
<p>Ты прав: в русском «как» одно, а в английском два слова. Выбирает не русское слово, а <b>ответ</b>. Спроси себя: что мне ответят?</p>
<div class="fix"><span>Как это называется по-английски? → <b>What</b>'s that called in English?</span><span class="mute">Ответ — слово: <i>a mug</i>. Слово, имя, вещь → what. Буквально: «<b>что</b> это называется» = «каким словом это называют».</span></div>
<div class="fix"><span>Как выглядит твой день? → <b>What</b> does your day look <b>like</b>?</span><span class="mute">Здесь like = «как, похоже на». Like уже говорит «как», поэтому впереди what: «<b>на что</b> похож твой день?» Правило: в вопросе есть like → в начале what.</span></div>
<div class="fix"><span>Как прошёл твой день? → <b>How</b> was your day?</span><span class="mute">Ответ — состояние: <i>Fine. Long. Hard.</i> Хорошо или плохо → how. Was — прошедшее от is, фраза готовая, время учить пока не нужно.</span></div>
<p class="mute">Полная таблица и ловушки — в «Грамматике дня». Там же главная русская ловушка: «Как ты думаешь?» = What do you think?</p>

<h2>Перенесено</h2>
<p class="mute">Письмо Mr. X — то же самое, с субботы, ниже целиком. Ответ и 1 минута голосом. Тест дня 13.12 — только если не сделан. Экзамен темы, переписывание текстов и самоанализ прошлой недели не догоняем. Пришли отчёт за воскресенье, если он сохранился: проверю перевод и тест, и напишу цели недели.</p>`,

theory: `
<h2>Русское «как»: what или how</h2>
<p class="mute">Смотри не на русское слово, а на ответ. Ответ — слово, имя, мысль, описание через like → <b>what</b>. Ответ — «хорошо / плохо», способ, мера → <b>how</b>.</p>
<table class="ex">
<tr><td colspan="2"><b>what</b> = «что, какой». Ответ — слово, имя, мысль</td></tr>
<tr><td>Как тебя зовут?</td><td>[What]'s your name? — Alex.</td></tr>
<tr><td>Как это называется?</td><td>[What]'s it called? — A kettle.</td></tr>
<tr><td>Как ты думаешь?</td><td>[What] do you think? — I think it's true.</td></tr>
<tr><td>Как по-английски «стол»?</td><td>[What]'s the English for «стол»? — Table.</td></tr>
<tr><td colspan="2"><b>what … like</b> = «какой он, каково это». Like в конце уже значит «как»</td></tr>
<tr><td>Какая там погода?</td><td>[What]'s the weather like? — Cold and rainy.</td></tr>
<tr><td>Как выглядит твоя сестра?</td><td>[What] does your sister look like? — She's tall.</td></tr>
<tr><td colspan="2"><b>how</b> = «как, каким образом, насколько». Ответ — состояние, способ, мера</td></tr>
<tr><td>Как дела?</td><td>[How] are you? — Fine, thanks.</td></tr>
<tr><td>Как прошёл день?</td><td>[How] was your day? — Long.</td></tr>
<tr><td>Как это сказать по-английски?</td><td>[How] do you say it in English?</td></tr>
<tr><td>Как это пишется (по буквам)?</td><td>[How] do you spell it? — K-E-T-T-L-E.</td></tr>
<tr><td>Как ты добираешься до работы?</td><td>[How] do you get to work? — By bus.</td></tr>
<tr><td>Сколько тебе лет? Как часто?</td><td>[How] old are you? [How] often do you read?</td></tr>
</table>
<div class="trap">Ловушки русского «как» — всё это неверно:<br>
<s>How is your name?</s> → <b>What</b>'s your name?<br>
<s>How do you think?</s> → <b>What</b> do you think? («каким способом ты думаешь» — не то)<br>
<s>How is it called?</s> → <b>What</b>'s it called?<br>
<s>How does it look like?</s> → <b>What</b> does it look like? Или без like: How does it look? (= хорошо ли смотрится: <i>It looks great</i>)<br>
<s>How is the weather like?</s> → <b>What</b>'s the weather like? Или без like: How's the weather?</div>

<h2>Проверка за 3 секунды</h2>
<table class="ex">
<tr><td>Замени «как» на «что» или «какой» — смысл остался?</td><td>«Что ты думаешь?» — да → what</td></tr>
<tr><td>Замени на «каким образом» или «насколько хорошо»?</td><td>«Каким образом ты едешь на работу?» — да → how</td></tr>
<tr><td>В конце вопроса есть like?</td><td>→ всегда what</td></tr>
</table>
<div class="trap">Фраза «Как это сказать?» — How do you say it? Но «Как это слово по-английски?» — What's the English for it? Первая про способ сказать, вторая про само слово. Обе верные.</div>

<h2>Вопрос с обычным глаголом: do / does</h2>
<table class="ex">
<tr><td>I / you / we / they</td><td>What [do] you call it? How [do] they say it?</td></tr>
<tr><td>he / she / it</td><td>What [does] she think? How [does] he spell his name?</td></tr>
<tr><td>после does глагол без -s</td><td>What does she [think]? — не thinks</td></tr>
</table>`,

quiz: [
{q:'___ do you call this thing in English?', ru:'Как называется эта штука по-английски?', err:'question-form', a:'What', w:{
  'What':'Ответ — слово (a remote). Call = называть, «чем ты это называешь» → what.',
  'How':'How do you call — русская калька. Ответ — слово, не способ → what.',
  'Which':'Which = который из нескольких. Здесь выбора нет.',
  'How much':'How much = сколько стоит или сколько чего-то.',
  'Who':'Who — про человека.',
  'Where':'Where = где.'}},
{q:'___ was the film? — Boring.', ru:'Как фильм? — Скучный.', err:'question-form', a:'How', w:{
  'How':'Ответ — оценка, хорошо или плохо (boring) → how.',
  'What':'What was the film = «какой фильм это был» — ответили бы названием.',
  'What like':'Like ставят в конец: What was the film like? Впереди like не бывает.',
  'Which':'Which = какой из нескольких.',
  'How like':'Такой связки нет: или How was…?, или What was… like?',
  'Who':'Who — про человека.'}},
{q:'Какой вопрос верный?', ru:'Как ты думаешь, она придёт?', err:'question-form', a:'What do you think? Will she come?', w:{
  'What do you think? Will she come?':'«Как ты думаешь» = «что ты думаешь» → What do you think? Will — будущее, готовая форма.',
  'How do you think? Will she come?':'How do you think = «каким способом ты думаешь». Русская калька.',
  'What you think? Will she come?':'Нет do: в вопросе с обычным глаголом нужен do.',
  "What's do you think? Will she come?":'Is и do вместе не ставят: What do you think?',
  'What are you think? Will she come?':'Are с голым think не работает. С обычным глаголом → do.',
  'How you think? Will she come?':'Два промаха: how вместо what и нет do.'}},
{q:"What's the weather ___ in Berlin today?", ru:'Какая сегодня погода в Берлине?', err:'question-form', a:'like', w:{
  'like':'What … like? = «какой, каково». Без like вопрос не закончен.',
  '—':'What is the weather in Berlin — непонятно, что спрашиваешь. Нужно like.',
  'how':'How в конце не ставят. How\'s the weather? — другой порядок.',
  'as':'As = «как, в качестве». В вопросе про «какой» → like.',
  'likes':'Like здесь не глагол, -s не нужно.',
  'look':'What\'s the weather look — два глагола (is, look). Нужно like.'}},
{q:'Какой вопрос верный?', ru:'Как выглядит твой брат?', err:'question-form', a:'What does your brother look like?', w:{
  'What does your brother look like?':'What … look like = «на кого похож, как выглядит». Brother = he → does, после does → look.',
  'How does your brother look like?':'С like впереди только what. How + like вместе не ставят.',
  'What does your brother looks like?':'После does глагол без -s: look.',
  'What is your brother look like?':'Is и look — два глагола. С look → does.',
  'How your brother looks like?':'Нет does, и how + like не ставят.',
  'What do your brother look like?':'Brother = he → does, не do.'}},
{q:'___ do you spell your surname?', ru:'Как пишется твоя фамилия (по буквам)?', err:'question-form', a:'How', w:{
  'How':'Спрашиваешь способ: какими буквами → how.',
  'What':'What do you spell = «что ты пишешь по буквам». Спрашиваешь способ → how.',
  'Which':'Which = который из нескольких.',
  'How much':'How much = сколько.',
  'How many':'How many = сколько штук.',
  'Who':'Who — про человека.'}},
{q:'___ do you say «спасибо» in German?', ru:'Как сказать «спасибо» по-немецки?', err:'question-form', a:'How', w:{
  'How':'How do you say…? — каким способом сказать. Готовая рамка.',
  'What':'What do you say = «что ты говоришь». Можно: What\'s the German for…? — другая рамка.',
  'How much':'How much = сколько.',
  'Which':'Which = который из нескольких.',
  'Why':'Why = почему.',
  'Where':'Where = где.'}},
{q:'Какой вопрос верный?', ru:'Как зовут твою собаку?', err:'question-form', a:"What's your dog's name?", w:{
  "What's your dog's name?":'Ответ — имя → what. Dog\'s name = имя собаки.',
  "How is your dog's name?":'Русская калька. Ответ — имя, слово → what.',
  "What's your dog name?":'Нужно \'s: your dog\'s name = имя твоей собаки.',
  'How do you call your dog?':'Русская калька. Можно: What do you call your dog?',
  "How's called your dog?":'Неверный порядок и how вместо what.',
  "What's name your dog?":'Порядок: your dog\'s name.'}},
{q:'___ often does your sister call you?', ru:'Как часто тебе звонит сестра?', err:'question-form', a:'How', w:{
  'How':'How often = как часто. Мера → how.',
  'What':'What often — так не говорят.',
  'How much':'How much often — лишнее much.',
  'Which':'Which often — так не говорят.',
  'When':'When = когда. «Как часто» → how often.',
  'How many':'How many = сколько штук, не «как часто».'}},
{q:'___ does she think about the book?', ru:'Что она думает о книге?', err:'question-form', a:'What', w:{
  'What':'Ответ — мысль → what. She → does, после does → think.',
  'How':'How does she think = «каким способом она думает».',
  'What is':'What is she think — is и think, два глагола.',
  'Who':'Who — про человека.',
  'Which':'Which = который из нескольких.',
  'Why':'Why = почему. В задании «что».'}},
{q:'Some people find ___ difficult to learn new words.', ru:'Некоторым людям трудно учить новые слова.', err:'no-subject', a:'it', w:{
  'it':'Find it hard / difficult to… = «находить трудным». It стоит на месте действия, которое идёт после to.',
  '—':'Без it пропадает слово, к которому относится difficult.',
  'this':'This указывает на вещь рядом. Здесь место для it.',
  'is':'Find is — два глагола.',
  'that':'That — про чужие слова или вещь вдали.',
  'they':'They = они. Учить слова — одно действие → it.'}},
{q:'Какое предложение верное?', ru:'Этот кофе слишком горячий, я не могу его пить.', err:'too-very', a:"This coffee is too hot. I can't drink it.", w:{
  "This coffee is too hot. I can't drink it.":'Слишком и дальше проблема (не могу пить) → too.',
  "This coffee is very hot. I can't drink it.":'Very = очень. В задании «слишком» → too.',
  "This coffee too hot. I can't drink it.":'Нет is.',
  "This coffee is too hot. I can't drink.":'Drink что? Кофе назван → it.',
  "This coffee is to hot. I can't drink it.":'To — частица перед глаголом. Слишком = too, два o.',
  "This coffee is hot too. I can't drink it.":'Too в конце = «тоже». Слишком → перед прилагательным.'}},
{q:"I don't know ___ she likes jazz.", ru:'Не знаю, нравится ли ей джаз.', err:'question-form', a:'if', w:{
  'if':'«…ли» после I don\'t know = if.',
  'what':'What = что. Ответ да или нет → if.',
  'how':'How = как. Здесь «нравится ли» → if.',
  '—':'Без if: «не знаю: ей нравится джаз». Вопрос пропал.',
  'does':'Does внутри такого предложения не ставят.',
  'that':'That = «что»: I know that… «Нравится ли» → if.'}},
{q:'Какое предложение верное?', ru:'Мой отец не смотрит сериалы.', err:'typos', a:"My father doesn't watch TV series.", w:{
  "My father doesn't watch TV series.":'Father = he → doesn\'t. После doesn\'t → watch. Series одинаково в единственном и множественном.',
  "My father doesen't watch TV series.":'Лишняя e: doesn\'t = does + not.',
  "My father don't watch TV series.":'He → doesn\'t.',
  "My father doesn't watches TV series.":'После doesn\'t глагол без -s.',
  "My father isn't watch TV series.":'Isn\'t + голый глагол не бывает. С обычным глаголом → doesn\'t.',
  "My father doesn't watch TV serieses.":'Series не меняется: one series, two series.'}}
],

translate: [
{ru:'Как ты думаешь, это хорошая идея?', a:["What do you think? Is it a good idea?", "What do you think, is it a good idea?", "Do you think it's a good idea?", "Do you think it is a good idea?", "What do you think? Is this a good idea?", "Do you think this is a good idea?"], note:'«Как ты думаешь» = What do you think? Идея одна, описываешь какая → a good idea.'},
{ru:'Как называется этот фильм?', a:["What's this film called?", "What is this film called?", "What's the name of this film?", "What is the name of this film?", "What's this movie called?", "What is this movie called?"], note:'Ответ — название → what. Is called = называется.'},
{ru:'Как прошла твоя неделя?', a:['How was your week?'], note:'Ответ — оценка (good, hard) → how. Was — готовая форма, как в фразе дня.'},
{ru:'Какая погода в Мюнхене?', a:["What's the weather like in Munich?", "What is the weather like in Munich?", "How's the weather in Munich?", "How is the weather in Munich?"], note:'What … like? или How\'s…? без like. Мюнхен = Munich.'},
{ru:'Как пишется это слово?', a:['How do you spell this word?', 'How do you spell that word?', 'How is this word spelled?', 'How is this word spelt?'], note:'Спрашиваешь способ, какими буквами → how. Spell = писать по буквам.'},
{ru:'Как выглядит твой дом?', a:['What does your house look like?', "What's your house like?", 'What is your house like?', 'What does your home look like?'], note:'С like впереди только what. House = it → does, после does → look.'},
{ru:'Мне трудно понимать быстрые диалоги.', a:["It's hard for me to understand fast dialogues.", "It is hard for me to understand fast dialogues.", "It's difficult for me to understand fast dialogues.", "It is difficult for me to understand fast dialogues.", "It's hard for me to understand fast dialogs.", "It's hard for me to understand fast conversations.", "Understanding fast dialogues is hard for me.", "It is hard for me to understand fast conversations."], note:'Рамка: It\'s hard for me to + глагол. Диалогов много → -s.'},
{ru:'Как часто ты читаешь по-английски?', a:['How often do you read in English?'], note:'Как часто = how often. You → do, после do глагол без изменений.'}
],

phrases: [
{en:'How was your day?', ru:'Как прошёл твой день?', note:'how: ответ — оценка (fine, long). Was = прошедшее от is, пока как готовая фраза', tag:'время'},
{en:'How do you spell it?', ru:'Как это пишется (по буквам)?', note:'how: спрашиваешь способ. Spell = называть буквы', tag:'действия'},
{ctx:'спрашиваешь о незнакомом месте или опыте → it', en:"What's it like?", ru:'Какое оно? / Каково это?', note:'what … like: like в конце уже значит «как»', tag:'мысль'}
],

vocab: [
{en:'spell', tag:'действия', ru:'писать / называть по буквам', src:'тема дня', ex:'Can you spell your name, please?'},
{en:'pronounce', tag:'действия', ru:'произносить', src:'тема дня', ex:'I can\'t pronounce this word.'},
{en:'describe', tag:'действия', ru:'описывать', src:'тема дня', ex:'Can you describe your city?'},
{en:'explain', tag:'действия', ru:'объяснять', src:'тема дня', ex:'Please explain this rule again.'},
{en:'call', tag:'действия', ru:'называть; звонить', src:'тема дня', ex:'We call this room the library.'},
{en:'question', tag:'мысль', ru:'вопрос', src:'тема дня', ex:'I have a question about the ending.'},
{en:'answer', tag:'мысль', ru:'ответ; отвечать', src:'тема дня', ex:'The answer is in the last chapter.'},
{en:'guess', tag:'мысль', ru:'угадывать; догадка', src:'тема дня', ex:'Can you guess his age?'},
{en:'way', tag:'мысль', ru:'способ; путь', src:'тема дня', ex:'Reading is a good way to learn words.'},
{en:'tired', tag:'чувства', ru:'уставший', src:'тема дня', ex:'I am very tired after work.'},
{en:'weather', tag:'время', ru:'погода', src:'тема дня', ex:'The weather in Hamburg is often grey.'},
{en:'surname', tag:'люди', ru:'фамилия', src:'тест дня', ex:'My surname is hard to spell.'}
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
X

P.S. It's Wednesday now, and I'm still waiting. No problem. Socrates was never in a hurry. One more small question: what's your week like? And how was your Sunday?`,
gloss: [['Nobody asks me','Никто не спрашивает меня'],['When I was ten','Когда мне было десять'],['I was sick','я болел'],['a whole winter','целую зиму'],['gave me','подарил мне'],['I read it in three days','я прочитал её за три дня'],["That's why I started reading",'Вот почему я начал читать'],['I was seventeen','мне было семнадцать'],["I didn't understand much",'я мало что понял'],['by nature','по природе'],['desire to know','желают знать'],['pull','тянуть'],['begging the question','«предвосхищение основания»: ответ спрятан в вопросе'],['hides','прячет'],['There is none','Его нет'],['the real heart of the book','настоящее сердце книги'],['pays for it','платит за это'],['busy','оживлённый, занятой'],['above','над'],['empty','пустой'],["I'm still waiting",'я всё ещё жду'],['was never in a hurry','никогда не спешил'],["what's your week like?",'какая у тебя неделя? (what … like)'],['how was your Sunday?','как прошло твоё воскресенье? (how)']]
},

write: {
task: 'Долг с субботы, второй перенос — сегодня без переноса. Ответ Mr. X, 5 пунктов по 2–3 предложения. 1) Его три вопроса: на каком языке ты читаешь философию, с кем говоришь о книгах, пользуешься ли ты сам уловками Аристотеля. 2) Его мысль: «желание сначала, выбор потом». Согласен? Начни с I see your point, but… или I agree. 3) Твоя первая книга: My first book was… I was … years old. 4) Его P.S.: какая у тебя неделя (My week is…) и как прошло воскресенье (It was…). 5) Задай ему 2 вопроса: один с what, один с how. Хотя бы одно предложение с It\'s hard for me to… Перед отправкой перечитай концы слов: -s у he / she, doesn\'t без e.',
words: ['I read philosophy in…', 'I talk about books with…', 'I see your point, but…', 'My first book was… I was … years old.', 'My week is… · It was…', "It's hard for me to…", 'What do you think about…? · How do you…?']
},

speak: {
task: '1 минута через Win+H: «My week». Какая у тебя неделя, что трудно, что получается. Потом 3 вопроса воображаемому другу: What do you think about…? What\'s your week like? How was your day?',
plan: ['My week is… (busy / hard / quiet)', "It's hard for me to…", 'I like… because…', 'What do you think about…?', "What's your week like?", 'How was your day?']
},

think: `
<div class="rule"><b>Правило дня:</b> перед вопросом с «как» спроси себя, что тебе ответят. Слово, имя, мысль → what. «Хорошо / плохо», способ, сколько → how.</div>
<p class="mute">Сократ, о котором пишет Mr. X, учил не ответами, а вопросами. Хороший вопрос уже наполовину ответ. Сегодня ты задал такой сам: почему «как» — это what. Так и учат язык: замечаешь, где он не похож на русский, и спрашиваешь.</p>`
};
