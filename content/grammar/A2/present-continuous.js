/* ТЕМА: Present Continuous. Формат вопросов описан в A1/articles-1.js
   Готово: форма и значение «сейчас», правописание -ing. Дальше по плану: отрицание и вопросы, «в эти дни», всё вместе. */
const ex = rows => '<table class="ex">' + rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('') + '</table>';

export default {
id: 'present-continuous', level: 'A2', group: 'Времена',
title: 'Present Continuous',
desc: 'Что происходит прямо сейчас: am / is / are + -ing',
modules: [

/* ============ 1 ============ */
{ id:'idea', title:'Am / is / are + -ing', desc:'Действие идёт прямо сейчас',
theory: `
<p>По-русски «я читаю» значит и «читаю каждый день», и «читаю прямо сейчас». В английском это две разные формы. Для «прямо сейчас» нужны <b>две части</b>: am / is / are и глагол с -ing.</p>
${ex([
 ['я','I <b>am</b> eat<b>ing</b>. = I\'m eating.'],
 ['он, она, оно','She <b>is</b> eat<b>ing</b>. = She\'s eating.'],
 ['ты, мы, они','They <b>are</b> eat<b>ing</b>. = They\'re eating.'],
])}
<div class="rule"><b>Формула:</b> кто + <b>am / is / are</b> + глагол с <b>-ing</b> + остальное.</div>
<h2>Одной части мало</h2>
<p>-ing без am / is / are не глагол, а «едящий». Am / is / are с голым глаголом тоже ничего не значит.</p>
${ex([
 ['верно','Grandpa <b>is reading</b> a newspaper.'],
 ['пропал is','<s>Grandpa reading a newspaper.</s>'],
 ['пропал -ing','<s>Grandpa is read a newspaper.</s>'],
 ['-s вместо -ing','<s>Grandpa is reads a newspaper.</s>'],
])}
<h2>Слова-подсказки</h2>
${ex([
 ['now, right now','сейчас, прямо сейчас'],
 ['at the moment','в данный момент'],
 ['Look! Listen!','Смотри! Слушай! Значит, это происходит на глазах'],
 ['Quiet, please!','Тише! Причина обычно идёт прямо сейчас'],
])}
<h2>Погода</h2>
<p>В «идёт снег» и «идёт дождь» по-английски никто не идёт. Подлежащее — пустое <b>it</b>.</p>
${ex([
 ['Идёт дождь.','<b>It\'s</b> raining.'],
 ['нет подлежащего','<s>Is raining.</s>'],
])}
<div class="trap"><b>Не каждый -ing — это «сейчас».</b> I like eating = «люблю есть», это привычка. Смотри, что стоит перед -ing: am / is / are → сейчас, like → просто второй глагол.</div>`,
questions: [
{q:'Dad ___ the car right now.',a:'is washing',ru:'Папа прямо сейчас моет машину.',w:{
 'is washing':'Right now → is + -ing.',
 washing:'Пропал is.',
 'is wash':'Пропал -ing.',
 washes:'Washes = моет обычно, а не прямо сейчас.'}},
{q:'Listen! Somebody ___.',a:'is singing',ru:'Слушай! Кто-то поёт.',w:{
 'is singing':'Listen! → прямо сейчас. Somebody = он → is.',
 'are singing':'Somebody — единственное число → is.',
 singing:'Пропал is.',
 sings:'Sings = поёт вообще, по привычке.'}},
{q:'We ___ dinner. Can you call later?',a:'are having',ru:'Мы ужинаем. Можешь позвонить позже?',w:{
 'are having':'Прямо сейчас, we → are + having.',
 'is having':'We → are.',
 have:'Have dinner без -ing = ужинаем обычно.',
 'are have':'Пропал -ing.'}},
{q:'Как сказать «Я жду автобус» (стоишь на остановке)?',a:"I'm waiting for the bus.",w:{
 "I'm waiting for the bus.":'Прямо сейчас → am + waiting. Ждать кого-то → wait for.',
 'I waiting for the bus.':'Пропал am.',
 "I'm wait for the bus.":'Пропал -ing.',
 'I wait for the bus.':'Это «обычно жду», а ты стоишь на остановке сейчас.'}},
{q:'Take an umbrella. ___.',a:"It's raining",ru:'Возьми зонт. Идёт дождь.',w:{
 "It's raining":'Погода → it + is + -ing.',
 'Is raining':'Нет подлежащего it.',
 'Rain is going':'Калька с русского. Дождь по-английски не «идёт».',
 'It raining':'Пропал is.'}},
{q:'My parents ___ a film in the living room.',a:'are watching',ru:'Мои родители смотрят фильм в гостиной (сейчас).',w:{
 'are watching':'Parents = они → are + -ing.',
 'is watching':'Родителей двое → are.',
 watching:'Пропал are.',
 'are watch':'Пропал -ing.'}},
{q:'В каком предложении речь о том, что идёт прямо сейчас?',a:'She is painting the door.',w:{
 'She is painting the door.':'Is + -ing → прямо сейчас.',
 'She likes painting.':'Like + -ing = любит рисовать. Это не «сейчас».',
 'She paints every weekend.':'Every weekend → привычка.',
 'She can paint well.':'Can = умеет.'}},
{q:'Look! The cat ___ your sandwich!',a:'is eating',ru:'Смотри! Кот ест твой бутерброд!',w:{
 'is eating':'Look! → прямо сейчас.',
 eats:'Eats = ест обычно.',
 eating:'Пропал is.',
 'is eats':'Is и -s у глагола вместе не ставят.'}},
{q:'I ___ English every day, but right now I\'m resting.',a:'study',ru:'Я учу английский каждый день, но сейчас отдыхаю.',w:{
 study:'Every day → простая форма.',
 'am studying':'Every day — это привычка, а не «сейчас».',
 'am study':'Am с голым глаголом не ставят.',
 studying:'Нет am, и тут нужна привычка.'}},
{q:'Where is Anna? — ___ a book by the window.',a:"She's reading",ru:'Где Анна? — Она читает книгу у окна.',w:{
 "She's reading":'She\'s = she is. Прямо сейчас → is + -ing.',
 'She reading':'Пропал is.',
 'Her reading':'Her = «её». Кто → she.',
 "She's read":'Пропал -ing.'}},
{q:'The phone ___! Where is it?',a:'is ringing',ru:'Телефон звонит! Где он?',w:{
 'is ringing':'Звонит прямо сейчас → is + -ing.',
 rings:'Rings = звонит обычно.',
 ringing:'Пропал is.',
 'are ringing':'Телефон один → is.'}},
{q:'Tom and I ___ chess at the moment.',a:'are playing',ru:'Мы с Томом сейчас играем в шахматы.',w:{
 'are playing':'Tom and I = мы → are.',
 'am playing':'Tom and I — это двое, «мы» → are.',
 'is playing':'Двое → are.',
 play:'At the moment → нужна форма с -ing.'}},
]},

/* ============ 2 ============ */
{ id:'spelling', title:'Как писать -ing', desc:'making, sitting, lying: три правила',
theory: `
<p>Обычно просто добавляем -ing: read → reading, play → playing, study → studying. Менять слово нужно в трёх случаях.</p>
${ex([
 ['немая <b>-e</b> на конце → убери','make → mak<b>ing</b>, write → writ<b>ing</b>, dance → danc<b>ing</b>'],
 ['короткое слово: гласная + одна согласная → удвой','sit → si<b>tt</b>ing, run → ru<b>nn</b>ing, swim → swi<b>mm</b>ing'],
 ['<b>-ie</b> → <b>y</b>','lie → l<b>y</b>ing, die → d<b>y</b>ing'],
])}
<h2>Что не меняется</h2>
${ex([
 ['две гласные перед согласной','sleep → sleeping, read → reading'],
 ['две согласные в конце','help → helping, work → working'],
 ['-y остаётся всегда','play → playing, study → studying'],
 ['-w и -x не удваивают','snow → snowing, fix → fixing'],
 ['-ee остаётся','see → seeing'],
])}
<div class="trap"><b>Не путай с -s.</b> She stud<b>ies</b>, но she is stud<b>y</b>ing. Перед -ing буква y стоит на месте.</div>
<div class="trap"><b>В длинных словах смотри на ударение.</b> Begin → begi<b>nn</b>ing: ударение в конце. Listen → listening, open → opening: ударение в начале, не удваиваем.</div>`,
questions: [
{q:'make → ___',a:'making',ru:'делать → делая',w:{making:'Немая -e уходит.',makeing:'Немую -e надо убрать.',makking:'K не удваивают: после неё была -e.',makin:'Пропала g.'}},
{q:'sit → ___',a:'sitting',ru:'сидеть',w:{sitting:'Короткое слово, гласная + согласная → удваиваем t.',siting:'Нужны две t.',siteing:'Буквы -e в слове нет.',sittting:'Хватит двух t.'}},
{q:'lie → ___',a:'lying',ru:'лежать',w:{lying:'-ie → y.',lieing:'-ie меняется на y.',liing:'Нужна y, а не вторая i.',lyeing:'Лишняя e.'}},
{q:'study → ___',a:'studying',ru:'учиться',w:{studying:'Перед -ing буква y остаётся.',studing:'Пропала y.',studiing:'Y меняют на i только перед -es: studies.',studieing:'Y остаётся, лишнего ничего нет.'}},
{q:'write → ___',a:'writing',ru:'писать',w:{writing:'Немая -e уходит, t одна.',writting:'Удваивать не надо: в слове была -e.',writeing:'Немую -e надо убрать.',writng:'Пропала i.'}},
{q:'sleep → ___',a:'sleeping',ru:'спать',w:{sleeping:'Две гласные перед p → не удваиваем.',sleepping:'Перед p две гласные, удваивать не надо.',sleping:'Пропала e.',sleepeing:'Лишняя e.'}},
{q:'swim → ___',a:'swimming',ru:'плавать',w:{swimming:'Гласная + одна согласная → mm.',swiming:'Нужны две m.',swimeing:'Лишняя e.',swymming:'I остаётся.'}},
{q:'open → ___',a:'opening',ru:'открывать',w:{opening:'Ударение на первом слоге → не удваиваем.',openning:'Удвоение нужно, только если ударение в конце.',opning:'Пропала e.',openeing:'Лишняя e.'}},
{q:'Где НЕТ ошибки?',a:'She is dancing.',w:{'She is dancing.':'Dance → dancing, -e ушла.','She is danceing.':'Немую -e надо убрать.','She is dansing.':'Пишется через c.','She is dance.':'После is нужен -ing.'}},
{q:'The kids are ___ in the park.',a:'running',ru:'Дети бегают в парке.',w:{running:'Гласная + одна согласная → nn.',runing:'Нужны две n.',runs:'После are нужен -ing.',runeing:'Лишняя e, и нужны две n.'}},
]},

]};
