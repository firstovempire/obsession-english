/* Что веду я (Claude) после каждого твоего отчёта.
   ERRORS: твои типичные ошибки. seen = даты отчётов, где ошибка была; clean = даты, где был шанс ошибиться, но ошибки не было.
     Статус: ошибка была в последнем отчёте → «активна»; 1–2 чистых отчёта подряд → «уходит»; 3 и больше → «побеждена».
     Если в один день было два текста, второй пишется как 'ГГГГ-ММ-ДД.1' (так он сортируется после первого).
   DAILY: цифры каждого отчёта (заполняю я): tr/wu = [верно с первой попытки, всего], typos = опечатки в переводе и разминке,
     tests = средний % тестов дня, letter / speak = слов в письме и в диктовке, min = минут (null = не указано),
     ear / word = промахи видео-интенсива: не узнал на слух / не знал слова.
   SNAPSHOTS: контрольные срезы (раз в месяц + стартовый). err100 = ошибок на 100 слов без опечаток. */
export const ERRORS = [
{id:'be-missing', title:'Пропуск am / is / are', bad:"I from Germany · what your favorite game? · it worth it", good:"I'm from Germany · What's your favorite game? · it's worth it", topic:'to-be', seen:['2026-11-26','2026-11-27','2026-11-28','2026-11-30', '2026-12-01', '2026-12-11', '2026-12-12'], clean:['2026-11-26.1', '2026-12-07', '2026-12-08', '2026-12-10']},
{id:'do-be', title:'don\'t вместо am not, и наоборот', bad:"I don't sure · I'm not understand it · Where does your shop?", good:"I'm not sure · I don't understand it · Where is your shop?", topic:'to-be/or-verb', seen:['2026-11-26.1','2026-11-28','2026-11-30', '2026-12-01', '2026-12-04', '2026-12-10'], clean:['2026-11-27', '2026-12-03', '2026-12-07']},
{id:'ps-s', title:'Окончание -s в Present Simple', bad:'he studies math and watch TV · he lives and work', good:'he studies math and watches TV · he lives and works', topic:'present-simple/s', seen:['2026-11-26.1','2026-11-27','2026-11-28','2026-11-30', '2026-12-01', '2026-12-04', '2026-12-07', '2026-12-08', '2026-12-10', '2026-12-11', '2026-12-12'], clean:['2026-11-26.2']},
{id:'article-a', title:'Пропуск a / an перед профессией и предметом', bad:'works for IT company · Workflow is app', good:'works for an IT company · Workflow is an app', topic:'articles-1/a-use', seen:['2026-11-26.1','2026-11-26.2','2026-11-27','2026-11-30', '2026-12-01', '2026-12-08', '2026-12-10', '2026-12-11'], clean:['2026-11-28', '2026-12-04', '2026-12-07']},
{id:'prep', title:'Предлоги in / on / at / for', bad:'work on a hospital · works on a factory · on a weekend', good:'work in a hospital · works at a factory · on weekends', topic:'prepositions-1', seen:['2026-11-26.1','2026-11-27','2026-11-28', '2026-12-01', '2026-12-08', '2026-12-10', '2026-12-11'], clean:['2026-11-30']},
{id:'false-friend', title:'Ложные друзья', bad:'fabric (завод) · mode / mood (режим) · fantastic world · serials', good:'factory · sleep schedule · fantasy world · TV series', topic:'', seen:['2026-11-26.1','2026-11-27','2026-11-28','2026-11-30', '2026-12-10', '2026-12-11'], clean:['2026-12-01']},
{id:'no-subject', title:'Нет подлежащего (it, I)', bad:'hard, but is interesting · Then learn English', good:"hard, but it's interesting · Then I learn English", topic:'', seen:['2026-11-26.1','2026-11-27','2026-11-30', '2026-12-04', '2026-12-11', '2026-12-12'], clean:['2026-11-28', '2026-12-01', '2026-12-03', '2026-12-07', '2026-12-10']},
{id:'ing-subject', title:'Действие как подлежащее без -ing', bad:'Learn something makes brain more clever', good:'Learning something makes your brain stronger', topic:'', seen:['2026-11-26.1', '2026-12-10'], clean:['2026-11-27', '2026-12-11']},
{id:'verb-verb', title:'Глагол сразу после like / want без to или -ing', bad:'He likes play the guitar', good:'He likes playing the guitar / He likes to play the guitar', topic:'', seen:['2026-11-27','2026-11-28','2026-11-30', '2026-12-08', '2026-12-10', '2026-12-11', '2026-12-12'], clean:['2026-12-01']},
{id:'cont-habit', title:'is walking вместо walks для привычки', bad:'every day he is walking · he is usually walking', good:'every night he walks · he usually walks', topic:'present-simple', seen:['2026-11-27','2026-11-28','2026-11-30', '2026-12-01'], clean:['2026-12-10', '2026-12-11']},
{id:'adj-adv', title:'Наречие вместо прилагательного', bad:'loudly places · change faster (= быстро)', good:'loud / noisy places · change quickly', topic:'', seen:['2026-11-27', '2026-12-11'], clean:['2026-12-10']},
{id:'typos', title:'Опечатки при переводе (больше 2 за модуль)', bad:'quet · tou · engeener · interestig · inderstand · quclky', good:'quiet · you · engineer · interesting · understand · quickly', topic:'', seen:['2026-11-27', '2026-12-04', '2026-12-10', '2026-12-11', '2026-12-12'], clean:['2026-11-28','2026-11-30', '2026-12-01', '2026-12-07', '2026-12-08']},
{id:'caps', title:'Заглавные: имена, города, начало предложения', bad:'germany · aristotle · english · darksoulls', good:'Germany · Aristotle · English · Dark Souls', topic:'', seen:['2026-11-26.1','2026-11-26.2','2026-11-27','2026-11-30', '2026-12-07', '2026-12-10'], clean:['2026-11-28', '2026-12-01']},
{id:'to-ing', title:'to + -ing вместо to + глагол', bad:'make an effort to writing', good:'make an effort to write', topic:'', seen:['2026-11-26'], clean:['2026-11-26.1']},
{id:'country', title:'Страна или национальность', bad:'I live in German', good:'I live in Germany', topic:'to-be/which', seen:['2026-11-26'], clean:['2026-11-26.1','2026-11-27','2026-11-28','2026-11-30', '2026-12-01', '2026-12-08']},
{id:'double-verb', title:'Два глагола подряд', bad:"I'm studying to study English", good:"I'm learning English", topic:'to-be/or-verb', seen:['2026-11-26'], clean:['2026-11-26.1']},
{id:'native', title:'native вместо native speakers', bad:'speak to native', good:'speak with native speakers', topic:'', seen:['2026-11-26'], clean:['2026-11-26.1']},
{id:'plural-verb', title:'is вместо are, когда подлежащих много', bad:'The keys is · The bluebird and children is', good:'The keys are · The bluebird and the children are', topic:'to-be/which', seen:['2026-11-28','2026-11-30', '2026-12-01'], clean:['2026-12-07', '2026-12-08', '2026-12-10']},
{id:'article-the', title:'Пропуск the перед конкретной вещью', bad:'Meeting is on Friday · City is a very quiet', good:'The meeting is on Friday · The city is very quiet', topic:'articles-1/the', seen:['2026-11-28','2026-11-30', '2026-12-01', '2026-12-08', '2026-12-10', '2026-12-11', '2026-12-12'], clean:[]},
{id:'cap-i', title:'i с маленькой буквы', bad:'i am not german', good:'I am not German', topic:'', seen:['2026-11-26','2026-11-27'], clean:['2026-11-26.1','2026-11-28','2026-11-30', '2026-12-01', '2026-12-10']}
,
{id:'article-name', title:'Артикль перед именем', bad:'My friend is an Erich', good:'My friend Erich · Erich is my friend', topic:'articles-1', seen:['2026-11-30'], clean:['2026-12-01', '2026-12-07']},
{id:'adj-plural', title:'-s у прилагательного', bad:'My favorites TV series', good:'My favorite TV series', topic:'', seen:['2026-11-30'], clean:['2026-12-01', '2026-12-08', '2026-12-10']},
{id:'be-verb', title:'am / is / are + обычный глагол', bad:'He is lives in Berlin · My friend is live in Vienna · Erich is works · Those people are work', good:'He lives in Berlin · Erich works · Those people work', topic:'to-be/or-verb', seen:['2026-11-30','2026-12-01', '2026-12-03', '2026-12-08', '2026-12-11'], clean:['2026-12-04', '2026-12-07', '2026-12-10']},
{id:'double-subject', title:'Лишнее it после подлежащего (русское тире)', bad:'My favourite TV series it is Breaking Bad', good:'My favourite TV series is Breaking Bad', topic:'to-be', seen:['2026-12-01'], clean:['2026-12-03', '2026-12-04', '2026-12-07', '2026-12-10']},
{id:'uncount-a', title:'a / an перед неисчисляемым', bad:'I am listening an ambient music', good:"I'm listening to ambient music", topic:'articles-1', seen:['2026-12-01', '2026-12-04', '2026-12-07', '2026-12-08'], clean:['2026-12-10', '2026-12-11']},
{id:'verb-prep', title:'Глагол без своего предлога', bad:'listening an ambient music · watch about RDR2', good:'listening to ambient music · watch a video about RDR2', topic:'', seen:['2026-12-01', '2026-12-04', '2026-12-07', '2026-12-08', '2026-12-11'], clean:['2026-12-10']},
{id:'question-form', title:'Форма вопроса и просьбы', bad:"What's do you think…? · May you write…?", good:'What do you think…? · Can you write…?', topic:'', seen:['2026-12-01', '2026-12-04', '2026-12-08', '2026-12-12'], clean:['2026-12-07', '2026-12-10']},
{id:'this-that', title:'that вместо this («этот»)', bad:'That question is hard (про вопрос перед глазами)', good:'This question is hard', topic:'demonstratives', seen:['2026-12-03', '2026-12-04'], clean:['2026-12-07', '2026-12-10', '2026-12-11']},
{id:'there-this', title:'there are вместо these are («это мои…»)', bad:'There are my markers · There is my keyboard', good:'These are my markers · This is my keyboard', topic:'', seen:['2026-12-04', '2026-12-07'], clean:['2026-12-08', '2026-12-10', '2026-12-11']},
{id:'simple-now', title:'Простое время вместо am / is + -ing для «сейчас»', bad:"Right now… I wait to play GTA 6 · I'm not working, I watch a cartoon", good:"I'm waiting to play GTA 6 · I'm not working, I'm watching a cartoon", topic:'', seen:['2026-12-04', '2026-12-07'], clean:['2026-12-08', '2026-12-10', '2026-12-11']},
{id:'det-double', title:'Два указателя перед словом: the my, a my', bad:'on the my street', good:'on my street · on the street', topic:'articles-1', seen:['2026-12-07', '2026-12-12'], clean:['2026-12-08', '2026-12-10', '2026-12-11']},
{id:'of-ing', title:'После of (afraid of) глагол без -ing', bad:"I'm afraid of don't punch · He isn't afraid of cancel work", good:"I'm afraid of not hitting back · He isn't afraid of quitting his job", topic:'', seen:['2026-12-07'], clean:[]},
{id:'plural-noun', title:'Множественное число: форма слова', bad:'five day a week · a new pair headphones · charactors · Hero, we need hero', good:'five days a week · a new pair of headphones · characters · we need heroes', topic:'plurals', seen:['2026-12-08', '2026-12-10', '2026-12-11'], clean:['2026-12-12']},
{id:'have-there', title:'I have вместо there is («у меня на улице есть»)', bad:'I have a small cafe on my street', good:"There's a small café on my street", topic:'', seen:['2026-12-08'], clean:['2026-12-10', '2026-12-11']},
{id:'it-thing', title:'that или he вместо it (вещь уже названа)', bad:"You've got to read that · That's book about… · (магазин) He is very cozy", good:"You've got to read it · It's a book about… · It's very cozy", topic:'demonstratives/usage', seen:['2026-12-10'], clean:['2026-12-11']},
{id:'too-very', title:'too (слишком) вместо very (очень)', bad:'These cups are too old (= очень старые)', good:'These cups are very old', topic:'', seen:['2026-12-12'], clean:[]},
{id:'poss-s', title:"Чей: имя без 's", bad:'Sartr opinion · Ligotti opinion', good:"Sartre's opinion · Ligotti's opinion", topic:'', seen:['2026-12-10'], clean:['2026-12-11']}
];

