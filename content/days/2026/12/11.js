/* 11 декабря 2026, пятница (день говорения). Источник: отчёт за 10.12 (64 из 110 мин, день закрыт; перевод 3/8, разминка 1/3, тест дня 12/14;
   повторение фраз и видео не сделаны, к повтору 73). Среда 09.12 пропущена, кроме слов.
   Ошибки: That's book about, read that, He is very waggy (про вещь → it), Sartr opinion (нет 's), the small book shop / in a shop, on mornings, in my shelves,
   one of my friend, to talking, Read Aristotle is, don't famous book, the final (= ending), may be, phylosophi, headfones.
   Чисто: you need (без are), listens to, on my street, content без -s, I don't know who is right.
   Тема монолога: Three things I love (книга, фильм, игра): it про названную вещь. */
export default {
type: 'regular',
id: '2026-12-11', date: '2026-12-11',
related: ['demonstratives/usage', 'articles-1/the', 'prepositions-1/time'],
title: 'It, Sartre’s и концовка',
focus: 'вещь уже названа → it · a впервые, the потом · Sartre’s opinion · in the morning, on the shelf · one of my friends · монолог 4-3-2',

fix: {ru:'(книгу ты уже назвал) Это книга об уловках в речи.', bad:"That's the book about tricks in speech, paralogisms and so on", a:["It's a book about tricks in speech.", "It's a book about speech tricks.", "It's a book about verbal tricks.", "It's a book about rhetorical tricks.", "It's a book about tricks in language.", "It's about tricks in speech."], note:"Две ошибки. 1) Книга уже названа → it, не that. 2) Ты объясняешь, что это за вещь, одна из многих → a book. The book = «та самая книга, которую мы оба знаем».", from:'письма Mr. X, 10 декабря'},

tasks: [
{block:'Монолог 4-3-2', min:20, d:`Тема: <b>«Three things I love: a book, a film, a game»</b>. Говори вслух, по таймеру: <b>4 минуты</b>, потом то же самое за <b>3</b>, потом за <b>2</b>. До третьего круга ничего не записывай. Встанешь, переходи к следующему пункту.<br><br>
План:<br>
1) <i>I want to talk about three things I love.</i><br>
2) Книга: <i>One of my favorite books is… It's about… The main character is… He wants…</i><br>
3) Фильм: <i>One of my favorite films is… It's… The ending is…</i><br>
4) Игра: <i>One of my favorite games is… In this game there are… I like it because…</i><br>
5) Кому посоветуешь: <i>I recommend it to people who like…</i><br>
6) Что общего: <i>These three things are different, but…</i><br><br>
Главное: назвал вещь один раз, дальше <b>it</b>. Третий круг надиктуй через Win+H и вставь в поле. Потом найди у себя <b>3 ошибки</b>. Проверь сначала: it вместо that и he, one of my + слово с -s, глагол после he / it с -s.`, field:'Текст третьего круга (2 минуты, Win+H):\n\n3 ошибки → как верно:\n1.\n2.\n3.', rows:9},
{block:'Видео: интенсив', min:20, d:`Infinity Train, <b>серия, на которой ты остановился, первые 4 минуты</b>. Полный цикл:<br>
1) без субтитров: что понял, одной фразой;<br>
2) с английскими субтитрами;<br>
3) по одной реплике с паузой: всё ли понятно;<br>
4) без субтитров ещё раз;<br>
5) выбери <b>3 реплики</b> и повтори каждую 5 раз с интонацией героя.<br><br>
Вчерашняя охота не сделана, поэтому одно место забираем сюда: найди реплику, где вещь уже названа и дальше идёт <b>it</b>.`, field:'Серия:\n\nПонял с первого раза (одна фраза):\n\n3 реплики для повтора:\n1.\n2.\n3.\n\nРеплика с it и что это за вещь:', rows:10}
],

warmup: [
{ru:'Моя мама готовит ужин каждый вечер.', a:['My mom cooks dinner every evening.', 'My mother cooks dinner every evening.', 'My mom makes dinner every evening.', 'My mother makes dinner every evening.', 'My mum cooks dinner every evening.', 'Every evening my mom cooks dinner.', 'My mom cooks dinner every night.'], topic:'present-simple/s', note:'Каждый вечер = привычка → cooks. Dinner без a.'},
{ru:'Кошка сейчас спит на полке.', a:['The cat is sleeping on the shelf now.', 'The cat is sleeping on the shelf right now.', 'Right now the cat is sleeping on the shelf.', 'Now the cat is sleeping on the shelf.', 'The cat is now sleeping on the shelf.', "The cat's sleeping on the shelf now."], topic:'prepositions-1/place', note:'Сейчас → is + -ing. На поверхности → on the shelf.'},
{ru:'Утром я не пью кофе.', a:["I don't drink coffee in the morning.", "In the morning I don't drink coffee.", "I don't drink coffee in the mornings.", "In the mornings I don't drink coffee.", 'I do not drink coffee in the morning.'], topic:'prepositions-1/time', note:'Утром и по утрам = in the morning. Drink глагол-действие → don\'t.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 10 декабря.</b> 64 минуты из 110. Модуль, письмо и пять своих предложений сделаны. Повторение фраз и видео не сделаны, тренажёр 7 минут из 20 и без цифр. Тест дня 12 из 14. Перевод 3 из 8, разминка 1 из 3.</p>
<p><b>Письмо тебе.</b> Начну с фразы, которую ты, наверное, не заметил: «They are different. I don't know who is right». Чистый английский, и это честная мысль о Сартре и Лиготти. Ты её не переводил, а сказал. Ещё ушли старые ошибки: пропуск am / is / are побеждён, а «you are need», «listens music» и «I have a cafe on my street» вчера не появились ни разу. Теперь прямо. Из пяти промахов в переводе почти все на мелочах: positing, in a shop, headfones, phylosophi. Ты знаешь эти слова, но нажимаешь «Проверить» раньше, чем перечитал. По неделе выходит 11 из 24, это 46%. Цель 70% переводами пятницы и субботы уже не взять: даже 16 из 16 дают 67%. Поэтому новая планка: 12 из 16 за два дня. И к повтору лежат 73 фразы. Задача на сегодня: начни с повторения, а перед каждой «Проверить» прочитай ответ один раз вслух.</p></div>

<h2>Главное: про вещь говорят it</h2>
<div class="fix"><span><s>You've got to read that</s> → <b>You've got to read it.</b></span><span class="mute">Книгу ты назвал в прошлом предложении: The Eternal Husband. Вещь уже названа → it. That показывает на что-то или отвечает на чужие слова: That's a good idea!</span></div>
<div class="fix"><span><s>That's book about…</s>, <s>That's the book about…</s> → <b>It's a book about tricks in speech.</b></span><span class="mute">Опять вещь уже названа → it. И a: ты объясняешь, что это такое, одна книга из многих. Это ошибка дня.</span></div>
<div class="fix"><span>(про магазин) <s>He is very waggy</s> → <b>It's very cozy.</b></span><span class="mute">По-русски магазин «он», а по-английски he только про людей и любимых животных. Магазин, книга, город → it. Уютный = cozy, слова waggy в этом значении нет.</span></div>
<div class="fix"><span><s>These are on of my favorite movies</s> → <b>It's one of my favorite movies.</b></span><span class="mute">Movies стоит во множественном, но говоришь ты про один фильм: one. Один → it's. На on вместо one и на TIt's ушло ещё две попытки: это спешка.</span></div>

<h2>Твоё возмущение: talking with you</h2>
<div class="fix"><span><s>phylosophi</s> → <b>I enjoy talking with you about philosophy.</b></span><span class="mute">Теперь видно, что случилось. Enjoy и with у тебя были верны, не совпало одно слово: philosophy. Phi-lo-so-phy: сначала i, в конце y. А сайт сравнил ответ с первым вариантом из списка и подсветил enjoy и with, хотя ошибки там не было. Talk to you и talk with you одинаково верны.</span></div>

<h2>Разбор: ошибка дня, разминка, повтор</h2>
<div class="fix"><span><b>You are an expert in psychology and you need to…</b></span><span class="mute">Обе старые ошибки исправлены сразу: an есть, are перед need нет. Не хватило только слова: развивать страницу = <b>grow</b> your page.</span></div>
<div class="fix"><span><s>There is the small book shop</s> → <b>There's a small bookshop on my street.</b></span><span class="mute">There is знакомит с новой вещью: «есть один магазин». Новая → a. The будет потом: The shop is very cozy. Зато there is вместо I have ты поставил верно с первого раза.</span></div>
<div class="fix"><span><s>on mornings</s> → <b>in the morning</b></span><span class="mute">Части дня: in the morning, in the afternoon, in the evening. Но at night. On только для дней: on Monday, on weekends. Listens to с предлогом to: впервые чисто.</span></div>
<div class="fix"><span><s>Read aristitle is difficult</s> → <b>Reading Aristotle is difficult but interesting.</b></span><span class="mute">Действие в начале, о котором что-то говорят → -ing: Reading is…, Learning is… Голое Read в начале звучит как приказ: «Читай!» Aristotle с большой буквы, в середине -to-.</span></div>
<div class="fix"><span>✓ <b>People don't change quickly.</b></span><span class="mute">27 ноября было faster. Теперь верно с первой попытки.</span></div>

<h2>Разбор: перевод и тест</h2>
<div class="fix"><span><s>creates content and positing it</s> → <b>creates content and posts it</b></span><span class="mute">Одно подлежащее, два глагола через and → оба в одной форме: creates and posts. -ing здесь ни при чём: нет is, и речь о том, что проект делает вообще.</span></div>
<div class="fix"><span><s>in a shop</s> → <b>in the shop</b></span><span class="mute">В русском предложении «в магазине» стоит первым: о магазине уже идёт речь, он известен → the.</span></div>
<div class="fix"><span><s>a new headfones</s> → <b>a new pair of headphones</b> или <b>new headphones</b></span><span class="mute">A = один, а headphones всегда множественное. Поэтому либо a pair of, либо совсем без a. И ph, как в phone: head + phones.</span></div>
<div class="fix"><span><s>I enjoy to talking</s> → <b>I enjoy talking</b></span><span class="mute">В тесте ты выбрал to talking, а в переводе сам написал enjoy talking. Верь переводу. После enjoy только -ing, to не нужно.</span></div>
<div class="fix"><span><s>One of my friends work</s> → <b>One of my friends works</b></span><span class="mute">Глагол смотрит на one, а не на friends. Один → -s.</span></div>

<h2>Разбор: письмо Mr. X</h2>
<div class="fix"><span><s>I recommend to you don't famous book Dostoevsky's</s> → <b>I recommend a less famous book by Dostoevsky, "The Eternal Husband".</b></span><span class="mute">1) Recommend + что: to you не нужно. Если очень хочется, оно идёт после вещи: recommend it to you. 2) Don't стоит только перед глаголом. Famous прилагательное → not famous или less famous. 3) «Книга Достоевского» = a book by Dostoevsky. By называет автора.</span></div>
<div class="fix"><span><s>the final is very good</s> → <b>the ending is very good</b></span><span class="mute">Ложный друг. Final = «финальный матч» или «последний». Концовка книги или фильма = <b>ending</b>.</span></div>
<div class="fix"><span><s>There is Sartr opinion but there is Ligotti opinion.</s> → <b>There's Sartre's opinion, and there's Ligotti's opinion.</b></span><span class="mute">Мнение чьё? Сартра → Sartre<b>'s</b>. Без 's слова просто стоят рядом. В том же письме ты написал Aristotle's верно. Проще: Sartre and Ligotti have different opinions.</span></div>
<div class="fix"><span>✓ <b>They are different. I don't know who is right.</b></span><span class="mute">Лучшее место письма. Порядок слов после I don't know идеальный: who is right.</span></div>
<div class="fix"><span>✓ <b>I am reading Aristotle's Sophistical Refutations now.</b></span><span class="mute">Am + reading для «сейчас» и 's у Аристотеля. Без ошибок.</span></div>
<div class="fix"><span>(слишком сложная лексика для меня, но я попробую) → <b>It's hard for me to write this in English, but I'll try.</b> или <b>I don't have the words for this yet, but I'll try.</b></span><span class="mute">Ты имел в виду: тебе трудно написать это по-английски, а не что у Аристотеля сложные слова. Трудно мне сделать что-то = It's hard for me to + глагол. I don't have the words = мне не хватает слов. I'll try = «я попробую», пока как готовая фраза.</span></div>
<div class="fix"><span><s>Aristotle wanted to structure all Sophistical tricks that you don't catch them</s> → <b>Aristotle wanted to describe all the sophists' tricks so that people don't fall for them.</b></span><span class="mute">1) «Чтобы» + новое подлежащее = <b>so that</b>. 2) Catch = «поймать». Попасться на уловку = <b>fall for</b> a trick. 3) Уловки чьи? Софистов → the sophists'. У слова на -s апостроф стоит в конце. The здесь относится к sophists, а не к tricks: the sophists = те самые софисты, конкретная группа людей во времена Аристотеля. Как the Greeks = древние греки. Без the (all sophists' tricks) тоже понятно, но звучит как «уловки любых софистов вообще».</span></div>
<div class="fix"><span><s>may be later I will read Lovecraft</s> → <b>Maybe later I'll read Lovecraft.</b></span><span class="mute">«Может быть» в начале = <b>maybe</b>, одно слово. May be раздельно = «может являться»: He may be at home.</span></div>
<div class="fix"><span>✓ <b>A lot of smart people like Lovecraft.</b></span><span class="mute">Smart без -s, people без -s, like без -s. Всё верно.</span></div>
<div class="fix"><span><s>What did you think about the film Fight Club</s> → <b>What do you think about the film Fight Club?</b></span><span class="mute">Did не ошибка: так спрашивают, когда знают, что человек фильм смотрел. Ты этого не знаешь → do. И вопросительный знак.</span></div>

<h2>Диктовка: «Things I use every day»</h2>
<div class="fix"><span>✓ <b>On my desk there are two pens. I use my mouse every day for work. I have a lot of books because I like reading.</b></span><span class="mute">Три предложения подряд без единой ошибки.</span></div>
<div class="fix"><span><s>My favorite thing is computer. It's the very useful thing.</s> → <b>My favorite thing is my computer. It's a very useful thing.</b></span><span class="mute">1) Перед computer нужно слово: my или the. Один предмет голым не ходит. 2) «Очень полезная вещь», одна из многих → a. The с very почти не встречается.</span></div>
<div class="fix"><span><s>In my room there aren't children</s> → <b>There aren't any children in my room.</b></span><span class="mute">В отрицании «нет никаких» = there aren't <b>any</b>.</span></div>
<div class="fix"><span><s>In one box there is my money.</s> → <b>My money is in a box.</b></span><span class="mute">There is знакомит с новой вещью. Деньги твои, известные → начинай с них: my money is… Money → is, это ты поставил верно.</span></div>

