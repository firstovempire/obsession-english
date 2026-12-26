/* Конструкции во фразах повторения: по словам фразы определяем грамматику. Чистые функции, проверяет tests/constr.test.js.
   taught = тема уже была в модулях; при выходе новой темы поменять на true. Порядок важен: берётся первое совпадение. */
/* слова на -ed, которые не прошедшее время */
const NOT_ED = '(?!(?:tired|called|closed|interested|bored|used|excited|scared|married|named|need|indeed|speed|bed|red|feed|seed|shed)\\b)';
export const CONSTR = [
  { re: /\b(won't|will|'ll)\b/, name: 'Будущее: will / won\'t', ex: 'will + голый глагол = «сделаю, будет». won\'t = will not = «не будет».', taught: false },
  { re: /\b(gonna|going to)\b/, name: 'gonna = going to', ex: '«Собираюсь (что-то сделать)». Gonna это разговорное сокращение going to: I\'m gonna work = я собираюсь работать.', taught: false },
  { re: /\b(didn't|did)\b/, name: 'Прошедшее: did / didn\'t', ex: 'did not + голый глагол = «не сделал». Вопрос: Did you…? = «Ты сделал…?»', taught: false },
  { re: /\b(was|were|wasn't|weren't)\b/, name: 'Прошедшее to be: was / were', ex: 'was = был (I, he, she, it), were = были (you, we, they).', taught: false },
  { re: /\b('ve|have|has|'s) got to\b|\bgotta\b/, name: 'have got to = надо', ex: 'Разговорное «обязан, надо»: You\'ve got to see it = ты обязан это увидеть. Это не прошедшее время.', taught: false },
  { re: new RegExp(`(\\b(?:am|is|are|be|get|gets|got)|'m|'s|'re)( not)? ${NOT_ED}[a-z]+ed\\b`), name: 'be / get + -ed = состояние', ex: 'distracted = отвлечённый, burned out = выгоревший. Это состояние, как tired, а не прошедшее время.', taught: false },
  { re: new RegExp(`(?<!(?:\\b(?:am|is|are|be|get|gets|got|not)|'m|'s|'re) )\\b${NOT_ED}[a-z]+ed\\b`), name: 'Прошедшее время: -ed', ex: 'Обычный глагол + -ed = прошедшее: slip → slipped, work → worked. Тема впереди, пока учи фразу целиком.', taught: false },
  { re: /\b(found|went|came|said|told|knew|saw|made|thought|left|felt)\b|(?<!('ve|have|has|'s) )\bgot\b(?! to)/, name: 'Прошедшее время (неправильный глагол)', ex: 'Особая форма прошедшего: find → found, go → went. Пока учи фразу целиком.', taught: false },
  { re: /\b(have to|has to|had to)\b/, name: 'have to = надо', ex: '«Должен, приходится»: I have to work = мне надо работать. После to голый глагол.', taught: false },
  { re: /\b(can|can't|cannot|could|couldn't)\b/, name: 'can / can\'t + глагол', ex: '«Мочь». После can глагол голый: без to и без -s (he can swim). Вопрос: Can you…? без do. Could you…? = «не мог бы ты», вежливее.', taught: true },
  { re: /\b(put up with|find out|found out|look like|looks like|give up|figure out|pick up|come on|be into|are you into|i'm( not)?( really)? into|take your time)\b/, name: 'Фразовое выражение', ex: 'Глагол + маленькое слово дают новый смысл, который не выводится из слов по отдельности. Учи целиком, как одно слово.', taught: false },
  { re: /\bthere (is|are|isn't|aren't)\b|\bthere's\b|\b(is|are|isn't|aren't) there\b/, name: 'there is / there are', ex: '«Есть, находится»: There is a cat on the sofa = на диване (есть) кот. Вопрос: Is there a…?', taught: true },
  { re: /\b(is|are|am|'s|'re|'m) called\b|\bcalled\b/, name: 'is called = называется', ex: 'What\'s that called? = Как это называется? Called не глагол-действие, а «названный».', taught: false },
  { re: /\b(am|is|are|'m|'s|'re)( not)? \w+ing\b/, name: 'am / is / are + -ing', ex: '«Прямо сейчас» или «в эти дни». Без am / is / are -ing не работает как время.', taught: true },
  { re: /\b(like|likes|love|loves|enjoy|enjoys|hate|hates|into|keep|keeps|practice|practise|stop|finish|mind)\s+\w+ing\b|^ ?(?!according\b)\w+ing\b/, name: '-ing: «чтение», «изучение»', ex: 'Reading = «чтение», learning = «изучение». После like / love / enjoy / keep / practice второй глагол с -ing. Это не Continuous.', taught: true },
  { re: /\b(this|that|these|those)\b/, name: 'this / that / these / those', ex: 'Рядом → this / these, далеко или реакция на слова → that / those. These / those только с are.', taught: true },
  { re: /\b(do|does|don't|doesn't)\b/, name: 'do / does: вопрос и отрицание', ex: 'Для глагола-действия: Do you…? He doesn\'t… После does / doesn\'t глагол без -s.', taught: true },
  { re: /\b(am|is|are|isn't|aren't|'m|'s|'re)\b/, name: 'to be: am / is / are', ex: 'Перед состоянием, местом, профессией: I\'m sure, It\'s over, He\'s an outcast.', taught: true },
];
export const constrOf = en => { const s = ' ' + String(en).toLowerCase().replace(/[’]/g, "'") + ' ';
  const all = CONSTR.filter(c => c.re.test(s)); const nw = all.filter(c => !c.taught);
  return (nw.length ? nw.slice(0, 2) : all.slice(0, 1)); };