export const DAILY = [
{date:'2026-11-26', tr:[4,10], wu:null, typos:1, tests:98, letter:85, speak:90, min:72},
{date:'2026-11-27', tr:[3,12], wu:[2,5], typos:6, tests:99, letter:124, speak:136, min:78, ear:17, word:9},
{date:'2026-11-28', tr:[8,12], wu:[3,5], typos:1, tests:100, letter:91, speak:146, min:105},
{date:'2026-11-29', tr:null, wu:null, typos:null, tests:98, letter:null, speak:null, min:48},
{date:'2026-11-30', tr:[3,8], wu:[1,5], typos:1, tests:100, letter:144, speak:67, min:113, ear:23, word:18},
{date:'2026-12-01', tr:[5,8], wu:[0,5], typos:2, tests:88, letter:152, speak:65, min:100},
{date:'2026-12-02', tr:null, wu:null, typos:null, tests:null, letter:null, speak:null, min:30},
{date:'2026-12-03', tr:null, wu:[2,5], typos:2, tests:100, letter:null, speak:null, min:22},
{date:'2026-12-04', tr:[7,8], wu:[3,5], typos:4, tests:100, letter:123, speak:56, min:65},
{date:'2026-12-07', tr:[3,8], wu:[2,3], typos:1, tests:95, letter:104, speak:48, min:89, ear:15, word:10},
{date:'2026-12-08', tr:[5,8], wu:[0,3], typos:2, tests:97, letter:180, speak:76, min:109},
{date:'2026-12-10', tr:[3,8], wu:[1,3], typos:5, tests:null, letter:123, speak:63, min:64},
{date:'2026-12-11', tr:[2,8], wu:[1,3], typos:6, tests:95, letter:119, speak:82, min:112, ear:7, word:14},
{date:'2026-12-12', tr:[2,8], wu:[0,3], typos:5, tests:100, letter:null, speak:null, min:36}
];

