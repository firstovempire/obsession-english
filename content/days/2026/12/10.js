/* 10 декабря 2026, четверг. Модуль и план среды (день грамматики) целиком перенесены на четверг по просьбе ученика: 09.12 сделаны только слова.
   Источник: отчёт за 08.12 (109 из 90 мин, день закрыт; перевод 5/8, разминка 0/3, тест дня 9/12, повторение 75%).
   Ошибки: I have a small cafe (= there is), placeful, cooking a dinner, listens music, I live in Germany (= from), in a table,
   a calm music, He work, charactors, pair of headphones, five day a week; в письме: you are expert, you are need, it automate… and creates contents,
   Italian's eat tradition, Boethius's think, they don't take (= can't), Your mind always (нет is), try them edit, enjoy talking… and read.
   Диктовка чистая. Ученик сменил книгу: The Phantom of the Opera вместо Шерлока. Shadowing: Infinity Train. */
export default {
type: 'regular',
id: '2026-12-10', date: '2026-12-10',
related: ['plurals/irregular', 'plurals/around', 'plurals/endings'],
title: 'Герои, полки и контент',
focus: 'heroes, shelves, teeth · content и information без -s · one of my friends works · you need (без are) · there is, а не I have',

plan: {theme: 'День грамматики (перенос со среды)', note: 'Полный план среды. Доводим тему до автоматизма и ищем её в живой речи.', blocks: [
  {min:10, t:'Повторение фраз', d:'Все карточки к повтору: вслух, потом письменно. Честная оценка.', g:'srs', href:'#/review'},
  {min:25, t:'Модуль дня', d:'Разбор ошибок → теория → тесты по ссылкам (85%) → фразы вслух → перевод.', g:'grammar', href:'#/day/next'},
  {min:10, t:'Слова', d:'Тренажёр слов: новые слова дня и те, у кого подошёл срок. Остались силы: не угаданные.', href:'#/vocab'},
  {min:15, t:'Mr. X: письмо + говорение', d:'Прочитать письмо вслух, ответить письменно, проверить по чек-листу. Потом ответ голосом через Win+H.', g:'writing', href:'#/day/let'},
  {min:20, t:'Тренажёр автоматизма', d:'Текущая тема на время, пока «на автомате» не станет больше половины вопросов.', g:'grammar', href:'#/drill'},
  {min:10, t:'5 своих предложений', d:'5 предложений о своей жизни на тему недели. Поле для них в заданиях модуля.', g:'grammar'},
  {min:20, t:'Видео: охота на грамматику', d:'Серия мультика с английскими субтитрами. Выпиши 3 места, где встретилась тема недели.', g:'video'},
]},

fix: {ru:'Ты эксперт в психологии, и тебе нужно продвигать свою страницу в Instagram.', bad:'For example you are expert in psychology and you are need развивать your Instagram page', a:["You're an expert in psychology, and you need to grow your Instagram page.", "You're an expert in psychology and you need to grow your Instagram page.", "You are an expert in psychology, and you need to grow your Instagram page.", "You are an expert in psychology and you need to grow your Instagram page.", "You're an expert in psychology, and you need to promote your Instagram page.", "You're an expert in psychology and you need to promote your Instagram page.", "You are an expert in psychology and you need to promote your Instagram page.", "You're a psychology expert, and you need to grow your Instagram page.", "You're a psychology expert and you need to promote your Instagram page.", "You're an expert in psychology, and you need to develop your Instagram page.", "You're an expert in psychology and you need to develop your Instagram page."], note:'Две вещи. Expert = один человек, профессия → an (expert начинается с гласного звука). Need сам глагол → you need, без are. Дальше to + глагол: need to grow.', from:'письма 8 декабря'},

tasks: [
{block:'Тренажёр автоматизма', min:20, d:`Тема <b>Множественное число</b>, кнопка блока откроет тренажёр. Цель: «на автомате» больше половины вопросов. Не спеши: в тренажёре важна не скорость, а чтобы ответ приходил сам. Промахи вторника в темах: <b>a pair of</b> headphones и five <b>days</b> a week.`, field:'Сколько вопросов и сколько «на автомате»:\n\nНа чём споткнулся:', rows:4},
{block:'5 своих предложений', min:10, d:`Пять предложений о своей жизни, в каждом множественное число. 1) people, children, men или women. 2) Слово на -es: boxes, dishes, glasses, heroes. 3) -ies или -ves: cities, parties, shelves, wives. 4) Неисчисляемое без -s и без a: content, music, information, money. 5) <b>One of my …</b> + глагол с -s. Пиши без подсказок, проверю в разборе.`, field:'1.\n2.\n3.\n4.\n5.', rows:6},
{block:'Видео: охота на грамматику', min:20, d:`Infinity Train, следующая серия, которую ещё не видел. Английские субтитры. Выпиши <b>3 места</b> с множественным числом, лучше необычным (heroes, people, children, -ies, -ves). И <b>1 место</b>, где слово без -s, хотя по-русски их много: money, stuff, news, information. Запиши время и фразу целиком.`, field:'Серия:\n\n1. (время) фраза:\n2.\n3.\n\nБез -s:', rows:7}
],

warmup: [
{ru:'У меня на улице есть маленький книжный магазин. Он очень уютный.', a:["There's a small bookshop on my street. It's very cozy.", "There is a small bookshop on my street. It is very cozy.", "There's a small bookstore on my street. It's very cozy.", "There is a small bookstore on my street. It's very cozy.", "There's a small bookshop on my street. It's very cosy.", "There's a little bookshop on my street. It's very cozy.", "There's a small bookshop on my street, it's very cozy.", "There's a small bookshop on my street and it's very cozy.", "There is a small bookshop on my street. It's very cozy.", "There's a small book shop on my street. It's very cozy."], topic:'demonstratives/usage', note:'«У меня на улице есть» = there is, не I have: магазин не твой. Cozy без a: после cozy нет предмета.'},
{ru:'Моя сестра слушает подкасты по утрам.', a:['My sister listens to podcasts in the morning.', 'My sister listens to podcasts in the mornings.', 'In the morning my sister listens to podcasts.', 'My sister listens to podcasts every morning.'], topic:'present-simple/s', note:'Sister = she → listens. Listen всегда с to. Подкастов много → podcasts.'},
{ru:'Сейчас я читаю «Призрака оперы».', a:["I'm reading The Phantom of the Opera now.", 'I am reading The Phantom of the Opera now.', "Right now I'm reading The Phantom of the Opera.", "Now I'm reading The Phantom of the Opera.", "I'm reading The Phantom of the Opera right now.", "I'm reading the Phantom of the Opera now.", "I'm now reading The Phantom of the Opera."], topic:'to-be/or-verb', note:'Сейчас → am + -ing. Название книги с большой буквы.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 8 декабря.</b> 109 минут из 90, все пять блоков, второй полный день подряд. Перевод 5 из 8 (накануне 3), people, children, women и mice сразу верно. Повторение 75%. Shadowing: 15 минут, 10 фрагментов, разбор ниже. Слабое место: разминка 0 из 3, и ошибка дня второй раз не совпала.</p>
<p><b>Коротко о среде.</b> Только слова. Остальной план среды переехал на сегодня целиком.</p>
<p><b>Письмо тебе.</b> Диктовка про Цайль — твой лучший устный текст. 76 слов, there are шесть раз, shops, cafes, tourists, musicians, а people без -s. Тему ты выучил утром, а вечером она уже работала в речи. Так и должно быть. Теперь неприятное. В письме вернулось «you are need», а эта ошибка два отчёта была чистой. И «it automate… and creates»: одно it, два глагола, у одного -s есть, у другого нет. Так бывает, когда мысль сложнее английского: голова занята смыслом, рука пишет по-русски. Правило ты знаешь, значит, нужна проверка после письма: найди каждое it и he и посмотри на глагол после. По неделе: перевод 8 из 16, это 50%. Среда выпала, дней с переводом осталось три. Чтобы выйти на цель 70%, нужно 7 из 8 в каждый из них. Задача на сегодня одна: ошибка дня из твоего письма с первой попытки.</p></div>

<h2>Ошибка дня: «I have a small cafe» второй раз</h2>
<div class="fix"><span><s>I have a small cafe on my street.</s> → <b>There's a small café on my street.</b></span><span class="mute">I have = «у меня есть, я владею». Звучит так, будто кафе твоё. Русское «у меня на улице есть» говорит про место, а не про владение. Если что-то где-то есть → there is. Хорошая новость: on my street уже без the, это ушло.</span></div>
<div class="fix"><span><s>It's a very placeful.</s> → <b>It's very cozy.</b></span><span class="mute">Третий раз. Слова placeful в английском нет. Уютный = cozy. И без a: после cozy нет предмета.</span></div>

<h2>Разбор: разминка и повтор</h2>
<div class="fix"><span><s>My mom is cooking a dinner now</s> → <b>My mom is cooking dinner now.</b></span><span class="mute">Breakfast, lunch, dinner обычно без a: это «ужин вообще», приём пищи. A появляется с прилагательным: a big dinner, a nice dinner. Is cooking про «сейчас» ты поставил верно.</span></div>
<div class="fix"><span><s>He listens music</s> → <b>He listens to music.</b></span><span class="mute">Четвёртый отчёт подряд. Listen всегда с to, если дальше то, что слушают. Без to только «Listen!», когда дальше ничего нет. Listens с -s поставил верно.</span></div>
<div class="fix"><span>✓ <b>In our town there is an old castle. It's very beautiful.</b></span><span class="mute">Верно, и ты правильно отметил свой вариант. There is в середине предложения тоже работает.</span></div>
<div class="fix"><span><s>I live in Germany but I'm not German</s> → <b>I'm from Germany, but I'm not German.</b></span><span class="mute">«Из Германии» = from Germany, это про то, откуда ты. Live in = «живу в». Живёшь ты в Германии и правда, но фраза о другом.</span></div>
<div class="fix"><span>✓ <b>My father is an engineer, he works at a factory.</b></span><span class="mute">27 ноября было engeener и on fabric. Теперь чисто с первой попытки.</span></div>

<h2>Разбор: перевод</h2>
<div class="fix"><span><s>two boxes in a table</s> → <b>two boxes on the table</b></span><span class="mute">On = на поверхности, in = внутри. В столе коробки лежат только в ящике. И the: стол конкретный, перед нами.</span></div>
<div class="fix"><span><s>The news if good</s>, <s>videogames bow</s></span><span class="mute">Опечатки, оба раза исправил сам. Video games пишут раздельно.</span></div>
<div class="fix"><span>✓ <b>My children like cartoons · There are a lot of people · I'm not afraid of mice · These women are my colleagues</b></span><span class="mute">Все неправильные формы с первой попытки. И afraid of, и am not. Вчерашняя тема у тебя в руке.</span></div>

<h2>Разбор: тест дня и темы</h2>
<div class="fix"><span><s>I like a calm music</s> → <b>I like calm music.</b></span><span class="mute">Пятый раз a перед music. Music не посчитать, поэтому a нет. Прилагательное впереди ничего не меняет: calm music, loud music, good music.</span></div>
<div class="fix"><span><s>He work in business analytics.</s> → <b>He works in business analytics.</b></span><span class="mute">Ты искал ошибку в артикле и не заметил -s. В вопросе «какое верное» прочитай каждый вариант до конца, глазами по глаголу.</span></div>
<div class="fix"><span><s>charactors</s> → <b>characters</b></span><span class="mute">Орфография: character, на конце -er. Множественное поставил верно.</span></div>
<div class="fix"><span><s>a new pair headphones</s> → <b>a new pair of headphones</b> · <s>five day a week</s> → <b>five days a week</b></span><span class="mute">Наушники всегда «двойные», одни считают через a pair of. После числа больше одного → -s. A week здесь = «в неделю», это a, а не одна штука.</span></div>

<h2>Разбор: письмо Mr. X</h2>
<div class="fix"><span><s>my friend Stefan put pineapple on his pizza</s> → <b>my friend Stefan puts pineapple on his pizza</b></span><span class="mute">Stefan = he → puts. Put без -s бывает в прошедшем времени, но ты рассказываешь, как он делает всегда.</span></div>
<div class="fix"><span><s>I think, he is a little crazy.</s> → <b>I think he's a little crazy.</b></span><span class="mute">После think запятую не ставят. По-русски «я думаю, что», а по-английски that часто пропадает, и запятой там нет.</span></div>
<div class="fix"><span><s>That meal doesn't (не вызывает отвращение)</s> → <b>It doesn't disgust me.</b></span><span class="mute">Disgust = глагол «вызывать отвращение». It (пицца) → doesn't + глагол. Проще: <b>I don't hate it.</b> Meal = приём пищи, обед или ужин. Про блюдо → this pizza или this food.</span></div>
<div class="fix"><span><s>I don't usually (заказываю)</s> → <b>I don't usually order it.</b></span><span class="mute">Order требует, что заказывать: order it. Usually перед глаголом ты поставил верно.</span></div>
<div class="fix"><span><s>I respect Italian's eat tradition</s> → <b>I respect Italian food traditions.</b></span><span class="mute">1) Italian's = «итальянца», чей-то. Здесь просто «итальянские». 2) Eat = глагол «есть». Нужно существительное: food. 3) Food стоит перед traditions как прилагательное, поэтому без -s. Традиций много → traditions.</span></div>
<div class="fix"><span><s>People who work with AI usually use workflow.</s> → <b>People who work with AI usually use Workflow.</b></span><span class="mute">«People who work» верно: people без -s, work без -s. Это уровень A2. Workflow — название, с большой буквы.</span></div>
<div class="fix"><span><s>you are expert in psychology and you are need развивать</s> → <b>you're an expert in psychology, and you need to grow</b></span><span class="mute">1) Expert = один человек, профессия → an. 2) <b>Need сам глагол</b>, are перед ним не ставят. Ты пишешь you need, I need каждый день, а здесь are встало по инерции от первой половины. 3) После need → to + глагол. Развивать страницу = grow или promote. Это ошибка дня.</span></div>
<div class="fix"><span><s>because then more people know you then more chance you earn money in your (услуги)</s> → <b>The more people know you, the more money you earn with your services.</b></span><span class="mute">«Чем больше…, тем больше…» = <b>the more…, the more…</b>. Это готовая рамка, the здесь не артикль. Услуги = services. Earn money with / from your services, не in.</span></div>
<div class="fix"><span><s>it automate выкладку contents, and creates contents</s> → <b>it automates posting and creates content.</b></span><span class="mute">1) It → -s у обоих глаголов: automates и creates. Один глагол с -s, другой без — так не бывает. 2) Content = контент вообще, как music: без -s и без a. Contents = оглавление книги. 3) Выкладка = posting.</span></div>
<div class="fix"><span>✓ <b>So it's worth it.</b></span><span class="mute">Раньше было «it worth it» без is. Теперь верно.</span></div>
<div class="fix"><span><s>Honestly I found "fearless" in translator.</s> → <b>Honestly, I found "fearless" in a translator.</b></span><span class="mute">Found — прошедшее от find, ты поставил его верно. Translator = один предмет → a. После Honestly запятая.</span></div>
<div class="fix"><span><s>O, I remember that I (разработал) service for reading books in English with translator, dictionary cards</s> → <b>Oh, I remember: I built a service for reading books in English, with a translator, flashcards and so on.</b></span><span class="mute">1) Oh пишется с h. 2) Разработал = built (прошедшее от build) или made. 3) Service один → a. 4) Карточки для слов = flashcards.</span></div>
<div class="fix"><span><s>I don't think so, about Boethius's think.</s> → <b>I don't agree with Boethius.</b></span><span class="mute">Think = глагол «думать». «Мысль, идея» = idea или thought: Boethius's idea. «I don't think so» — отдельная реплика «я так не думаю», about к ней не приклеивают. Не согласен = I don't agree with.</span></div>
<div class="fix"><span><s>I think they don't take (если говорить прямо) but they can edit your ideas</s> → <b>To be honest, they can't take your mind, but they can change your ideas.</b></span><span class="mute">1) «Не могут» = can't. Don't take = «обычно не берут», это о привычке. 2) Edit = редактировать текст. Мысли → change. 3) «Если говорить прямо» = to be honest.</span></div>
<div class="fix"><span><s>Your mind always (под ударами чужих мнений)</s> → <b>Your mind is always under attack from other people's opinions.</b></span><span class="mute">Пропущен is: в предложении нет глагола. «Твой ум всегда под ударом» = your mind <b>is</b> always under attack. Чужие = other people's.</span></div>
<div class="fix"><span><s>и можно целенаправленно try them edit like Софисты</s> → <b>and people can change it on purpose, like the Sophists.</b></span><span class="mute">1) Try + to + глагол: try to change it. 2) Целенаправленно = on purpose. 3) Sophists — известная группа → the, и с большой буквы.</span></div>
<div class="fix"><span><s>So it doesn't matter what the do change or take.</s> → <b>So it doesn't matter if they change it or take it.</b></span><span class="mute">The → they, опечатка. Do перед глаголом в обычном утверждении не ставят: they change, не they do change. It doesn't matter ты поставил верно.</span></div>
<div class="fix"><span>✓ <b>What is your favorite classic book? What do you think about Lovecraft?</b></span><span class="mute">Оба вопроса верные: is в первом, do во втором.</span></div>
<div class="fix"><span><s>I don't know read those or not?</s> → <b>I don't know: should I read him or not?</b></span><span class="mute">Should = «стоит ли». Это модальный глагол, тема позже, пока как готовая рамка: should I + глагол. Those = «те» (много), а автор один → him.</span></div>
<div class="fix"><span><s>I enjoy talking about philosophy to you and read your opinion.</s> → <b>I enjoy talking about philosophy to you and reading your opinions.</b></span><span class="mute">1) После enjoy <b>оба</b> глагола с -ing: talking and reading. And не отменяет enjoy. 2) To you у тебя было верно: talk to you и talk with you значат одно и то же, «говорить с тобой». Раньше здесь стояло исправление to → with, это была моя ошибка. 3) Мнений много писем → opinions.</span></div>