<h2>Пять своих предложений</h2>
<div class="fix"><span>✓ <b>There are a lot of shops on my street.</b> ✓ <b>I think people like meat.</b></span><span class="mute">Второе с юмором и без запятой после think. Оба чистые.</span></div>
<div class="fix"><span><s>One of my friend likes marvel heroes.</s> → <b>One of my friends likes Marvel heroes.</b></span><span class="mute">Один <i>из</i> друзей: друзей много → friends. Likes верно. Интересно: в тесте ты поставил friends и work, здесь friend и likes. Нужны оба -s: one of my friend<b>s</b> like<b>s</b>.</span></div>
<div class="fix"><span><s>glasses in my shelves</s> → <b>glasses on my shelves</b></span><span class="mute">На полке = on the shelf, это поверхность. In the box, in the bag: внутри.</span></div>
<div class="fix"><span><s>People need to automate posts content.</s> → <b>People need to automate posting content.</b></span><span class="mute">Need to automate верно, без are. Автоматизировать что? «Выкладывание контента» → posting content.</span></div>

<h2>Слова</h2>
<p class="mute">Узнал 15 из 23, написал 5 из 5. Definitely = «определённо», перевод верный. Пишется с -ite-: de-fin-ite-ly. Семь не угаданных сегодня погоняй первыми: already, crowd, decide, lawyer, guilt, enough, Sit tight.</p>`,

theory: `
<h2>1. «Это» и «он» про вещь = it</h2>
<table class="ex">
<tr><td>назвал вещь → it</td><td>I have a new lamp. <b>It's</b> very bright.</td></tr>
<tr><td>после глагола тоже it</td><td>This song is great. Listen to <b>it</b>!</td></tr>
<tr><td>ответ на чужие слова → that</td><td>— I have a new job! — <b>That's</b> wonderful!</td></tr>
<tr><td>показываешь рядом → this</td><td><b>This</b> is my passport.</td></tr>
</table>
<div class="trap">Тест за секунду: можно заменить «это» на название вещи? «Лампа очень яркая» — да → it.</div>

