/* 17 декабря 2026, четверг. Короткий день на 20 минут: ученик просил, упадок сил и мотивации.
   Источник: слова ученика о среде 16.12 (около 20 минут по плану + 9 минут чтения). Сам отчёт за 16.12 не прислан,
   разбор ошибок среды — когда придёт отчёт. Тема: what / how ещё раз + It's hard for me to, без новой грамматики. */
export default {
type: 'regular',
id: '2026-12-17', date: '2026-12-17',
related: ['present-simple/questions', 'to-be/neg-q', 'to-be/which'],
title: 'Короткий день: what, how и «мне трудно»',
focus: 'what или how ещё раз · It\'s hard for me to + глагол · слишком = too',

fix: {ru:'Мне трудно начать.', bad:'For me is hard to start.', a:["It's hard for me to start.", "It is hard for me to start.", "It's difficult for me to start.", "It is difficult for me to start.", "It's hard for me to begin.", "It is hard for me to begin."], note:'«Мне трудно» = «это трудно для меня». Подлежащее it впереди, потом for me, потом to + голый глагол.', from:'отчёта 13 декабря'},

plan: {theme:'Короткий день: 20 минут', note:'Три блока, и всё. Сделал — нажми «Закончить день». Сделал меньше — всё равно нажми.', blocks:[
  {min:5, t:'Повторение фраз', d:'Только норма карточек. Вслух, без письма.', g:'srs', href:'#/review'},
  {min:10, t:'Модуль дня', d:'Письмо тебе → шпаргалка на минуту → тест из 6 вопросов → 4 перевода.', g:'grammar', href:'#/day/next'},
  {min:5, t:'Чтение', d:'The Phantom of the Opera: одна страница вслух. Больше не надо.', g:'reading', href:'#/method/books'},
]},

review: `
<div class="rule daynote"><p><b>Коротко о дне 16 декабря.</b> Около 20 минут по плану и 9 минут чтения. После двух пустых дней — это возвращение, а не провал. Отчёт за среду ты не прислал, поэтому разбора ошибок здесь нет.</p>
<p><b>Письмо тебе.</b> Ты написал честно: сил нет, а большой план давит. Значит, план был слишком большой для такой недели, и это моя ошибка, не твоя. Сегодня 20 минут, три блока, без письма Mr. X и без видео. Главное правило недели теперь другое: не «сделать всё», а «не пропустить день». 20 минут каждый день дают больше, чем 135 минут раз в три дня. Задача на сегодня одна: сделать три блока и нажать «Закончить день». Пятница будет 40 минут, тоже без длинного письма.</p></div>

<h2>Разбор среды</h2>
<p class="mute">Нажми на сайте «Скопировать отчёт» в модуле 16 декабря и пришли мне. Разбор появится в пятничном модуле. Не прислал — ничего страшного, ошибки сами вернутся в повторение.</p>`,

theory: `
<h2>Шпаргалка на одну минуту</h2>
<table class="ex">
<tr><td>Ответ — слово, имя, мысль</td><td>[What] do you call it? — A mug.</td></tr>
<tr><td>В конце вопроса like</td><td>[What]'s Moscow like? — Big and loud.</td></tr>
<tr><td>Ответ — «хорошо / плохо», способ</td><td>[How] was the lesson? — Fine.</td></tr>
<tr><td>«Мне трудно…»</td><td>[It's] hard for me [to] wait.</td></tr>
<tr><td>«Слишком» — есть проблема</td><td>The bag is [too] heavy. I can't lift it.</td></tr>
</table>
<div class="trap">Три ловушки: <s>How do you think?</s> → What do you think? · <s>For me is hard</s> → It's hard for me · <s>to reading</s> → to read.</div>`,

quiz: [
{q:'___ was your Wednesday? — Short, but OK.', ru:'Как прошла твоя среда? — Коротко, но нормально.', err:'question-form', a:'How', w:{
  'How':'Ответ — оценка (short, OK) → how.',
  'What':'What was your Wednesday = «чем была среда». Ответ — оценка → how.',
  'What like':'Like ставят в конец: What was your Wednesday like?',
  'Which':'Which = который из нескольких.',
  'How much':'How much = сколько.',
  'Who':'Who — про человека.'}},
{q:'Какой вопрос верный?', ru:'Как ты думаешь, это слишком много?', err:'question-form', a:'What do you think? Is it too much?', w:{
  'What do you think? Is it too much?':'«Как ты думаешь» = What do you think? Слишком → too.',
  'How do you think? Is it too much?':'How do you think = «каким способом ты думаешь». Калька.',
  'What you think? Is it too much?':'Нет do: вопрос с обычным глаголом требует do.',
  'What do you think? Is it to much?':'To — частица перед глаголом. Слишком = too, два o.',
  'What do you think? It is too much?':'В вопросе is идёт впереди: Is it…?',
  'How you think? Is it too much?':'Два промаха: how вместо what и нет do.'}},
{q:"It's hard for me ___ focus in the evening.", ru:'Мне трудно сосредоточиться вечером.', err:'no-subject', a:'to', w:{
  'to':'Рамка: It\'s hard for me to + голый глагол.',
  '—':'Без to два глагола сталкиваются: hard for me focus.',
  'for':'For уже стоит перед me. Перед глаголом → to.',
  'that':'That здесь не нужно. Перед глаголом → to.',
  'is':'Is уже есть в It\'s. Второй is лишний.',
  'in':'In = в. Перед глаголом → to.'}},
{q:'___ is your book going? — Slowly, but I like it.', ru:'Как идёт твоя книга? — Медленно, но мне нравится.', err:'question-form', a:'How', w:{
  'How':'Ответ — как идёт (slowly) → how. How is it going? — готовая рамка.',
  'What':'What is your book going — так не говорят. Спрашиваешь «как идёт» → how.',
  'Which':'Which = которая из нескольких.',
  'How much':'How much = сколько.',
  'Where':'Where = куда. Книга никуда не идёт.',
  'Why':'Why = почему.'}},
{q:'Какое предложение верное?', ru:'Этот текст слишком длинный, я не могу прочитать его сегодня.', err:'too-very', a:"This text is too long. I can't read it today.", w:{
  "This text is too long. I can't read it today.":'Слишком и дальше проблема (не могу) → too.',
  "This text is very long. I can't read it today.":'Very = очень. В задании «слишком» → too.',
  "This text too long. I can't read it today.":'Нет is.',
  "This text is to long. I can't read it today.":'To — частица перед глаголом. Слишком = too.',
  "This text is long too. I can't read it today.":'Too в конце = «тоже».',
  "This text is too long. I can't read today.":'Read что? Текст назван → it.'}},
{q:"What's your city ___ in winter?", ru:'Какой твой город зимой?', err:'question-form', a:'like', w:{
  'like':'What … like? = «какой, каково». Like в конце.',
  '—':'Без like вопрос не закончен: «что твой город зимой?»',
  'how':'How в конце не ставят. Можно: How\'s your city in winter?',
  'as':'As = «в качестве». В вопросе «какой» → like.',
  'likes':'Like здесь не глагол, -s не нужно.',
  'look':'Is и look — два глагола. Нужно like.'}}
],

translate: [
{ru:'Как прошла твоя среда?', a:['How was your Wednesday?'], note:'Ответ — оценка → how. Дни недели с большой буквы.'},
{ru:'Ему трудно читать длинные книги.', a:["It's hard for him to read long books.", "It is hard for him to read long books.", "It's difficult for him to read long books.", "It is difficult for him to read long books.", "Reading long books is hard for him.", "Reading long books is difficult for him."], note:'Рамка It\'s hard for + him + to + голый глагол. Ему = for him, не for he.'},
{ru:'Какая у тебя неделя?', a:["What's your week like?", "What is your week like?", "How's your week?", "How is your week?", "How's your week going?", "How is your week going?"], note:'What … like? или How\'s…? без like.'},
{ru:'Этот план слишком большой для меня.', a:['This plan is too big for me.', "This plan's too big for me.", 'This plan is too long for me.', "This plan's too long for me."], note:'Слишком → too. Is не пропускай.'}
],

phrases: [
{en:"I'm low on energy today.", ru:'У меня сегодня мало сил.', note:'low on = «мало чего-то»: low on money, low on time', tag:'чувства'},
{en:'One step at a time.', ru:'По шагу за раз. / Не всё сразу.', note:'готовая фраза, когда задача кажется огромной', tag:'мысль'}
],

vocab: [
{en:'energy', tag:'чувства', ru:'энергия, силы', src:'тема дня', ex:'I have no energy after work.'},
{en:'rest', tag:'действия', ru:'отдыхать; отдых', src:'тема дня', ex:'I want to rest this evening.'},
{en:'tiny', tag:'связки', ru:'крошечный', src:'тема дня', ex:'Start with a tiny step.'},
{en:'focus', tag:'действия', ru:'сосредоточиться', src:'тест дня', ex:'I cannot focus when it is noisy.'},
{en:'lazy', tag:'чувства', ru:'ленивый', src:'тема дня', ex:'Our cat is very lazy in winter.'}
],

think: `
<div class="rule"><b>Правило недели:</b> не пропустить день важнее, чем сделать всё.</div>
<p class="mute">Сократ, о котором писал Mr. X, никуда не спешил. Он задавал один вопрос и думал над ним весь день. Сегодня тебе нужен один шаг.</p>`
};
