/* ТЕМА: Can / can't. Формат вопросов описан в articles-1.js */
const ex = rows => '<table class="ex">' + rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('') + '</table>';

export default {
id: 'can', level: 'A1', group: 'Модальные глаголы',
title: 'Can / can\'t',
desc: 'Умею, могу, можно: один глагол на три русских слова',
modules: [

/* ============ 1 ============ */
{ id:'idea', title:'Can + голый глагол', desc:'Умею, могу, можно. Одна форма для всех',
theory: `
<p>В русском три разных слова: «<b>умею</b> плавать», «<b>могу</b> прийти», здесь «<b>можно</b> сидеть». В английском на всё это одно слово — <b>can</b>.</p>
${ex([
 ['умею','I can <b>ski</b>.'],
 ['могу, есть возможность','I can <b>come</b> at six.'],
 ['можно, разрешено','You can <b>sit</b> here.'],
])}
<h2>Can одинаковый для всех</h2>
<p>У обычного глагола с he / she / it появляется -s: he swims. У can окончания нет никогда.</p>
${ex([
 ['я, ты, мы, они','I / you / we / they <b>can</b> ski.'],
 ['он, она, оно','He / she / it <b>can</b> ski.'],
])}
<h2>После can глагол голый</h2>
<p>Голый = как в словаре: без to, без -s, без -ing.</p>
${ex([
 ['верно','My aunt can <b>draw</b> horses.'],
 ['лишнее to','<s>My aunt can to draw horses.</s>'],
 ['лишнее -s','<s>My aunt can draws horses.</s>'],
 ['-s у can','<s>My aunt cans draw horses.</s>'],
])}
<div class="rule"><b>Формула:</b> кто + <b>can</b> + голый глагол + остальное.</div>
<div class="trap"><b>Ловушка: want и can ведут себя по-разному.</b> После want нужен to: I want <b>to</b> ski. После can to не бывает: I can ski.</div>
<h2>Can + be</h2>
<p>Если в предложении нет глагола-действия, нужен be. Голая форма от am / is / are — это <b>be</b>.</p>
${ex([
 ['Зимой бывает темно в четыре.','It can <b>be</b> dark at four in winter.'],
 ['пропал глагол','<s>It can dark at four in winter.</s>'],
])}
<h2>Хорошо, плохо, немного: в конец</h2>
${ex([
 ['Он хорошо поёт.','He can sing <b>well</b>.'],
 ['Я немного говорю по-испански.','I can speak Spanish <b>a little</b>.'],
])}`,
questions: [
{q:'My brother can ___ very fast.',a:'run',ru:'Мой брат умеет очень быстро бегать.',w:{
 run:'После can голый глагол → run.',
 runs:'-s после can не ставят, даже с he.',
 'to run':'После can нет to.',
 running:'-ing после can не ставят.'}},
{q:'She ___ three languages.',a:'can speak',ru:'Она умеет говорить на трёх языках.',w:{
 'can speak':'Can + голый глагол, форма одна для всех.',
 'cans speak':'У can не бывает -s.',
 'can speaks':'После can глагол без -s.',
 'is can speak':'Is и can вместе не ставят.'}},
{q:'Какое предложение верное?',a:'You can park here.',ru:'Здесь можно парковаться.',w:{
 'You can park here.':'«Можно» = you can + голый глагол.',
 'You can to park here.':'Лишнее to.',
 'Here can park.':'Нет подлежащего. «Можно» → you can.',
 'It can park here.':'It = «оно может парковаться». «Можно» для людей → you can.'}},
{q:'I want ___ this song, and I can ___ it.',a:'to learn / play',ru:'Я хочу выучить эту песню, и я могу её сыграть.',w:{
 'to learn / play':'После want — to, после can — без to.',
 'learn / play':'После want нужен to.',
 'to learn / to play':'После can нет to.',
 'learn / to play':'Перепутаны: to нужен после want, а не после can.'}},
{q:'Summer here can ___ very hot.',a:'be',ru:'Лето здесь бывает очень жарким.',w:{
 be:'Hot — не глагол. Нужен be, голая форма от is.',
 is:'После can голая форма → be, а не is.',
 '—':'Без глагола нельзя: can один не справится.',
 'to be':'После can нет to.'}},
{q:'Как сказать «Мой папа умеет чинить машины»?',a:'My dad can fix cars.',w:{
 'My dad can fix cars.':'Can + fix без окончаний.',
 'My dad can fixes cars.':'После can нет -s.',
 'My dad cans fix cars.':'Can не меняется.',
 'My dad is can fix cars.':'Is лишний.'}},
{q:'Our cat ___ open the fridge!',a:'can',ru:'Наш кот умеет открывать холодильник!',w:{
 can:'Can один для всех, и для it тоже.',
 cans:'У can не бывает -s.',
 'can to':'После can нет to.',
 'does can':'Does и can вместе не ставят.'}},
{q:'Где слово «хорошо» стоит правильно?',a:'She can dance well.',ru:'Она хорошо танцует.',w:{
 'She can dance well.':'Как? → в конце. Как делает → well.',
 'She can well dance.':'Well стоит после глагола, в конце.',
 'She can dance good.':'Good — «хороший». «Хорошо» про действие → well.',
 'She well can dance.':'Русский порядок. Well → в конец.'}},
{q:'We ___ the river from our window.',a:'can see',ru:'Из нашего окна видно реку.',w:{
 'can see':'«Видно» = we can see.',
 'can sees':'После can нет -s.',
 'are can see':'Are лишний.',
 'can to see':'После can нет to.'}},
{q:'Children can ___ in this garden.',a:'play',ru:'В этом саду детям можно играть.',w:{
 play:'«Можно» = can + голый глагол.',
 playing:'-ing после can не ставят.',
 'to play':'После can нет to.',
 plays:'После can нет -s.'}},
]},

/* ============ 2 ============ */
{ id:'negative', title:'Отрицание: can\'t', desc:'Не могу, не умею, нельзя, не видно',
theory: `
<p>Отрицание делается из самого can: <b>can't</b>. Помощники don't и doesn't не нужны.</p>
${ex([
 ['не умею','I can\'t whistle.'],
 ['не могу сейчас','She can\'t talk now.'],
 ['нельзя','You can\'t smoke here.'],
])}
<h2>Две записи</h2>
${ex([
 ['обычная','can\'t'],
 ['полная, в официальном тексте','cannot — пишется слитно'],
])}
<div class="trap"><b>Ловушка.</b> <s>I don't can whistle.</s> Don't ставят к обычным глаголам. Can отрицает сам себя.</div>
<h2>«Не» в русском, can't в английском</h2>
<p>В русском часто говорят просто «не», хотя смысл — «не могу». Проверь: можно ли вставить «могу»?</p>
${ex([
 ['Не вижу дорогу. (= не могу увидеть)','I can\'t see the road.'],
 ['Не слышу тебя. (= не могу расслышать)','I can\'t hear you.'],
 ['Не пью кофе. (= выбор, привычка)','I don\'t drink coffee.'],
])}
<div class="rule"><b>Проверка:</b> не получается или нельзя → <b>can't</b>. Просто не делаю → <b>don't / doesn't</b>.</div>
<h2>Как это слышно</h2>
<p>Can в потоке речи короткое и слабое: «кн». Can't длинное и под ударением, а звук t почти пропадает. Слушай не t, а <b>силу слова</b>: сильное — значит, «не могу».</p>`,
questions: [
{q:"It's too dark. I ___ the map.",a:"can't read",ru:'Слишком темно. Я не могу прочитать карту.',w:{
 "can't read":'Не получается → can\'t + голый глагол.',
 "don't read":'Don\'t read = «не читаю вообще». А тут не получается.',
 "don't can read":'Can отрицает сам себя, don\'t не нужен.',
 "can't to read":'После can\'t нет to.'}},
{q:'She ___ meat. She is a vegetarian.',a:"doesn't eat",ru:'Она не ест мясо. Она вегетарианка.',w:{
 "doesn't eat":'Это выбор и привычка → doesn\'t.',
 "can't eats":'После can\'t нет -s, и смысл другой.',
 "doesn't can eat":'Doesn\'t и can вместе не ставят.',
 "isn't eat":'Is и обычный глагол вместе не ставят.'}},
{q:'Как сказать «Он не умеет водить»?',a:"He can't drive.",w:{
 "He can't drive.":'«Не умеет» → can\'t + голый глагол.',
 "He doesn't can drive.":'Can не терпит doesn\'t.',
 "He can't drives.":'После can\'t нет -s.',
 "He isn't can drive.":'Is тут лишний.'}},
{q:'You ___ take photos in this museum.',a:"can't",ru:'В этом музее нельзя фотографировать.',w:{
 "can't":'«Нельзя» = you can\'t.',
 "don't":'Don\'t take = «ты не фотографируешь». Нужно «нельзя».',
 "aren't":'Перед глаголом take нужен can\'t.',
 "can't to":'После can\'t нет to.'}},
{q:'Speak louder, please! I ___ you.',a:"can't hear",ru:'Говори громче! Я тебя не слышу.',w:{
 "can't hear":'Не получается расслышать → can\'t hear.',
 "am not hear":'Am и обычный глагол вместе не ставят.',
 "don't can hear":'Don\'t лишний.',
 "can't hearing":'После can\'t голый глагол.'}},
{q:'Какое предложение верное?',a:"We can't find a hotel.",ru:'Мы не можем найти гостиницу.',w:{
 "We can't find a hotel.":'Can\'t + find. Гостиница одна, любая → a.',
 "We don't can find a hotel.":'Don\'t и can вместе не ставят.',
 "We can't to find a hotel.":'Лишнее to.',
 "We can't find hotel.":'Гостиница считается → нужен a.'}},
{q:"My grandmother ___ use a computer, but she wants to learn.",a:"can't",ru:'Моя бабушка не умеет пользоваться компьютером, но хочет научиться.',w:{
 "can't":'Не умеет → can\'t.',
 "cans not":'У can нет -s.',
 "isn't":'Перед глаголом use нужен can\'t.',
 "doesn't can":'Doesn\'t и can вместе не ставят.'}},
{q:'I ___ on Sundays. It is my rule.',a:"don't work",ru:'Я не работаю по воскресеньям. Это моё правило.',w:{
 "don't work":'Правило, выбор → don\'t.',
 "can't to work":'После can\'t нет to, и смысл «не могу».',
 "am not work":'Am и work вместе не ставят.',
 "don't can work":'Don\'t и can вместе не ставят.'}},
{q:'Как пишется полная форма can\'t?',a:'cannot',w:{
 cannot:'Слитно, одним словом.',
 "don't can":'Так не говорят.',
 'can no':'No тут не подходит.',
 'cans not':'У can не бывает -s.'}},
]},

/* ============ 3 ============ */
{ id:'questions', title:'Вопросы: Can you…?', desc:'Can вперёд, без do. Краткие ответы, where, what, how',
theory: `
<p>Вопрос строится как с is: can меняется местами с подлежащим. Do не нужен.</p>
${ex([
 ['утверждение','He can ski.'],
 ['вопрос','<b>Can he</b> ski?'],
 ['лишний do','<s>Does he can ski?</s>'],
])}
<h2>Краткие ответы</h2>
${ex([
 ['да','Yes, I can. · Yes, she can.'],
 ['нет','No, I can\'t. · No, she can\'t.'],
])}
<p>Отвечай тем словом, с которого начался вопрос. Can you…? → can. Do you…? → do. Are you…? → am.</p>
<h2>С вопросительным словом</h2>
<p>Порядок: вопросительное слово → can → кто → глагол.</p>
${ex([
 ['где','Where can we eat?'],
 ['что','What can your robot do?'],
 ['как','How can I help?'],
 ['кто','Who can drive?'],
])}
<p>«Где можно поесть?» — в русском человека нет. В английском подлежащее обязательно: Where can <b>I</b>…, Where can <b>we</b>…</p>
<div class="trap"><b>Ловушка.</b> <s>Where I can eat?</s> Русский порядок. В вопросе can стоит перед I.</div>
<h2>Просьба и разрешение</h2>
${ex([
 ['сделай ты','Can <b>you</b> open the window?'],
 ['можно мне','Can <b>I</b> open the window?'],
 ['вежливее','<b>Could</b> you open the window, please?'],
])}
<div class="rule"><b>Проверка:</b> кто будет действовать? Ты → Can you…? Я → Can I…?</div>`,
questions: [
{q:'___ play chess?',a:'Can you',ru:'Ты умеешь играть в шахматы?',w:{
 'Can you':'Can вперёд, do не нужен.',
 'Do you can':'Do лишний: can сам строит вопрос.',
 'You can':'Порядок утверждения.',
 'Are you can':'Are и can вместе не ставят.'}},
{q:'Can your sister cook? — Yes, ___.',a:'she can',ru:'Твоя сестра умеет готовить? — Да.',w:{
 'she can':'Вопрос с can → ответ с can.',
 'she does':'Does отвечает на Does she…?',
 'she is':'Is отвечает на Is she…?',
 'she cans':'У can нет -s.'}},
{q:'Where ___ a taxi?',a:'can I find',ru:'Где можно найти такси?',w:{
 'can I find':'Where → can → I → глагол.',
 'I can find':'Это порядок утверждения.',
 'can find':'Нет подлежащего. «Можно» → can I.',
 'do I can find':'Do с can не ставят.'}},
{q:'Ты хочешь взять чужую ручку. Как спросить?',a:'Can I take your pen?',w:{
 'Can I take your pen?':'Действуешь ты → Can I.',
 'Can you take your pen?':'Так ты просишь его взять свою ручку.',
 'Do I can take your pen?':'Do лишний.',
 'I can take your pen?':'Порядок утверждения.'}},
{q:'Can you drive? — No, ___.',a:"I can't",ru:'Ты умеешь водить? — Нет.',w:{
 "I can't":'Can…? → can\'t.',
 "I don't":'Don\'t отвечает на Do you…?',
 "I'm not":'I\'m not отвечает на Are you…?',
 "you can't":'Спросили тебя → I.'}},
{q:'What ___ in this town in the evening?',a:'can we do',ru:'Что можно делать в этом городе вечером?',w:{
 'can we do':'What → can → we → do.',
 'we can do':'Порядок утверждения.',
 'can do':'Пропало подлежащее we.',
 'can we doing':'После can голый глагол.'}},
{q:'Ты просишь друга позвонить маме. Какой вопрос верный?',a:'Can you call Mom?',w:{
 'Can you call Mom?':'Действует друг → Can you + голый глагол.',
 'Can you to call Mom?':'Лишнее to.',
 'Can I call Mom?':'Так ты просишь разрешения сам.',
 'May you call Mom?':'May you так не говорят. Просьба → Can you / Could you.'}},
{q:'How ___ this word?',a:'can I remember',ru:'Как мне запомнить это слово?',w:{
 'can I remember':'How → can → I → глагол.',
 'I can remember':'В вопросе can стоит перед I.',
 'can I to remember':'Лишнее to.',
 'can remember':'Пропало подлежащее I.'}},
{q:'___ speak French in your family?',a:'Who can',ru:'Кто в вашей семье умеет говорить по-французски?',w:{
 'Who can':'Who само стоит на месте подлежащего → сразу can.',
 'Who does can':'Does с can не ставят.',
 'Can who':'Вопросительное слово идёт первым.',
 'Who is can':'Is и can вместе не ставят.'}},
]},

/* ============ 4 ============ */
{ id:'could', title:'Could you…? Вежливая просьба', desc:'Можешь → can, не мог бы → could',
theory: `
<p>Can you…? и Could you…? — обе просьбы верные. Could звучит мягче.</p>
${ex([
 ['Можешь…? Другу','<b>Can you</b> turn off the TV?'],
 ['Не мог бы ты…? Не могли бы вы…?','<b>Could you</b> turn off the TV, please?'],
 ['Можно мне…? Вежливо','<b>Could I</b> take this chair?'],
])}
<h2>Строится как can</h2>
<p>Could вперёд, потом кто, потом голый глагол. Без do и без to.</p>
<div class="trap"><b>Ловушка.</b> В «не мог бы» есть «не», в английском его нет: <s>Couldn't you turn off…?</s> → Could you turn off…?</div>
<h2>Ответ</h2>
<p>Sure. · Of course. · Sorry, I can't. Не <s>Yes, I could</s>.</p>
<div class="rule"><b>Проверка:</b> «можешь» → can. «Не мог бы, не могли бы» → could.</div>`,
questions: [
{q:'Excuse me, ___ me the way to the station?',a:'could you show',ru:'Извините, не могли бы вы показать мне дорогу к вокзалу?',w:{
 'could you show':'«Не могли бы вы» → could you + голый глагол.',
 'could you to show':'После could нет to.',
 "couldn't you show":'Звучит как упрёк. «Не» тут не переводится.',
 'do you could show':'Do с could не ставят.'}},
{q:'Ты просишь официанта принести меню. Что вежливее?',a:'Could you bring the menu, please?',w:{
 'Could you bring the menu, please?':'Could и please — вежливая просьба.',
 'Bring the menu.':'Это приказ.',
 'May you bring the menu, please?':'May you в просьбах не говорят.',
 'You could bring the menu, please?':'Порядок утверждения.'}},
{q:'___ your phone, please? Mine is dead.',a:'Could I use',ru:'Можно мне ваш телефон? Мой разрядился.',w:{
 'Could I use':'Действую я → Could I.',
 'Could you use':'Так ты просишь его самого звонить.',
 'I could use':'Порядок утверждения.',
 'Could I using':'После could голый глагол.'}},
{q:'Could you wait a minute? — ___',a:'Of course.',ru:'Не могли бы вы подождать минуту? — Конечно.',w:{
 'Of course.':'Обычное согласие на просьбу.',
 'Yes, I could.':'На просьбу так не отвечают.',
 'Yes, I do.':'Отвечает на Do you…?',
 'Yes, I am.':'Отвечает на Are you…?'}},
{q:'Could your brother ___ us with the car?',a:'help',ru:'Не мог бы твой брат помочь нам с машиной?',w:{
 help:'После could голый глагол.',
 helps:'После could нет -s.',
 'to help':'После could нет to.',
 helping:'-ing после could не ставят.'}},
{q:'Найди предложение БЕЗ ошибки.',a:'Could you write your name here, please?',w:{
 'Could you write your name here, please?':'Could + you + голый глагол.',
 'Could you writes your name here, please?':'После could нет -s.',
 'Could write your name here, please?':'Пропало you.',
 'Are you could write your name here, please?':'Are и could вместе не ставят.'}},
{q:'Can you lend me ten euros? Это верная просьба к другу?',a:'Да, другу так и говорят.',w:{
 'Да, другу так и говорят.':'Can you — обычная просьба.',
 'Нет, просьба бывает только с could.':'Could вежливее, но can тоже верно.',
 'Нет, нужно May you.':'May you в просьбах не говорят.',
 'Нет, нужно Do you can.':'Do с can не ставят.'}},
{q:'Could you help me? — Sorry, I ___. I am busy.',a:"can't",ru:'Не мог бы ты мне помочь? — Извини, не могу. Я занят.',w:{
 "can't":'Отказ говорят через can\'t.',
 "don't":'= «не помогаю». Нужно «не могу».',
 "am not":'Отвечает на Are you…?',
 "couldn't":'= «не мог» в прошлом.'}},
]},

/* ============ 5 ============ */
{ id:'mix', title:'Всё вместе', desc:'Can, can\'t, don\'t, there is: выбери по смыслу',
theory: `
<p>Три вопроса, и can стоит на месте.</p>
<div class="rule"><ol class="alg">
<li>Смысл «умею, могу, можно»? → can. «Не получается, нельзя»? → can't. Просто не делаю → don't.</li>
<li>Глагол после can голый? Нет to, -s, -ing.</li>
<li>Это вопрос? → can перед подлежащим, без do.</li>
</ol></div>
<h2>Can рядом со старыми темами</h2>
${ex([
 ['есть где-то','There is a pool here.'],
 ['можно делать','You can dive here.'],
 ['есть у меня','I have a boat.'],
 ['умею','I can dive.'],
])}
<div class="trap"><b>Ловушка.</b> Can не заменяет is. «Он сильный» → He is strong. «Он может быть сильным» → He can be strong.</div>`,
questions: [
{q:'___ a lake near the village. You can swim there.',a:'There is',ru:'Рядом с деревней есть озеро. Там можно плавать.',w:{
 'There is':'«Есть где-то» → There is.',
 'It can':'После it can нужен глагол.',
 'There can':'Пропал глагол. «Есть» → There is.',
 'It has':'«Рядом есть» → there is, а не has.'}},
{q:'Найди предложение БЕЗ ошибки.',a:'He can sing, but he is very shy.',w:{
 'He can sing, but he is very shy.':'Sing — глагол → can. Shy — прилагательное → is.',
 'He can sings, but he is very shy.':'После can нет -s.',
 'He can sing, but he very shy.':'Перед shy пропал is.',
 'He is can sing, but he is very shy.':'Is перед can лишний.'}},
{q:"I ___ this door. Is there a key?",a:"can't open",ru:'Я не могу открыть эту дверь. Есть ключ?',w:{
 "can't open":'Не получается → can\'t.',
 "don't open":'Don\'t open = «не открываю». А тут не получается.',
 "can't to open":'Лишнее to.',
 "am not open":'Am not open = «я не открыт».'}},
{q:'Как сказать «Она любит плавать и хорошо плавает»?',a:'She likes swimming and can swim well.',w:{
 'She likes swimming and can swim well.':'Like + -ing, can + голый глагол, well в конце.',
 'She likes swim and can swim well.':'После like нужен -ing или to.',
 'She likes swimming and can swimming well.':'После can голый глагол.',
 'She likes swimming and can swim good.':'«Хорошо» про действие → well.'}},
{q:'___ any shops here where I can buy milk?',a:'Are there',ru:'Здесь есть магазины, где можно купить молоко?',w:{
 'Are there':'«Есть ли», магазинов много → Are there.',
 'Can there':'Пропал be. А смысл — «есть ли».',
 'Is there':'Shops — много → are.',
 'There are':'Порядок утверждения.'}},
{q:'Can he come tomorrow? — No, he ___. He works.',a:"can't",ru:'Он может прийти завтра? — Нет. Он работает.',w:{
 "can't":'Can…? → can\'t.',
 "doesn't":'Doesn\'t отвечает на Does he…?',
 "isn't":'Isn\'t отвечает на Is he…?',
 "don't":'С he — doesn\'t, и вопрос был с can.'}},
{q:'This work can ___ boring.',a:'be',ru:'Эта работа бывает скучной.',w:{
 be:'Boring — не действие, нужен be.',
 is:'После can голая форма → be.',
 '—':'Пропал глагол be.',
 'to be':'После can нет to.'}},
{q:'Выбери верное: «Здесь нельзя шуметь».',a:"You can't be loud here.",w:{
 "You can't be loud here.":'«Нельзя» = you can\'t. Loud — прилагательное → be.',
 "You can't loud here.":'Пропал be.',
 "You don't can be loud here.":'Don\'t и can вместе не ставят.',
 "Here can't be loud.":'Нет подлежащего you.'}},
{q:'My neighbour has a guitar, but he ___ it.',a:"can't play",ru:'У моего соседа есть гитара, но он не умеет на ней играть.',w:{
 "can't play":'«Не умеет» → can\'t + голый глагол.',
 "can't plays":'После can\'t нет -s.',
 "doesn't can play":'Doesn\'t лишний.',
 "isn't play":'Is и play вместе не ставят.'}},
]},

]};