<h2>2. A впервые, the потом</h2>
<table class="ex">
<tr><td>знакомство</td><td>There's <b>a</b> gym in my building.</td></tr>
<tr><td>уже известно</td><td><b>The</b> gym is free for us.</td></tr>
</table>
<p class="mute">После there is почти всегда a, а не the: ты только вводишь новую вещь.</p>

<h2>3. Чей? Имя + 's</h2>
<table class="ex">
<tr><td>человек</td><td>Kafka<b>'s</b> letters · my brother<b>'s</b> car</td></tr>
<tr><td>автор книги</td><td>a novel <b>by</b> Kafka</td></tr>
</table>
<p class="mute">Порядок обратный русскому: «машина брата» → brother's car. Перед именем the не ставят.</p>

<h2>4. Утром и на полке</h2>
<table class="ex">
<tr><td>части дня: in the</td><td>in the morning · in the afternoon · in the evening · <b>но</b> at night</td></tr>
<tr><td>дни: on</td><td>on Monday · on weekends</td></tr>
<tr><td>поверхность: on</td><td>on the table · on the wall</td></tr>
<tr><td>внутри: in</td><td>in the drawer · in the bag</td></tr>
</table>

<h2>5. Recommend и концовка</h2>
<table class="ex">
<tr><td>recommend + что</td><td>I recommend this café.</td></tr>
<tr><td>recommend + что + to кому</td><td>I recommend it to all my friends.</td></tr>
<tr><td>концовка</td><td>a happy ending <span class="mute">(не final)</span></td></tr>
</table>`,

quiz: [
{q:'Try my soup! ___ very hot, so eat slowly.', ru:'Попробуй мой суп! Он очень горячий, ешь медленно.', err:'it-thing', a:"It's", w:{
 "It's":'Суп уже назван → it. И is, потому что hot прилагательное.',
 "That's":'That отвечает на чужие слова или показывает вдаль. Суп ты сам только что назвал → it.',
 "He's":'По-русски суп «он», по-английски вещь → it.',
 'It':'Нет is: hot не глагол.',
 'Is':'Нет подлежащего. По-английски it выбросить нельзя.',
 "They're":'Суп один → it.',
 "There's":'There\'s = «где-то есть». Здесь ты описываешь суп.'}},

{q:'This song is beautiful. Play ___ again, please!', ru:'Эта песня красивая. Включи её ещё раз!', err:'it-thing', a:'it', w:{
 'it':'Песня уже названа → it, и после глагола тоже.',
 'that':'Твоя ошибка «read that». Вещь только что названа → it.',
 'her':'По-русски песня «она», но her только про людей. Вещь → it.',
 'its':'Its = «её, его» (чей). Нужно «её» (что) → it.',
 "it's":'It\'s = it is. После play глагол is не нужен.',
 '—':'Play требует, что включить. Без it фраза обрывается.',
 'them':'Песня одна → it.'}},

{q:'There is ___ old piano in the hotel.', ru:'В отеле есть старое пианино.', err:'article-the', a:'an', w:{
 'an':'There is вводит новую вещь → a / an. Old с гласного звука → an.',
 'a':'Перед гласным звуком (old) a превращается в an.',
 'the':'Твоя ошибка «There is the small book shop». Вещь новая, её ещё не называли.',
 '—':'Пианино одно → нужен артикль.',
 'this':'This = «вот это, рядом». С «есть» не сочетается.',
 'any':'Any ставят в вопросах и отрицаниях.'}},

{q:"There's a café and a bakery near the station. ___ bakery is always busy.", ru:'У вокзала есть кафе и пекарня. В пекарне всегда много людей.', err:'article-the', a:'The', w:{
 'The':'Пекарня уже названа в первом предложении → the.',
 'A':'A знакомит с новой вещью. С пекарней мы уже знакомы.',
 'An':'Bakery с согласного звука, и вещь уже известна → the.',
 '—':'Один предмет без артикля не ходит.',
 'These':'These для нескольких, пекарня одна.',
 'Any':'Any = «любая». Речь о конкретной, уже названной.',
 'Its':'Its = «его, её»: чья пекарня? Здесь такого смысла нет.'}},

{q:'What is ___ opinion about art?', ru:'Каково мнение Платона об искусстве?', err:'poss-s', a:"Plato's", w:{
 "Plato's":'Мнение чьё? Платона → имя + \'s.',
 'Plato':'Без \'s два слова просто стоят рядом. Твоя ошибка «Sartr opinion».',
 'Platos':'-s без апострофа = «несколько Платонов».',
 "the Plato's":'Перед именем the не ставят.',
 "Platos'":'Апостроф после s = «нескольких Платонов».',
 'of Plato':'Of стоял бы после: the opinion of Plato. Перед словом ставят Plato\'s.',
 'Plato is':'«Платон есть мнение» не имеет смысла.'}},

{q:'One of my brothers ___ in Hamburg.', ru:'Один из моих братьев живёт в Гамбурге.', err:'ps-s', a:'lives', w:{
 'lives':'Подлежащее one → один → lives.',
 'live':'Глагол смотрит на one, а не на brothers. Твоя вчерашняя ошибка в тесте.',
 'is live':'Is + глагол: два главных глагола.',
 'is lives':'Is лишнее, lives уже глагол.',
 'are live':'Are для многих, и два глагола подряд не стоят.',
 'living':'Без is -ing не работает.',
 'livs':'Пишется live → lives, e остаётся.'}},

{q:'One of my ___ plays the piano.', ru:'Одна из моих соседок играет на пианино.', err:'plural-noun', a:'neighbors', w:{
 'neighbors':'Одна из многих → после one of my множественное.',
 'neighbor':'Твоя ошибка «one of my friend». Выбираешь из нескольких → -s.',
 "neighbor's":'Апостроф = «чей». Здесь просто много соседей.',
 'a neighbor':'My и a вместе не стоят, и нужно множественное.',
 'neighbores':'После r просто -s.',
 'the neighbors':'My и the вместе не стоят: два указателя.'}},

{q:'There are two old lamps ___ the shelf.', ru:'На полке стоят две старые лампы.', err:'prep', a:'on', w:{
 'on':'Полка = поверхность → on.',
 'in':'In = внутри: in the box. Твоя ошибка «in my shelves».',
 'at':'At = у точки: at the door.',
 'to':'To = направление. Лампы никуда не идут.',
 'of':'Of = «чего-то», место оно не показывает.',
 'with':'With = «вместе с».',
 'for':'For = «для». Лампы стоят на полке → on.'}},

{q:'My brother goes to the gym ___.', ru:'Мой брат ходит в зал по утрам.', err:'prep', a:'in the morning', w:{
 'in the morning':'Части дня → in the: in the morning, in the evening.',
 'on mornings':'On для дней: on Mondays. Твоя ошибка из разминки.',
 'at morning':'At бывает с night: at night. С morning → in the.',
 'in morning':'Пропущен the: in the morning.',
 'on the morning':'On the morning только с датой: on the morning of May 5.',
 'at the morning':'С morning нужен in.',
 'by mornings':'Русское «по» здесь не by, а in the.'}},

{q:'My girlfriend enjoys ___ old postcards.', ru:'Моей девушке нравится собирать старые открытки.', err:'verb-verb', a:'collecting', w:{
 'collecting':'После enjoy только -ing.',
 'collect':'Два глагола подряд без связки не ставят.',
 'to collect':'С like можно, с enjoy нельзя.',
 'to collecting':'Твой вчерашний выбор «to talking». To здесь лишнее.',
 'collects':'-s уже есть у enjoys. Второй глагол → -ing.',
 'is collecting':'Is лишнее: главный глагол уже есть, это enjoys.'}},

{q:'___ long books in English is hard.', ru:'Читать длинные книги на английском трудно.', err:'ing-subject', a:'Reading', w:{
 'Reading':'Действие стоит на месте подлежащего → -ing.',
 'Read':'Голый глагол в начале = приказ «Читай!». Твоя ошибка «Read Aristotle is».',
 'Reads':'-s только после he / she / it, а здесь подлежащее само действие.',
 'I read':'Тогда два глагола: I read… is. Предложение ломается.',
 'Is reading':'Is уже стоит дальше, и это не вопрос.',
 'To reading':'To + -ing здесь не бывает.',
 'The read':'Read не предмет. Действие как предмет → reading.'}},

{q:'I love this novel, but the ___ is very sad.', ru:'Я люблю этот роман, но концовка очень грустная.', err:'false-friend', a:'ending', w:{
 'ending':'Концовка книги или фильма = ending.',
 'final':'Ложный друг. The final = финальный матч.',
 'finish':'Finish = финиш гонки.',
 'last':'Last = «последний», после него нужно слово: the last page.',
 'finally':'Finally = «наконец-то».',
 'endings':'Концовка одна, и дальше стоит is.',
 'finishing':'Finishing = «завершение» как процесс, не концовка истории.'}},

{q:'Какое предложение верное?', ru:'Я рекомендую не очень известный фильм.', err:'do-be', a:'I recommend a less famous film.', w:{
 'I recommend a less famous film.':'Recommend + что. Less famous = «менее известный».',
 "I recommend a don't famous film.":'Don\'t стоит только перед глаголом. Famous прилагательное.',
 'I recommend to you a less famous film.':'После recommend сразу вещь. To you только в конце.',
 'I recommend less famous film.':'Фильм один → a.',
 "I'm recommend a less famous film.":'Am + глагол: два глагола.',
 'I recommend a less famous films.':'A только с одним: a film.',
 'I recommending a less famous film.':'Без am -ing не работает.'}},

{q:'___ he is at home.', ru:'Может быть, он дома.', hint:'одно слово в начале предложения', err:'typos', a:'Maybe', w:{
 'Maybe':'«Может быть» в начале = maybe, слитно.',
 'May be':'Раздельно = глагол «может являться»: He may be at home. В начале → maybe.',
 'Can be':'Can be = «может бывать». В начале фразы так не говорят.',
 'May':'May he is: два глагола подряд ломают фразу.',
 'Be':'Be здесь ничего не значит.',
 'Is maybe':'Is уже стоит после he.'}},

{q:'Какое предложение верное?', ru:'Мои ключи в сумке.', err:'article-the', a:'My keys are in the bag.', w:{
 'My keys are in the bag.':'Ключи известные, твои → начинай с них.',
 'In the bag there are my keys.':'There are знакомит с новой вещью. My keys известны. Твоя фраза «there is my money».',
 'My keys is in the bag.':'Ключей много → are.',
 'My keys in the bag.':'Нет глагола: are.',
 'My keys are on the bag.':'On = сверху на сумке. Внутри → in.',
 'The my keys are in the bag.':'The и my вместе не стоят.',
 'My key are in the bag.':'Key один, а are для многих.'}}
],

phrases: [
{en:'I highly recommend it.', ru:'Очень советую.', note:'recommend + it, вещь уже названа', tag:'книги и кино'},
{en:"It's not for everyone.", ru:'Это на любителя. (не для всех)', note:'про книгу, фильм, игру, которую уже назвали → it', tag:'книги и кино'},
{en:"I'll give it a try.", ru:'Я попробую.', note:"I'll = I will, пока как готовая фраза: «но я попробую» из твоего письма", tag:'действия'}
],

vocab: [
{en:'ending', pos:'n', tag:'книги и кино', ru:'концовка, финал (книги, фильма)', src:'твоё письмо', ex:'The ending of the book is a surprise.'},
{en:'recommend', pos:'v', tag:'действия', ru:'рекомендовать, советовать', src:'твоё письмо', ex:'I recommend this café.'},
{en:'famous', pos:'adj', tag:'книги и кино', ru:'известный, знаменитый', src:'твоё письмо', ex:"It isn't a famous book."},
{en:'trick', pos:'n', tag:'мысль', ru:'уловка, трюк', src:'письмо Mr. X', ex:'Aristotle describes thirteen tricks.'},
{en:'meaning', pos:'n', tag:'мысль', ru:'значение, смысл', src:'письмо Mr. X', ex:'One word has two meanings.'},
{en:'argument', pos:'n', tag:'мысль', ru:'спор; довод', src:'письмо Mr. X', ex:'He changes the meaning in the middle of the argument.'},
{en:'honest', pos:'adj', tag:'чувства', ru:'честный', src:'письмо Mr. X', ex:"That's an honest answer."},
{en:'invisible', pos:'adj', tag:'место', ru:'невидимый', src:'письмо Mr. X', ex:'The strings are invisible.'},
{en:'angry', pos:'adj', tag:'чувства', ru:'злой, сердитый', src:'письмо Mr. X', ex:'The book is angry and funny.'},
{en:'coat', pos:'n', tag:'дом и город', ru:'пальто', src:'письмо Mr. X', ex:'Plato is sleeping on her coat.'},
{en:'so that', pos:'conj', tag:'связки', ru:'чтобы (дальше новое подлежащее)', src:'твоё письмо', ex:"I write new words down so that I don't forget them."},
{en:'fall for a trick', pos:'phr', tag:'мысль', ru:'попасться на уловку', src:'твоё письмо', ex:"Smart people fall for this trick too."},
{en:'probably', pos:'adv', tag:'связки', ru:'наверное, вероятно', src:'частотные', ex:"He's probably at home."}
],

translate: [
{ru:'Рядом с моим офисом есть парк. Он очень тихий.', a:["There's a park near my office. It's very quiet.", 'There is a park near my office. It is very quiet.', "There's a park next to my office. It's very quiet.", 'There is a park next to my office. It is very quiet.', "There's a park by my office. It's very quiet.", "Near my office there's a park. It's very quiet.", 'Near my office there is a park. It is very quiet.', "There's a park near my office, it's very quiet.", "There's a park near my office and it's very quiet."], note:'Новая вещь → there\'s a park. Дальше парк назван → it, не he.'},
{ru:'Я рекомендую этот фильм. Концовка очень хорошая.', a:['I recommend this movie. The ending is very good.', 'I recommend this film. The ending is very good.', 'I recommend this movie. The ending is great.', 'I recommend this film. The ending is great.', 'I recommend this movie. The ending is really good.', 'I recommend this film. The ending is really good.', 'I recommend this movie, the ending is very good.', 'I recommend this film, the ending is very good.', "I recommend this movie. It has a very good ending.", "I recommend this film. It has a very good ending."], note:'Recommend + что, без to. Концовка этого фильма, известная → the ending.'},
{ru:'Один из моих друзей живёт в Берлине.', a:['One of my friends lives in Berlin.', 'A friend of mine lives in Berlin.'], note:'One of my friends (много) + lives (один). Оба -s нужны.'},
{ru:'Мне нравятся идеи Сартра, но они сложные.', a:["I like Sartre's ideas, but they're difficult.", "I like Sartre's ideas but they're difficult.", "I like Sartre's ideas, but they're hard.", "I like Sartre's ideas but they're hard.", "I like Sartre's ideas, but they are complicated.", "I like Sartre's ideas, but they're complex."], note:'Идеи чьи? Сартра → Sartre\'s. Идей много → they\'re.'},
{ru:'Мой телефон на полке.', a:['My phone is on the shelf.', "My phone's on the shelf.", 'My phone is on a shelf.', 'My phone is on my shelf.'], note:'На поверхности → on. Тире и пропуск «есть» → is.'},
{ru:'Моей сестре нужны новые очки.', a:['My sister needs new glasses.', 'My sister needs a new pair of glasses.', 'My sister needs some new glasses.'], note:'Sister = she → needs, без is. Glasses всегда множественное → без a.'},
{ru:'По утрам она пишет посты для Instagram.', a:['She writes posts for Instagram in the morning.', 'In the morning she writes posts for Instagram.', 'She writes posts for Instagram in the mornings.', 'In the mornings she writes posts for Instagram.', 'She writes Instagram posts in the morning.', 'In the morning she writes Instagram posts.', 'She writes Instagram posts in the mornings.', 'In the mornings she writes Instagram posts.', 'She writes posts for Instagram every morning.', 'Every morning she writes posts for Instagram.'], note:'Привычка, she → writes. По утрам = in the morning.'},
{ru:'Я не знаю, кто прав, но это интересный вопрос.', a:["I don't know who is right, but it's an interesting question.", "I don't know who's right, but it's an interesting question.", "I don't know who is right, but this is an interesting question.", "I don't know who's right, but this is an interesting question.", "I don't know who is right, but that's an interesting question.", "I don't know who's right, but that's an interesting question."], note:'Who is right: порядок обычный, как в твоём письме. Interesting с гласного → an.'}
],

letter: {
from: 'Mr. X',
text: `Hi!

