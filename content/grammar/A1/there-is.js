/* ТЕМА: There is / there are. Формат вопросов описан в articles-1.js */
const ex = rows => '<table class="ex">' + rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('') + '</table>';
const Z = '—';

export default {
id: 'there-is', level: 'A1', group: 'Основа предложения: глагол',
title: 'There is / there are',
desc: 'Как сказать «где-то есть что-то»: новое, количество, вопросы, отрицания',
modules: [

/* ============ 1 ============ */
{ id:'idea', title:'Зачем нужен there is', desc:'«В комнате есть кот»: новое и место',
theory: `
<p>По-русски мы легко начинаем предложение с места: «<b>В парке</b> — фонтан», «<b>На столе</b> лежит телефон». Подлежащее стоит в конце, глагола может не быть вовсе.</p>
<p>В английском так нельзя: каждому предложению нужны <b>подлежащее и глагол в начале</b>. Когда мы сообщаем, что где-то <b>есть что-то новое</b>, английский ставит в начало пустое слово <b>there</b> и глагол <b>is / are</b>. Само новое идёт после них, место — в самом конце.</p>
${ex([
 ['В парке есть фонтан.','There is [a] fountain in the park.'],
 ['На столе лежит телефон.','There is [a] phone on the table.'],
 ['В моём городе много мостов.','There are a lot of bridges in my city.'],
])}
<h2>Порядок слов: зеркало русского</h2>
<p>Читай русскую фразу <b>с конца</b>: что есть → где.</p>
${ex([
 ['По-русски','место → что есть: «В кухне — два окна»'],
 ['По-английски','There are → что есть → место: There are two windows in the kitchen.'],
])}
<div class="rule"><b>Формула:</b> There is / There are + <b>что</b> + <b>где</b>.</div>
<h2>Слово there здесь ничего не значит</h2>
<p>Обычное there = «там». В there is оно пустое, как «it» в <i>It is cold</i>. Переводить его не нужно. «Там есть кот» = <i>There is a cat <b>there</b></i>: «там» отдельным словом в конце.</p>
<h2>Когда there is, а когда просто is</h2>
<p>Главный вопрос: <b>вещь новая для слушателя или уже известная?</b></p>
${ex([
 ['Новая: «есть ли, и что именно»','There is [a] dog in our yard. (слушатель не знал о собаке)'],
 ['Известная: «где она»','[The] dog is in our yard. (о собаке уже говорили)'],
])}
<p>Поэтому после there is обычно стоит [a], число, some, a lot of — признаки нового. [the] после there is почти не бывает.</p>
<h2>Три русских «есть»</h2>
${ex([
 ['«У меня есть машина» (моё)','I have [a] car.'],
 ['«В гараже есть машина» (где-то)','There is [a] car in the garage.'],
 ['«Машина в гараже» (известная, где)','[The] car is in the garage.'],
])}
<div class="trap"><b>Ловушка.</b> «На моей улице есть кафе» — это не «у меня». Улица не владеет кафе: <s>My street has a café</s> звучит странно, <s>I have a café on my street</s> — неверно. Верно: <i>There is [a] café on my street.</i></div>
<div class="trap"><b>Ловушка 2.</b> Не забывай глагол. <s>There a cat in the box</s> — нет is. По-русски «в коробке — кот» глагола нет, по-английски он обязателен.</div>`,
questions: [
{q:'___ a big tree in our garden.',a:'There is',ru:'В нашем саду есть большое дерево.',w:{
 'There is':'Дерево новое для слушателя, одно → There is.',
 'It is':'It is = «это». Ты не описываешь «это», а сообщаешь, что дерево есть.',
 'Is':'Нет подлежащего. Нужно There is.',
 'There':'Пропал глагол is.'}},
{q:'Как сказать «На стене висят часы»? (одни часы)',a:'There is a clock on the wall.',w:{
 'There is a clock on the wall.':'Новое + место: There is + a clock + on the wall.',
 'On the wall is a clock.':'Русский порядок. В английском так говорят только в стихах.',
 'On the wall there a clock.':'Нет is, и место стоит не там.',
 'The wall has a clock.':'Стена не владеет часами. Для «где-то есть» → there is.'}},
{q:'Какое предложение верное? (ты впервые говоришь о кафе)',a:'There is a nice café near my house.',w:{
 'There is a nice café near my house.':'Новое кафе → There is + a.',
 'There is the nice café near my house.':'The = известное. О кафе слышат впервые → a.',
 'Near my house a nice café.':'Нет ни подлежащего, ни глагола.',
 'I have a nice café near my house.':'Кафе не твоё. «Рядом есть» → there is.'}},
{q:'Где ключи? — ___ on the shelf.',a:"They're",ru:'Где ключи? — Они на полке.',w:{
 "They're":'Ключи уже известны, спрашивают только «где» → They are on the shelf.',
 "There are":'There are сообщает о новом. А ключи уже названы.',
 "There is":'Ключи известны, и их много — нужно They are.',
 "It's":'Keys — много, значит they.'}},
{q:'В коробке кот. Выбери вариант.',a:'There is a cat in the box.',w:{
 'There is a cat in the box.':'Кот новый для слушателя → There is a cat.',
 'There a cat in the box.':'Пропал is.',
 'In the box is cat.':'Русский порядок, и нет a.',
 'It is a cat in the box.':'It is отвечает на «что это?». Тут «в коробке есть кот».'}},
{q:'I ___ a dog. ___ also a cat in my flat.',a:'have / There is',ru:'У меня есть собака. Ещё в моей квартире есть кот.',w:{
 'have / There is':'Собака моя → have. «В квартире есть» → there is.',
 'have / I have':'Можно сказать и так, но второе предложение про место → there is.',
 'There is / have':'Первое — про владение (у меня) → I have.',
 'am / There is':'Am не означает «иметь».'}},
{q:'Какое предложение звучит естественно?',a:'There is a bus stop near the school.',w:{
 'There is a bus stop near the school.':'Новое (остановка) → место в конце.',
 'Near the school is a bus stop.':'Порядок русский. Носитель так почти не скажет.',
 'A bus stop is near the school.':'Грамматически можно, но звучит странно: о новом говорят через there is.',
 'There is the bus stop near the school.':'Остановку ещё не называли → a.'}},
{q:'Look! ___ a bird on your head!',a:"There's",ru:'Смотри! У тебя на голове птица!',w:{
 "There's":"There's = there is. Птица новая → there's a bird.",
 "It's":"It's a bird = «это птица». Но ты сообщаешь, что она там есть.",
 "Is":'Нет подлежащего.',
 "Theirs":'Theirs = «их» (чьё). Звучит похоже, но другое слово.'}},
{q:'Выбери верное: «Там есть магазин» (показываешь рукой)',a:'There is a shop there.',w:{
 'There is a shop there.':'Первое there — пустое (есть), второе — «там».',
 'There is a shop.':'Пропало «там». Можно, но смысл беднее.',
 'Is a shop there.':'Нет подлежащего there в начале.',
 'There a shop is there.':'Глагол стоит не на месте.'}},
{q:'«Это моя сестра» или «Есть сестра»? Переведи: «Это моя сестра».',a:'This is my sister.',w:{
 'This is my sister.':'«Это» + кто → This is. There is здесь не нужен.',
 'There is my sister.':'There is сообщает о новом где-то. Ты показываешь человека → This is.',
 'It my sister.':'Пропал is.',
 'There my sister.':'Нет глагола, и there не значит «это».'}},
]},

/* ============ 2 ============ */
{ id:'is-are', title:'[is] или [are]: смотри на то, что дальше', desc:'Один, много, вещество, список',
theory: `
<p>Глагол выбираешь по тому, <b>что стоит сразу после него</b>. Пустое there ни на что не влияет.</p>
${ex([
 ['одна вещь','There <b>is</b> [a] lamp in my room.'],
 ['много вещей','There <b>are</b> three lamps in the hall.'],
 ['вещество (не считается)','There <b>is</b> [—] water in the bottle.'],
])}
<h2>Сокращения</h2>
${ex([
 ['There is','There\'s — в речи почти всегда так'],
 ['There are','There are — сокращение there\'re трудно произнести, его почти не пишут'],
])}
<h2>Что ставить после there is / there are</h2>
${ex([
 ['одно, считается','There is [a] / [an] / one …: There is an apple.'],
 ['много, число','There are two / five / many …'],
 ['много, неточно','There are some / a lot of / a few …'],
 ['вещество','There is some / a lot of / a little … milk, money, time'],
])}
<h2>Список: смотри на первое</h2>
<p>Если после глагола идут несколько вещей, глагол выбирают по <b>первой</b>. Это разговорное правило, так говорят все.</p>
${ex([
 ['первое — одно','There <b>is</b> a sofa and two chairs.'],
 ['первое — много','There <b>are</b> two chairs and a sofa.'],
])}
<h2>Неисчисляемые: всегда is</h2>
<p>Water, milk, money, time, music, information, furniture, news, advice — их не считают штуками. Глагол — <b>is</b>, даже если «много».</p>
${ex([
 ['Много денег','There is a lot of money.'],
 ['Много мебели','There is a lot of furniture.'],
])}
<div class="trap"><b>Ловушка.</b> «Много» по-русски не делает слово множественным в английском. <s>There are a lot of time</s> → There <b>is</b> a lot of time. Решает слово time, а не «много».</div>
<div class="trap"><b>Ловушка 2.</b> People — всегда множественное: There <b>are</b> ten people. <s>There is many people</s>.</div>`,
questions: [
{q:'There ___ two cups on the table.',a:'are',ru:'На столе две чашки.',w:{
 are:'Two cups — много → are.',
 is:'Is — для одного. Здесь две чашки.',
 am:'Am только с I.'}},
{q:'There ___ some milk in the fridge.',a:'is',ru:'В холодильнике есть молоко.',w:{
 is:'Milk не считается → is.',
 are:'Молоко не бывает «много штук». Some milk → is.',
 be:'Be — начальная форма, в предложении нужен is.'}},
{q:'There ___ a lot of people at the station today.',a:'are',ru:'Сегодня на вокзале много людей.',w:{
 are:'People — множественное → are.',
 is:'A lot of не решает. Решает people, а оно множественное.',
 has:'Has = «имеет». Тут «есть где-то».'}},
{q:'There ___ a bed and two chairs in the room.',a:'is',ru:'В комнате кровать и два стула.',w:{
 is:'Первым идёт a bed — одно → is.',
 are:'Вещей три, но первая — a bed. В разговоре глагол по первой.',
 am:'Am только с I.'}},
{q:'There ___ a lot of snow in the street.',a:'is',ru:'На улице много снега.',w:{
 is:'Snow не считается → is, даже если его много.',
 are:'«Много» не делает snow множественным.',
 'are a':'Лишнее a, и нужно is.'}},
{q:'There ___ three bridges in our town.',a:'are',ru:'В нашем городе три моста.',w:{
 are:'Three bridges — много → are.',
 is:'Мостов три → are.',
 'is a':'A с three не бывает.'}},
{q:'Какое предложение верное?',a:'There is some bread on the plate.',w:{
 'There is some bread on the plate.':'Bread не считается → is + some.',
 'There are some bread on the plate.':'Bread не считается: штук хлеба нет → is.',
 'There is a bread on the plate.':'A bread нельзя. A loaf of bread или some bread.',
 'There is breads on the plate.':'У bread нет множественного числа.'}},
{q:'There ___ an old piano in the corner.',a:'is',ru:'В углу стоит старое пианино.',w:{
 is:'An old piano — одно → is.',
 are:'Пианино одно → is.',
 have:'Have = «иметь». Тут «где-то есть».'}},
{q:'Выбери верное: «В этом городе много музеев».',a:'There are a lot of museums in this city.',w:{
 'There are a lot of museums in this city.':'Museums — много штук → are.',
 'There is a lot of museums in this city.':'Museums считаются, их много → are.',
 'There are a lot of museum in this city.':'После a lot of считаемое во множественном: museums.',
 'This city is a lot of museums.':'Город не равен музеям. Нужно there are.'}},
{q:'There ___ some good news for you!',a:'is',ru:'Для тебя есть хорошие новости!',w:{
 is:'News не считается, хоть и с -s на конце → is.',
 are:'Ловушка: news выглядит как множественное, но это одно сообщение-вещество → is.',
 am:'Am только с I.'}},
{q:"There ___ ten people in the queue.",a:'are',ru:'В очереди десять человек.',w:{
 are:'People — множественное → are.',
 is:'Человек десять → are.',
 "'s":"There's = there is. Для людей нужно are."}},
]},

/* ============ 3 ============ */
{ id:'negative', title:'Отрицание: isn\'t, aren\'t, no', desc:'Нет ничего, нет ни одного, нет вообще',
theory: `
<p>Отрицание строится двумя способами. Смысл одинаковый: «нет».</p>
${ex([
 ['not + a / any','There isn\'t [a] bank here. · There aren\'t any shops here.'],
 ['no (без not)','There is no bank here. · There are no shops here.'],
])}
<h2>Способ 1: isn't / aren't</h2>
${ex([
 ['одно, считается','There isn\'t <b>a</b> …: There isn\'t a lift in this building.'],
 ['много','There aren\'t <b>any</b> …: There aren\'t any trees in this yard.'],
 ['вещество','There isn\'t <b>any</b> …: There isn\'t any juice in the jug.'],
])}
<p>Any в отрицании = «ни одного, нисколько». Его можно не ставить, но с ним звучит естественнее.</p>
<h2>Способ 2: no</h2>
<p>No = «никакой, ни одного». Оно уже отрицание, поэтому <b>not не нужен</b>. Звучит сильнее, категоричнее.</p>
${ex([
 ['одно','There is no lift.'],
 ['много','There are no trees.'],
 ['вещество','There is no juice.'],
])}
<div class="trap"><b>Ловушка: двойное отрицание.</b> По-русски «там <b>нет никаких</b> магазинов» — два «не». По-английски только одно: <s>There aren't no shops</s> → There aren't any shops / There are no shops.</div>
<div class="trap"><b>Ловушка 2.</b> После no артикль не ставят: <s>There is no a lift</s> → There is no lift. No уже занимает место артикля, как my или this.</div>
<h2>«Нет ничего» и «никого нет»</h2>
${ex([
 ['ничего','There is nothing in the box. · There isn\'t anything in the box.'],
 ['никого','There is nobody at home. · There isn\'t anybody at home.'],
])}`,
questions: [
{q:"There ___ any chairs in this room.",a:"aren't",ru:'В этой комнате нет стульев.',w:{
 "aren't":'Chairs — много → aren\'t + any.',
 "isn't":'Isn\'t — для одного или вещества. Стулья — много.',
 "are no":'No уже отрицание, any с ним не ставят.'}},
{q:'There is ___ sugar in my tea.',a:'no',ru:'В моём чае нет сахара.',w:{
 no:'There is + no = нет сахара. Not не нужен.',
 any:'There is any sugar — без not это не отрицание.',
 "not a":'Sugar не считается, a нельзя. И «is not a» сюда не подходит.'}},
{q:"Какое предложение верное?",a:"There aren't any buses at night.",w:{
 "There aren't any buses at night.":'Много → aren\'t + any.',
 "There aren't no buses at night.":'Двойное отрицание: aren\'t и no вместе нельзя.',
 "There isn't any buses at night.":'Buses — много → aren\'t.',
 "There no buses at night.":'Пропал are: There are no buses.'}},
{q:"There isn't ___ cinema in my village.",a:'a',ru:'В моей деревне нет кинотеатра.',w:{
 a:'Одно, считается, отрицание через isn\'t → a.',
 any:'Any — для многих или вещества. Кинотеатр один → a.',
 no:'Isn\'t + no — двойное отрицание.',
 the:'The = известный. Тут «нет ни одного».'}},
{q:'There is no ___ in this street.',a:'pharmacy',ru:'На этой улице нет аптеки.',w:{
 pharmacy:'После no артикль не нужен: no pharmacy.',
 'a pharmacy':'No уже занимает место артикля.',
 'the pharmacy':'No и the вместе не ставят.'}},
{q:'Переведи: «В холодильнике ничего нет».',a:'There is nothing in the fridge.',w:{
 'There is nothing in the fridge.':'Nothing = «ничего», уже отрицание.',
 "There isn't nothing in the fridge.":'Двойное отрицание: isn\'t + nothing.',
 'There are nothing in the fridge.':'Nothing — как одно → is.',
 'In the fridge is nothing.':'Русский порядок слов.'}},
{q:"There ___ anybody in the office. Everyone is at lunch.",a:"isn't",ru:'В офисе никого нет. Все на обеде.',w:{
 "isn't":'Anybody — как один человек → isn\'t.',
 "aren't":'Anybody, nobody, everyone — грамматически «он/она» → is.',
 "is":'Is anybody без not — это не «никого нет».'}},
{q:'Выбери верное: «На столе нет никакой еды».',a:'There is no food on the table.',w:{
 'There is no food on the table.':'Food не считается → is + no.',
 'There are no foods on the table.':'Еда как вещество → food, is.',
 "There isn't no food on the table.":'Двойное отрицание.',
 'There is no a food on the table.':'После no артикль не ставят.'}},
{q:"There aren't ___ eggs, so I can't make an omelette.",a:'any',ru:'Яиц нет, поэтому я не могу сделать омлет.',w:{
 any:'Много в отрицании → aren\'t any.',
 no:'Aren\'t + no — двойное отрицание.',
 a:'A с eggs (много) не бывает.',
 some:'Some — в утверждении. В отрицании → any.'}},
{q:'There ___ no time for coffee today.',a:'is',ru:'Сегодня нет времени на кофе.',w:{
 is:'Time не считается → is no time.',
 are:'Time как «время вообще» не считается → is.',
 "isn't":'Isn\'t + no — двойное отрицание.'}},
]},

/* ============ 4 ============ */
{ id:'questions', title:'Вопросы: Is there…? Are there…?', desc:'Есть ли? Сколько? Краткие ответы',
theory: `
<p>Вопрос: is / are меняется местами с there. Остальное — как в утверждении.</p>
${ex([
 ['утверждение','There is [a] park near here.'],
 ['вопрос','<b>Is there</b> [a] park near here?'],
 ['много','<b>Are there</b> any good shops near here?'],
])}
<h2>Any в вопросах</h2>
<p>В вопросах о многих и о веществе ставят <b>any</b>: «есть ли хоть какие-то».</p>
${ex([
 ['много','Are there any questions?'],
 ['вещество','Is there any bread left?'],
 ['одно','Is there [a] toilet here?'],
])}
<h2>Краткие ответы</h2>
${ex([
 ['Is there …?','Yes, there is. / No, there isn\'t.'],
 ['Are there …?','Yes, there are. / No, there aren\'t.'],
])}
<div class="trap"><b>Ловушка.</b> В кратком ответе «да» не сокращают: <s>Yes, there's.</s> → Yes, there is. Сокращать можно только «нет»: No, there isn't.</div>
<h2>Сколько? — How many / How much</h2>
${ex([
 ['считается','How many rooms are there in your flat?'],
 ['не считается','How much milk is there?'],
])}
<p>После How many + слово во множественном числе + <b>are there</b>. После How much + вещество + <b>is there</b>.</p>
<h2>Что там есть? — What is there…?</h2>
${ex([
 ['вопрос','What is there in the box?'],
 ['ответ','There is [an] old letter.'],
])}
<div class="trap"><b>Ловушка 2.</b> Не путай вопрос о существовании и вопрос о месте. «Есть ли тут аптека?» → Is there a pharmacy here? «Где аптека?» (известная) → Where is the pharmacy?</div>`,
questions: [
{q:'___ a bank near here?',a:'Is there',ru:'Здесь рядом есть банк?',w:{
 'Is there':'Вопрос об одном → Is there.',
 'There is':'Это утверждение. Для вопроса is ставят вперёд.',
 'Are there':'Банк один → is.',
 'Is it':'Is it a bank? = «Это банк?». Ты спрашиваешь, есть ли.'}},
{q:'___ any good restaurants in your town?',a:'Are there',ru:'В твоём городе есть хорошие рестораны?',w:{
 'Are there':'Restaurants — много → Are there any.',
 'Is there':'Ресторанов много → are.',
 'There are':'Утверждение, а нужен вопрос.',
 'Have':'Have any restaurants? — так вопрос не строят.'}},
{q:'Is there a lift in this building? — Yes, ___.',a:'there is',ru:'В этом здании есть лифт? — Да, есть.',w:{
 'there is':'Краткий ответ: Yes, there is.',
 "there's":'«Да» не сокращают в конце: Yes, there is.',
 'it is':'Спрашивали «есть ли», а не «это ли».',
 'is':'Нужно there: Yes, there is.'}},
{q:'Are there any apples? — No, ___.',a:"there aren't",ru:'Яблоки есть? — Нет.',w:{
 "there aren't":'Вопрос с are → ответ there aren\'t.',
 "there isn't":'Apples — много → aren\'t.',
 "they aren't":'They — для известных вещей. Тут вопрос «есть ли».',
 'no':'Одного no мало. Нужно No, there aren\'t.'}},
{q:'How many students ___ in your group?',a:'are there',ru:'Сколько студентов в твоей группе?',w:{
 'are there':'How many + много → are there.',
 'there are':'В вопросе глагол перед there.',
 'is there':'Students — много → are.',
 'have':'Have не нужен: «сколько есть» → are there.'}},
{q:'How ___ coffee is there in the pot?',a:'much',ru:'Сколько кофе в кофейнике?',w:{
 much:'Coffee не считается → How much.',
 many:'Many — для того, что считают штуками.',
 lot:'How lot — так не говорят.'}},
{q:'Какой вопрос верный?',a:'Is there any water in the bottle?',w:{
 'Is there any water in the bottle?':'Water — вещество → Is there any.',
 'Are there any water in the bottle?':'Water не считается → is.',
 'There is any water in the bottle?':'Порядок слов: в вопросе is вперёд.',
 'Is there a water in the bottle?':'A water нельзя: вещество.'}},
{q:'Ты ищешь любую аптеку. Как спросить?',a:'Is there a pharmacy near here?',w:{
 'Is there a pharmacy near here?':'Не знаешь, есть ли вообще → Is there a…?',
 'Where is the pharmacy?':'Так спрашивают про известную аптеку.',
 'Is a pharmacy near here?':'Нет there: «есть ли» → Is there.',
 'Where there is a pharmacy?':'Порядок слов неверный.'}},
{q:'What ___ in your bag? — A book and my keys.',a:'is there',ru:'Что у тебя в сумке? — Книга и ключи.',w:{
 'is there':'What is there…? = «что там есть?».',
 'there is':'В вопросе is перед there.',
 'are there':'После What обычно is there: ответ ещё неизвестен.',
 'it is':'What it is — порядок для вопроса неверный.'}},
{q:'Are there any messages for me? — Yes, ___ two.',a:'there are',ru:'Мне есть сообщения? — Да, два.',w:{
 'there are':'Two messages — много → there are.',
 "there's":'There\'s = there is, для двух нужно are.',
 'they are':'They — для известных. Тут «есть два».',
 'it is':'Сообщения — много, и это «есть».'}},
]},

/* ============ 5 ============ */
{ id:'vs', title:'There is, it is, have, the … is', desc:'Четыре похожих способа сказать «есть»',
theory: `
<p>Русское «есть / это / у меня» переводится четырьмя разными способами. Выбор — по смыслу, а не по словам.</p>
${ex([
 ['There is …','где-то <b>есть новое</b>: There is [a] museum in the centre.'],
 ['It is …','<b>описываю</b> уже известное: It is old and quiet.'],
 ['I have …','<b>моё</b>, принадлежит: I have [a] bike.'],
 ['[The] … is + место','<b>где</b> известная вещь: [The] museum is in the centre.'],
])}
<h2>There is → it: сначала ввёл, потом описал</h2>
<p>Обычная пара: there is вводит новое, дальше вещь известна — и становится <b>it / they</b>.</p>
${ex([
 ['ввёл','There is [a] small lake behind the house.'],
 ['описал','It is very cold, even in July.'],
 ['много','There are two old trees there. They are taller than the house.'],
])}
<div class="trap"><b>Ловушка.</b> После ввода не повторяй there is про ту же вещь. <s>There is a lake. There is very cold.</s> → There is a lake. <b>It</b> is very cold.</div>
<h2>There is или have</h2>
${ex([
 ['моё','I have two brothers. (у меня)'],
 ['где-то','There are two brothers in this story. (в истории)'],
 ['в моём месте','There is [a] garage near my house. = My house has [a] garage.'],
])}
<p>Про место (квартира, город, книга) можно и так и так: there is в … или … has. Про людей и вещи, которые «мои», — только have.</p>
<h2>There is или This is</h2>
${ex([
 ['показываю, называю','This is my room. (вот, смотри)'],
 ['сообщаю, что где-то есть','There is [a] desk in my room.'],
])}
<h2>Где? — без there</h2>
<p>Если вещь известна, а спрашивают «где», there не нужен: Where is the bus stop? — It's over there. Не путай с over there: тут there = «там», обычное место.</p>`,
questions: [
{q:"There's a new café on my street. ___ very cosy.",a:"It's",ru:'На моей улице есть новое кафе. Оно очень уютное.',w:{
 "It's":'Кафе уже ввели → теперь описываем: It\'s.',
 "There's":'There\'s вводит новое. Кафе уже названо.',
 "Is":'Нет подлежащего.',
 "This":'Пропал is.'}},
{q:'I ___ a younger sister.',a:'have',ru:'У меня есть младшая сестра.',w:{
 have:'Сестра «моя» → I have.',
 'there is':'There is не про «у меня». У меня → have.',
 am:'Am = «являюсь». Нужно have.'}},
{q:'Где кафе, о котором ты говорил? Выбери ответ.',a:'The café is next to the bank.',w:{
 'The café is next to the bank.':'Кафе известное → The café is + место.',
 'There is a café next to the bank.':'Так сообщают о новом кафе. А оно уже известное.',
 'There is the café next to the bank.':'There is + the почти не бывает.',
 'Café is next to the bank.':'Голое café — нужен the.'}},
{q:'Какая пара предложений верная?',a:'There is a cat on the sofa. It is asleep.',w:{
 'There is a cat on the sofa. It is asleep.':'Ввели → потом it.',
 'There is a cat on the sofa. There is asleep.':'Второй раз там описание → it is.',
 'It is a cat on the sofa. It is asleep.':'Первое — сообщение о новом → there is.',
 'There is a cat on the sofa. He asleep.':'Пропал is.'}},
{q:'___ my brother, Max. He is twenty.',a:'This is',ru:'Это мой брат Макс. Ему двадцать.',w:{
 'This is':'Показываешь и называешь человека → This is.',
 'There is':'Ты не сообщаешь, что где-то есть брат, а представляешь его.',
 'It is':'О человеке при знакомстве — this is.',
 'Here is':'Можно, если передаёшь вещь. Для знакомства — This is.'}},
{q:'Выбери верное: «В моей квартире есть балкон».',a:'There is a balcony in my flat.',w:{
 'There is a balcony in my flat.':'Где-то есть → there is.',
 'I have balcony in my flat.':'Пропал a, и «в квартире» → лучше there is.',
 'There is the balcony in my flat.':'Балкон новый → a.',
 'In my flat is a balcony.':'Русский порядок.'}},
{q:'Are there any shops near your hotel? — Yes, ___ two. ___ small.',a:"there are / They're",ru:'Рядом с отелем есть магазины? — Да, два. Они маленькие.',w:{
 "there are / They're":'Сообщил «есть два» → потом описал: they.',
 "there are / There are":'Второй раз — описание → they are.',
 "they are / They're":'Первое — «есть два» → there are.',
 "it is / It's":'Магазинов два → there are, they.'}},
{q:'Как сказать «Это хорошая идея»?',a:"It's a good idea.",w:{
 "It's a good idea.":'Оценка того, что сказали → it.',
 "There's a good idea.":'There\'s = «где-то есть». Ты оцениваешь.',
 "Is a good idea.":'Нет подлежащего.',
 "It good idea.":'Нет is и a.'}},
]},

/* ============ 6 ============ */
{ id:'mix', title:'Всё вместе', desc:'Смешанные ситуации и поиск ошибок',
theory: `
<h2>Алгоритм</h2>
<div class="rule"><ol class="alg">
<li><b>Сообщаю, что где-то есть новое?</b> Да → There is / There are. Нет → It is / This is / I have / The … is.</li>
<li><b>Что сразу после глагола?</b> Одно или вещество → is. Много → are.</li>
<li><b>Отрицание?</b> isn't a / aren't any — или is no / are no. Два «не» нельзя.</li>
<li><b>Вопрос?</b> Is there / Are there вперёд. Ответ: Yes, there is / No, there aren't.</li>
<li><b>Место</b> — в конце.</li>
</ol></div>
<h2>Шпаргалка форм</h2>
${ex([
 ['+','There is [a] … / There are … / There is some …'],
 ['−','There isn\'t [a] … / There aren\'t any … / There is no …'],
 ['?','Is there [a] …? / Are there any …? / How many … are there?'],
])}
<h2>Прошлое (образец, учить не нужно)</h2>
<p>Понадобится в письмах: is → <b>was</b>, are → <b>were</b>. Всё остальное так же.</p>
${ex([
 ['было одно','There was [a] fire in the forest.'],
 ['было много','There were five of us.'],
])}`,
questions: [
{q:'Найди предложение БЕЗ ошибки.',a:'There are two parks in my district.',w:{
 'There are two parks in my district.':'Много → are, место в конце.',
 'There is two parks in my district.':'Two parks — много → are.',
 'In my district two parks.':'Нет there are.',
 'There are two park in my district.':'Two → parks, с -s.'}},
{q:'Найди предложение БЕЗ ошибки.',a:"There isn't a TV in my room.",w:{
 "There isn't a TV in my room.":'Одно в отрицании → isn\'t a.',
 "There isn't no TV in my room.":'Двойное отрицание.',
 "There aren't a TV in my room.":'TV одно → isn\'t.',
 "There is not TV in my room.":'Пропал a: isn\'t a TV.'}},
{q:'___ any milk? I want to make pancakes.',a:'Is there',ru:'Молоко есть? Хочу испечь блины.',w:{
 'Is there':'Milk — вещество → Is there any.',
 'Are there':'Milk не считается → is.',
 'There is':'Нужен вопрос: is вперёд.',
 'Have':'Have any milk? — так вопрос не строят.'}},
{q:'В моём городе нет метро. Выбери верное.',a:'There is no metro in my city.',w:{
 'There is no metro in my city.':'Is + no, артикль не нужен.',
 "There isn't no metro in my city.":'Двойное отрицание.',
 'My city no metro.':'Нет глагола.',
 'There is no a metro in my city.':'После no артикль не ставят.'}},
{q:'There ___ a lot of noise outside. I can\'t sleep.',a:'is',ru:'На улице много шума. Я не могу спать.',w:{
 is:'Noise не считается → is.',
 are:'A lot of не решает. Noise — вещество → is.',
 has:'Has = «имеет». Тут «есть где-то».'}},
{q:'Is there a gym in your building? — No, ___.',a:"there isn't",ru:'В твоём доме есть спортзал? — Нет.',w:{
 "there isn't":'Is there? → No, there isn\'t.',
 "there aren't":'Спортзал один → isn\'t.',
 "it isn't":'Спрашивали «есть ли», а не «это ли».',
 'there is no':'Так кратко не отвечают: No, there isn\'t.'}},
{q:'Выбери пару: «На столе книга. Она очень старая».',a:"There's a book on the table. It's very old.",w:{
 "There's a book on the table. It's very old.":'Ввёл → описал через it.',
 "There's a book on the table. There's very old.":'Описание → it\'s.',
 "It's a book on the table. It's very old.":'Сначала сообщаешь о новом → there\'s.',
 "The book on the table. It's very old.":'Пропал is в первом.'}},
{q:'How many chairs ___ in the kitchen?',a:'are there',ru:'Сколько стульев на кухне?',w:{
 'are there':'How many + много → are there.',
 'is there':'Chairs — много → are.',
 'there are':'В вопросе are перед there.',
 'have':'Have не нужен.'}},
{q:'There ___ a man and two women at the door.',a:'is',ru:'У двери мужчина и две женщины.',w:{
 is:'Первым — a man → is.',
 are:'Глагол по первому: a man → is. (are тоже встречается в письменной речи, но в разговоре — is.)',
 am:'Am только с I.'}},
{q:'Найди предложение БЕЗ ошибки.',a:'Are there any free seats?',w:{
 'Are there any free seats?':'Много в вопросе → Are there any.',
 'Is there any free seats?':'Seats — много → are.',
 'There are any free seats?':'Порядок слов: вопрос → are вперёд.',
 'Are there some free seat?':'Seat — нужна форма seats.'}},
{q:'«Здесь есть кто-нибудь?» Выбери верное.',a:'Is there anybody here?',w:{
 'Is there anybody here?':'Anybody — как один → Is there.',
 'Are there anybody here?':'Anybody грамматически одно → is.',
 'Is anybody there here?':'Порядок слов неверный.',
 'There is anybody here?':'Для вопроса is вперёд.'}},
{q:'В книге много персонажей. Как сказать?',a:'There are a lot of characters in the book.',w:{
 'There are a lot of characters in the book.':'Где-то (в книге) есть много → there are.',
 'The book is a lot of characters.':'Книга не равна персонажам.',
 'There is a lot of characters in the book.':'Characters — много штук → are.',
 'In the book are a lot of characters.':'Русский порядок слов.'}},
]},

]};
