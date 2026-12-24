/* 25 декабря 2026, пятница, Рождество. Отчёт 24.12: 29 мин из 63, ошибка дня 1/1, разминка 2/3, повтор 1/2, перевод 3/8, тест 10/14,
   темы 90 / 100 / 92%. Письмо, говорение, слова и чтение не сделаны. Ошибки: Is there park, There are no salt, There are two brothers (= у меня есть),
   There is all everything, пропущено «в городе»; в тесте There is a lift…?, Is there the lift?, a butter, This books is.
   Чисто: is нигде не пропал, really like, at night, on Fridays. Опечатки: vimpire, facory.
   Тема: can, следующая по дорожной карте (новый файл can.js). Сегодня idea, negative, questions; mix — в следующий модуль.
   Слова: три последних из запаса (art, everything, title) и три из письма. Письмо: коробка открыта, даритель — Анна. */
export default {
type: 'regular',
id: '2026-12-25', date: '2026-12-25',
related: ['can/idea', 'can/negative', 'can/questions'],
title: 'Can: умею, могу, можно',
focus: 'can + голый глагол · не получается → can\'t · вопрос → Can you…? без do',

fix: {ru:'У меня есть два брата.', bad:'There are two brothers.', a:['I have two brothers.', 'I have got two brothers.', "I've got two brothers."], note:'«У меня есть» → I have. There are говорит, что они есть где-то, и нужно место.', from:'перевода, 24 декабря'},

plan: {theme:'Рождество: новая тема can, 55 минут', note:'Письмо стоит вторым, пока есть силы. Вчерашние долги сняты, догонять ничего не нужно.', blocks:[
  {min:25, t:'Модуль дня: can / can\'t', d:'Разбор → теория → тест дня → разминка → 8 переводов.', g:'grammar', href:'#/day/next'},
  {min:15, t:'Mr. X: письмо + говорение', d:'Он открыл коробку. Ответить письмом из 5 частей, потом 1 минута голосом через Win+H.', g:'writing', href:'#/day/let'},
  {min:8, t:'Повторение фраз', d:'Норма карточек. Не вспомнил — скажи вслух 3 раза.', g:'srs', href:'#/review'},
  {min:7, t:'Слова', d:'Только норма тренажёра. Вчера был пропуск, поэтому на две минуты больше.', href:'#/vocab'},
]},

tasks: [
{block:'Сверх плана: монолог 4-3-2', min:15, d:`Тема: <b>«A person I know: what can he or she do?»</b> Возьми друга, маму, брата или героя игры. Говори вслух по таймеру: <b>4 минуты</b>, потом то же за <b>3</b>, потом за <b>2</b>. Встанешь — переходи к следующему пункту.<br><br>
1) Кто это: <i>I want to talk about… He is my… / She is my…</i><br>
2) Что умеет: <i>He can… He can also…</i><br>
3) Что делает очень хорошо: <i>He can … very well.</i><br>
4) Чего не умеет: <i>But he can't…</i><br>
5) Чему ты хочешь у него научиться: <i>I want to learn to…</i><br><br>
Третий круг надиктуй через Win+H и вставь в поле. Найди у себя <b>3 ошибки</b>. Сначала проверь глагол после can: нет ли to или -s.`, field:'Текст третьего круга (2 минуты, Win+H):\n\n3 ошибки → как верно:\n1.\n2.\n3.', rows:9},
{block:'Сверх плана: видео', min:15, d:`Infinity Train, следующие 4 минуты с того места, где ты остановился.<br>
1) Без субтитров: что понял, одной фразой. 2) С английскими субтитрами. 3) Ещё раз без субтитров.<br>
Охота: выпиши 2 реплики с <b>can</b> или <b>can't</b>. Послушай, как звучит can: коротко, почти «кн».`, field:'Серия и минуты:\n\nПонял с первого раза:\n\nРеплики с can / can\'t:\n1.\n2.', rows:7}
],

warmup: [
{ru:'В бутылке нет воды.', a:['There is no water in the bottle.', "There's no water in the bottle.", "There isn't any water in the bottle.", 'There is not any water in the bottle.'], topic:'there-is/negative', note:'Воду не считают → is, как у соли вчера.'},
{ru:'Рядом с моим домом есть аптека.', a:['There is a pharmacy near my house.', "There's a pharmacy near my house.", 'There is a pharmacy near my home.', "There's a pharmacy near my home.", 'There is a pharmacy next to my house.', "There's a pharmacy next to my house.", 'There is a drugstore near my house.', "There's a drugstore near my house."], topic:'there-is/idea', note:'Аптека одна, её считают → a.'},
{ru:'У моей сестры есть собака и две кошки.', a:['My sister has a dog and two cats.', 'My sister has got a dog and two cats.'], topic:'there-is/vs', note:'«У кого-то есть» → has. There is тут не подходит.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 24 декабря.</b> 29 минут при плане 63. Тема there is закрыта: разделы 90%, 100% и 92% с первой попытки. Перевод снова 3 из 8, тест дня 10 из 14. Письмо, говорение, слова и чтение остались пустыми.</p>
<p><b>Письмо тебе.</b> Вчера я просил одно: перед «Проверить» найти глагол. Ты это сделал. В переводе, разминке и ошибке дня is и are не пропали ни разу, а в трёх отчётах до этого пропадали. Ещё одно: 30 ноября ты писал «He like read at nights», вчера с первой попытки написал He likes reading at night. Теперь честно. Модуль ты прошёл за 16 минут, и четыре промаха в тесте похожи на спешку: «This books is» ты сам не пропустил бы в чужом тексте. И письма нет, а именно в письмах твой английский растёт быстрее всего. Сочельник, понимаю, долг снят. Задача на сегодня: письмо Mr. X сразу после модуля, пока есть силы. Он наконец открыл коробку.</p></div>

<h2>«У меня есть» и «где-то есть»</h2>
<div class="fix"><span><span class="was"><s>There are</s> two brothers</span> → <span class="now"><b>I have</b> two brothers.</span></span><span class="mute">There are two brothers = «имеются два брата», и непонятно, где и чьи. В русской фразе есть «у меня» → хозяин есть → I have. Проверка: есть «у меня, у тебя, у неё» → have / has. Есть место → there is.</span></div>
<div class="fix"><span><span class="was">There is <s>all</s> everything I need <i class="miss">∧</i></span> → <span class="now">There is everything I need <b>in this shop</b>.</span></span><span class="mute">All и everything — оба «всё», нужно одно. И пропало «в этом магазине».</span></div>
<p>Твой второй вариант очень хороший: <b>This shop has everything I need.</b> Так говорят носители. Магазин здесь «хозяин» своих товаров, поэтому has подходит.</p>

<h2>is или are, a или без a</h2>
<div class="fix"><span><span class="was">There <s>are</s> no salt in my soup</span> → <span class="now">There <b>is</b> no salt in my soup.</span></span><span class="mute">Соль не считают штуками → is. Слово no ничего не меняет, смотри на salt.</span></div>
<div class="fix"><span><span class="was">Is there <i class="miss">∧</i> park near your house?</span> → <span class="now">Is there <b>a</b> park near your house?</span></span><span class="mute">Парк один, парки считают → a. Позавчера было то же самое: Is there window. После Is there почти всегда идёт a или any.</span></div>
<div class="fix"><span><span class="was">There is <s>a</s> butter on the bread</span> → <span class="now">There is butter on the bread.</span></span><span class="mute">Тест. Масло — вещество, как соль и молоко → без a.</span></div>
<table class="ex">
<tr><td>можно сказать «два …»</td><td>парк, окно, лифт → Is there <b>a</b> … ?</td></tr>
<tr><td>«два …» звучит странно</td><td>соль, масло, вода → без a, глагол <b>is</b></td></tr>
</table>

<h2>Вопросы</h2>
<div class="fix"><span><span class="was"><s>There is</s> a lift in this building?</span> → <span class="now"><b>Is there</b> a lift in this building?</span></span><span class="mute">Тест. В русском вопрос делает интонация, порядок слов тот же. В английском вопрос делает порядок: is вперёд.</span></div>
<div class="fix"><span><span class="was"><s>Is there</s> the lift? — It's next to the stairs.</span> → <span class="now"><b>Where is</b> the lift?</span></span><span class="mute">Тест. В ответе названо место, значит, спрашивали «где». Второй знак — the: лифт уже известен.</span></div>

<h2>Мелкое</h2>
<div class="fix"><span><span class="was">There is a small museum <i class="miss">∧</i>. It's very old</span> → <span class="now">There is a small museum <b>in town</b>. It's very old.</span></span><span class="mute">Конструкция верная, пропущено «в городе». In town без артикля — так и говорят.</span></div>
<div class="fix"><span><span class="was">This <s>books</s> is about a king</span> → <span class="now">This <b>book</b> is about a king.</span></span><span class="mute">Тест. This — одна вещь → book. Правило знаешь, это спешка.</span></div>
<p class="mute">Опечатки: <s>vimpire</s> → vampire, <s>facory</s> → factory. Слова ты знаешь.</p>`,

theory: `
<h2>Одно слово вместо трёх</h2>
<p>Ты уже встречал can в письмах и просьбах. Теперь вся система целиком. В русском три слова, в английском одно.</p>
<table class="ex">
<tr><td>умею</td><td>I can <b>cook</b> rice.</td></tr>
<tr><td>могу, получается</td><td>I can <b>meet</b> you at five.</td></tr>
<tr><td>можно, разрешено</td><td>You can <b>smoke</b> outside.</td></tr>
</table>

<h2>После can глагол голый</h2>
<p>Голый глагол — такой, как в словаре. Без to, без -s, без -ing. И сам can не меняется: у he и she он тот же.</p>
<table class="ex">
<tr><td>обычный глагол</td><td>She <b>paints</b> houses.</td></tr>
<tr><td>с can</td><td>She can <b>paint</b> houses.</td></tr>
</table>
<div class="trap"><s>She can paints</s> · <s>She cans paint</s> · <s>She can to paint</s>. Окончание -s и слово to после can исчезают.</div>
<p><b>Почему в want to есть to, а тут нет?</b> Can — особый глагол, помощник. Он сам ничего не называет, только добавляет «могу». Поэтому второй глагол стоит к нему вплотную.</p>
<table class="ex">
<tr><td>хочу</td><td>I want <b>to</b> dive.</td></tr>
<tr><td>могу</td><td>I can dive.</td></tr>
</table>

<h2>Нет глагола-действия? Ставь be</h2>
<p>Правило «в каждом предложении есть глагол» работает и здесь. Am / is / are после can превращаются в <b>be</b>.</p>
<table class="ex">
<tr><td>Море холодное.</td><td>The sea <b>is</b> cold.</td></tr>
<tr><td>Море бывает холодным.</td><td>The sea can <b>be</b> cold.</td></tr>
</table>

<h2>Нет: can't</h2>
<p>Can отрицает сам себя. Don't и doesn't ему не нужны.</p>
<div class="trap"><s>I don't can dive</s> → I can't dive. <s>He doesn't can</s> → He can't.</div>
<p>Русское «не» бывает двух видов. Вставь «могу» и проверь смысл.</p>
<table class="ex">
<tr><td>Не вижу экран. (= не могу разглядеть)</td><td>I <b>can't</b> see the screen.</td></tr>
<tr><td>Не смотрю телевизор. (= не хочу, привычка)</td><td>I <b>don't</b> watch TV.</td></tr>
</table>
<p>10 декабря ты написал о Боэции: они <s>don't take</s> your mind. Это тот же случай. «Не могут забрать» → they <b>can't</b> take your mind.</p>

<h2>Вопрос: can вперёд</h2>
<p>Работает так же, как вчерашнее Is there: помощник переходит на первое место. Do не нужен.</p>
<table class="ex">
<tr><td>утверждение</td><td>Your cat can jump.</td></tr>
<tr><td>вопрос</td><td><b>Can your cat</b> jump?</td></tr>
<tr><td>ответ</td><td>Yes, it can. / No, it can't.</td></tr>
<tr><td>где, что, как</td><td>What <b>can we</b> cook today?</td></tr>
</table>
<div class="trap">В русском «Где можно поесть?» человека нет. В английском он обязателен: Where can <b>I</b> eat? А <s>Where I can eat?</s> — порядок утверждения.</div>

<h2>Can I или Can you</h2>
<table class="ex">
<tr><td>действую я (можно мне?)</td><td>Can <b>I</b> use your phone?</td></tr>
<tr><td>действуешь ты (сделай, пожалуйста)</td><td>Can <b>you</b> turn on the light?</td></tr>
</table>

<h2>Как слышно</h2>
<p>Can в речи короткое, «кн». Can't длинное и под ударением, а t почти не слышно. Лови силу слова, а не букву t.</p>

<h2>Алгоритм</h2>
<div class="rule"><ol class="alg">
<li>«Умею, могу, можно» → can. «Не получается, нельзя» → can't. «Просто не делаю» → don't.</li>
<li>После can голый глагол: без to, -s, -ing. Нет действия → be.</li>
<li>Вопрос → can перед I, you, he. Без do.</li>
<li>Перед «Проверить» — как вчера: найди глагол, потом посмотри, нужен ли a.</li>
</ol></div>`,

quiz: [
{hint:'Подсказка: какой глагол стоит после can?', q:'My little sister can ___ to one hundred.', ru:'Моя младшая сестра умеет считать до ста.', err:'can', a:'count', w:{
  count:'После can голый глагол.',
  counts:'-s после can исчезает, даже с she.',
  'to count':'После can нет to.',
  counting:'-ing после can не ставят.',
  'is count':'Is тут лишний.',
  counted:'Это прошедшая форма. После can голый глагол.'}},
{hint:'Подсказка: он не хочет или у него не получается?', q:'The bag is too heavy. He ___ it.', ru:'Сумка слишком тяжёлая. Он не может её поднять.', err:'can', a:"can't lift", w:{
  "can't lift":'Не получается → can\'t + голый глагол.',
  "doesn't lift":'= «он её не поднимает» (не хочет). А тут не получается.',
  "doesn't can lift":'Doesn\'t и can вместе не ставят.',
  "can't lifts":'После can\'t нет -s.',
  "can't to lift":'После can\'t нет to.',
  "isn't lift":'Is и lift вместе не ставят.'}},
{hint:'Подсказка: какой вопрос строится без do?', q:'Как спросить «Ты умеешь ездить верхом?»', err:'can', a:'Can you ride a horse?', w:{
  'Can you ride a horse?':'Can вперёд, глагол голый, лошадь одна → a.',
  'Do you can ride a horse?':'Do лишний: can сам строит вопрос.',
  'You can ride a horse?':'Порядок утверждения.',
  'Can you to ride a horse?':'После can нет to.',
  'Can you ride horse?':'Пропал a: лошадей считают.',
  'Are you can ride a horse?':'Are и can вместе не ставят.'}},
{hint:'Подсказка: сначала слово «где», а кто стоит после can?', q:'Where ___ my coat?', ru:'Где можно оставить пальто?', err:'question-form', a:'can I leave', w:{
  'can I leave':'Where → can → I → глагол.',
  'I can leave':'Порядок утверждения. В вопросе can раньше I.',
  'can leave':'Нет подлежащего. «Можно» → can I.',
  'do I can leave':'Do с can не ставят.',
  'can I to leave':'Лишнее to.',
  'is can leave':'Is и can вместе не ставят, и пропало I.'}},
{hint:'Подсказка: есть хозяин или есть место?', q:'___ a boat and a small house by the sea.', ru:'У моего дяди есть лодка и маленький дом у моря.', err:'there-is', a:'My uncle has', w:{
  'My uncle has':'«У дяди есть» → хозяин → has.',
  'There is my uncle':'There is — «где-то есть». Здесь есть хозяин.',
  'My uncle have':'Uncle = he → has.',
  'My uncle there is':'Так порядок не строят. Хозяин → has.',
  'My uncle is':'Дядя не лодка. «Есть у него» → has.',
  'At my uncle is':'Калька с русского «у дяди».'}},
{hint:'Подсказка: рис считают штуками?', q:'There ___ no rice in the kitchen.', ru:'На кухне нет риса.', err:'there-is', a:'is', w:{
  is:'Рис не считают → is. No ничего не меняет.',
  are:'Рис — вещество, как соль → is.',
  "isn't":'Isn\'t + no — два отрицания.',
  "aren't":'Рис → is, и с no второе «не» лишнее.',
  has:'Has = «имеет». После there нужен is.',
  '—':'Пропал глагол.'}},
{hint:'Подсказка: проверь порядок слов и артикль.', q:'Ты в гостинице и не знаешь, есть ли у них бассейн. Какой вопрос верный?', err:'article-a', a:'Is there a pool in the hotel?', w:{
  'Is there a pool in the hotel?':'«Есть ли?» → Is there + a.',
  'Is there pool in the hotel?':'Бассейн считают → нужен a.',
  'There is a pool in the hotel?':'Порядок утверждения. В вопросе is вперёд.',
  'Where is the pool in the hotel?':'Так спрашивают, когда знают, что он есть.',
  'Are there a pool in the hotel?':'Бассейн один → is.',
  'Can there a pool in the hotel?':'Can тут не нужен, и пропал глагол.'}},
{hint:'Подсказка: «устал» — это глагол или состояние?', q:'Teachers can ___ tired too.', ru:'Учителя тоже бывают уставшими.', err:'be-missing', a:'be', w:{
  be:'Tired — состояние. Голая форма от are → be.',
  are:'После can голая форма: be, а не are.',
  '—':'Нет глагола. Can один не справится.',
  'to be':'После can нет to.',
  being:'-ing после can не ставят.',
  is:'После can голая форма: be, а не is.'}},
{hint:'Подсказка: это невозможно или просто привычка?', q:'I ___ breakfast. I just drink coffee.', ru:'Я не завтракаю. Просто пью кофе.', err:'can', a:"don't eat", w:{
  "don't eat":'Привычка, выбор → don\'t.',
  "can't to eat":'После can\'t нет to, и смысл «не могу».',
  "don't can eat":'Don\'t и can вместе не ставят.',
  "am not eat":'Am и eat вместе не ставят.',
  "not eat":'Пропал помощник do.',
  "doesn't eat":'Doesn\'t — для he, she, it.'}},
{hint:'Подсказка: кто будет действовать, ты или он?', q:'В поезде душно. Ты хочешь сам открыть окно. Что скажешь соседу?', err:'can', a:'Can I open the window?', w:{
  'Can I open the window?':'Действуешь ты → Can I.',
  'Can you open the window?':'Так ты просишь открыть его.',
  'Do I can open the window?':'Do лишний.',
  'I can open the window?':'Порядок утверждения.',
  'Can I to open the window?':'После can нет to.',
  'Can I opening the window?':'После can голый глагол.'}},
{hint:'Подсказка: на что отвечают does, is и can?', q:'Can your dad speak German? — No, ___.', ru:'Твой папа говорит по-немецки? — Нет.', err:'can', a:"he can't", w:{
  "he can't":'Вопрос с can → ответ с can\'t.',
  "he doesn't":'Отвечает на Does he…?',
  "he isn't":'Отвечает на Is he…?',
  "he don't":'С he — doesn\'t, а вопрос был с can.',
  "he can":'После No нужно «не».',
  "can't he":'Порядок вопроса, а нужен ответ.'}},
{hint:'Подсказка: где стоит слово «хорошо» и какое оно?', q:'Какое предложение верное?', ru:'Мой друг очень хорошо рисует.', err:'word-order', a:'My friend can draw very well.', w:{
  'My friend can draw very well.':'Глагол → как. «Хорошо» про действие → well.',
  'My friend can very well draw.':'Very well стоит в конце.',
  'My friend can draw very good.':'Good — «хороший». Про действие → well.',
  'My friend can draws very well.':'После can нет -s.',
  'My friend very well can draw.':'Русский порядок слов.',
  'My friend is can draw very well.':'Is лишний.'}},
{hint:'Подсказка: сколько писем и как написано слово после this?', q:'___ from my old teacher.', ru:'Это письмо от моего старого учителя.', err:'plural-noun', a:'This letter is', w:{
  'This letter is':'Одно письмо → This letter is.',
  'This letters is':'This + одно: letter.',
  'This letter':'Пропал is.',
  'These letter is':'These — для многих.',
  'This letter are':'Письмо одно → is.',
  'This is letter':'Так выходит «это письмо», и пропал a.'}},
{hint:'Подсказка: сахар можно посчитать «один, два»?', q:'Is there ___ in this coffee?', ru:'В этом кофе есть сахар?', err:'uncount-a', a:'any sugar', w:{
  'any sugar':'Вещество в вопросе → any.',
  'a sugar':'Сахар как вещество не считают → без a.',
  'any sugars':'У вещества нет множественного числа.',
  'the sugars':'Ни the, ни -s тут не нужны.',
  'no any sugar':'No и any вместе не ставят.',
  'many sugar':'Many — для того, что считают.'}}
],

translate: [
{ru:'Мой друг умеет играть на гитаре.', a:['My friend can play the guitar.', 'My friend can play guitar.', 'My friend knows how to play the guitar.'], note:'Can + play: без to и без -s.'},
{ru:'Я не могу найти свои ключи.', a:["I can't find my keys.", 'I cannot find my keys.'], note:"Не получается → can't. «Свои» = my."},
{ru:'Ты умеешь плавать?', a:['Can you swim?', 'Do you know how to swim?'], note:'Can вперёд, без do.'},
{ru:'Где я могу купить билет?', a:['Where can I buy a ticket?', 'Where can I get a ticket?'], note:'Where → can → I. Билет один → a.'},
{ru:'У моего брата есть машина, но он не умеет водить.', a:["My brother has a car, but he can't drive.", 'My brother has a car, but he cannot drive.', "My brother has got a car, but he can't drive."], note:"«У брата есть» → has. «Не умеет» → can't."},
{ru:'В этом парке есть туалет?', a:['Is there a toilet in this park?', 'Is there a restroom in this park?', 'Is there a bathroom in this park?'], note:'«Есть ли?» → Is there. Туалет считают → a.'},
{ru:'В холодильнике нет масла.', a:['There is no butter in the fridge.', "There's no butter in the fridge.", "There isn't any butter in the fridge.", 'There is not any butter in the fridge.'], note:'Масло не считают → is, без a.'},
{ru:'Она умеет очень хорошо готовить.', a:['She can cook very well.', 'She can cook really well.'], note:'После can без -s. Very well — в конце.'}
],

phrases: [
{en:"I can't wait!", ru:'Жду не дождусь!', note:"дословно «не могу ждать»; can't + голый глагол", tag:'чувства'},
{en:'Can I ask you something?', ru:'Можно тебя кое о чём спросить?', note:'действую я → Can I', tag:'люди'}
],

vocab: [
{en:'art', pos:'n', tag:'книги и кино', ru:'искусство', src:'твоё письмо 23.12', ex:'Old films are art.'},
{en:'everything', pos:'pron', tag:'связки', ru:'всё', src:'письмо дня', ex:'She sees everything.'},
{en:'title', pos:'n', tag:'книги и кино', ru:'название (книги, фильма)', src:'разбор письма 23.12', ex:'What is the title of this film?'},
{en:'gift', pos:'n', tag:'люди', ru:'подарок', src:'письмо дня', ex:'This book is a gift from my sister.'},
{en:'inside', pos:'adv/prep', tag:'место', ru:'внутри; внутри (чего-то)', src:'письмо дня', ex:'There is a letter inside the box.'},
{en:'steal', pos:'v', tag:'действия', ru:'красть, воровать', src:'письмо дня', ex:'My cat can steal food from the table.'}
],

letter: {
from: 'Mr. X',
text: `Hi, my young bro!

Merry Christmas! The shop is closed today, so I'm at home with Plato. There is snow on the window, and there is hot coffee in my cup. It's a good morning.

Now, the box. I know you want to know. I opened it very slowly, because Plato was on my knees and he can't wait for anything. Inside there is a small silver bell. And there is a note: "For Plato. Now you can always hear him. Anna."

Anna! So now I know her name. After three weeks of coffee.

Plato hates the bell. He can open doors, he can steal fish, he can sleep on any book in the shop. But he can't walk quietly now. He looks at me like I am the bad man in this story.

Anna doesn't talk much, but she sees everything. It's a small gift, and it's perfect. I think the best gifts are like that. They don't say "look how much money I have". They say "I see you". Do you have a gift like that at home, one you can't throw away?

But now I have a problem. Anna comes tomorrow at ten, and I have nothing for her. I can give her a book, of course. I have three thousand of them. But can a bookseller give a book? Or is it too easy? You can be honest with me.

I can't make anything with my hands. I can't cook, I can't dance, and you know about my guitar. But I can make good coffee, and I can listen. My grandfather always said: "One thing you do well is enough." I like that, but I'm not sure he was right. I still want to learn to dance. Don't laugh. What about you? You can do things with computers that look like magic to me. Is there something you can't do, but really want to?

My last letter is still with you. You can answer it, or you can leave it. No debts at Christmas.

Warm evenings to you,
X`,
gloss: [['I opened it very slowly','я открыл её очень медленно (прошлое)'],['on my knees','у меня на коленях'],['a small silver bell','маленький серебряный колокольчик'],['a note','записка'],['After three weeks of coffee','После трёх недель кофе'],['hates','ненавидит'],['quietly','тихо'],['like I am the bad man in this story','как будто я злодей в этой истории'],['look how much money I have','смотри, сколько у меня денег'],['one you can\'t throw away','такой, который ты не можешь выбросить'],['a bookseller','продавец книг'],['with my hands','своими руками'],['you know about my guitar','про мою гитару ты знаешь'],['One thing you do well is enough','Одного дела, которое ты делаешь хорошо, достаточно'],['I\'m not sure he was right','я не уверен, что он был прав'],['Don\'t laugh','Не смейся'],['that look like magic to me','которые для меня похожи на магию'],['No debts at Christmas','Никаких долгов в Рождество']]
},

write: {
task: 'Полноценное письмо Mr. X, 80–120 слов, 5 частей. 1) Приветствие, поздравь с Рождеством, как прошёл твой сочельник (можно в настоящем времени). 2) Коробка: что думаешь об Анне и колокольчике. 3) Подарок, который ты не можешь выбросить. 4) Совет: можно ли продавцу книг дарить книгу, что ещё он может ей подарить. 5) Чего ты не умеешь, но очень хочешь, твой вопрос ему и подпись. Перед отправкой проверь каждый can: после него голый глагол.',
words: ['Merry Christmas!', 'I think Anna is…', 'I have a … from my … I can\'t throw it away.', 'You can give her a…', 'I can …, but I can\'t …', 'I really want to learn to…', 'Can you…?']
},

speak: {
task: '1 минута через Win+H: «What I can and can\'t do». Что ты умеешь, чего не умеешь, чему хочешь научиться.',
plan: ['Начни: I can do some things well.', 'Умею: I can… I can also…', "Не умею: I can't… because…", 'Хочу: I really want to learn to…', 'Итог: I think one thing you do well is enough. / is not enough.']
},

think: `
<div class="rule"><b>Правило дня:</b> can + <b>голый глагол</b> · не получается → <b>can't</b>, просто не делаю → <b>don't</b> · вопрос → <b>Can you…?</b> без do.</div>
<p class="mute">Сегодня про себя назови три вещи: <i>I can… I can't… I want to learn to…</i> Заметь: после want есть to, после can — нет.</p>`
};