<h2>Диктовка: «My street»</h2>
<div class="fix"><span><s>I don't like (толпу)</s> → <b>I don't like crowds.</b></span><span class="mute">Толпа = crowd. Про толпы вообще → crowds, как I like dogs. Остальное чисто: there are a lot of shops, a shopping center, people here are, tourists, street musicians. Ни одной ошибки в множественном числе. Фраза ушла в повторение.</span></div>

<h2>Чтение: The Phantom of the Opera</h2>
<p class="mute">Ты сменил Шерлока на «Призрака оперы». Это нормально: Stage 1, понял почти всё, значит, книга подходит для экстенсива. Отметь её «читаю» на странице <a href="#/method/books">Что читать</a>. Шерлок (Stage 2) после неё.</p>
<div class="fix"><span><s>I red about accidents in an Opera House.</s> → <b>I read about accidents in an opera house.</b></span><span class="mute">Прошедшее от read пишется так же, read, а читается «ред». Opera house с маленькой: это не название.</span></div>
<div class="fix"><span><s>In there was a phantom.</s> → <b>There was a phantom in the opera house.</b></span><span class="mute">There was = прошедшее от there is. Где именно → в конце: in the opera house. Прошедшее мы не проходили, но was ты взял из книги верно.</span></div>
<div class="fix"><span>✓ <b>Oh, a murder slipped my mind.</b> → лучше <b>the murder</b></span><span class="mute">Slipped my mind = «вылетело из головы», хорошая живая фраза. The: убийство конкретное, из книги.</span></div>

