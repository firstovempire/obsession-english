/* 19 декабря 2026, суббота. Короткий день на 40 минут: ученик в письме написал, что выгорел, но учится дальше.
   Отчёт 18.12: 30/40 мин; ошибка дня 0/1 (so heavy — это верно, сайт ждал very); повтор 1/2 (the phone ∧ in the bag);
   перевод 4/5 (likes read); тест 5/8 (likes walks, sings good, plays in the piano). too / very чисто везде.
   Письмо: So that I burned out, bit, Sorry about my ignored, вопрос про первую книгу, которую X выбрал сам.
   Тема: like / enjoy + -ing, good или well, play the + инструмент, is в каждой половине предложения. */
export default {
type: 'regular',
id: '2026-12-19', date: '2026-12-19',
related: ['to-be/which', 'present-simple/s', 'present-simple/mix'],
title: 'Likes + -ing, good или well',
focus: 'likes reading · good = какой, well = как · play the piano · is в каждой половине',

fix: {ru:'Она любит читать по вечерам.', bad:'She likes read in the evening.', a:['She likes reading in the evening.', 'She likes reading in the evenings.', 'She likes to read in the evening.', 'She likes to read in the evenings.', 'She loves reading in the evening.', 'She loves reading in the evenings.', 'She loves to read in the evening.', 'She loves to read in the evenings.'], note:'Likes — главный глагол. Второй глагол после него: -ing (reading) или to + голый (to read).', from:'перевода, 18 декабря'},

plan: {theme:'Короткий день: 40 минут', note:'Четыре блока, как вчера. Повторение фраз с сегодняшнего дня собирается по-новому: в норме новые, старые и трудные вперемешку.', blocks:[
  {min:10, t:'Повторение фраз', d:'Норма карточек. Не вспомнил — скажи вслух 3 раза.', g:'srs', href:'#/review'},
  {min:5, t:'Слова', d:'Только норма тренажёра.', href:'#/vocab'},
  {min:15, t:'Модуль дня: likes + -ing, good / well', d:'Шпаргалка → тест из 10 вопросов → 6 переводов.', g:'grammar', href:'#/day/next'},
  {min:10, t:'Mr. X: ответ', d:'Три вопроса, по 1–2 предложения. Два предложения с like + -ing.', g:'writing', href:'#/day/let'},
]},

review: `
<div class="rule daynote"><p><b>Коротко о дне 18 декабря.</b> 30 минут из 40. Перевод 4 из 5 с первой попытки — лучший результат за две недели (было 1 из 4 и 2 из 8). Too и very верно в обоих переводах и в письме. Тест дня 5 из 8: все три промаха — не too, а likes, good и piano. Повторение 18 фраз, вспомнил 44%.</p>
<p><b>Письмо тебе.</b> Ты написал Mr. X, что выгорел, но продолжаешь учиться. Цифры это подтверждают: третий день подряд, и перевод стал лучше, а не хуже. Значит, короткие дни работают, и мы их оставляем. Тема too / very, которая ломалась неделю, вчера прошла чисто везде. Слабое место одно и упрямое: likes + голый глагол. Likes read, likes walks — это третий модуль подряд. При этом в письме ты сам написал верно: I keep learning. Like работает точно так же, как keep. Задача на сегодня: тест не ниже 8 из 10 и в ответе Mr. X два предложения с like + -ing.</p></div>

<h2>Разбор пятницы</h2>
<div class="fix"><span><span class="was">These boxes are <s>so</s> heavy</span> → <span class="now">These boxes are <b>very</b> heavy, but I can carry them.</span></span><span class="mute">Твой вариант <b>so heavy</b> тоже верный! So = «такие тяжёлые», с чувством. Сайт ждал very, поэтому засчитал промах. Главное верно: ты не написал too, потому что проблемы нет (могу нести). Ошибка 13 декабря закрыта.</span></div>
<div class="fix"><span><span class="was">The keys are on the table but the phone <i class="miss">∧</i> in the bag</span> → <span class="now">The keys are on the table, but the phone <b>is</b> in the bag.</span></span><span class="mute">Две половины — два подлежащих: keys и phone. У каждого своё am / is / are: the keys <b>are</b>, the phone <b>is</b>. По-русски «телефон в сумке» без глагола, по-английски так нельзя. Исправил сам.</span></div>
<div class="fix"><span><span class="was">She likes <i class="miss">∧</i>read in the evening</span> → <span class="now">She likes <b>reading</b> in the evening.</span></span><span class="mute">Главный глагол — likes, он уже с -s. Второй глагол после него сам стоять не может: или <b>-ing</b> (reading), или <b>to</b> + голый (to read). Likes read — два глагола столкнулись. Исправил сам.</span></div>
<div class="fix"><span>He likes ___ in the evening. <span class="was"><s>walks</s></span> → <span class="now"><b>walking</b></span></span><span class="mute">То же правило. -s уже стоит на likes, второй раз его не ставят. Likes walks — два глагола с -s подряд.</span></div>
<div class="fix"><span>She sings very ___. <span class="was"><s>good</s></span> → <span class="now"><b>well</b></span></span><span class="mute">Задай вопрос к слову. «Какая?» → good: a good singer. «Как поёт?» → well: she sings well. После глагола-действия (sings, plays, speaks) почти всегда well.</span></div>
<div class="fix"><span>My friend plays ___ piano. <span class="was"><s>in the</s></span> → <span class="now"><b>the</b></span></span><span class="mute">Русское «на» не переводится. Играть на инструменте = play the + инструмент: play the piano, play the guitar. Спорт — без артикля и без предлога: play football.</span></div>

<h3>Письмо Mr. X</h3>
<div class="fix"><span><span class="was"><s>So that</s> I burned out, <s>bit</s> I keep learning</span> → <span class="now"><b>I'm</b> burned out, <b>but</b> I keep learning.</span></span><span class="mute">So that = «чтобы» (слово среды), здесь оно не подходит. Нужно «поэтому» = so, но проще без связки. Burned — прошедшее время, учить не нужно. I'm burned out = «я выгорел», это состояние, как I'm tired. Bit → but — опечатка. ✓ <b>I keep learning</b> — keep + -ing, верно!</span></div>
<div class="fix"><span><span class="was">Sorry <s>about my ignored</s></span> → <span class="now">Sorry <b>for the late reply</b>.</span></span><span class="mute">Ignored — прошедшее время глагола, а не «моё игнорирование». Готовая фраза для писем: Sorry for the late reply = «извини, что долго не отвечал». Она в фразах дня.</span></div>
<div class="fix"><span><span class="was">I'll ask you again what was the first book you <s>red</s> <s>in осознанном возрасте</s> which you <s>pick to yourself</s>?</span> → <span class="now">Let me ask again: what was the first book you <b>chose</b> yourself <b>as an adult</b>?</span></span><span class="mute">«В осознанном возрасте» = <b>as an adult</b> (взрослым). «Выбрал сам» = chose yourself. Was, chose — прошедшее время, это образец, учить не нужно. Red = красный, «читал» пишется read (звучит «ред»). Вопрос хороший: Mr. X ответил в письме.</span></div>
<div class="fix"><span>✓ <b>These weeks are very hard.</b> ✓ <b>I am reading The King Fish now.</b></span><span class="mute">Very верно. Am + -ing для «сейчас, в эти дни» — верно. «Царь-рыбу» можно назвать The King Fish, тебя поймут.</span></div>

<h3>Повторение: не вспомнил</h3>
<div class="fix"><span><b>Studying</b> every day isn't easy. · What's it <b>about</b>? · I don't <b>agree</b>. · I'm up to my <b>ears</b> in work.</span><span class="mute">Studying — действие как подлежащее, поэтому -ing. What's it about? = «О чём это?» про книгу или фильм — спроси так Mr. X про его книгу. Up to my ears = «по уши».</span></div>
<p class="mute">Самая трудная фраза за всё время: <b>What's that called in English?</b> — 10 промахов. Разбей её на две части: What's that = «что это», called = «называется». С сегодняшнего дня в норме повторения 3 трудные фразы, 4 новые и 5 старых, а завал в 45 фраз разложен на неделю.</p>
<p class="mute">Слова, которые не угадал: One step at a time · have a lot in common · It's too much for me right now · wear · jacket · tiny · I'm low on energy today. Они в «Гонять не угаданные».</p>`,

theory: `
<h2>После like — второй глагол с -ing</h2>
<table class="ex">
<tr><td>like / love / enjoy / keep + -ing</td><td>Tom likes [drawing]. I keep [trying].</td></tr>
<tr><td>like / love + to: тоже можно</td><td>Tom likes [to draw].</td></tr>
<tr><td>enjoy и keep: только -ing</td><td>We enjoy [dancing]. <s>enjoy to dance</s></td></tr>
</table>
<div class="trap">-s ставят один раз, на первом глаголе: Tom lik<b>es</b> draw<b>ing</b>. <s>likes draws</s>, <s>likes draw</s>.</div>
<h2>Good или well: задай вопрос</h2>
<table class="ex">
<tr><td>Какой? → good</td><td>Tom is a [good] cook.</td></tr>
<tr><td>Как делает? → well</td><td>Tom cooks [well].</td></tr>
<tr><td>Bad / badly — так же</td><td>a [bad] cook · he cooks [badly]</td></tr>
</table>
<h2>Play: инструмент или спорт</h2>
<table class="ex">
<tr><td>Инструмент → the</td><td>play [the] drums</td></tr>
<tr><td>Спорт, игра → ничего</td><td>play [tennis], play [chess]</td></tr>
</table>
<h2>Две половины — два is</h2>
<table class="ex">
<tr><td>У каждого подлежащего свой глагол</td><td>Tom [is] in the kitchen, and Anna [is] in the car.</td></tr>
</table>`,

quiz: [
{q:'My dad enjoys ___ in the garden.', ru:'Мой папа любит работать в саду.', err:'verb-verb', a:'working', w:{
  'working':'Enjoy + -ing. После enjoy только так.',
  'work':'Enjoys work — два глагола столкнулись.',
  'works':'-s уже стоит на enjoys, второй раз не ставят.',
  'to work':'После enjoy to не ставят: только -ing.',
  'to working':'Смеси to + -ing не бывает.',
  'is working':'Enjoys is working — лишний is.'}},
{q:'Какое предложение верное?', ru:'Мой брат любит готовить по выходным.', err:'verb-verb', a:'My brother likes cooking on weekends.', w:{
  'My brother likes cooking on weekends.':'Likes с -s (брат = he), потом -ing.',
  'My brother likes cook on weekends.':'Второй глагол голый — нужно cooking или to cook.',
  'My brother like cooking on weekends.':'Брат = he → likes с -s.',
  'My brother likes to cooking on weekends.':'Смеси to + -ing не бывает.',
  'My brother likes cooks on weekends.':'-s два раза подряд — так нельзя.',
  'My brother is likes cooking on weekends.':'Is лишний: likes уже главный глагол.'}},
{q:'You speak English ___!', ru:'Ты хорошо говоришь по-английски!', err:'adj-adv', a:'well', w:{
  'well':'Как говоришь? → well.',
  'good':'Good отвечает на «какой?»: good English. «Как говоришь?» → well.',
  'nice':'Nice — «какой?», после speak не ставят.',
  'beautiful':'Beautiful — «какой?». «Как?» → beautifully.',
  'perfect':'Perfect — «какой?». «Как?» → perfectly.',
  'better':'Better = «лучше» (сравнение). Здесь просто «хорошо».'}},
{q:'Какое предложение верное?', ru:'Он хороший водитель.', err:'adj-adv', a:'He is a good driver.', w:{
  'He is a good driver.':'Какой водитель? → good. A — перед профессией.',
  'He is a well driver.':'Well отвечает на «как?». Какой водитель → good.',
  'He is good driver.':'Пропало a: a good driver.',
  'He good driver.':'Нет is.',
  'He is a driver good.':'Good стоит перед словом: a good driver.',
  'He drives good.':'Как водит? → well: he drives well.'}},
{q:'Does your sister play ___ violin?', ru:'Твоя сестра играет на скрипке?', err:'article-the', a:'the', w:{
  'the':'Инструмент → play the.',
  'a':'Play a violin — так не говорят про умение играть.',
  '—':'Без артикля — про спорт: play tennis. Инструмент → the.',
  'on':'Русское «на» не переводится.',
  'on a':'И «на», и a — оба лишние.',
  'by the':'By the violin = «возле скрипки».'}},
{q:'Какое предложение без ошибки?', ru:'Мы играем в футбол по субботам, а Анна играет на гитаре.', err:'article-the', a:'We play football on Saturdays, and Anna plays the guitar.', w:{
  'We play football on Saturdays, and Anna plays the guitar.':'Спорт без артикля, инструмент с the, Anna → plays.',
  'We play the football on Saturdays, and Anna plays the guitar.':'Спорт без the: play football.',
  'We play football on Saturdays, and Anna plays on the guitar.':'Русское «на» не переводится: plays the guitar.',
  'We play in football on Saturdays, and Anna plays the guitar.':'Русское «в» не переводится: play football.',
  'We play football in Saturdays, and Anna plays the guitar.':'Дни недели → on: on Saturdays.',
  'We play football on Saturdays, and Anna play the guitar.':'Anna = she → plays с -s.'}},
{q:'The cat is on the sofa, and the dog ___ in the garden.', ru:'Кошка на диване, а собака в саду.', err:'be-missing', a:'is', w:{
  'is':'У второго подлежащего (dog) свой is.',
  '—':'По-русски без глагола, по-английски нужен is.',
  'are':'Dog одна → is.',
  'does':'Does — для вопроса с обычным глаголом. Место → is.',
  'it is':'It лишнее: подлежащее уже есть — the dog.',
  'be':'Be — неизменная форма. С dog → is.'}},
{q:'Какое предложение верное?', ru:'Мама дома, а папа на работе.', err:'be-missing', a:'My mom is at home, and my dad is at work.', w:{
  'My mom is at home, and my dad is at work.':'Два подлежащих, у каждого свой is. At home, at work.',
  'My mom is at home, and my dad at work.':'У dad пропал is.',
  'My mom at home, and my dad is at work.':'У mom пропал is.',
  'My mom is at home, and my dad is on work.':'На работе = at work.',
  'My mom is in home, and my dad is at work.':'Дома = at home.',
  'My mom is at home, and my dad are at work.':'Dad один → is.'}},
{q:"This bag is ___ heavy. I can't lift it.", ru:'Эта сумка слишком тяжёлая, я не могу её поднять.', err:'too-very', a:'too', w:{
  'too':'Дальше проблема (не могу поднять) → too.',
  'very':'Very — «очень», без проблемы. Здесь «не могу» → too.',
  'to':'To — частица перед глаголом.',
  'too much':'Too much ставят перед существительным: too much work. Перед heavy → too.',
  'lots':'Lots heavy — так не говорят.',
  'a lot':'A lot heavy — так не говорят.'}},
{q:'Какое предложение верное?', ru:'Мне нравится плавать, но я плаваю плохо.', err:'adj-adv', a:'I like swimming, but I swim badly.', w:{
  'I like swimming, but I swim badly.':'Like + -ing. Как плаваю? → badly.',
  'I like swimming, but I swim bad.':'Bad — «какой?». «Как плаваю?» → badly.',
  'I like swim, but I swim badly.':'После like второй глагол голым не бывает.',
  'I like to swimming, but I swim badly.':'Смеси to + -ing не бывает.',
  "I like swimming, but I'm swim badly.":"I'm лишнее: swim уже глагол.",
  'I like swimming, but I badly swim.':'Badly ставят после глагола: swim badly.'}}
],

translate: [
{ru:'Мой друг любит играть на гитаре.', a:['My friend likes playing the guitar.', 'My friend likes to play the guitar.', 'My friend loves playing the guitar.', 'My friend loves to play the guitar.'], note:'Friend = he → likes. Потом -ing или to. Инструмент → the.'},
{ru:'Ты хорошо поёшь!', a:['You sing well!', 'You sing very well!', "You're a good singer!", 'You are a good singer!', 'You sing really well!'], note:'Как поёшь? → well.'},
{ru:'Книга на столе, а ручка в сумке.', a:['The book is on the table, and the pen is in the bag.', 'The book is on the table, but the pen is in the bag.', 'The book is on the table and the pen is in the bag.', 'The book is on the table, the pen is in the bag.'], note:'Два подлежащих — два is.'},
{ru:'Он любит читать перед сном.', a:['He likes reading before bed.', 'He likes to read before bed.', 'He loves reading before bed.', 'He loves to read before bed.', 'He likes reading before sleep.', 'He likes to read before sleep.', 'He likes reading before going to bed.', 'He likes to read before going to bed.'], note:'Before bed = перед сном. Likes + reading или to read.'},
{ru:'Эта куртка очень тёплая, и она мне нравится.', a:['This jacket is very warm, and I like it.', 'This jacket is very warm and I like it.', 'This jacket is very warm. I like it.', "This jacket's very warm, and I like it."], note:'Проблемы нет → very. Куртка уже названа → it.'},
{ru:'Мне трудно рано вставать.', a:["It's hard for me to get up early.", 'It is hard for me to get up early.', "It's difficult for me to get up early.", 'It is difficult for me to get up early.', 'Getting up early is hard for me.', 'Getting up early is difficult for me.'], note:"It's hard for me + to + голый глагол. Get up = вставать."}
],

phrases: [
{en:'Sorry for the late reply.', ru:'Извини, что долго не отвечал.', note:'готовая фраза для писем; sorry for + что', tag:'люди'},
{en:"I'm burned out.", ru:'Я выгорел.', note:"burned out = выгоревший, состояние, как I'm tired", tag:'чувства'}
],

vocab: [
{en:'adult', pos:'n', tag:'люди', ru:'взрослый', src:'письмо дня', ex:'As an adult, I read more.'},
{en:'choose', pos:'v', tag:'действия', ru:'выбирать', src:'письмо дня', ex:'I choose my books myself.'},
{en:'piano', pos:'n', tag:'дом и город', ru:'пианино', src:'тест 18 декабря', ex:'Her son plays the piano every day.'},
{en:'sing', pos:'v', tag:'действия', ru:'петь', src:'тест 18 декабря', ex:'I sing in the shower.'},
{en:'badly', pos:'adv', tag:'действия', ru:'плохо (как делает)', src:'тест дня', ex:'I sleep badly in winter.'},
{en:'reply', pos:'n', tag:'люди', ru:'ответ (на письмо)', src:'фраза дня', ex:'Thanks for your reply.'}
],

letter: {
from: 'Mr. X',
text: `Hi, my young bro!

"Big old bro" — I like it. My cat Plato is not impressed.

Don't be sorry. Burned out is not the end. A tired man who keeps going is very strong. Short days are fine. One page is enough, remember?

Your question is good. My first book was a gift, Treasure Island. But the first book I chose myself as an adult? I was eighteen. I found an old copy of The Old Man and the Sea in a small shop, for one dollar. It's a short book about an old fisherman and a very big fish. Maybe that's why I like your King Fish already. I don't know this book. What is it about?

Now my questions:

What is The King Fish about?
What do you like doing on a quiet evening?
Do you play an instrument? (I play the guitar badly. Plato leaves the room.)

Take care,
X`,
gloss: [['my young bro','мой младший брат (шутка)'],['is not impressed','не впечатлён'],['Burned out is not the end','Выгореть — это не конец'],['who keeps going','который продолжает идти'],['a gift','подарок'],['I chose myself as an adult','я выбрал сам, уже взрослым'],['an old copy','старый экземпляр'],['fisherman','рыбак'],['already','уже'],['I play the guitar badly','я плохо играю на гитаре'],['leaves the room','выходит из комнаты']]
},

write: {
task: 'Ответь Mr. X на три вопроса, по 1–2 предложения. Можно надиктовать через Win+H. Два предложения с like + -ing или enjoy + -ing.',
words: ['The King Fish is about…', 'On a quiet evening I like…ing', 'I enjoy …ing', "I don't play an instrument, but…", 'Sorry for the late reply.']
},

think: `
<div class="rule"><b>Правило дня:</b> -s ставят один раз. He lik<b>es</b> read<b>ing</b>. Второй глагол — с -ing, как в твоём I keep learning.</div>
<p class="mute">Mr. X нашёл свою первую книгу сам, за один доллар. Иногда главное начинается с маленькой случайности.</p>`
};
