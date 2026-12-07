/* ТЕМА: Множественное число. Формат вопросов описан в articles-1.js */
const ex = rows => '<table class="ex">' + rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('') + '</table>';

export default {
id: 'plurals', level: 'A1', group: 'Существительное и слова перед ним',
title: 'Множественное число: -s, -es, people, children',
desc: 'Окончания, слова-исключения и что меняется рядом с множественным числом',
modules: [

/* ============ 1 ============ */
{ id:'endings', title:'Окончания: -s, -es, -ies, -ves', desc:'Как пишется и как звучит',
theory: `
<p>Почти всегда множественное число = слово + <b>-s</b>: a book → two books. Меняется окончание только в четырёх случаях.</p>
${ex([
 ['обычно: + s','a car → cars · a game → games'],
 ['на конце s, x, sh, ch, ss: + es','a box → boxes · a dish → dishes · a watch → watches · a bus → buses'],
 ['согласная + y: y → ies','a city → cities · a story → stories'],
 ['гласная + y: просто + s','a day → days · a key → keys · a boy → boys'],
 ['часть слов на f / fe: → ves','a wife → wives · a knife → knives · a shelf → shelves · a leaf → leaves'],
])}
<h2>Почему -es</h2>
<p>После s, x, sh, ch одно [s] не слышно: «бокс-с». Поэтому добавляют гласный звук: boxes = «боксиз».</p>
<h2>Как звучит окончание</h2>
${ex([
 ['[s] после глухих: p, t, k, f','cups, cats, books'],
 ['[z] после звонких и гласных','dogs, games, days, trees'],
 ['[iz] после s, z, sh, ch, x','buses, boxes, watches, pages'],
])}
<div class="trap"><b>Ловушка.</b> Слова на -o по-разному: photos, pianos, но tomatoes, potatoes. Запоминай по одному.</div>`,
questions: [
{q:'I have two ___ on my desk.',a:'boxes',ru:'У меня на столе две коробки.',w:{
 boxes:'Box кончается на x → + es.',
 boxs:'После x одного s мало: его не слышно. Нужно boxes.',
 boxies:'-ies только когда y меняется. У box нет y.',
 box:'После two нужно множественное число.'}},
{q:'Paris and Rome are beautiful ___.',a:'cities',ru:'Париж и Рим красивые города.',w:{
 citys:'Перед y согласная t → y меняется: cities.',
 cities:'Согласная + y → ies.',
 cityes:'Y не остаётся: city → cities.',
 city:'Городов два → множественное.'}},
{q:'I can\'t find my ___.',hint:'Ключей у тебя три.',a:'keys',ru:'Не могу найти свои ключи.',w:{
 keies:'Перед y гласная e → y остаётся, просто + s.',
 keys:'Гласная + y → просто + s.',
 key:'Ключей три → keys.',
 keyes:'-es ставят после s, x, sh, ch. У key на конце y.'}},
{q:'My grandmother has old ___ in her kitchen.',hint:'Ножей много.',a:'knives',ru:'У бабушки на кухне старые ножи.',w:{
 knifes:'Knife из группы f / fe → ves.',
 knives:'Knife → knives: fe меняется на ves.',
 knife:'Ножей много → множественное.',
 knifies:'Y в слове нет, -ies не подходит.'}},
{q:'My grandfather tells a lot of ___ about his life.',a:'stories',ru:'Дедушка рассказывает много историй о своей жизни.',w:{
 storys:'Перед y согласная r → ies.',
 stories:'Story → stories: согласная + y.',
 storyes:'Y меняется на i: stories.',
 story:'После a lot of нужно множественное.'}},
{q:'There are three ___ in my room.',hint:'Полки на стене.',a:'shelves',ru:'В моей комнате три полки.',w:{
 shelfs:'Shelf из группы f → ves.',
 shelves:'Shelf → shelves.',
 shelfes:'F не остаётся: shelves.',
 shelf:'Три → множественное.'}},
{q:'In which word does the ending sound like [iz]?',ru:'В каком слове окончание звучит как «из»?',a:'watches',w:{
 cups:'После p окончание [s].',
 dogs:'После g окончание [z].',
 watches:'После ch добавляется гласный: «уочиз».',
 days:'После гласного [z].'}},
{q:'We have two ___ on the street.',hint:'Автобусы.',a:'buses',ru:'На нашей улице два автобуса.',w:{
 buss:'После s одного s мало: buses.',
 buses:'Bus кончается на s → + es.',
 busies:'Y в слове нет.',
 bus:'Два → множественное.'}},
{q:'I want to buy some ___ for the soup.',a:'tomatoes',ru:'Хочу купить помидоров для супа.',w:{
 tomatos:'Tomato из тех слов на -o, что берут -es.',
 tomatoes:'Tomato → tomatoes, как potato → potatoes.',
 tomatoies:'-ies только из y.',
 tomato:'Помидоров несколько → множественное.'}},
{q:'Look at these ___ from my trip!',a:'photos',ru:'Посмотри на эти фото из моей поездки!',w:{
 photoes:'Photo из тех слов на -o, что берут просто -s.',
 photos:'Photo → photos.',
 photo:'These → множественное.',
 photies:'Y в слове нет.'}},
]},

/* ============ 2 ============ */
{ id:'irregular', title:'Без -s: people, children, men', desc:'Исключения и слова, которых всегда много',
theory: `
<p>Несколько самых частых слов меняются целиком. Их всего около десяти, и все они очень нужны.</p>
${ex([
 ['a person → people','человек → люди'],
 ['a child → children','ребёнок → дети'],
 ['a man → men · a woman → women','мужчина, женщина. Women звучит «уимин»'],
 ['a foot → feet · a tooth → teeth','нога (ступня), зуб'],
 ['a mouse → mice','мышь'],
 ['a fish → fish · a sheep → sheep','рыба, овца: не меняются'],
])}
<h2>Всегда много</h2>
<p>Вещи из двух частей по-английски всегда во множественном, даже если вещь одна:</p>
${ex([
 ['jeans, trousers, shorts','джинсы, брюки, шорты'],
 ['glasses, headphones, scissors','очки, наушники, ножницы'],
 ['clothes','одежда: всегда are'],
])}
<p>Одну такую вещь считают через pair: <i>a pair of jeans</i>, <i>two pairs of glasses</i>.</p>
<div class="trap"><b>Ловушка.</b> К исключениям -s не добавляют: <s>peoples</s>, <s>childrens</s>, <s>mens</s>. Окончание уже внутри слова.</div>`,
questions: [
{q:'There are a lot of ___ in the park today.',a:'people',ru:'Сегодня в парке много людей.',w:{
 people:'Person → people. Это уже множественное.',
 peoples:'People уже множественное, -s лишний.',
 persons:'Persons говорят только в официальных текстах. В жизни people.',
 person:'После a lot of нужно множественное.'}},
{q:'My sister has two ___.',a:'children',ru:'У моей сестры двое детей.',w:{
 childs:'Child меняется целиком: children.',
 children:'Child → children.',
 childrens:'Children уже множественное, -s лишний.',
 child:'Двое → множественное.'}},
{q:'Three ___ are waiting at the door.',hint:'Мужчины.',a:'men',ru:'У двери ждут трое мужчин.',w:{
 mans:'Man → men: меняется гласная.',
 men:'Man → men.',
 mens:'Men уже множественное.',
 man:'Трое → множественное.'}},
{q:'Brush your ___ before bed.',a:'teeth',ru:'Почисти зубы перед сном.',w:{
 tooths:'Tooth → teeth: oo меняется на ee.',
 teeth:'Tooth → teeth.',
 teeths:'Teeth уже множественное.',
 tooth:'Зубов много.'}},
{q:'My ___ are cold.',hint:'Ноги, ступни.',a:'feet',ru:'У меня замёрзли ноги.',w:{
 foots:'Foot → feet, как tooth → teeth.',
 feet:'Foot → feet.',
 feets:'Feet уже множественное.',
 foot:'Are → множественное.'}},
{q:'My new jeans ___ blue.',a:'are',ru:'Мои новые джинсы синие.',w:{
 is:'Jeans всегда множественное, даже одни → are.',
 are:'Jeans из двух частей → are.',
 am:'Am только с I.',
 be:'Нужна форма: are.'}},
{q:'Where are my ___? I can\'t read without them.',a:'glasses',ru:'Где мои очки? Без них не могу читать.',w:{
 glass:'Glass = стакан или стекло. Очки → glasses.',
 glasses:'Очки → glasses, и are, и them.',
 glasss:'После ss → es: glasses.',
 glassies:'Y в слове нет.'}},
{q:'I need a new ___ of headphones.',a:'pair',ru:'Мне нужны новые наушники.',w:{
 pair:'Одну «двойную» вещь считают через a pair of.',
 pairs:'A + один → pair.',
 piece:'Piece = кусок. Для наушников, джинсов, очков → pair.',
 one:'A new one of headphones так не говорят.'}},
{q:'Найди предложение без ошибки.',a:'These women are teachers.',w:{
 'These women are teachers.':'Women + are + teachers: всё во множественном.',
 'These womans are teachers.':'Woman → women, без -s.',
 'These women is teachers.':'Women много → are.',
 'These women are teacher.':'Учителей несколько → teachers.'}},
{q:'Our cat catches two ___ every week.',a:'mice',ru:'Наш кот ловит двух мышей в неделю.',w:{
 mouses:'Mouse (животное) → mice.',
 mice:'Mouse → mice.',
 mices:'Mice уже множественное.',
 mouse:'Две → множественное.'}},
]},

/* ============ 3 ============ */
{ id:'around', title:'Что меняется рядом', desc:'a, is / are, прилагательные, news и money',
theory: `
<p>Когда существительное становится множественным, меняется не только оно.</p>
${ex([
 ['a / an только с одним','a book → books (без a)'],
 ['глагол: is → are','The room is small. → The rooms are small.'],
 ['прилагательное не меняется','a red car → red cars (не reds)'],
 ['после числа всегда множественное','one day, two days, ten days'],
])}
<h2>Похоже на много, а на деле одно</h2>
${ex([
 ['news (новости)','The news is good. Без -s в смысле «одна новость»: a piece of news'],
 ['money (деньги)','All my money is on the card.'],
 ['hair (волосы на голове)','Her hair is long.'],
])}
<p>По-русски «деньги», «волосы», «новости» во множественном. По-английски это одно целое → is.</p>
<div class="trap"><b>Ловушка.</b> One of + множественное: <i>one of my friends</i>, <i>one of the best films</i>. Друг один, но выбираешь его из многих.</div>`,
questions: [
{q:'I have ___ cats.',a:'two',ru:'У меня две кошки.',w:{
 a:'A только с одним: a cat. Cats много.',
 two:'Два + множественное.',
 an:'An только с одним и перед гласным звуком.',
 one:'One cat, а здесь cats.'}},
{q:'These are very ___ shoes.',a:'old',ru:'Это очень старые ботинки.',w:{
 olds:'Прилагательное не меняется: old shoes.',
 old:'Прилагательное всегда без -s.',
 an:'An с одним, а shoes много.',
 'an old':'An + много не бывает.'}},
{q:'The news ___ bad today.',a:'is',ru:'Новости сегодня плохие.',w:{
 are:'News по-английски одно целое → is.',
 is:'News с -s, но единственное: is.',
 am:'Am только с I.',
 be:'Нужна форма: is.'}},
{q:'Her hair ___ very long.',a:'is',ru:'У неё очень длинные волосы.',w:{
 is:'Hair на голове = одно целое → is.',
 are:'По-русски «волосы» много, а по-английски hair одно целое.',
 has:'Has = «имеет». Длинные → is long.',
 'are a':'И are, и a здесь лишние.'}},
{q:'He is one of my best ___.',a:'friends',ru:'Он один из моих лучших друзей.',w:{
 friend:'One of + множественное: выбираешь из многих.',
 friends:'One of my best friends.',
 friendes:'После d просто -s.',
 'a friend':'После my артикль не ставят.'}},
{q:'I work five ___ a week.',a:'days',ru:'Я работаю пять дней в неделю.',w:{
 day:'После five множественное.',
 days:'Five + days.',
 dayes:'После y с гласной перед ним просто -s.',
 daies:'A перед y гласная → y остаётся: days.'}},
{q:'My money ___ in the bank.',a:'is',ru:'Мои деньги в банке.',w:{
 are:'Money по-английски одно целое → is.',
 is:'Money = is.',
 have:'Have = «иметь». Где находятся → is.',
 'are in':'In уже стоит дальше, и нужно is.'}},
{q:'Найди предложение без ошибки.',a:'My friends are good people.',w:{
 'My friends are good people.':'Friends + are + people: всё во множественном, good без -s.',
 'My friends are goods people.':'Прилагательное не меняется: good.',
 'My friends are a good people.':'A с people не ставят: people много.',
 'My friends is good people.':'Friends много → are.'}},
{q:'There ___ two new students in our class.',a:'are',ru:'В нашем классе два новых студента.',w:{
 is:'Студентов два → are.',
 are:'There are + много.',
 am:'Am только с I.',
 has:'There + has не бывает: there are.'}},
{q:'Найди предложение без ошибки.',a:'I have a lot of books.',w:{
 'I have a lot of books.':'A lot of + множественное.',
 'I have a lot of book.':'После a lot of нужно books.',
 'I have a books.':'A только с одним.',
 'I have lots of a books.':'Лишний a.'}},
]},

]};