The Eternal Husband! I know this book. It's short, it's strange, and not many people read it. I have one old copy in the shop, on the bottom shelf. Now it's on my desk, next to my coffee. You're right about the ending. Nobody learns anything, and everything starts again. That's very Dostoevsky.

You say: Sartre and Ligotti are different, and you don't know who is right. That's an honest answer. For Sartre, we are always free. Even when we don't choose, that's a choice too. For Ligotti, we are puppets, and the strings are invisible. So here is my question. You sit down and study English every day. Is it your choice, or is it the strings?

And you're reading Sophistical Refutations! It's a hard book, even for me. Aristotle describes thirteen tricks. My favorite is very simple: one word has two meanings, and the speaker changes the meaning in the middle of the argument. You can see it on the internet every day. Don't worry about the difficult words. You already know the ideas, and the words come later.

Fight Club? I know it as a book by Chuck Palahniuk. Young people buy it all the time. It's angry and funny, and the ending is a surprise. I like one idea in it: you don't own your things, your things own you. But I don't like the fights. I'm a man with a cat. What is this film about, for you?

Some news from the shop. The young woman is here again! She's sitting by the window with a new book, and there are two cups of coffee on the table. Plato is sleeping on her coat. He doesn't sleep on my coat. Never.

Take care,
X

