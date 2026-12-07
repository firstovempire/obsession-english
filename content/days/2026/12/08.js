/* 8 декабря 2026, вторник (день чтения). Источник: отчёт за 07.12 (89 из 100 мин, день закрыт; перевод 3/8, тест дня 7/10, повторение 54%).
   Самоанализ недели получен. Вопрос ученика: почему «on my street», а не «on the my street», и почему «It's very cozy» без a.
   Ошибки: That's a great news, the my street, It' very cozy («мой вариант верный»), I watch a cartoon (= сейчас), afraid dogs, listening a music,
   works in a business analytics, He don't punch, afraid of don't punch, So he is so happy.
   Новая тема недели: plurals (content/grammar/a1/plurals.js). Ученик просил 20 минут экстенсивного чтения: Sherlock Holmes. */
export default {
type: 'regular',
id: '2026-12-08', date: '2026-12-08',
related: ['plurals/endings', 'plurals/irregular', 'plurals/around'],
title: 'Много: -s, -es, people, children',
focus: 'множественное число · a только с одним · news / music / IT без a · my вместо the · сейчас = am + -ing',

fix: {ru:'На моей улице есть маленькое кафе. Оно очень уютное.', bad:"I have a small cafe on the my street. It's a very placeful", a:["There's a small café on my street. It's very cozy.", "There is a small café on my street. It is very cozy.", "There's a small cafe on my street. It's very cozy.", "There is a small cafe on my street. It's very cozy.", "There is a small café on my street. It's very cozy.", "There's a small cafe on my street. It's very cosy.", "There's a little cafe on my street. It's very cozy.", "There's a small cafe on my street, it's very cozy.", "There's a small cafe on my street and it's very cozy."], note:'Три вещи. My уже говорит «какая улица», the рядом не ставят. A ставят только перед существительным: a very cozy café, но просто very cozy. И it\'s с s: it is.', from:'перевода 7 декабря'},

tasks: [
{block:'Чтение: интенсив + экстенсив', min:25, d:`Ты просил экстенсив, так и делаем. <b>Sherlock Holmes Short Stories</b> (Oxford Bookworms, Stage 2), первая история. Отметь книгу «читаю» на странице <a href="#/method/books">Что читать</a>.<br><b>20 минут</b> подряд без словаря и без выписок. Не понял предложение, иди дальше: смысл догонит. В книге прошедшее время: was, said, went. Мы его ещё не проходили, просто узнавай слова.<br><b>5 минут</b>: пересказ вслух в 3 предложениях, потом запиши их сюда. Пересказ в настоящем времени: Holmes is…, a man comes to…, he wants…`, field:'Сколько страниц прочитал:\n\nПересказ (3 предложения по-английски):\n\nСколько понял примерно (%):', rows:6},
{block:'Shadowing', min:15, d:`The Pursuit of Happyness, <b>вчерашний отрывок</b>. 5 минут: послушай ещё раз и проверь, слышишь ли теперь were, of и the. Разбор слабых форм ниже, в «Разборе». Потом 10 минут: <b>новый отрывок</b> на 20 секунд, полный цикл. Записывай, что услышал, до сверки.`, field:'Вчерашний: что теперь слышно, что всё ещё нет:\n\nНовый: что услышал (до сверки):\n\nКак правильно и промахи:', rows:8}
],

warmup: [
{ru:'Мама сейчас готовит ужин.', a:["My mom is cooking dinner now.", "My mom is making dinner now.", "My mom is cooking dinner right now.", "Mom is cooking dinner now.", "My mum is cooking dinner now.", "My mother is cooking dinner now.", "My mom is making dinner right now.", "Right now my mom is cooking dinner.", "Now my mom is cooking dinner.", "My mom's cooking dinner now."], topic:'to-be/or-verb', note:'Сейчас → is + -ing. Вчера было «I watch a cartoon» про то, что происходит сейчас.'},
{ru:'Он слушает музыку каждый вечер.', a:['He listens to music every evening.', 'He listens to music every night.', 'Every evening he listens to music.', 'He listens to the music every evening.'], topic:'present-simple/s', note:'Привычка → listens с -s. Listen to, и music без a.'},
{ru:'В нашем городе есть старый замок. Он очень красивый.', a:["There's an old castle in our city. It's very beautiful.", "There is an old castle in our city. It is very beautiful.", "There's an old castle in our town. It's very beautiful.", "There is an old castle in our town. It's very beautiful.", "There's an old castle in our city. It's really beautiful.", "There's an old castle in our city, it's very beautiful.", "There's an old castle in our city and it's very beautiful.", "There is an old castle in our city. It's very beautiful."], topic:'demonstratives/usage', note:'Впервые → there is, дальше → it. Old начинается с гласного звука → an.'}
],

review: `
<div class="rule daynote"><p><b>Коротко о дне 7 декабря.</b> 89 минут из 100, все шесть блоков, день закрыт. Повторение фраз 54%, в пятницу было 8%. Shadowing лучший за всё время: пять фрагментов и к каждому разбор, почему не услышал. Слабое место: перевод 3 из 8 с первой попытки, на прошлой неделе было 7 из 8.</p>
<p><b>Письмо тебе.</b> Начну с хорошего, потому что оно настоящее. Повторение с 8% до 54% за три дня: ты злился на «это», и теперь фразы с it, this и that ты вспоминаешь. Shadowing ты разобрал как лингвист: «were вообще не слышится», «of произносится как о». Это ровно то, что отличает слушание от просмотра. Теперь честно про перевод. 3 из 8 не потому, что тема трудная. Шесть промахов из восьми не про «это»: a great news, the my street, I watch вместо I'm watching, лишнее a. Ты спешил и нажимал «Проверить» после первой мысли. А ещё ты отметил «It' very cozy» как верное: там нет s. Кнопка «мой вариант верный» для другого правильного варианта, а не для ответа с опечаткой. Сегодня новая тема, а задача на день одна: перед «Проверить» перечитай предложение глазами слева направо.</p></div>

<h2>Твой вопрос: почему не «the street» и не «a very cozy»</h2>
<div class="fix"><span><s>on the my street</s> → <b>on my street</b></span><span class="mute">The и my делают одну и ту же работу: говорят, о какой именно вещи речь. The = «та самая, понятно какая». My = «моя», и это тоже понятно какая. Два указателя на одно слово не ставят. Поэтому либо <b>the street</b> («та улица»), либо <b>my street</b> («моя улица»), но не вместе. Так же со всеми: <s>the my friend</s>, <s>a my book</s>, <s>this my car</s>. Перед существительным одно место для указателя, и его занимает одно слово: a, the, my, your, this, that.</span></div>
<div class="fix"><span><s>It's a very cozy.</s> → <b>It's very cozy.</b> или <b>It's a very cozy café.</b></span><span class="mute">A значит «один из»: a café, a book. Он всегда стоит перед существительным, предметом. В «It's very cozy» предмета после cozy нет: уютное, и всё. Значит, и a не к чему ставить. Сравни: <b>It's a very cozy place</b> (есть place → a), <b>It's very cozy</b> (нет предмета → нет a). Как по-русски: «это уютное место», а не «это уютное».</span></div>
<div class="fix"><span><s>It' very cozy</s> → <b>It's very cozy</b></span><span class="mute">Апостроф заменяет i из is: it is → it's. Без s от is ничего не остаётся, и в предложении нет глагола. Отметил «мой вариант верный», а так нельзя.</span></div>
<div class="fix"><span><s>placeful</s> → <b>cozy</b></span><span class="mute">Слова placeful нет. Уютный = <b>cozy</b> (в британском cosy).</span></div>

<h2>Разбор: перевод и разминка</h2>
<div class="fix"><span><s>That's a great news</s> → <b>That's great news!</b></span><span class="mute">News = новости вообще, одно целое, как music, money, work. Его нельзя посчитать «одна новость, две новости», поэтому a не ставят. «Одна новость» = a piece of news. Сегодня в теме это есть.</span></div>
<div class="fix"><span><s>I'm not working, I watch a cartoon</s> → <b>I'm not working now, I'm watching a cartoon.</b></span><span class="mute">Обе половины про «сейчас». Первую ты сделал верно (am not working), а во второй сорвался на простое время. I watch = «я (вообще) смотрю мультики», привычка. Сейчас → am + -ing. Это та же ошибка, что «I wait to play GTA 6» в пятницу, теперь она в списке на странице прогресса.</span></div>
<div class="fix"><span><s>This is my…</s> → <b>These are my sneakers.</b></span><span class="mute">Кроссовок два → these are. Ты исправил со второй попытки, но первый рефлекс всё ещё this is.</span></div>
<div class="fix"><span><b>What is it? It's a present for mom</b>: вопрос верный.</span><span class="mute">Здесь мой промах, не твой. «What is it?» тоже нормально, если тебе протягивают коробку. В ответе нужно <b>for my mom</b> или <b>for Mom</b> с большой буквы, как имя. Просто «for mom» с маленькой пишут редко.</span></div>
<div class="fix"><span><s>He isn't afraid dogs</s> → <b>He isn't afraid of dogs.</b></span><span class="mute">Isn't afraid ты поставил верно. Afraid всегда с <b>of</b>: afraid of dogs, afraid of the dark.</span></div>
<div class="fix"><span><s>Do you work on weekend</s> → <b>Do you work on weekends?</b></span><span class="mute">«По выходным», то есть каждые → weekends. Как on Fridays.</span></div>

<h2>Разбор: тест дня</h2>
<div class="fix"><span><s>These is my headphones</s> → <b>They're my headphones.</b></span><span class="mute">These только с are. А в ответе на «What are these?» вещи уже названы вопросом → they.</span></div>
<div class="fix"><span><s>This is a big park near my house.</s> → <b>There's a big park near my house.</b></span><span class="mute">This is = «это (вот) парк», когда ты в нём и показываешь. «Рядом с домом есть парк» = there is.</span></div>
<div class="fix"><span><s>I'm listening a music.</s> → <b>I'm listening to music.</b></span><span class="mute">Третий раз: 1 декабря «an ambient music», пятница, вчера. Две вещи вместе: listen всегда с to, music без a.</span></div>

<h2>Разбор: письмо Mr. X</h2>
<div class="fix"><span><s>He works in a business analytics.</s> → <b>Stefan works in business analytics.</b></span><span class="mute">Business analytics = сфера, как IT, marketing, medicine. Сферу не посчитать → без a. Сравни: He works in IT · He is an analyst (профессия, один человек → an).</span></div>
<div class="fix"><span><s>So he is so happy.</s> → <b>He is very happy.</b> или <b>So he is happy.</b></span><span class="mute">Два so подряд. Первое so = «поэтому», второе = «такой». Одно лишнее. И «поэтому» здесь не связывает: он счастлив не потому, что работает в аналитике.</span></div>
<div class="fix"><span><s>Yes he is crazy. but he was looking at relax.</s> → <b>Yes, he is crazy. But he looks calm.</b></span><span class="mute">1) После точки большая буква: But. 2) Look at = «смотреть на». «Выглядит спокойным» = <b>looks calm</b> или <b>looks relaxed</b>. Relax = глагол «расслабляться», relaxed = «расслабленный».</span></div>
<div class="fix"><span><s>He don't punch first.</s> → <b>He doesn't hit first.</b></span><span class="mute">He → doesn't. Опять. Вчера в разминке ты написал верно (My mom doesn't), а в письме, где думаешь о смысле, рука пишет don't. Punch = ударить кулаком, это верно, но «нападать первым» чаще говорят hit first или attack first.</span></div>
<div class="fix"><span><s>I am afraid of быть уязвлённым, беззащитным.</s> → <b>I'm afraid of being weak and defenseless.</b></span><span class="mute">После of глагол идёт с -ing: afraid of <b>being</b>, afraid of <b>losing</b>. Уязвимый = <b>vulnerable</b>, беззащитный = <b>defenseless</b>.</span></div>
<div class="fix"><span><s>Or I'm afraid of don't punch if someone will угрожать to me.</s> → <b>I'm afraid of not hitting back if someone threatens me.</b></span><span class="mute">1) После of → -ing, а «не делать» = <b>not</b> + -ing: afraid of not hitting. Don't после of не ставят. 2) Дать сдачи = <b>hit back</b>. 3) Угрожать = <b>threaten</b>, без to: threaten me. 4) После if будущее не ставят: if someone <b>threatens</b>, не will threaten. Это тема «Условия», она позже, пока запомни так.</span></div>
<div class="fix"><span>✓ <b>Kratos has power. I need Kratos's power.</b></span><span class="mute">Has с -s, Kratos's верно. И power здесь на своём месте: существительное «сила».</span></div>
<div class="fix"><span><s>Worflow is a workspace where you create AI content. But workflow can automate…</s> → <b>Workflow is a workspace where you create AI content. It can also automate your work.</b></span><span class="mute">«Where you create» уровня A2, и ты поставил его верно. 1) Workflow с большой, это название. 2) But = «но», а здесь не противопоставление, а добавление → also. 3) Automate your creation звучит как «автоматизировать твоё творение». Процесс = <b>your work</b>.</span></div>
<div class="fix"><span><s>I didn't hear you story</s> → <b>I didn't understand your story</b></span><span class="mute">You = «ты», your = «твой». Hear = «слышать» ушами. Письмо читают: I didn't understand. Ты вставил didn't, это прошедшее время, мы его не проходили, но поставил верно.</span></div>
<div class="fix"><span><s>Can you repeat please?</s> → <b>Can you tell it again, please?</b></span><span class="mute">Repeat требует, что повторить: repeat it. И перед please запятая.</span></div>
<div class="fix"><span><s>He isn't afraid of cancel work.</s> → <b>He isn't afraid of quitting his job.</b></span><span class="mute">Из диктовки. Снова of + -ing. Cancel = «отменять» встречу или заказ. Уйти с работы = <b>quit a job</b>. Вся остальная диктовка чистая: lives and works, likes… but doesn't like, 25 years old.</span></div>

<h2>Shadowing: почему ты не слышишь were, of и the</h2>
<p class="mute">Ты всё описал верно. Служебные слова в быстрой речи почти исчезают, у них есть «слабая форма»:</p>
<table class="ex">
<tr><td>were → «уэ», почти пусто</td><td>We <b>were</b> just leaving = «уиуэджаслиивин»</td></tr>
<tr><td>of → «э» или «о»</td><td>the back <b>of</b> my head = «бэкэмайхэд»</td></tr>
<tr><td>the → «зэ», сливается</td><td>in <b>the</b> neighborhood = «инзэнэйбэхуд»</td></tr>
<tr><td>wanted to → «уонэдэ»</td><td>I just <b>wanted to</b> take = «айджасуонэдэтэйк»</td></tr>
<tr><td>should have → «шудэв»</td><td>I <b>should've</b> said that earlier = «надо было раньше сказать». Это прошедшее, тема B1, пока как готовая фраза.</td></tr>
</table>
<p class="mute">Leaving как «лэйтинг» тоже нормально: в быстрой речи v ослабевает. Слух на слабые формы растёт только так, как ты делаешь: записать, сверить, назвать, что пропало.</p>

<h2>Видео</h2>
<p class="mute">60% → 95% на сцене в три с половиной минуты. Из твоих фраз заберу одну в повторение: <b>We're on the same team</b>. <b>Bounced back</b> = «оправился, пришёл в себя», <b>perennial flower</b> = «многолетний цветок» (каждый год снова цветёт). «What kind of your own boss you want to be» ты записал на слух, оригинала у меня нет. Если это вопрос, в нём должно быть do: What kind of boss do you want to be?</p>

<h2>Самоанализ недели: ответ</h2>
<div class="fix"><span><b>Ты прав про пункты 1, 3, 4 и 5.</b></span><span class="mute">Цифры у меня есть, и спрашивать их у тебя бессмысленно. Предложу заменить вопросы на те, что знаешь только ты: что мешало, какой блок хочется пропустить и почему, что понравилось. Подробнее в чате.</span></div>
<div class="fix"><span><b>Пункт 2: «уходят артикли и -ing»</b>, проверим по фактам.</span><span class="mute">-ing после like ушёл: с 1 декабря ни одной ошибки, правда. A перед профессией тоже ушёл. Но a перед неисчисляемым жив: a great news, a music, a business analytics. И -ing после of вчера пропал дважды. Итого наполовину.</span></div>
<div class="fix"><span><b>Пункт 6: видео-интенсив «лёгкий, но муторный».</b></span><span class="mute">Муторный, потому что пять просмотров одной сцены. Но 60% → 95% и есть результат. Хочешь меньше скуки: бери сцену короче, 2 минуты, но цикл не режь.</span></div>`,

theory: `
<h2>1. Множественное число за минуту</h2>
<table class="ex">
<tr><td>обычно + s</td><td>a lamp → lamps</td></tr>
<tr><td>s, x, sh, ch + es</td><td>a dish → dishes</td></tr>
<tr><td>согласная + y → ies</td><td>a party → parties</td></tr>
<tr><td>f / fe → ves</td><td>a wolf → wolves</td></tr>
<tr><td>меняются целиком</td><td>person → people · child → children · man → men · woman → women · tooth → teeth · foot → feet</td></tr>
</table>
<p class="mute">Подробно с тестами: темы ниже, три урока.</p>

<h2>2. Что меняется рядом</h2>
<table class="ex">
<tr><td>a только с одним</td><td>a dog, но dogs</td></tr>
<tr><td>is → are</td><td>The lamp is old. → The lamps are old.</td></tr>
<tr><td>прилагательное без -s</td><td>big houses (не bigs)</td></tr>
</table>

<h2>3. Без a и без -s: то, что не посчитать</h2>
<table class="ex">
<tr><td>news, music, money, work, information</td><td>That's good news. · I like jazz music.</td></tr>
<tr><td>сферы и науки</td><td>She works in marketing. · I study history.</td></tr>
</table>
<div class="trap">Проверка: можно сказать «одна …, две …»? «Две музыки», «две аналитики» нельзя → без a.</div>

<h2>4. Одно место для указателя</h2>
<p>Перед существительным стоит <b>одно</b> слово из ряда: a, the, my, your, his, this, that. <i>my phone</i> или <i>the phone</i>, но не <s>the my phone</s>.</p>`,

quiz: [
{q:'My little brother has a lot of ___.', ru:'У моего младшего брата много игрушек.', err:'plural-noun', a:'toys', w:{
 'toys':'Перед y гласная o → просто + s.',
 'toies':'-ies только если перед y согласная (city → cities). В toy перед y гласная.',
 'toyes':'-es после s, x, sh, ch. У toy на конце y.',
 'toy':'После a lot of нужно множественное.',
 'a toys':'A только с одним.',
 "toy's":'Апостроф значит «чей»: toy\'s color. Множественное без апострофа.'}},

{q:'There are ten ___ in our office.', ru:'В нашем офисе десять человек.', err:'plural-noun', a:'people', w:{
 'people':'Person → people.',
 'peoples':'People уже множественное.',
 'persons':'Persons только в официальных бумагах.',
 'person':'Десять → множественное.',
 'a people':'A с много не ставят.',
 'mans':'Man → men, и «человек» вообще → person / people.'}},

{q:'Two ___ are playing in the yard.', ru:'Во дворе играют двое детей.', err:'plural-noun', a:'children', w:{
 'children':'Child → children.',
 'childrens':'Children уже множественное.',
 'childs':'Child меняется целиком.',
 'child':'Двое → множественное.',
 'a children':'A только с одним.',
 'childes':'-es тут не работает: children.'}},

{q:'The news from home ___ really good!', ru:'Новости из дома очень хорошие!', err:'uncount-a', a:'is', w:{
 'is':'News одно целое → is, хотя на конце s.',
 'are':'По-русски «новости» много, а по-английски news = is.',
 'am':'Am только с I.',
 'be':'Нужна форма: is.',
 'have':'Have = «иметь». Какие новости → is good.',
 'has':'Has = «имеет». Нужно is.'}},

{q:'I like ___ music at night.', ru:'Я люблю спокойную музыку ночью.', err:'uncount-a', a:'calm', w:{
 'calm':'Music не посчитать → без a. Прилагательное без -s.',
 'a calm':'Music неисчисляемое: a не ставят. Твоя ошибка «an ambient music».',
 'the calm':'The = «та самая». Ты про музыку вообще.',
 'calms':'Прилагательное никогда не берёт -s.',
 'an calm':'An перед гласным звуком, и music без артикля.',
 'calm a':'A перед прилагательным не переносят.'}},

{q:'These ___ are very expensive.', ru:'Эти джинсы очень дорогие.', err:'plural-noun', a:'jeans', w:{
 'jeans':'Jeans всегда множественное.',
 'jean':'Jean без s не говорят: джинсы → jeans.',
 'jeanses':'S уже есть: jeans.',
 "jeans's":'Апостроф = «чей». Здесь просто джинсы.',
 'pair of jeans':'These pair не сочетается. This pair of jeans is…',
 'a jeans':'A с jeans не ставят: a pair of jeans.'}},

{q:'Какое предложение верное?', ru:'Он работает в бизнес-аналитике.', err:'uncount-a', a:'He works in business analytics.', w:{
 'He works in business analytics.':'Сфера, не посчитать → без a.',
 'He works in a business analytics.':'Сферу не посчитать: a не ставят. Твоя ошибка из письма.',
 'He works in the business analytics.':'The = «та самая». Сфера вообще → без артикля.',
 'He is works in business analytics.':'Is + works: два глагола. Works сам главный.',
 'He work in business analytics.':'He → works.',
 'He works at business analytics.':'At для места (at a bank). Сфера → in.'}},

{q:'Right now I ___ a book about Sherlock Holmes.', ru:'Прямо сейчас я читаю книгу о Шерлоке Холмсе.', err:'simple-now', a:'am reading', w:{
 'am reading':'Right now → am + -ing.',
 'read':'I read = «читаю вообще, обычно». Сейчас → am reading. Твоя ошибка «I watch a cartoon».',
 'reading':'Без am -ing не работает.',
 'am read':'После am глагол с -ing.',
 'is reading':'Is для he / she / it. С I → am.',
 'reads':'-s только для he / she / it, и это про привычку.',
 'do reading':'Do + -ing не бывает.'}},

{q:'I\'m afraid ___ spiders.', ru:'Я боюсь пауков.', err:'verb-prep', a:'of', w:{
 'of':'Afraid всегда с of.',
 'from':'По-русски «боюсь от» не говорят, а по-английски тоже не from: afraid of.',
 '—':'Без предлога нельзя. Твоя ошибка «afraid dogs».',
 'about':'About = «о, насчёт». Бояться → of.',
 'for':'Afraid for = «боюсь за кого-то». Бояться пауков → of.',
 'to':'Afraid to = «боюсь сделать» + глагол. Перед существительным → of.',
 'at':'At здесь не бывает.'}},

{q:'Kratos is one of my favorite ___.', ru:'Кратос — один из моих любимых персонажей.', err:'plural-noun', a:'characters', w:{
 'characters':'One of + множественное: выбираешь из многих.',
 'character':'Один Кратос, но выбран из многих → characters.',
 'a character':'После my артикль не ставят, и нужно множественное.',
 'characteres':'После r просто -s.',
 'the character':'Два указателя: my и the. И нужно множественное.',
 'charactors':'Пишется через e: character.'}},

{q:'Найди предложение без ошибки.', ru:'(показываешь) Это мои новые очки.', err:'there-this', a:'These are my new glasses.', w:{
 'These are my new glasses.':'Glasses всегда много → these are. New без -s.',
 'These are my new glass.':'Glass = стакан. Очки → glasses.',
 'This is my new glasses.':'Glasses много → these are.',
 'There are my new glasses.':'There are = «где-то есть». С my так не говорят.',
 'These are my news glasses.':'New = «новый». News = «новости». И прилагательное без -s.',
 'These are a my new glasses.':'Два указателя: a и my. И a с много не ставят.',
 'These is my new glasses.':'These только с are.'}},

{q:'— Let\'s go to the cinema tonight! — ___ a great idea!', ru:'— Пойдём сегодня в кино! — Это отличная идея!', err:'this-that', a:"That's", w:{
 "That's":'Отвечаешь на чужие слова → that.',
 "There's":'There is = «где-то есть». Здесь оценка.',
 "This's":'This\'s так не пишут. И на чужие слова → that.',
 'These are':'These для многих. Идея одна.',
 'Is':'Нет подлежащего.',
 'That':'Нет is: that\'s = that is.',
 'Those are':'Those для многих вдали.'}}
],

phrases: [
{en:"We're on the same team.", ru:'Мы в одной команде.', note:'из твоей сцены Infinity Train. On the team: «в команде»'},
{en:"I'm not a morning person.", ru:'Я не жаворонок.', note:'person = один человек, people = много'},
{en:'Good things take time.', ru:'Хорошее требует времени.', note:'things много → take без -s'}
],

translate: [
{ru:'На столе две коробки. Они пустые.', a:["There are two boxes on the table. They're empty.", 'There are two boxes on the table. They are empty.', "There are two boxes on the desk. They're empty.", 'There are two boxes on the desk. They are empty.', "There are two boxes on the table, they're empty.", "There are two boxes on the table and they're empty.", "There are two boxes on the table and they are empty.", "Two boxes are on the table. They're empty."], note:'Box → boxes. Много вещей впервые → there are, дальше → they.'},
{ru:'Мои дети любят мультики.', a:['My children love cartoons.', 'My children like cartoons.', 'My kids love cartoons.', 'My kids like cartoons.'], note:'Child → children. Мультики вообще → cartoons без the.'},
{ru:'В нашем городе много людей.', a:['There are a lot of people in our city.', 'There are many people in our city.', 'There are a lot of people in our town.', 'There are many people in our town.', 'There are lots of people in our city.', 'Our city has a lot of people.', 'In our city there are a lot of people.', 'Our town has a lot of people.'], note:'People уже множественное, без -s. Много чего-то где-то → there are.'},
{ru:'Новости сегодня хорошие.', a:['The news is good today.', 'Today the news is good.', 'The news today is good.', 'The news is good today!'], note:'News = is.'},
{ru:'Мой друг работает в IT.', a:['My friend works in IT.', 'My friend works in IT too.'], note:'Сфера → in, без a. Friend = he → works.'},
{ru:'Сейчас мой брат играет в видеоигры.', a:['My brother is playing video games now.', 'My brother is playing video games right now.', 'Right now my brother is playing video games.', 'Now my brother is playing video games.', 'My brother is playing videogames now.', 'My brother is playing computer games now.', "My brother's playing video games now.", 'My brother is playing games now.'], note:'Сейчас → is + -ing. Games много.'},
{ru:'Я не боюсь мышей.', a:["I'm not afraid of mice.", 'I am not afraid of mice.', "I'm not scared of mice.", 'I am not scared of mice.'], note:'Mouse → mice. Afraid of, и am not.'},
{ru:'Эти женщины — мои коллеги.', a:['These women are my colleagues.', 'These women are my coworkers.', 'These women are my co-workers.'], note:'Woman → women. Тире = are.'}
],

letter: {
from: 'Mr. X',
text: `Hi!

Thank you! Your letter is short, but it's full of answers. Good.

Stefan is 25, he likes pineapples and he doesn't like tomatoes. A strange man. I like him already. Here in the North End, people don't put pineapple on pizza. Italians get very angry about it. Does Stefan put pineapple on his pizza?

You ask about the young woman. OK, again, slowly. A young woman comes to my shop every day. She sits by the window and reads ten pages of one book. She doesn't buy it. So, on Friday, the book is my present to her. Now she comes every day, and I make two coffees. That's all. It's a small story, but I like it.

And philosophy: but I wrote about it! On Saturday, about Aristotle and the brave man. Read my letter again.

You write: I'm afraid of being weak. I understand. Many people are afraid of this. Boethius loses everything: his money, his friends, his home. In prison he writes: they can take my things, but they can't take my mind. For me, a strong man isn't a man without fear. He's a man who knows what is really his.

Workflow and AI content: photos and videos from a computer? I'm an old man with a cat and three thousand paper books. For me, it's magic. Who uses it: people or companies?

Today it's cold, and there are a lot of people in the shop. Christmas. Children with their parents, boxes of books, and Plato on the top shelf. He watches everyone.

Take care,
X

P.S. "Fearless" is a good word. Where do you find words like this?`,
gloss: [['full of answers','полно ответов'],['already','уже'],['put pineapple on pizza','класть ананас на пиццу'],['get angry','злиться'],['slowly','медленно'],['present','подарок'],['I wrote','я написал (прошедшее время)'],['loses everything','теряет всё'],['prison','тюрьма'],['they can\'t take my mind','мой ум они забрать не могут'],['fear','страх'],['what is really his','что на самом деле его'],['magic','волшебство'],['companies','компании'],['the top shelf','верхняя полка'],['fearless','бесстрашный']]
},

write: {
task: 'Ответ Mr. X, 4 пункта по 2–3 предложения. 1) Стефан и ананас на пицце: да или нет, а ты? 2) Кто пользуется Workflow: люди или компании, сколько человек работает над проектом (people, users, companies). 3) Где ты берёшь такие слова, как fearless: игры, видео, книги? 4) Ты согласен с Боэцием: «они не могут забрать мой ум»? Почему. И один вопрос ему. Перед отправкой: после чисел и a lot of слово с -s; people, children, men без -s; afraid of + -ing; he → doesn\'t.',
words: ['Stefan puts / doesn\'t put…', 'Workflow users are…', 'I find words like this in…', 'I agree / I don\'t agree because…']
},

speak: {
task: '1 минута через Win+H: «My street». Что есть на твоей улице и в районе: магазины, кафе, люди, машины. Минимум 5 слов во множественном числе, и after there are каждый раз -s.',
plan: ['There are a lot of… on my street.', 'There is a… It\'s…', 'People here are…', 'I like / I don\'t like the…', 'In the evening there are…']
},

think: `
<div class="rule"><b>Правило вторника:</b> после чисел, a lot of, these, those и one of слово с -s (или people, children). Прилагательное -s не берёт никогда.</div>
<p class="mute">Боэций, «Утешение философией»: у Фортуны можно забрать то, что она дала (деньги, славу), но не то, что твоё. Ответ Mr. X на твой страх быть беззащитным.</p>`
};