<h2>Shadowing: Infinity Train</h2>
<p class="mute">15 минут из 15, блок выполнен. 10 фрагментов, к каждому ты дал правильный вариант или отметку «верно».</p>
<div class="fix"><span><b>I can't take you with me</b>: can't как «кэн»</span><span class="mute">В американском t в can't почти не звучит. Различай по гласной и ударению. Can в потоке слабое, «кн»: I can go = «ай кн гоу». Can't полное и под ударением: I can't go = «ай КЭН гоу».</span></div>
<div class="fix"><span><b>You'll be with the Cat now</b></span><span class="mute">You will → you'll, «юл». Will сжимается до л. Это будущее время, тема позже, пока узнавай на слух.</span></div>
<div class="fix"><span><b>Oh, if it helps you</b></span><span class="mute">If it сливается в «ифит». Help ты услышал верно, а if it пропал как одно слово.</span></div>
<div class="fix"><span><b>on your journey</b> = «онъёр»</span><span class="mute">N и y связываются: on your → «онъёр». Поэтому ты слышал одно длинное слово.</span></div>
<div class="fix"><span>5 и 6 — одна фраза: <b>Sit tight, and I'll have the Conductor sort out this whole mess.</b></span><span class="mute">Sit tight = «сиди спокойно и жди». I'll have the Conductor sort out = «я поручу Кондуктору разобраться». Have кого-то + глагол = «поручить», это B1, просто узнавай. Sort out = разобраться, уладить. Whole mess = «весь этот бардак». «Алзэ» = I'll have the: have сжимается до «в». Ты прав: не знал слов, поэтому не угадал. Sit tight ушло в повторение.</span></div>
<div class="fix"><span><s>Mrs Tulip</s> → <b>Ms Tulip</b></span><span class="mute">Mrs «мисиз» = замужняя женщина. Ms «миз» = любая женщина, не важно, замужем ли. Сейчас чаще говорят Ms.</span></div>
<div class="fix"><span><s>Hero, we need hero</s> → <b>Heroes, we need heroes.</b></span><span class="mute">Hero → heroes: -es после o, как potato → potatoes. Читается «хироуз», а z в конце тихий, поэтому ты слышал hero. Тема дня в живой речи.</span></div>
<div class="fix"><span><s>How would you like a try an exciting…</s> → <b>How would you like to try an exciting…</b></span><span class="mute">Фрагмент 8 ты отметил как верный, но здесь должно быть to. После would like глагол идёт с to: like to try. В быстрой речи to сжимается до «тэ» или «дэ», поэтому ты услышал a. A перед глаголом try не ставится. Смысл фразы: «Как насчёт попробовать…?»</span></div>