export const SNAPSHOTS = [
{date:'2026-11-26', what:'Стартовый текст о себе (письмо)', words:41, err100:12, typos:3, level:'A1+ / A2−',
 note:'Мысль передаёт, связки because и but уже есть. Главное: пропуск to be, to + -ing.'}
];

/* NOTES: отчёт словами, пишу я. Последний показывается вверху страницы прогресса, прошлые свёрнуты.
   Раз в неделю (после самоанализа) обязательно, в остальные дни по необходимости. html: абзацы <p>, списки <ul>. */
export const NOTES = [
{date:'2026-12-08', title:'Неделя 30 ноября – 6 декабря', html:`
<p><b>Коротко:</b> лучшая неделя по качеству и худшая по ритму. Перевод с первой попытки впервые выше цели, is + глагол ушло. Но полных дней два из семи, а выходные выпали.</p>
<p><b>Цели недели</b></p>
<ul>
<li>Перевод с первой попытки 60% → <b>75%</b> (5 из 8 и 7 из 8). <b>Выполнено.</b></li>
<li>Полный план 5 дней из 7 → <b>2</b> (1 и 4 декабря). <b>Не выполнено.</b> Минуты по дням: 113, 100, 30, 22, 65, суббота коротко, 0.</li>
<li>Пропуск is и -s уходят → <b>наполовину</b>. Пропуск is почти исчез. -s у he в письмах живёт: «He don't like coffee», «He don't punch first».</li>
</ul>
<p><b>Что идёт хорошо</b></p>
<ul>
<li><b>is + глагол ушло.</b> Три отчёта подряд «Erich is works», потом два чистых. Злость на ошибку сработала.</li>
<li><b>afraid, sure, tired с am / is / are.</b> Вчера isn't afraid в разминке, переводе и диктовке, ни одного doesn't.</li>
<li><b>«Это» сдвинулось.</b> Повторение 8% → 54% за три дня, как только у фраз появилась ситуация.</li>
<li><b>Слух.</b> Shadowing 7 декабря ты разобрал сам: were, of, the в быстрой речи пропадают. Видео-интенсив 60% → 95%.</li>
</ul>
<p><b>Что не идёт</b></p>
<ul>
<li><b>a перед тем, что не посчитать:</b> a great news, a music, a business analytics. Четыре отчёта подряд.</li>
<li><b>Предлог при глаголе:</b> listening a music, afraid dogs. Тоже четыре отчёта.</li>
<li><b>Спешка на «Проверить».</b> 7 декабря перевод 3 из 8, и почти все промахи не про тему дня. Плюс «мой вариант верный» на ответ без s.</li>
</ul>
<p><b>Про самоанализ:</b> ты прав, вопросы про цифры лишние, цифры у меня. Предлагаю заменить их вопросами, на которые ответишь только ты.</p>
<p><b>Цели на 7–13 декабря:</b> перевод с первой попытки <b>70%</b> · полный план <b>5 из 7</b> · «это» (this / that, these are вместо there are) уходит. Работа и дни рождения бывают, для них есть минимальный день на 30 минут: он лучше нуля.</p>`},
{date:'2026-12-01', title:'Первые 5 дней: 26–30 ноября', html:`
<p><b>Коротко:</b> ты занимаешься каждый день и много, в среднем 83 минуты. Понимаешь на слух и читаешь лучше, чем пишешь. Правила знаешь, тесты на 98–100%. Но когда пишешь сам, допускаешь те же базовые ошибки, что и в первый день. Знание есть, контроля нет.</p>
<p><b>Что идёт хорошо</b></p>
<ul>
<li><b>Регулярность.</b> 5 отчётов подряд, ни одного пустого дня. Это главное, что вообще бывает в языке, и оно у тебя есть.</li>
<li><b>Объём текста растёт:</b> письмо 85 → 124 → 91 → 144 слова. Ты не боишься писать длинно и сложные мысли (Сизиф, «что ненавидим, то не полюбим»). На A2 это редкость, обычно пишут по три предложения.</li>
<li><b>Слух опережает уровень.</b> Over the Garden Wall с английскими субтитрами на 80%, новая сцена Infinity Train за цикл 20% → 90%. Ты верно определил свою проблему: «глотают фразы». Это служебные слова, и это лечится.</li>
<li><b>Ты задаёшь правильные вопросы.</b> «Почему walks, но likes reading» значит, что ты думаешь, а не зубришь.</li>
</ul>
<p><b>Что не идёт</b></p>
<ul>
<li><b>Перевод с первой попытки не растёт:</b> 40% → 25% → 67% → (не делал) → 38%. В среднем около 40%, хотя ты считаешь, что около 50%.</li>
<li><b>Две ошибки не сдвинулись ни на шаг:</b> пропуск am / is / are и -s у he / she / it. Они были в каждом отчёте, где был текст: 4 из 4. Это не незнание (в тестах 100%), это спешка. Ты сам написал: «тупые ошибки, спешу».</li>
<li><b>Активных ошибок 14 из 22, побеждена одна</b> (Germany / German). Часть новых появилась, потому что ты стал писать больше и сложнее. Это нормально, но базовые должны уходить.</li>
<li><b>Полный план 2 дня из 7.</b> Время ты набираешь, но не всегда на те блоки: воскресенье ушло в тесты и мультик, а письменное (где ты ошибаешься) было пропущено.</li>
</ul>
<p><b>Уровень сейчас:</b> понимание A2, письмо A2−. Разрыв между «понимаю» и «пишу» и есть твоя главная задача.</p>
<p><b>Одно изменение, которое даст больше всего:</b> перед кнопкой «Проверить» найди в предложении главный глагол. Он есть? Он один? Если he / she / it, есть -s? Три секунды на предложение. Если это станет привычкой, половина твоих ошибок исчезнет за 2 недели.</p>
<p><b>Цели на неделю 1–7 декабря:</b> перевод с первой попытки <b>60%</b> · полный план <b>5 из 7</b> · пропуск is и -s хотя бы раз «уходят» (отчёт без них). Проверю в воскресенье.</p>`}
];

