/* 18 декабря 2026, пятница. Короткий день на 40 минут: ученик просил, упадок сил и мотивации.
   Отчёт 16.12: 20 мин + 9 сверх плана, модуль не открыт; повторение 23 карточки 48%, слова 96 ответов.
   Не вспомнил: What does your day look like?, into ×3, My sleep schedule is a mess. Не угадал слова: too, spell, tired и др.
   Отчёт 17.12: 24/20 мин, план закрыт; ошибка дня 1/1, тест 5/6, перевод 1/4 (How…like, to reads, нет too), повтор 0/2 (A city, quit, Everu, walkes).
   Тема: повторяющиеся ошибки недели — too / very, to + голый глагол, likes + -ing, well, play the.
   Длинное письмо Mr. X от 12.12 снято с долгов; вместо него короткое письмо с тремя вопросами. */
export default {
type: 'regular',
id: '2026-12-18', date: '2026-12-18',
related: ['to-be/which', 'present-simple/s', 'present-simple/mix'],
title: 'Too или very, to + глагол',
focus: 'слишком = too, очень = very · после to голый глагол · короткое письмо Mr. X',

fix: {ru:'Эти коробки очень тяжёлые, но я могу их нести.', bad:'These boxes are too heavy, but I can carry them.', a:['These boxes are very heavy, but I can carry them.', "These boxes are very heavy but I can carry them."], note:'Проблемы нет (могу нести) → very. Too = больше, чем можно: too heavy, I can\'t carry them.', from:'экзамена недели, 13 декабря'},

plan: {theme:'Короткий день: 40 минут', note:'Четыре блока. Длинное письмо Mr. X больше не долг: он прислал короткое, на три вопроса.', blocks:[
  {min:10, t:'Повторение фраз', d:'Норма карточек. Вслух, потом письменно.', g:'srs', href:'#/review'},
  {min:5, t:'Слова', d:'Только норма тренажёра. «Не угаданные» — по желанию.', href:'#/vocab'},
  {min:15, t:'Модуль дня: too / very', d:'Шпаргалка → тест из 8 вопросов → 5 переводов.', g:'grammar', href:'#/day/next'},
  {min:10, t:'Mr. X: три коротких ответа', d:'По 1–2 предложения на вопрос. Можно надиктовать через Win+H.', g:'writing', href:'#/day/let'},
]},

review: `
<div class="rule daynote"><p><b>Коротко о дне 17 декабря.</b> 24 минуты из 20 — план закрыт полностью, впервые за неделю. Ошибка дня с первой попытки: It's hard for me to start. Тест дня 5 из 6. Перевод 1 из 4 с первой попытки, но все три промаха ты исправил сам. Повтор старых ошибок 0 из 2, тоже исправлены сами.</p>
<p><b>Письмо тебе.</b> Рамка It's hard for me to встала: ошибка дня и перевод про него — обе верные. 13 декабря было For me is hard, сегодня этого нет. Это то, ради чего короткие дни: правило закрепляется, когда ты не устал. Минус в спешке: to reads, long без too, How … like. Каждое из этих правил ты знаешь, и каждый раз исправил со второй попытки. Значит, нужна не теория, а одна пауза перед «Проверить»: перечитай предложение глазами. Сегодня тема как раз про too и to + глагол. Задача на сегодня: тест дня не ниже 6 из 8 и три ответа Mr. X. Длинное письмо снято с долгов.</p></div>

<h2>Разбор четверга</h2>
<div class="fix"><span><span class="was">How was your Wednesday <s>like</s>?</span> → <span class="now">How was your Wednesday?</span></span><span class="mute">How и like вместе не ставят. Два верных пути: How was your Wednesday? или What was your Wednesday like? Like в конце → впереди what. Исправил сам.</span></div>
<div class="fix"><span><span class="was">It's hard for him to <s>reads</s> long books</span> → <span class="now">It's hard for him to <b>read</b> long books.</span></span><span class="mute">Рамка верная, for him верно! Но после to глагол всегда голый: ни -s, ни -ing. -s ставят только сразу после he: <i>he reads</i>. Здесь перед read стоит to, а не he.</span></div>
<div class="fix"><span><span class="was">This plan is <i class="miss">∧</i>long for me</span> → <span class="now">This plan is <b>too</b> long for me.</span></span><span class="mute">Пропало «слишком». Без too: «план длинный для меня» — просто факт. Too = больше, чем мне можно. Long вместо big — верно, так даже естественнее.</span></div>
<div class="fix"><span>___ is your book going? <span class="was"><s>What</s></span> → <span class="now"><b>How</b></span></span><span class="mute">Ответ — «медленно» (способ, состояние) → how. How is it going? — готовая рамка, как «как идёт?».</span></div>
<div class="fix"><span><span class="was"><s>Everu</s> night he <s>walkes</s> alone</span> → <span class="now"><b>Every</b> night he <b>walks</b> alone.</span></span><span class="mute">28 ноября было he walking — без -s и без глагола. Сейчас -s на месте, это правило выучено. Everu и walkes — опечатки: walk + s, без e (e добавляют только после s, sh, ch, x, o: goes, watches).</span></div>
<div class="fix"><span><span class="was"><s>A</s> city is very <s>quit</s> at night</span> → <span class="now"><b>The</b> city is very <b>quiet</b> at night.</span></span><span class="mute">Говоришь о своём городе, где живёшь → the. A city = «какой-то город». Quit = бросать (quit smoking), тихий = quiet: qu-i-e-t. Very верно: проблемы нет.</span></div>
<div class="fix"><span>✓ <b>It's hard for me to start.</b> ✓ <b>How is your week?</b></span><span class="mute">С первой попытки. Ошибка дня 13 декабря закрыта.</span></div>
<p class="mute">Слова четверга, которые не угадал: What's it like? · focus · tiny · One step at a time. С сегодняшнего дня такие слова остаются в «Гонять не угаданные» в меню слов, а в конце тренировки видно их список.</p>
<h2>Среда, 16 декабря</h2>
<p class="mute">20 минут по плану и 9 минут чтения сверх плана. Повторение: 23 карточки, вспомнил 48%. Слова: 96 ответов, 15 новых. Модуль не открыт. После двух пустых дней ты вернулся и закрыл день — это главное.</p>

<h3>Повторение среды: что не держится</h3>
<p>Пять фраз ты не вспомнил совсем. Две самые трудные за всё время — обе про what:</p>
<div class="fix"><span><b>What</b>'s that called in English? · <b>What</b> does your day look <b>like</b>?</span><span class="mute">Обе — русское «как». Ответ — слово или описание → what. В конце like → впереди всегда what. Это тема модуля среды: если не открывал теорию, загляни в шпаргалку четверга, там 5 строк.</span></div>
<div class="fix"><span>I'm <b>into</b> philosophy. · I'm not really <b>into</b> it. · What are you <b>into</b>?</span><span class="mute">Три карточки с into выпали вместе. Be into = «увлекаться, нравиться». Одна рамка на все три: I'm into + что. Не into → I'm not really into it.</span></div>
<div class="fix"><span>My sleep schedule <b>is</b> a mess.</span><span class="mute">Mess = бардак. Фраза про тебя (встаёшь в 3 часа дня), поэтому её легко запомнить через свою жизнь. Is не пропускай.</span></div>
<p class="mute">Совет: не вспомнил карточку — скажи её вслух 3 раза сразу, до следующей. Оценка «не вспомнил» без вслух почти ничего не даёт.</p>

<h3>Слова среды: не угадал</h3>
<div class="fix"><span><b>too</b> = слишком; тоже (в конце)</span><span class="mute">Это и тема сегодняшнего модуля. Тест дня закрепит.</span></div>
<div class="fix"><span><b>spell</b> = по буквам · <b>pronounce</b> = произносить · <b>describe</b> = описывать · <b>call</b> = называть</span><span class="mute">Четыре слова про язык. Связка: How do you <b>spell</b> it? How do you <b>pronounce</b> it? What do you <b>call</b> it? Can you <b>describe</b> it?</span></div>
<div class="fix"><span><b>tired</b> = уставший · <b>way</b> = способ · <b>guess</b> = угадывать · <b>probably</b> = наверное · <b>so that</b> = чтобы</span><span class="mute">Tired — про тебя на этой неделе: <i>I'm tired, but I'm here.</i> Probably пишется с двумя b.</span></div>`,

theory: `
<h2>Too или very: смотри на вторую половину</h2>
<table class="ex">
<tr><td>Есть проблема: не могу, не подходит</td><td>The soup is [too] salty. I can't eat it.</td></tr>
<tr><td>Проблемы нет: просто «очень»</td><td>The soup is [very] salty, but I like it.</td></tr>
<tr><td>Too в конце предложения</td><td>I like soup [too]. = тоже</td></tr>
</table>
<h2>После to — голый глагол</h2>
<table class="ex">
<tr><td>want / need / try + to</td><td>I want [to cook] tonight.</td></tr>
<tr><td>It's hard for me + to</td><td>It's hard for me [to cook].</td></tr>
<tr><td>like: две формы</td><td>I like [cooking]. = I like [to cook].</td></tr>
</table>
<div class="trap">Смеси не бывает: <s>to cooking</s>, <s>likes to cooking</s>. Или to + голый глагол, или -ing без to.</div>`,

quiz: [
{q:"These shoes are ___ small. I can't wear them.", ru:'Эти туфли слишком маленькие, я не могу их носить.', err:'too-very', a:'too', w:{
  'too':'Дальше проблема (не могу носить) → too.',
  'very':'Very = очень. Но дальше «не могу» → too.',
  'to':'To — частица перед глаголом. Слишком = too.',
  'so much':'So much ставят перед существительным, не перед small.',
  'much':'Much small — так не говорят.',
  'two':'Two = два.'}},
{q:'The film is ___ long, but I love it.', ru:'Фильм очень длинный, но я его люблю.', err:'too-very', a:'very', w:{
  'very':'Проблемы нет (но я его люблю) → very.',
  'too':'Too = больше, чем можно. А тут «люблю» → very.',
  'to':'To — частица перед глаголом.',
  'much':'Much long — так не говорят.',
  'many':'Many — про количество штук.',
  'more':'More long — так не говорят, и смысл «длиннее».'}},
{q:'My sister wants ___ a new language.', ru:'Моя сестра хочет выучить новый язык.', err:'to-ing', a:'to learn', w:{
  'to learn':'Want + to + голый глагол.',
  'learn':'Без to: wants learn — два глагола сталкиваются.',
  'to learning':'После to глагол голый: to learn.',
  'learning':'Wants learning — после want нужно to + глагол.',
  'learns':'Два глагола с -s подряд не бывает.',
  'to learns':'После to -s не ставят.'}},
{q:'He likes ___ in the evening.', ru:'Он любит гулять вечером.', err:'to-ing', a:'walking', w:{
  'walking':'Likes + -ing. (Likes to walk тоже верно, но его нет в вариантах.)',
  'to walking':'Смесь to + -ing не бывает.',
  'walk':'Likes walk — два глагола подряд. Нужно -ing или to.',
  'walks':'Likes walks — два глагола с -s подряд.',
  'to walks':'После to -s не ставят.',
  'is walking':'Likes is walking — два глагола и лишний is.'}},
{q:'Какое предложение верное?', ru:'Ей трудно говорить по-английски.', err:'no-subject', a:"It's hard for her to speak English.", w:{
  "It's hard for her to speak English.":'It\'s hard for + her + to + голый глагол.',
  'For her is hard to speak English.':'Нет подлежащего. Впереди it: It\'s hard for her.',
  "It's hard for her speak English.":'Нет to перед speak.',
  "It's hard for her to speaking English.":'После to голый глагол: to speak.',
  'Is hard for her to speak English.':'Нет it в начале.',
  "It's hard for she to speak English.":'После for → her, не she.'}},
{q:'She sings very ___.', ru:'Она очень хорошо поёт.', err:'adj-adv', a:'well', w:{
  'well':'Как поёт? → well.',
  'good':'Good отвечает на «какой?»: a good singer. «Как?» → well.',
  'nice':'Nice — «какой?», как good.',
  'goodly':'Такого слова в этом смысле нет.',
  'beautiful':'Beautiful — «какой?». «Как?» → beautifully.',
  'best':'Very best — другой смысл, «самый лучший».'}},
{q:'My friend plays ___ piano.', ru:'Мой друг играет на пианино.', err:'article-the', a:'the', w:{
  'the':'Играть на инструменте = play the + инструмент.',
  'a':'Play a piano — так не говорят про умение играть.',
  '—':'Без артикля так говорят про спорт: play football. Инструмент → the.',
  'in the':'Русское «на» не переводится: play the piano.',
  'on the':'On the piano = на крышке пианино.',
  'at the':'At the piano = за пианино (сидит), не «играет на».'}},
{q:'Какое предложение верное?', ru:'Эта комната слишком тёмная для чтения.', err:'too-very', a:'This room is too dark for reading.', w:{
  'This room is too dark for reading.':'Слишком → too, перед прилагательным. For + -ing.',
  'This room too dark for reading.':'Нет is.',
  'This room is to dark for reading.':'To — частица перед глаголом. Слишком = too.',
  'This room is dark too for reading.':'Too после dark = «тоже». Слишком → перед dark.',
  'This room is too dark for read.':'После for → -ing: for reading.',
  'This room is too much dark for reading.':'Much лишнее: too dark.'}}
],

translate: [
{ru:'Эта куртка слишком большая для меня.', a:['This jacket is too big for me.', "This jacket's too big for me.", 'This jacket is too large for me.', "This jacket's too large for me."], note:'Слишком → too. Is не пропускай.'},
{ru:'Книга очень длинная, но интересная.', a:['The book is very long, but interesting.', 'The book is very long but interesting.', "The book is very long, but it's interesting.", 'The book is very long, but it is interesting.', 'This book is very long, but interesting.', "This book is very long, but it's interesting.", 'The book is very long, but it is very interesting.'], note:'Проблемы нет (интересная) → very.'},
{ru:'Я хочу посмотреть этот фильм.', a:['I want to watch this film.', 'I want to watch this movie.', 'I want to see this film.', 'I want to see this movie.', 'I want to watch that film.', 'I want to see that film.'], note:'Want + to + голый глагол.'},
{ru:'Моему другу трудно ждать.', a:["It's hard for my friend to wait.", 'It is hard for my friend to wait.', "It's difficult for my friend to wait.", 'It is difficult for my friend to wait.', 'Waiting is hard for my friend.', 'Waiting is difficult for my friend.'], note:'It\'s hard for + кто + to + глагол.'},
{ru:'Она любит читать по вечерам.', a:['She likes reading in the evening.', 'She likes reading in the evenings.', 'She likes to read in the evening.', 'She likes to read in the evenings.', 'She loves reading in the evening.', 'She loves reading in the evenings.', 'She loves to read in the evening.', 'She loves to read in the evenings.'], note:'She → likes с -s. Потом reading или to read, не to reading.'}
],

phrases: [
{ctx:'всё сразу кажется тяжёлым → it', en:"It's too much for me right now.", ru:'Сейчас это для меня слишком.', note:'too much = слишком много; it — про ситуацию целиком', tag:'чувства'},
{en:'I want to try.', ru:'Я хочу попробовать.', note:'want + to + голый глагол', tag:'действия'}
],

vocab: [
{en:'jacket', pos:'n', tag:'дом и город', ru:'куртка', src:'перевод дня', ex:'My jacket is too big for me.'},
{en:'wear', pos:'v', tag:'действия', ru:'носить (одежду)', src:'тест дня', ex:'I wear a hat in winter.'},
{en:'dark', pos:'adj', tag:'место', ru:'тёмный', src:'тест дня', ex:'The street is dark after six.'},
{en:'wait', pos:'v', tag:'действия', ru:'ждать', src:'перевод дня', ex:'Please wait for me.'},
{en:'salty', pos:'adj', tag:'дом и город', ru:'солёный', src:'теория дня', ex:'This soup is salty.'},
{en:'try', pos:'v', tag:'действия', ru:'пробовать, стараться', src:'фраза дня', ex:'I try to read every day.'}
],

letter: {
from: 'Mr. X',
text: `Hi!

This is a short letter. I know some weeks are hard. In winter I am often tired too. The days are too short, and the shop is very cold in the morning. Then I make tea, sit with Plato and read only one page. One page is enough.

Forget my long letter. It can wait. Today I have only three small questions:

What's your week like?
What are you reading now?
How do you rest after a long day?

Two or three sentences are enough.

Take care,
X`,
gloss: [['some weeks are hard','некоторые недели тяжёлые'],['I am often tired too','я тоже часто устаю'],['the days are too short','дни слишком короткие'],['make tea','завариваю чай'],['One page is enough','Одной страницы достаточно'],['Forget my long letter','Забудь моё длинное письмо'],['It can wait','Оно подождёт'],['How do you rest','Как ты отдыхаешь']]
},

write: {
task: 'Ответь Mr. X на три вопроса, по 1–2 предложения. Можно надиктовать через Win+H прямо в поле. Хотя бы одно предложение с too или very.',
words: ['My week is… (hard / busy / quiet)', "I'm reading… It's very…", 'After a long day I…', "It's too much for me…", 'I want to…']
},

think: `
<div class="rule"><b>Правило дня:</b> too или very — читай вторую половину. «Не могу» → too. «Но мне нравится» → very.</div>
<p class="mute">Mr. X читает одну страницу в холодное утро. Этого достаточно, чтобы день был не пустой.</p>`
};