<h2>Повторение</h2>
<p class="mute">75%, лучший результат за неделю. Не вспомнил «I'm learning English». Am learning = «учу сейчас, в этот период жизни». I learn English = «учу вообще, как привычка». Обе верны, но про свой год с английским говорят I'm learning.</p>`,

theory: `
<h2>1. Слова на -o</h2>
<table class="ex">
<tr><td>+ es</td><td>hero → heroes · potato → potatoes · tomato → tomatoes</td></tr>
<tr><td>+ s</td><td>photo → photos · video → videos · radio → radios · piano → pianos</td></tr>
</table>
<p class="mute">Правила нет, запоминай. Короткие современные слова (photo, video) берут просто -s.</p>

<h2>2. Контент, информация, деньги: без -s и без a</h2>
<table class="ex">
<tr><td>content</td><td>She posts content every day. <span class="mute">(contents = оглавление)</span></td></tr>
<tr><td>information</td><td>This website has useful information. <span class="mute">(не informations)</span></td></tr>
<tr><td>money, music, news, work</td><td>I earn money with my app.</td></tr>
</table>
<div class="trap">По-русски «две информации» тоже не говорят. Если «два …» звучит странно, по-английски без a и без -s.</div>

<h2>3. One of my friends works</h2>
<p>После <b>one of</b> слово во множественном: one of my <b>friends</b>. Но говоришь ты про одного, поэтому глагол с -s: one of my friends <b>works</b>.</p>