P.S. No Lovecraft today. It's dark in Boston at four in the afternoon, and that's enough horror for me.`,
gloss: [['strange','странный'],['copy','экземпляр (книги)'],['bottom shelf','нижняя полка'],['Nobody learns anything','Никто ничему не учится'],['everything starts again','всё начинается снова'],['an honest answer','честный ответ'],['puppets','марионетки'],['strings','нити, верёвочки'],['invisible','невидимый'],['sit down','садиться'],['describes','описывает'],['thirteen tricks','тринадцать уловок'],['meaning','значение'],['in the middle of the argument','посреди спора'],['all the time','постоянно'],['own','владеть'],['by the window','у окна'],['coat','пальто'],['at four in the afternoon','в четыре часа дня']]
},

write: {
task: 'Ответ Mr. X, 4 пункта по 2–3 предложения. 1) Его вопрос: ты учишь английский каждый день. Это твой выбор или нити? Почему? 2) Уловки: какую уловку ты видишь в интернете или в споре? Один простой пример. 3) «Бойцовский клуб»: о чём этот фильм для тебя, что тебе в нём нравится, какая концовка. 4) The Eternal Husband: кто главный герой и почему ты советуешь эту книгу. В конце один вопрос ему, со знаком вопроса. Перед отправкой найди каждое that и he. Это вещь, которую ты уже назвал? Тогда it.',
words: ["I think it's my choice because…", 'People often say…, but…', "It's a film about…", 'The main character is… He wants…', 'I recommend it because…']
},

speak: {
task: '1 минута через Win+H: «My shelf». Что стоит на полке или на столе, чьи это вещи, какая из них любимая. Минимум три раза it про названную вещь, один раз on the shelf и один раз чей-то предмет с \'s (my friend\'s…).',
plan: ['On my shelf there are…', 'One of my books is… It\'s about…', 'This is my friend\'s… It\'s…', 'My favorite thing is my… I use it…', 'In the evening I…']
},

think: `
<div class="rule"><b>Правило дня:</b> перед «Проверить» прочитай ответ один раз вслух. Вчера четыре промаха из пяти в переводе нашлись бы так за три секунды.</div>
<p class="mute">Сартр: мы «обречены быть свободными», и даже отказ выбирать уже выбор. Лиготти: свобода нам только кажется, мы марионетки, которые узнали о нитях. Аристотель в споре спросил бы иначе: одинаково ли вы оба понимаете слово «свобода»? Если нет, это та самая первая уловка: одно слово, два значения.</p>`
};
