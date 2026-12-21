/* 21 декабря 2026, понедельник (день слушания). Отчёта нет: последний — 18.12 (30/40 мин, перевод 4/5, тест 5/8).
   Модуль 19.12 и воскресный обзор 20.12 не пройдены. Ученик: «давно не занимался», готов ~60 минут, сверх — чтение и Infinity Train.
   Решение: полноценный урок на час, долги не догоняем. Главное из 19.12 (likes + -ing, good / well, play the) повторено здесь.
   Новое: me / him / her / it / us / them после глагола и предлога + перевёрнутое «мне нравится» = I like.
   Письмо Mr. X 19.12 без ответа: в новом письме X повторяет два старых вопроса и задаёт один новый. */
export default {
type: 'regular',
id: '2026-12-21', date: '2026-12-21',
related: ['present-simple/s', 'to-be/which', 'articles-1/fixed'],
title: 'Мне нравится он = I like him',
focus: 'me / him / her / it / us / them · «мне нравится» переворачивается: I like · likes + -ing · good / well',

fix: {ru:'Она хорошо поёт.', bad:'She sings good.', a:['She sings well.', 'She sings very well.', 'She sings really well.', "She's a good singer.", 'She is a good singer.'], note:'Как поёт? → well. Good отвечает на «какая?»: a good singer.', from:'теста, 18 декабря'},

plan: {theme:'Возвращение: полный урок на час с небольшим', note:'Субботу и воскресенье не догоняем. Модуль 19 декабря не открывай: его главное повторено сегодня. Порядок важен: модуль раньше письма. Остались силы — задания «Сверх плана» внизу.', blocks:[
  {min:10, t:'Повторение фраз', d:'Норма карточек. После паузы трудных будет больше: не вспомнил — скажи вслух 3 раза.', g:'srs', href:'#/review'},
  {min:5, t:'Слова', d:'Только норма тренажёра.', href:'#/vocab'},
  {min:25, t:'Модуль дня: me / him / them', d:'Разбор → теория (две таблицы) → тест дня → разминка → 8 переводов.', g:'grammar', href:'#/day/next'},
  {min:15, t:'Mr. X: письмо + говорение', d:'Прочитать письмо вслух, ответить полноценным письмом, проверить по чек-листу. Потом 1 минута голосом через Win+H.', g:'writing', href:'#/day/let'},
  {min:10, t:'Shadowing', d:'Infinity Train, 30 секунд. Задание и поле ниже.', g:'shadowing'},
]},

tasks: [
{block:'Shadowing', min:10, d:`Infinity Train, <b>серия, на которой остановился</b>. Возьми <b>первые 30 секунд с диалогом</b>.<br>
1) Послушай 2 раза <b>без субтитров</b>.<br>
2) Запиши в поле всё, что услышал. Пропуск — ставь «…».<br>
3) Включи английские субтитры, сверь. Подчеркни для себя слова, которые знал, но не узнал на слух.<br>
4) 6–8 раз говори <b>одновременно</b> с героем, копируя темп и интонацию. Последний раз — без субтитров.`, field:'Серия и минута:\n\nЧто услышал:\n\nНе узнал на слух (знал слово, но не услышал):', rows:8},
{block:'Сверх плана: чтение', min:15, d:`Только если остались силы. <b>The Phantom of the Opera</b>, следующая глава. Экстенсив: не останавливаться, ничего не выписывать.<br>
В конце 2–3 предложения по-английски: кто что делает и как к кому относится. Одно с him / her / them.<br>
Пример формы: <i>Raoul loves Christine. The Phantom watches her.</i>`, field:'Глава:\n\n2–3 предложения:', rows:5},
{block:'Сверх плана: Infinity Train', min:22, d:`Только после чтения или вместо него. Следующая серия целиком, <b>с английскими субтитрами, без пауз</b>.<br>
Охота: выпиши <b>3 места</b>, где герой говорит me, him, her, us или them. Рядом — по-русски.<br>
Пример: <i>Help me! — Помоги мне!</i>`, field:'Серия:\n\n1.\n2.\n3.\n\nСколько понял примерно, %:', rows:7}
],

warmup: [
{ru:'Папа в гараже, а мама на кухне.', a:['My dad is in the garage, and my mom is in the kitchen.', 'My dad is in the garage and my mom is in the kitchen.', 'My dad is in the garage, but my mom is in the kitchen.', 'My dad is in the garage, and my mum is in the kitchen.', 'My dad is in the garage and my mum is in the kitchen.', 'Dad is in the garage, and Mom is in the kitchen.', 'Dad is in the garage and mom is in the kitchen.', "My dad's in the garage, and my mom's in the kitchen."], topic:'to-be/which', note:'Два подлежащих — два is. In the garage, in the kitchen: в комнате → in.'},
{ru:'Этот чай слишком горячий. Я не могу его пить.', a:["This tea is too hot. I can't drink it.", 'This tea is too hot. I cannot drink it.', "This tea is too hot, I can't drink it.", "This tea's too hot. I can't drink it.", "This tea is too hot and I can't drink it."], topic:'to-be/which', note:'Дальше проблема (не могу пить) → too. «Его» про чай = it: вещь.'},
{ru:'Моя сестра не работает по понедельникам.', a:["My sister doesn't work on Mondays.", 'My sister does not work on Mondays.'], topic:'present-simple/negative', note:"Sister = she → doesn't. После doesn't глагол без -s. Дни недели → on."}
],

review: `
<div class="rule daynote"><p><b>Коротко о паузе.</b> Последний отчёт — 18 декабря: 30 минут из 40, перевод 4 из 5 с первой попытки, тест 5 из 8. Суббота и воскресенье пропущены. Промахи 18-го: likes walks, sings good, plays in the piano.</p>
<p><b>Письмо тебе.</b> Два дня без английского — не провал, если третий не пропущен. Сегодня ты сам пришёл и попросил полный урок. Это важнее любой цифры. Долги не догоняем: ни субботний модуль, ни воскресный обзор. Всё главное из них — в этом уроке. Тема новая, но короткая и очень частая: me, him, her, them. Ты их слышишь в каждой серии Infinity Train. И одна русская ловушка: «мне нравится» по-английски переворачивается. Задача на сегодня: тест не ниже 11 из 14 и перевод «Он мне нравится» с первой попытки.</p></div>

<h2>Главное из пропущенной субботы</h2>
<p class="mute">Три промаха теста 18 декабря. Правило к каждому — в теории ниже.</p>
<div class="fix"><span>He likes <span class="was"><s>walks</s></span> → <span class="now">He likes <b>walking</b>.</span></span><span class="mute">Главный глагол — likes, на нём уже стоит -s. Второй глагол после like сам стоять не может: <b>-ing</b> (walking) или <b>to</b> + голый (to walk). -s второй раз не ставят. Это та же ошибка, что likes read 18-го: третий модуль подряд.</span></div>
<div class="fix"><span>She sings very <span class="was"><s>good</s></span> → <span class="now">She sings very <b>well</b>.</span></span><span class="mute">Задай вопрос. «Какая?» → good: a good singer. «Как поёт?» → well. После глагола-действия (sings, speaks, plays) почти всегда well.</span></div>
<div class="fix"><span>My friend plays <span class="was"><s>in</s> the</span> piano → <span class="now">My friend plays the piano.</span></span><span class="mute">Русское «на» не переводится. Инструмент = play <b>the</b> + инструмент. Спорт — без the и без предлога: play football.</span></div>

<h2>Почему сегодня me / him / them</h2>
<p>В переводах и письмах тебе всё время нужно «его», «ей», «мне»: <i>я его знаю, позвони мне, мне нравится эта книга</i>. По-русски это одно слово с разными окончаниями. По-английски — отдельная короткая таблица, она ниже. А «нравится» вообще переворачивается: тот, кому нравится, становится подлежащим. <i>Мне нравится Том</i> = <b>I</b> like Tom. Это главная ловушка дня.</p>
<p class="mute">Письмо Mr. X от 19 декабря осталось без ответа. Не страшно: два его вопроса он повторил в сегодняшнем письме.</p>`,

theory: `
<h2>Кто делает → I, кого / кому → me</h2>
<p>До глагола стоит тот, <b>кто</b> делает. После глагола и после предлога (with, for, about, to) — тот, <b>кого</b> или <b>кому</b>. Для них другая форма.</p>
<table class="ex">
<tr><td>I → me</td><td>Anna sees [me]. · Sit with [me].</td></tr>
<tr><td>he → him</td><td>We know [him].</td></tr>
<tr><td>she → her</td><td>Tom waits for [her].</td></tr>
<tr><td>it → it (не меняется)</td><td>The lamp is old. I fix [it].</td></tr>
<tr><td>we → us</td><td>Tom visits [us] on Fridays.</td></tr>
<tr><td>they → them</td><td>The cats are hungry. Anna feeds [them].</td></tr>
<tr><td>you → you (не меняется)</td><td>Anna thanks [you].</td></tr>
</table>
<div class="trap">После глагола he, she, they, we не ставят: <s>I see he</s> → I see <b>him</b>. <s>Call I</s> → Call <b>me</b>.</div>
<div class="trap">Вещь → <b>it</b>, даже если по-русски «он» или «она»: <i>лампа — она</i>, но <i>I fix it</i>. Him и her — только люди (и животные, которых любят по имени).</div>

<h2>«Мне нравится» переворачивается</h2>
<p>По-русски подлежащее — то, что нравится. По-английски — тот, кому нравится. Он встаёт первым, а «мне», «ему», «ей» превращается в I, he, she.</p>
<table class="ex">
<tr><td>Мне нравится музыка.</td><td>[I] like music.</td></tr>
<tr><td>Ей нравится Том.</td><td>[She] likes [Tom].</td></tr>
<tr><td>Ему нравится она.</td><td>[He] likes [her].</td></tr>
</table>
<p class="mute">Алгоритм: найди, <b>кому</b> нравится, — это подлежащее, оно первое. Потом like / likes. Потом <b>что</b> или <b>кто</b> нравится — в форме me / him / her / it / them.</p>
<div class="trap">He likes me = я нравлюсь ему (а не он мне). Перепутаешь порядок — смысл станет обратным.</div>

<h2>Коротко: like, good / well, play the</h2>
<table class="ex">
<tr><td>like / love / enjoy + -ing</td><td>Tom enjoys [running]. -s один раз, на первом глаголе.</td></tr>
<tr><td>«Какой?» → good, «как?» → well</td><td>a [good] dancer · she dances [well]</td></tr>
<tr><td>Инструмент → the, спорт → ничего</td><td>play [the] drums · play [chess]</td></tr>
</table>`,

quiz: [
{q:'My grandma calls ___ every Sunday.', ru:'Бабушка звонит мне каждое воскресенье.', err:'pronoun-obj', a:'me', w:{
  'me':'После глагола (calls) → me.',
  'I':'I ставят до глагола: I call. После calls → me.',
  'my':'My = «мой», после него нужно слово: my phone.',
  'mine':'Mine = «мой» без слова после: It\'s mine. Здесь «мне» → me.',
  'to me':'Call без to: call me. «Звонить кому» = call + человек.',
  'myself':'Myself = «сам себе». Бабушка звонит не себе.'}},
{q:'Какое предложение верное?', ru:'Он мне нравится.', err:'pronoun-obj', a:'I like him.', w:{
  'I like him.':'Кому нравится? Мне → I первым. Кто нравится? Он → him после глагола.',
  'He likes me.':'Наоборот: «я нравлюсь ему». Переверни: кому нравится → подлежащее.',
  'I like he.':'После like → him, а не he.',
  'Me like him.':'Me не бывает подлежащим. Первым → I.',
  'He is like me.':'Is like = «похож». «Он похож на меня».',
  'Me likes him.':'Me не подлежащее, и с I не бывает -s.'}},
{q:"Where are my keys? I can't find ___.", ru:'Где мои ключи? Не могу их найти.', err:'pronoun-obj', a:'them', w:{
  'them':'Ключи — много вещей → them.',
  'it':'It — одна вещь. Keys — много → them.',
  'they':'They ставят до глагола: they are. После find → them.',
  'their':'Their = «их» (чьи): their keys. После find нужно them.',
  'theirs':'Theirs = «их» без слова после: It\'s theirs.',
  'him':'Him — про человека. Ключи → them.'}},
{q:'Anna is my neighbour. I often help ___.', ru:'Анна — моя соседка. Я часто ей помогаю.', err:'pronoun-obj', a:'her', w:{
  'her':'Анна → she. После help → her.',
  'she':'She ставят до глагола: she helps. После help → her.',
  'hers':'Hers = «её» без слова после: The bag is hers.',
  'him':'Him — про мужчину. Анна → her.',
  'it':'It — вещь. Анна — человек → her.',
  'to her':'Help без to: help her. Русское «помогаю ей» не переводится предлогом.'}},
{q:'Do you like this film? — Yes, I love ___!', ru:'Тебе нравится этот фильм? — Да, очень!', err:'it-thing', a:'it', w:{
  'it':'Фильм уже назван, это вещь → it.',
  'him':'Him — человек. Фильм → it.',
  'its':'Its = «его» (чей): its ending. После love → it.',
  'them':'Them — много. Фильм один → it.',
  '—':'Love без слова после не стоит: love it.',
  'her':'Her — женщина. Фильм → it.'}},
{q:'My son enjoys ___ with his friends.', ru:'Мой сын любит играть с друзьями.', err:'verb-verb', a:'playing', w:{
  'playing':'Enjoy + -ing.',
  'play':'Enjoys play — два глагола столкнулись.',
  'plays':'-s уже стоит на enjoys, второй раз не ставят.',
  'to play':'После enjoy to не ставят. После like можно, после enjoy — нет.',
  'to playing':'To + -ing не бывает.',
  'is playing':'Enjoys is playing — лишний is.'}},
{q:'Какое предложение без ошибки?', ru:'Мой друг любит рисовать, и он рисует хорошо.', err:'verb-verb', a:'My friend likes drawing, and he draws well.', w:{
  'My friend likes drawing, and he draws well.':'Likes + -ing. Как рисует? → well. He draws с -s.',
  'My friend likes draw, and he draws well.':'После likes второй глагол голым не бывает: drawing.',
  'My friend likes drawing, and he draws good.':'Как рисует? → well. Good — «какой?».',
  'My friend likes drawing, and he draw well.':'He → draws с -s.',
  'My friend likes drawing, and him draws well.':'До глагола → he. Him — после глагола.',
  'My friend like drawing, and he draws well.':'Friend = he → likes с -s.'}},
{q:"Our flat is ___ small, but it's cozy, and we love it.", ru:'Наша квартира очень маленькая, но уютная, и мы её любим.', err:'too-very', a:'very', w:{
  'very':'Проблемы нет (уютная, любим) → very.',
  'too':'Too = «слишком», дальше проблема. Здесь всё хорошо → very.',
  'to':'To — частица перед глаголом.',
  'much':'Much small — так не говорят. Перед прилагательным → very.',
  'too much':'Too much — перед существительным: too much work.',
  'many':'Many — «много» для предметов: many books.'}},
{q:'Can you help ___? We are lost.', ru:'Можете нам помочь? Мы заблудились.', err:'pronoun-obj', a:'us', w:{
  'us':'Мы → we, после help → us.',
  'we':'We ставят до глагола: we are. После help → us.',
  'our':'Our = «наш»: our car. После help → us.',
  'ours':'Ours = «наш» без слова после: It\'s ours.',
  'them':'Them — «им», другим людям. Заблудились мы → us.',
  'me':'Me — один человек. «Мы заблудились» → us.'}},
{q:"Mr. X plays ___ guitar, but Plato doesn't like it.", ru:'Mr. X играет на гитаре, но Платону это не нравится.', err:'article-the', a:'the', w:{
  'the':'Инструмент → play the.',
  'a':'Play a guitar — так не говорят про игру на инструменте.',
  '—':'Без артикля — спорт: play chess. Инструмент → the.',
  'on the':'Русское «на» не переводится.',
  'in the':'Русское «в» тоже не переводится.',
  'at':'At the guitar = «возле гитары».'}},
{q:'The kids are in the garden, and their dad ___ in the kitchen.', ru:'Дети в саду, а их папа на кухне.', err:'be-missing', a:'is', w:{
  'is':'У второго подлежащего (dad) свой глагол. Папа один → is.',
  'are':'Are — для kids. Dad один → is.',
  'be':'Be — неизменная форма. С dad → is.',
  'has':'Has = «имеет». Место → is.',
  'he is':'He лишнее: подлежащее уже есть — their dad.',
  'was':'Was — прошедшее. Сейчас → is.'}},
{q:'Какое предложение верное?', ru:'Это Том. Ты его знаешь?', err:'pronoun-obj', a:'This is Tom. Do you know him?', w:{
  'This is Tom. Do you know him?':'Вопрос с do. После know → him.',
  'This is Tom. Do you know he?':'После know → him, не he.',
  'This is Tom. Do you know his?':'His = «его» (чей): his car.',
  'This is Tom. Are you know him?':'Know — обычный глагол, вопрос через do, не are.',
  'This is Tom. Does you know him?':'You → do. Does — для he / she / it.',
  'This is Tom. You know him?':'Так говорят в разговоре, но правильный вопрос — с do.'}},
{q:"This gift is for ___, Anna! — Oh, thank you!", ru:'Этот подарок тебе, Анна! — Ой, спасибо!', err:'pronoun-obj', a:'you', w:{
  'you':'Говорим с Анной → «тебе» = you. После for форма та же.',
  'your':'Your = «твой»: your gift. После for → you.',
  'yours':'Yours = «твой» без слова после: It\'s yours.',
  'her':'Her — про Анну, когда говорим с кем-то другим. Здесь говорим ей → you.',
  'she':'She ставят до глагола. И говорим с Анной → you.',
  'to you':'For уже стоит. For to you — два предлога.'}},
{q:"I'm hungry. — ___ too!", ru:'Я голодный. — Я тоже!', err:'pronoun-obj', a:'Me', w:{
  'Me':'Короткий ответ без глагола → Me too.',
  'I':'I без глагола не стоит. Можно I am too, но обычно говорят Me too.',
  'My':'My = «мой», после него нужно слово.',
  'Mine':'Mine = «мой». «Я тоже» → Me too.',
  'Myself':'Myself = «сам себя».',
  'So':'So am I — другая фраза. So too не говорят.'}}
],

translate: [
{ru:'Он мне нравится.', a:['I like him.', 'I really like him.'], note:'Кому нравится? Мне → I первым. Кто? Он → him.'},
{ru:'Ей нравятся эти песни.', a:['She likes these songs.', 'She loves these songs.', 'She really likes these songs.'], note:'Кому нравится? Ей → she, и likes с -s. Песни рядом → these.'},
{ru:'Мой брат любит готовить, но готовит плохо.', a:['My brother likes cooking, but he cooks badly.', 'My brother likes to cook, but he cooks badly.', 'My brother loves cooking, but he cooks badly.', 'My brother loves to cook, but he cooks badly.', 'My brother likes cooking but he cooks badly.', 'My brother likes to cook but he cooks badly.', 'My brother likes cooking, but he is a bad cook.', "My brother likes cooking, but he's a bad cook."], note:'Likes + -ing или to. Вторая половина — своё подлежащее he. Как готовит? → badly.'},
{ru:'Позвони мне вечером.', a:['Call me in the evening.', 'Call me tonight.', 'Call me this evening.', 'Please call me in the evening.', 'Please call me tonight.', 'Call me in the evening, please.', 'Call me tonight, please.'], note:'Call без to, после глагола → me.'},
{ru:'Я часто думаю о них.', a:['I often think about them.', 'I often think of them.', 'I think about them often.', 'I think of them often.'], note:'Often перед глаголом. После about → them.'},
{ru:'Эта книга очень длинная, но она мне нравится.', a:['This book is very long, but I like it.', 'This book is very long but I like it.', "This book's very long, but I like it.", 'This book is very long, but I love it.', 'The book is very long, but I like it.'], note:'Проблемы нет → very. «Она мне нравится» переворачивается: I like it. Книга — вещь → it.'},
{ru:'Мы любим гулять с ней в парке.', a:['We like walking with her in the park.', 'We like to walk with her in the park.', 'We love walking with her in the park.', 'We love to walk with her in the park.', 'We like walking in the park with her.', 'We like to walk in the park with her.', 'We love walking in the park with her.', 'We love to walk in the park with her.'], note:'Like + -ing или to. После with → her. В парке → in the park.'},
{ru:'Моя подруга хорошо говорит по-немецки.', a:['My friend speaks German well.', 'My friend speaks good German.', 'My friend speaks German very well.', 'My friend speaks German really well.', 'My girlfriend speaks German well.', 'My girlfriend speaks good German.'], note:'Как говорит? → well, в конце. Или «какой немецкий?» → good German. Язык с большой буквы.'}
],

phrases: [
{en:"I'm back.", ru:'Я вернулся.', note:'back = обратно; I\'m back = «я снова здесь»', tag:'люди'},
{en:'Me too.', ru:'Я тоже.', note:'короткий ответ без глагола → me, а не I', tag:'люди'},
{en:"Don't worry about me.", ru:'Не волнуйся за меня.', note:'worry about + кто: about me, about him, about them', tag:'чувства'}
],

vocab: [
{en:'miss', tag:'чувства', ru:'скучать (по кому-то)', src:'письмо дня', ex:'I miss them a lot.'},
{en:'trust', tag:'чувства', ru:'доверять', src:'тема дня', ex:'I trust her.'},
{en:'annoy', tag:'чувства', ru:'раздражать', src:'тема дня', ex:'Loud music annoys me.'},
{en:'invite', tag:'действия', ru:'приглашать', src:'тема дня', ex:'We invite them to dinner.'},
{en:'neighbour', tag:'люди', ru:'сосед, соседка', src:'письмо дня', ex:'Our neighbour feeds the cat when we travel.'},
{en:'lie', tag:'мысль', ru:'ложь; лгать', src:'письмо дня', ex:'A small lie is still a lie.'},
{en:'kindness', tag:'мысль', ru:'доброта', src:'письмо дня', ex:'Thank you for your kindness.'},
{en:'soup', tag:'дом и город', ru:'суп', src:'письмо дня', ex:'My mom makes soup on cold days.'},
{en:'shy', tag:'люди', ru:'застенчивый', src:'тема дня', ex:'He is shy with new people.'},
{en:'hug', tag:'действия', ru:'обнимать', src:'тема дня', ex:'My little sister hugs me every morning.'},
{en:'come back', tag:'действия', ru:'возвращаться', src:'тема дня', ex:'I come back home at six.'},
{en:'borrow', tag:'действия', ru:'брать взаймы', src:'тема дня', ex:'Can I borrow your pen?'}
],

letter: {
from: 'Mr. X',
text: `Hi, my young bro!

No letter from you for some days. That's OK. These weeks are hard, I know. Plato misses you. Well, Plato misses nobody, but he sits by the door and looks at it.

I have a small story for you. My neighbour, an old lady, brings me soup every Monday. I don't like soup very much. But I like her, so I eat it. Every week she asks me: "Do you like it?" And every week I tell her: "Yes, I love it!"

Is it a lie or a kindness? You like philosophy. Tell me.

My old questions are still here. They wait for you:

What is The King Fish about?
What do you like doing on a quiet evening?

And a new one: is a small lie to a kind person OK?

Take care,
X`,
gloss: [['No letter from you for some days','От тебя несколько дней нет письма'],['Plato misses you','Платон по тебе скучает'],['misses nobody','ни по кому не скучает'],['by the door','у двери'],['an old lady','пожилая дама'],['brings me soup','приносит мне суп'],['I like her, so I eat it','она мне нравится, поэтому я его ем'],['I tell her','я говорю ей'],['a lie or a kindness','ложь или доброта'],['They wait for you','они ждут тебя'],['a small lie to a kind person','маленькая ложь доброму человеку']]
},

write: {
task: 'Полноценное письмо Mr. X, 80–120 слов, 5 частей. 1) Приветствие и почему ты пропал на несколько дней: как прошли выходные, как ты сейчас. 2) Его история про соседку и суп: ложь это или доброта, и почему. Пример из своей жизни, если есть. 3) О чём «Царь-рыба»: 2–3 предложения, можно про одного героя. 4) Что ты любишь делать тихим вечером (like + -ing). 5) Один-два вопроса ему, со знаком вопроса, и подпись. Минимум три раза me / him / her / them. Перед отправкой найди каждое «нравится» из своей головы: кому нравится — тот первый.',
words: ["I'm back.", 'The King Fish is about…', 'On a quiet evening I like …ing', 'I think it is a lie / a kindness, because…', 'I like her too.', "Don't worry about me."]
},

speak: {
task: '1 минута через Win+H: «My quiet evening». Что ты обычно делаешь вечером, с кем, что тебе нравится и что раздражает. Минимум два раза like + -ing и два раза me / him / her / them.',
plan: ['Начни: On a quiet evening I usually…', 'Что любишь: I like …ing, I enjoy …ing.', 'С кем: with my friend / with them; кто тебе пишет или звонит: he calls me…', 'Что раздражает: … annoys me.', 'Закончи: That\'s my perfect evening.']
},

think: `
<div class="rule"><b>Правило дня:</b> «мне нравится» = <b>I</b> like. Сначала найди, кому нравится, — он первый. После глагола: me, him, her, it, us, them.</div>
<p class="mute">Сегодня в сериале или на улице заметь три раза, кто кого: <i>help me, look at him, call them</i>. Скажи про себя по-английски одно своё: <i>I miss them.</i></p>`
};