<h2>4. Need, want, know — сами глаголы</h2>
<table class="ex">
<tr><td>верно</td><td>You need a new laptop. · I want to sleep. · She knows the answer.</td></tr>
<tr><td>неверно</td><td><s>You are need</s> · <s>I am want</s> · <s>She is knows</s></td></tr>
</table>

<h2>5. «У меня на улице есть» = there is</h2>
<table class="ex">
<tr><td>есть где-то</td><td>There's a gym near my house.</td></tr>
<tr><td>моё, я владею</td><td>I have a bike.</td></tr>
</table>`,

quiz: [
{q:'We need ___!', ru:'Нам нужны герои!', err:'plural-noun', a:'heroes', w:{
 'heroes':'Hero → heroes: после o здесь -es.',
 'heros':'Hero из тех слов на -o, что берут -es, как potatoes.',
 'hero':'Героев много → множественное. Без a и в единственном нельзя.',
 'a heroes':'A только с одним.',
 "hero's":'Апостроф = «чей»: hero\'s sword. Много героев → heroes.',
 'heroies':'-ies бывает только у слов на y.',
 'heroess':'Двойного s нет: heroes.'}},

{q:'My app ___ photos and videos for you.', ru:'Моё приложение создаёт для тебя фото и видео.', err:'ps-s', a:'creates', w:{
 'creates':'App = it → creates.',
 'create':'It → -s. Твоя ошибка «it automate».',
 'is create':'Is + глагол: два глагола. Creates сам главный.',
 'is creates':'Is лишнее, creates уже глагол.',
 'creating':'Без is -ing не работает. А про то, что приложение умеет вообще → creates.',
 'creats':'Пишется create → creates, e остаётся.',
 'do create':'Do в утверждении не ставят, и с it было бы does.'}},

{q:'You\'re ___ expert in psychology.', ru:'Ты эксперт в психологии.', err:'article-a', a:'an', w:{
 'an':'Один человек, профессия → a / an. Expert начинается с гласного звука → an.',
 'a':'Перед гласным звуком a превращается в an.',
 '—':'Профессия одного человека требует a / an. Твоя ошибка «you are expert».',
 'the':'The = «тот самый», единственный. Экспертов много, ты один из них.',
 'one':'One = «один, а не два». Здесь просто профессия → an.',
 'any':'Any в утверждении про одного человека не ставят.'}},

{q:'I make ___ for Instagram every week.', ru:'Я делаю контент для Instagram каждую неделю.', err:'uncount-a', a:'content', w:{
 'content':'Контент вообще → content, без a и без -s.',
 'contents':'Contents = оглавление книги или содержимое коробки. Твоя ошибка из письма.',
 'a content':'Content не посчитать → без a.',
 'the contents':'Оглавление здесь ни при чём.',
 'a contents':'Два промаха: a и -s.',
 'contentes':'-es после s, x, sh, ch. И content вообще без окончания.'}},

{q:'Какое предложение верное?', ru:'Тебе нужно продвигать свою страницу.', err:'be-verb', a:'You need to grow your page.', w:{
 'You need to grow your page.':'Need сам глагол, потом to + глагол.',
 'You are need to grow your page.':'Are + need: два глагола. Твоя ошибка из письма.',
 'You need grow your page.':'После need → to: need to grow.',
 'You needs to grow your page.':'-s только у he / she / it.',
 'You need to growing your page.':'После to глагол без -ing.',
 'You need to grow you page.':'You = «ты», your = «твой».',
 'You are need grow your page.':'Две ошибки: are лишнее, to пропущено.'}},

{q:'In autumn the ___ are yellow and red.', ru:'Осенью листья жёлтые и красные.', err:'plural-noun', a:'leaves', w:{
 'leaves':'Leaf → leaves: f → ves.',
 'leafs':'Leaf из группы f → ves.',
 'leaf':'Листьев много, и are → множественное.',
 'leavs':'Пишется leaves, с e.',
 'leafes':'F меняется на v: leaves.',
 'a leaves':'A только с одним.'}},

{q:'Brush your ___ twice a day.', ru:'Чисти зубы два раза в день.', err:'plural-noun', a:'teeth', w:{
 'teeth':'Tooth → teeth, oo меняется на ee.',
 'tooths':'Tooth меняется целиком: teeth.',
 'teeths':'Teeth уже множественное.',
 'tooth':'Зубов много → teeth.',
 'toothes':'-es тут не работает: teeth.',
 "tooth's":'Апостроф = «чей». Нужно teeth.'}},

{q:'Can you give me some ___ about the hotel?', ru:'Можешь дать мне информацию об отеле?', err:'uncount-a', a:'information', w:{
 'information':'Information не посчитать → без -s и без a.',
 'informations':'По-английски information не берёт -s.',
 'an information':'Не посчитать → без an.',
 'a information':'Два промаха: a и перед гласным было бы an. И information без артикля.',
 'informationes':'Окончания здесь нет вообще.',
 'the informations':'И -s лишнее, и the: ты просишь любую информацию.'}},

{q:'My children ___ cartoons every morning.', ru:'Мои дети смотрят мультики каждое утро.', err:'plural-verb', a:'watch', w:{
 'watch':'Children = they → watch, без -s.',
 'watches':'-es только у he / she / it. Детей много.',
 'are watch':'Are + глагол: два глагола.',
 'is watching':'Is для одного. И every morning = привычка → простое время.',
 'watchs':'После ch пишут -es. Но здесь -s не нужно вообще.',
 'watching':'Без are -ing не работает. И привычка → watch.',
 'does watch':'Does для he / she / it, и в утверждении его не ставят.'}},

{q:'Какое предложение верное?', ru:'На моей улице есть аптека.', err:'have-there', a:"There's a pharmacy on my street.", w:{
 "There's a pharmacy on my street.":'Есть где-то → there is.',
 'I have a pharmacy on my street.':'I have = «у меня есть, я владею». Аптека не твоя. Твоя ошибка «I have a small cafe».',
 "It's a pharmacy on my street.":'It\'s = «это аптека», когда показываешь. «Есть» → there is.',
 "There's pharmacy on my street.":'Аптека одна → a.',
 'There are a pharmacy on my street.':'Аптека одна → is.',
 'Is a pharmacy on my street.':'Нет there в начале.',
 "There's a pharmacy on the my street.":'Два указателя: the и my.'}},

{q:'I enjoy ___ with you about books.', ru:'Мне нравится разговаривать с тобой о книгах.', err:'verb-verb', a:'talking', w:{
 'talking':'После enjoy глагол с -ing.',
 'talk':'После enjoy голый глагол не ставят.',
 'to talk':'Enjoy с to не бывает, только -ing. Это like может и так, и так.',
 'talks':'Talks = «он говорит». После enjoy → -ing.',
 'am talking':'Два глагола: enjoy и am. После enjoy просто talking.',
 'to talking':'To + -ing не бывает.'}},

{q:'One of my friends ___ in a bank.', ru:'Один из моих друзей работает в банке.', err:'ps-s', a:'works', w:{
 'works':'Подлежащее one = один → works. Friends только показывает, из кого.',
 'work':'Глагол смотрит на one, а не на friends. Один → -s.',
 'are work':'Are + глагол: два глагола.',
 'is work':'Is + глагол: два глагола. Works сам главный.',
 'working':'Без is -ing не работает.',
 'workes':'После k просто -s: works.'}},

{q:'Two ___ come to the shop every day.', ru:'Каждый день в магазин приходят две женщины.', err:'plural-noun', a:'women', w:{
 'women':'Woman → women: a меняется на e.',
 'womans':'Woman меняется целиком: women.',
 'womens':'Women уже множественное.',
 'woman':'Две → множественное.',
 "women's":'Апостроф = «чей»: women\'s shoes.',
 'a women':'A только с одним.'}},

{q:'Your mind ___ always busy.', ru:'Твой ум всегда занят.', err:'be-missing', a:'is', w:{
 'is':'Mind = it → is. Без is нет глагола.',
 '—':'Busy = прилагательное, не глагол. Нужно is. Твоя ошибка «Your mind always…».',
 'are':'Ум один → is.',
 'does':'Does с прилагательным не работает: busy → is.',
 'has':'Has = «имеет». Ум занят → is busy.',
 'be':'Нужна форма: is.',
 'am':'Am только с I.'}}
],

phrases: [
{en:'Sit tight.', ru:'Сиди спокойно и жди.', note:'из Infinity Train: «Sit tight, and I\'ll…»'},
{en:'The more, the better.', ru:'Чем больше, тем лучше.', note:'рамка the more…, the more: The more people know you, the more clients you have'},
{en:"I don't like crowds.", ru:'Я не люблю толпы.', note:'crowd → crowds: про толпы вообще'}
],

vocab: [
{en:'lawyer', pos:'n', tag: 'люди', ru:'адвокат, юрист', src:'письмо Mr. X', ex:'In the North End he needs a good lawyer.'},
{en:'freedom', pos:'n', tag: 'мысль', ru:'свобода', src:'письмо Mr. X', ex:'Very big questions: God, freedom, guilt.'},
{en:'guilt', pos:'n', tag: 'чувства', ru:'чувство вины', src:'письмо Mr. X', ex:'Very big questions: God, freedom, guilt.'},
{en:'choice', pos:'n', tag: 'мысль', ru:'выбор', src:'письмо Mr. X', ex:'Can they change your choice?'},
{en:'decide', pos:'v', tag: 'действия', ru:'решать, принимать решение', src:'письмо Mr. X', ex:'Who decides which ideas stay in your mind?'},
{en:'everywhere', pos:'adv', tag: 'место', ru:'везде', src:'письмо Mr. X', ex:"Other people's opinions are everywhere."},
{en:'still', pos:'adv', tag: 'время', ru:'всё ещё', src:'письмо Mr. X', ex:'Do you still use it?'},
{en:'crowd', pos:'n', tag: 'люди', ru:'толпа', src:'твоя диктовка', ex:"I don't like crowds."},
{en:'enough', pos:'adv', tag: 'связки', ru:'достаточно', src:'частотные', ex:"I don't have enough time."},
{en:'already', pos:'adv', tag: 'время', ru:'уже', src:'частотные', ex:'I like him already.'}
],

translate: [
{ru:'Мой проект создаёт контент и публикует его.', a:['My project creates content and posts it.', 'My project creates content and publishes it.', 'My project makes content and posts it.', 'My project makes content and publishes it.', 'My project creates content and then posts it.', 'My project creates content and shares it.'], note:'It (проект) → -s у обоих глаголов. Content без a и без -s.'},
{ru:'Нам нужны герои.', a:['We need heroes.', 'We need heroes!'], note:'Hero → heroes. Need сам глагол, без are.'},
{ru:'В магазине много полок с книгами.', a:['There are a lot of shelves with books in the shop.', 'There are many shelves with books in the shop.', 'There are lots of shelves with books in the shop.', 'There are a lot of shelves with books in the store.', 'There are a lot of bookshelves in the shop.', 'There are a lot of bookshelves in the store.', 'There are a lot of shelves of books in the shop.', 'The shop has a lot of shelves with books.', 'In the shop there are a lot of shelves with books.', 'There are many bookshelves in the shop.'], note:'Shelf → shelves. Много чего-то где-то → there are.'},
{ru:'Моя подруга работает четыре дня в неделю.', a:['My friend works four days a week.', 'My girlfriend works four days a week.', 'My friend works four days per week.', 'My girlfriend works four days per week.'], note:'Friend = she → works. Четыре → days. В неделю = a week.'},
{ru:'Мне нужна новая пара наушников.', a:['I need a new pair of headphones.', 'I need a new pair of earphones.', 'I need new headphones.'], note:'Наушники считают через a pair of. Need без am.'},
{ru:'Это один из моих любимых фильмов.', a:["It's one of my favorite movies.", "It's one of my favorite films.", 'It is one of my favorite movies.', "This is one of my favorite movies.", "This is one of my favorite films.", "That's one of my favorite movies.", "That's one of my favorite films.", "It's one of my favourite films.", "It's one of my favourite movies.", "This is one of my favourite films."], note:'One of + множественное: movies, films. Фильм уже назван → it, показываешь → this.'},
{ru:'Эти люди не едят мясо.', a:["These people don't eat meat.", 'These people do not eat meat.', "Those people don't eat meat."], note:'People = they → don\'t. Meat не посчитать → без a.'},
{ru:'Мне нравится говорить с тобой о философии.', a:['I enjoy talking with you about philosophy.', 'I enjoy talking to you about philosophy.', 'I like talking to you about philosophy.', 'I like talking with you about philosophy.', 'I like to talk to you about philosophy.', 'I like to talk with you about philosophy.', 'I like talking about philosophy with you.', 'I enjoy talking about philosophy with you.', 'I love talking to you about philosophy.', 'I love talking with you about philosophy.'], note:'Верны все варианты: enjoy или like, talk to you или talk with you. После like / enjoy глагол с -ing.'}
],

letter: {
from: 'Mr. X',
text: `Hi!