/* GOALS: цели недели, ставлю я в «Отчёте словами», сайт показывает их на главной и считает сам.
   k: 'tr' = перевод с первой попытки за период (target %), 'full' = дней с полным планом (target), 'err' = ошибки ids должны «уходить». */
export const GOALS = { from: '2026-12-07', to: '2026-12-13', title: 'Цели на 7–13 декабря', items: [
  { k: 'tr', t: 'Перевод с первой попытки', target: 70 },
  { k: 'full', t: 'Полный план', target: 5 },
  { k: 'err', t: '«Это»: this / that и these are вместо there are', ids: ['this-that', 'there-this'] }
] };

/* LEVEL: подтверждённый уровень (ставлю после контрольного среза). Эпоха званий не выше него.
   XP: опыт по отчётам, пишу я. lines = [[±опыт, 'за что'], …]. Цены — RULES в engine/rank.js, но по ситуации больше или меньше. */
export const LEVEL = 'A1';
export const XP = [
{date:'2026-11-30', lines:[
  [250, 'Пять отчётов подряд, 26–30 ноября, ещё до появления званий: ни одного пустого дня'],
]},
{date:'2026-12-01', lines:[
  [20, 'Перевод: 5 из 8 с первой попытки, впервые выше цели недели 60%'],
  [15, 'Ошибка дня и повтор старых ошибок: «This book is very old» и «I’m not sure» с первой попытки'],
  [-10, '«Мой вариант верный» на неверном: «My favourite TV-series it is Breaking Bad»'],
  [11, 'Тест дня: 11 из 16 с первой попытки'],
  [50, 'Письмо Mr. X, 152 слова: like / enjoy / hate + -ing ни разу не перепутал, I’m sitting про сейчас'],
  [20, 'Диктовка: «Usually I play… right now I’m sitting» — обычно и сейчас разведены верно'],
  [30, 'Повторение фраз: 30 карточек (вспомнил 23%, бонуса нет)'],
  [25, 'Чтение: 4 точных наблюдения о глаголах в тексте + пересказ главы 5'],
  [10, 'Свой вопрос по существу: «после can всегда инфинитив?»'],
  [15, 'Shadowing: новый отрывок, сам услышал «Am I what» → «ч»'],
  [20, 'План дня закрыт: 100 минут из 90'],
  [90, 'Уходят три ошибки: глагол после like (verb-verb), пропуск подлежащего, ложные друзья'],
  [-30, 'Три отчёта подряд те же ошибки: пропуск is / are, -s у he / she / it, is + -ing для привычки'],
]},
{date:'2026-12-02', lines:[
  [40, 'Дочитал The Elephant Man: первая книга на английском целиком'],
  [10, '30 минут чтения в день, когда сил не было: не ноль'],
  [-25, 'Среда без модуля: тренажёр, письмо, перевод и видео не сделаны'],
]},
{date:'2026-12-03', lines:[
  [8, 'Разминка: 2 из 3 с первой попытки, «My favorite movie is…» без лишнего it'],
  [10, 'Повтор ошибок 26 ноября: «it is interesting» и «I don’t understand it» теперь верно'],
  [5, 'Тесты тем this / that и to be: 100%'],
  [12, 'Повторение фраз: 12 карточек (вспомнил 50%, бонуса нет)'],
  [10, 'Тренажёр автоматизма 12 минут (цифры не записаны)'],
  [-10, '«My friend is live»: is + глагол-действие, третий отчёт подряд'],
  [-20, '22 минуты из 55: перевод, тест дня, письмо, говорение и видео не сделаны'],
]},
{date:'2026-12-04', lines:[
  [10, 'Ошибка дня с первой попытки: «My friend lives in Vienna and works in a hospital»'],
  [6, 'Разминка и повтор: «That man is my teacher», «Are you sure?» с первой попытки'],
  [28, 'Перевод: 7 из 8 с первой попытки, 88%: лучший результат за всё время'],
  [7, 'Тест дня: 7 из 9'],
  [35, 'Письмо Mr. X, 123 слова: «These days I’m working on…», «My room looks like a workspace», 4 своих вопроса'],
  [15, 'Диктовка про Кратоса, минута без остановки'],
  [12, 'Повторение фраз: 12 карточек (вспомнил 8%, бонуса нет)'],
  [15, 'Монолог: текст в поле, this / that верно, свой вопрос про a screen / the screen'],
  [10, 'Видео-интенсив: 12 минут, понял 80% → 90% (реплики не выписаны)'],
  [30, 'Ошибка уходит: is + глагол (be-verb), впервые чистый отчёт'],
  [-10, '«He don’t like coffee», «he doesn’t afraid»: старые do / does'],
  [15, 'Все 5 блоков плана сделаны и день закрыт (монолог и видео в короткой форме)'],
]},
{date:'2026-12-06', lines:[
  [10, 'Суббота: повтор своих ошибок и серия Infinity Train, не ноль'],
  [-25, 'Суббота без модуля: перевод, тест дня, письмо Mr. X и чтение не сделаны'],
  [-15, 'Воскресенье пустое: обзор недели и самоанализ перенесены на понедельник'],
]},
{date:'2026-12-07', lines:[
  [10, 'Ошибка дня с первой попытки: «These are my markers and this is my keyboard»'],
  [6, 'Разминка 2 из 3: «My mom doesn’t drink coffee», «These people work at a factory»'],
  [12, 'Перевод: 3 из 8 с первой попытки, 4 исправил сам'],
  [-10, '«Мой вариант верный» на «It’ very cozy»: в ответе нет глагола'],
  [7, 'Тест дня: 7 из 10'],
  [30, 'Письмо Mr. X, 104 слова: ответил на все вопросы, «a workspace where you create» и «Kratos’s power» верно'],
  [15, 'Диктовка про Стефана: lives and works, likes… but doesn’t like, без единого is + глагол'],
  [30, 'Повторение: 24 карточки, вспомнил 54% (в пятницу было 8%)'],
  [30, 'Shadowing: 5 фрагментов, у каждого разбор, почему не услышал (were, of, the)'],
  [15, 'Видео-интенсив: 60% → 95%, 4 фразы выписаны'],
  [10, 'Самоанализ недели сдан'],
  [15, 'День закрыт: 89 минут из 100, все шесть блоков'],
  [25, 'Уходят: am / is / are с afraid (isn’t afraid в трёх местах) и is + глагол, второй чистый отчёт'],
  [-10, '«He don’t punch first»: -s у he в письме снова'],
]},
{date:'2026-12-08', lines:[
  [-5, 'Ошибка дня не совпала: снова «I have a small cafe» и «placeful»'],
  [4, 'Разминка: «In our town there is an old castle» верно, и ты сам это увидел'],
  [5, 'Повтор ошибок 27 ноября: «engineer… works at a factory» с первой попытки'],
  [20, 'Перевод: 5 из 8 с первой попытки, people, children, women, mice сразу'],
  [9, 'Тест дня: 9 из 12'],
  [5, 'Тесты темы: 100%, 90%, 100%'],
  [40, 'Письмо Mr. X, 180 слов: «People who work with AI», «it’s worth it», ответил на все вопросы и задал три своих'],
  [25, 'Диктовка про Цайль: 76 слов, there are шесть раз, ни одной ошибки в множественном числе'],
  [27, 'Повторение: 12 карточек, вспомнил 75%'],
  [15, 'Чтение: The Phantom of the Opera, 30 минут экстенсива и пересказ'],
  [25, 'Shadowing: 10 фрагментов Infinity Train, у каждого правильный вариант и что слышно'],
  [20, 'День закрыт: 109 минут из 90, второй полный день подряд'],
  [90, 'Уходят: два указателя (the my), простое время вместо -ing для «сейчас», there are вместо these are'],
  [-15, '«You are need»: am / is / are + глагол вернулось после двух чистых отчётов'],
  [-10, '«It automate… and creates», «He work»: -s у it / he'],
]},
{date:'2026-12-09', lines:[
  [-40, 'Среда: день без модуля и без минимального дня'],
  [5, 'Но слова в тренажёре прошёл'],
]},
{date:'2026-12-10', lines:[
  [5, 'Ошибка дня: an expert и need без are сразу, не хватило слова grow'],
  [9, 'Разминка и повтор: «I am reading The Phantom…» и «People don’t change quickly» с первой попытки'],
  [12, 'Перевод: 3 из 8 с первой попытки'],
  [12, 'Тест дня: 12 из 14'],
  [35, 'Письмо Mr. X: «They are different. I don’t know who is right» — своя мысль без единой ошибки'],
  [14, 'Диктовка: первые три предложения подряд чистые'],
  [10, 'Пять своих предложений: два чистых, need to automate без are'],
  [15, 'Тренажёр слов: 28 засчитанных ответов, «пишу» 5 из 5'],
  [300, 'Побеждены: пропуск am / is / are, is вместо are при множественном, -s у прилагательного'],
  [210, 'Уходят семь ошибок: is + глагол, a перед неисчисляемым, глагол без предлога, форма вопроса, I have вместо there is, -ing для привычки, faster вместо quickly'],
  [-15, 'Повторение фраз пропущено, к повтору 73'],
  [-10, '-s у he / she / it: четвёртый отчёт подряд'],
]},
{date:'2026-12-11', lines:[
  [-5, 'Ошибка дня: снова the вместо a в «It’s a book about…»'],
  [3, 'Разминка: «in the morning I don’t drink coffee» с первой попытки'],
  [5, 'Повтор 27 ноября: «Does your mom work in a hospital» сразу, две старые ошибки сразу'],
  [8, 'Перевод: 2 из 8 с первой попытки'],
  [13, 'Тест дня: 13 из 15'],
  [5, 'Тесты темы: 86%, 100%, 100%'],
  [35, 'Письмо Mr. X: свои мысли про Сартра, уловки и «Вечного мужа», три своих вопроса'],
  [20, 'Диктовка: «My favorite thing is my computer. I use it every day» — вчерашняя ошибка исправлена сама'],
  [25, 'Монолог 4-3-2: 142 слова, it про названную вещь везде верно'],
  [20, 'Видео-интенсив: 4 реплики выписаны, понимание 80% → 99%'],
  [12, 'Повторение: 12 карточек'],
  [15, 'Игры со словами: первая партия в «Пары»'],
  [20, 'День закрыт: 112 минут из 100'],
  [400, 'Побеждены: this / that, there are вместо these are, два указателя, простое время вместо -ing для «сейчас»'],
  [90, 'Уходят: that / he вместо it, имя без ’s, голый глагол в начале вместо -ing'],
  [-15, '«My phone in the shelfs»: пропуск is вернулся после четырёх чистых отчётов'],
  [-10, '«My sister need», «somebody change»: -s у he / she пятый отчёт подряд'],
  [-10, 'Опечатки в переводе: quit, very night, the are, friend: шесть за модуль'],
]},
{date:'2026-12-12', lines:[
  [8, 'Перевод: 2 из 8 с первой попытки (This book is good… засчитан: вариант верный, его не было в ответах)'],
  [12, 'Тест дня: 12 из 14'],
  [5, 'Тесты темы: три по 100%'],
  [27, 'Повторение: 12 карточек, вспомнил 75%'],
  [10, 'Тренажёр слов: 157 ответов, 19 новых слов'],
  [50, 'Цель недели взята: this / that и these are вместо there are побеждены'],
  [-30, '«Мой вариант верный» на doesen\'t, intresting, Munchen: три неверных написания'],
  [-10, '-s у he / she / it: «This game have», шестой отчёт подряд'],
  [-15, '«Our the cat»: два указателя вернулись после победы'],
]}
];

/* FIXES: правки состояния по просьбе ученика, сайт применяет их сам один раз (engine/method.js → applyFixes).
   plan: дата дня плана · mins: минуты по блокам ('x' = сверх плана) · done: отмеченные блоки · close: закрыть день · books: {id: 'done'|'reading'|'want'} */
export const FIXES = [
{id:'2026-12-02-close', date:'2026-12-03', plan:'2026-12-02', mins:{x:30}, close:true, books:{'elephant-man':'done'}},
];