Ha! So Stefan puts pineapple on his pizza. In the North End he needs a good lawyer. The old men in the cafés here say: pizza is pizza, not a fruit salad. But you respect Italian food traditions. Good. They like people like you here.

Now I understand Workflow. An expert needs clients, and the more people know him, the more clients he has. Your project makes content and posts it for him. It's like a shop window, but on the internet. My shop window has a Christmas tree and a cat. Simple, but it works.

And you have a service for reading books in English, with a translator and word cards? Do you still use it? Then you are not only a reader. You are a builder.

My favorite classic book? That's a hard question for a man with three thousand books. OK, one: The Brothers Karamazov. Three brothers, one father, and very big questions: God, freedom, guilt. I read it every five years, and every time it's a different book. Do you read the Russian classics in Russian? Which writers do you like?

Lovecraft is almost my neighbor. He is from Providence, one hour from Boston. Young people buy his books in October, for Halloween. For me he's too dark, like Ligotti. But try one short story, "The Call of Cthulhu". If you don't like it after ten pages, stop. Life is short, and there are a lot of books.

Now Boethius. You say: they can't take your mind, but they can change your ideas, like the Sophists. Good point. Other people's opinions are everywhere. Socrates fights the Sophists all his life. But think about it: who decides which ideas stay in your mind? The Sophist talks, but you choose. For Boethius, that choice is the mind. They can change your opinions. Can they change your choice?

And what are you reading now?

Plato says hello. He sits on the top shelf all day and watches the people. Cats and philosophers: they watch, and they don't talk much.

Take care,
X

P.S. I enjoy our letters too. And your letters are getting longer every week.`,
gloss: [['lawyer','адвокат'],['fruit salad','фруктовый салат'],['clients','клиенты'],['shop window','витрина'],['it works','это работает'],['still','всё ещё'],['builder','строитель, создатель'],['freedom','свобода'],['guilt','вина'],['every five years','раз в пять лет'],['almost my neighbor','почти мой сосед'],['Good point.','Хорошая мысль. Верно подмечено.'],['everywhere','везде'],['fights … all his life','борется … всю жизнь'],['who decides','кто решает'],['which ideas stay','какие идеи остаются'],['choice','выбор'],['getting longer','становятся длиннее']]
},

write: {
task: 'Ответ Mr. X, 4 пункта по 2–3 предложения. 1) Русская классика: читаешь ли, какие писатели и книги (writers, books). 2) Его вопрос про Боэция: кто решает, какие идеи остаются в голове? Могут ли другие изменить твой выбор? 3) Что ты читаешь сейчас и о чём книга: There is a phantom…, he wants… (настоящее время). 4) Попробуешь ли Лавкрафта и почему. И один вопрос ему. Перед отправкой: найди каждое it и he и посмотри на глагол после (-s?); need, want, know без am / is / are; после чисел и one of слово с -s; content, information, music без -s.',
words: ['I read / I don\'t read Russian classics…', 'I think I decide…', 'Now I\'m reading… It\'s about…', 'I want to try… because…']
},

speak: {
task: '1 минута через Win+H: «Things I use every day». Вещи на столе и в комнате, сколько их, какие. Минимум 6 слов во множественном числе, хотя бы одно из people / children / feet / teeth / shelves, и одно неисчисляемое (money, music, coffee).',
plan: ['On my desk there are two…', 'I use my… every day.', 'I have a lot of… because…', 'I don\'t have any…', 'My favorite thing is… It\'s…']
},

think: `
<div class="rule"><b>Правило дня:</b> найди каждое it и he и посмотри на глагол после. Есть -s? Нет перед ним am / is / are? Две секунды на предложение.</div>
<p class="mute">Сократ и софисты. Софисты учили спорить так, чтобы победить, а не чтобы найти правду. Сократ всю жизнь задавал им вопросы. Mr. X спрашивает о том же, что и Боэций: мысли извне приходят всегда, но кто решает, какие из них оставить?</p>`
};
