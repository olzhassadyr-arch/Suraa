/* Sample life for the "fill with a sample" button, in three languages.
   Every item is marked ex:true so it can be removed in one press. */
{
const X = { nodes: {
  p: ['Бақытты әрі пайдалы өмір сүру', 'Быть счастливым и приносить пользу', 'Live a happy and useful life', 'purpose', '', 'Таңдауларымның бәрі осыған тіреледі', 'С этим я сверяю каждый выбор', 'Every choice is checked against this'],
  m: ['Арманымдағы өмір', 'Жизнь мечты', 'The life I want', 'mission', 'p', 'Отбасыма уақытым жететін, ісім өзімсіз де жүретін, денсаулығым мықты өмір', 'Время на семью, дело, которое идёт и без меня, крепкое здоровье', 'Time for family, a business that runs without me, strong health'],
  h: ['Денсаулық пен отбасы', 'Здоровье и семья', 'Health and family', 'strategic', 'm', 'Күш-қуатым күні бойы жетеді, кешкі уақыт пен демалыс күні отбасымдікі.', 'Энергии хватает на весь день, вечера и выходной принадлежат семье.', 'Energy lasts all day; evenings and one day off belong to family.', { color: 'green', hours: 20 }],
  h1: ['Дене күші', 'Физическая форма', 'Fitness', 'tactical', 'h', 'Аптасына үш жаттығу, ұйқы 7 сағаттан кем емес', 'Три тренировки в неделю, сон от 7 часов', 'Three workouts a week, at least 7 hours of sleep', { prio: 2 }],
  h11: ['Тұрақты жаттығу', 'Регулярные тренировки', 'Regular workouts', 'operational', 'h1', 'Дс, Ср, Жм таңертең', 'Пн, Ср, Пт утром', 'Mon, Wed, Fri mornings'],
  h12: ['Ұйқы режимі', 'Режим сна', 'Sleep routine', 'operational', 'h1', '23:00-де телефонсыз', 'В 23:00 без телефона', 'No phone after 23:00'],
  h2: ['Отбасы уақыты', 'Время с семьёй', 'Family time', 'tactical', 'h', 'Аптасына бір толық күн бірге', 'Один полный день в неделю вместе', 'One full day a week together', { prio: 1 }],
  h21: ['Наурыздағы саяхат', 'Поездка в марте', 'Trip in March', 'project', 'h2', '', '', '', { status: 'plan' }],
  b: ['Бизнесті өсіру', 'Рост бизнеса', 'Grow the business', 'strategic', 'm', 'Табыс екі есе өседі, күнделікті істі команда жүргізеді.', 'Доход растёт вдвое, ежедневные дела ведёт команда.', 'Income doubles and the team runs the daily work.', { color: 'blue', hours: 30 }],
  b1: ['Сату жүйесі', 'Система продаж', 'Sales system', 'tactical', 'b', 'Тұрақты өтінім ағыны', 'Стабильный поток заявок', 'A steady flow of leads', { prio: 2 }],
  b11: ['Контент', 'Контент', 'Content', 'operational', 'b1', 'Аптасына 5 видео', '5 видео в неделю', '5 videos a week'],
  b12: ['Жаңа курс запускі', 'Запуск нового курса', 'New course launch', 'project', 'b11', '', '', '', { status: 'work', prio: 2 }],
  b13: ['Клиентпен байланыс', 'Связь с клиентами', 'Client contact', 'operational', 'b1', 'Әр өтінімге 10 минутта жауап', 'Ответ на заявку за 10 минут', 'Answer every lead in 10 minutes'],
  b14: ['CRM баптау', 'Настройка CRM', 'CRM setup', 'project', 'b13', '', '', '', { status: 'work' }],
  b2: ['Команда', 'Команда', 'Team', 'tactical', 'b', 'Екі негізгі рөл жабылған', 'Две ключевые роли закрыты', 'Two key roles are filled', { prio: 1 }],
  b21: ['Сату менеджері', 'Менеджер по продажам', 'Sales manager', 'operational', 'b2', 'Табу, үйрету, жоспар беру', 'Найти, обучить, дать план', 'Find, train, set a plan'],
  b22: ['Менеджер іздеу', 'Поиск менеджера', 'Hiring a manager', 'project', 'b21', '', '', '', { status: 'plan' }],
  d: ['Даму', 'Развитие', 'Growth', 'strategic', 'm', 'Айына екі кітап, жылына бір жаңа дағды.', 'Две книги в месяц, один новый навык в год.', 'Two books a month, one new skill a year.', { color: 'purple', hours: 7 }],
  d1: ['Оқу', 'Чтение', 'Reading', 'tactical', 'd', 'Күнде 30 минут кітап', '30 минут книги каждый день', '30 minutes of reading a day'],
  d2: ['Ағылшын тілі', 'Английский язык', 'English', 'tactical', 'd', 'B2 деңгейі, жыл соңына дейін', 'Уровень B2 до конца года', 'Level B2 by the end of the year'],
  d21: ['Онлайн курс', 'Онлайн-курс', 'Online course', 'project', 'd2', '', '', '', { status: 'work' }],
  f: ['Қаржылық тұрақтылық', 'Финансовая устойчивость', 'Financial stability', 'strategic', 'm', 'Алты айлық қор, жеке шығын есепте.', 'Запас на полгода, личные расходы под учётом.', 'Six months of savings, personal spending tracked.', { color: 'red', hours: 3 }],
  f1: ['Қор жинау', 'Накопления', 'Savings', 'tactical', 'f', 'Табыстың 20 пайызы', '20 процентов дохода', '20 percent of income', { prio: 2 }],
  f2: ['Есеп', 'Учёт', 'Tracking', 'tactical', 'f', 'Аптасына бір рет қарап шығу', 'Проверка раз в неделю', 'A look once a week'] },
tags: { g1: ['Кездесу', 'Встреча', 'Meeting', 'teal'], g2: ['Терең жұмыс', 'Глубокая работа', 'Deep work', 'blue'], g3: ['Ақша', 'Деньги', 'Money', 'red'], g4: ['Үйден', 'Из дома', 'At home', 'green'] },
tasks: {
  t1: ['Курс бағдарламасын бекіту', 'Утвердить программу курса', 'Approve the course outline', 'b12', 'today', 2, { due: 0, tags: ['g2'] }], t2: ['Үш видеоның сценарийін жазу', 'Написать сценарии трёх видео', 'Write scripts for three videos', 'b11', 'today', 1, { tags: ['g2', 'g4'] }],
  t3: ['CRM-ге сату кезеңдерін енгізу', 'Внести этапы продаж в CRM', 'Add sales stages to the CRM', 'b14', 'week', 1], t4: ['Менеджер вакансиясын жазу', 'Написать вакансию менеджера', 'Write the manager job post', 'b22', 'week', 0, { tags: ['g4'] }],
  t5: ['Дизайнерден лендинг макетін алу', 'Получить макет лендинга от дизайнера', 'Get the landing page draft from the designer', 'b12', 'control', 1, { due: 2 }], t6: ['Саяхатқа қонақүй қарау', 'Выбрать отель для поездки', 'Pick a hotel for the trip', 'h21', 'month', 0],
  t7: ['Айлық шығын кестесін жасау', 'Сделать таблицу расходов за месяц', 'Make a monthly spending sheet', 'f2', 'month', 1, { tags: ['g3'] }], t8: ['Дәрігерге жазылу', 'Записаться к врачу', 'Book a doctor visit', 'h1', 'plan', 0], t11: ['Ағылшын 5-сабақ', 'Английский, урок 5', 'English, lesson 5', 'd21', 'today', 0],
  t9: ['Курс атауын таңдау', 'Выбрать название курса', 'Choose the course name', 'b12', 'week', 0, { back: 0 }], t10: ['Депозит шарттарын салыстыру', 'Сравнить условия депозитов', 'Compare deposit terms', 'f1', 'week', 0, { back: 1, tags: ['g3'] }] },
past: [['Видео монтаждау', 'Смонтировать видео', 'Edit a video', 'b11'], ['Клиентке ұсыныс жіберу', 'Отправить предложение клиенту', 'Send a client offer', 'b13'], ['Шығындарды жазу', 'Записать расходы', 'Log spending', 'f2'], ['Ағылшын сөздерін қайталау', 'Повторить английские слова', 'Revise English words', 'd21'], ['Отбасылық кешкі ас', 'Семейный ужин', 'Family dinner', 'h2'], ['Есеп дайындау', 'Подготовить отчёт', 'Prepare the report', 'b2']],
events: [
  ['Жаттығу', 'Тренировка', 'Workout', 'h11', 0, '07:00', '08:00', 'weekly'], ['Жаттығу', 'Тренировка', 'Workout', 'h11', 2, '07:00', '08:00', 'weekly'], ['Жаттығу', 'Тренировка', 'Workout', 'h11', 4, '07:00', '08:00', 'weekly'], ['Кітап оқу', 'Чтение', 'Reading', 'd1', 0, '08:15', '08:45', 'daily'], ['Курс дайындығы', 'Подготовка курса', 'Course prep', 'b12', 0, '09:30', '12:30', 'weekdays', { tags: ['g2'] }], ['Түскі ас және демалыс', 'Обед и отдых', 'Lunch and rest', 'h2', 0, '13:00', '14:00', 'daily'],
  ['Видео түсіру', 'Съёмка видео', 'Video shoot', 'b11', 1, '14:30', '17:30', 'weekly'], ['Команда жиналысы', 'Встреча команды', 'Team meeting', 'b2', 0, '14:30', '15:30', 'weekly', { tags: ['g1'], people: ['p2'] }], ['CRM баптау', 'Настройка CRM', 'CRM setup', 'b14', 2, '14:30', '16:30', 'none', { task: 't3' }], ['Менеджерлермен сұхбат', 'Собеседования', 'Interviews', 'b21', 3, '15:00', '17:00', 'none', { tags: ['g1'], status: 'maybe' }], ['Ағылшын', 'Английский', 'English', 'd21', 1, '18:30', '19:30', 'weekly'], ['Ағылшын', 'Английский', 'English', 'd21', 3, '18:30', '19:30', 'weekly'], ['Қаржыны қарап шығу', 'Проверка финансов', 'Money check', 'f2', 4, '16:00', '17:00', 'weekly', { tags: ['g3'] }], ['Отбасы күні', 'День семьи', 'Family day', 'h2', 5, '10:00', '18:00', 'weekly']],
habits: [['Таңғы су', 'Стакан воды утром', 'Morning water', 'h1', 12], ['30 минут кітап', '30 минут книги', '30 minutes of reading', 'd1', 7], ['Телефонсыз ұйқы', 'Сон без телефона', 'No phone in bed', 'h12', 4], ['Бір пост жазу', 'Написать один пост', 'Write one post', 'b11', 5]],
people: { p1: ['Анам', 'Мама', 'Mum', ['отбасы', 'семья', 'family'], '7', 9, 'pink'], p2: ['Айдос', 'Айдос', 'Aidos', ['серіктес', 'партнёр', 'partner'], '14', 6, 'blue'], p3: ['Марат', 'Марат', 'Marat', ['дос', 'друг', 'friend'], '30', 34, 'green'], p4: ['Динара', 'Динара', 'Dinara', ['клиент', 'клиент', 'client'], '30', 12, 'orange'] },
requests: { r1: ['Подкастқа қонақ болу', 'Стать гостем подкаста', 'Be a podcast guest', 'p4', 2, '15:30', '16:30'], r2: ['Жаңа жоба туралы кофе', 'Кофе о новом проекте', 'Coffee about a new project', 'p3', 6, '12:00', '13:00'] }
};
const text = {}, t3 = a => [[a[0], a[5]], [a[1], a[6]], [a[2], a[7]]], s3 = a => [[a[0]], [a[1]], [a[2]]];
for (const [k, a] of Object.entries(X.nodes)) text['nodes/ex-' + k] = t3(a);
for (const c of ['tags', 'tasks', 'people', 'requests']) for (const [k, a] of Object.entries(X[c])) text[c + '/ex-' + k] = s3(a);
X.events.forEach((a, i) => text['events/ex-e' + (i + 1)] = s3(a)); X.habits.forEach((a, i) => text['habits/ex-h' + i] = s3(a));
for (let i = 0; i < 30; i++) text['tasks/ex-d' + i] = s3(X.past[i % X.past.length]);
window.EXAMPLE = {
  text,
  make({ today: t, add, mon, dow, mh, L }) {
    const ops = [], w = mon(t), at = (d, h = 12) => { const [y, m, x] = d.split('-').map(Number); return new Date(y, m - 1, x, h).getTime(); }, ex = v => 'ex-' + v, T = k => text[k][L][0];
    const put = (c, id, d) => ops.push({ c, id, d: { ex: true, title: text[c + '/' + id] ? T(c + '/' + id) : undefined, ...d } }), hit = (d, k, of) => (Number(d.slice(8)) * 11 + Number(d.slice(5, 7)) * 3 + k) % of;
    let n = 0;
    for (const [k, a] of Object.entries(X.nodes)) put('nodes', ex(k), { type: a[3], parent: a[4] && ex(a[4]), desc: a[5 + L], prio: 0, order: ++n, ...(k === 'p' ? { color: 'purple' } : k === 'm' ? { color: 'orange' } : {}), ...(a[8] || {}) });
    n = 0; for (const [k, a] of Object.entries(X.tags)) put('tags', ex(k), { color: a[3], order: ++n });
    n = 0; for (const [k, a] of Object.entries(X.tasks)) { const { due, back, tags, ...o } = a[6] || {}, dn = back !== undefined; put('tasks', ex(k), { goal: ex(a[3]), status: a[4], prio: a[5], order: ++n, done: dn, ...(dn ? { doneAt: add(t, -back), doneTs: at(add(t, -back), 10) } : {}), ...(due !== undefined ? { due: add(t, due) } : {}), ...(tags ? { tags: tags.map(ex) } : {}), ...o }); }
    for (let i = 0; i < 30; i++) { const d = add(t, -2 - Math.floor(i * 2.2) - (i % 3)); put('tasks', ex('d' + i), { goal: ex(X.past[i % X.past.length][3]), status: 'week', prio: 0, order: 100 + i, done: true, doneAt: d, doneTs: at(d, 9 + i % 9) }); }
    X.events.forEach((a, i) => {
      const { tags, people, task, ...o } = a[8] || {}, rep = a[7], from = add(w, a[4] - (rep === 'none' ? 0 : 63)), doneOn = {};
      for (let j = 0, d = from; d < t && j < 80; j++, d = add(d, 1)) if ((rep === 'daily' || (rep === 'weekdays' ? dow(d) < 5 : dow(d) === a[4])) && hit(d, i, 4)) doneOn[d] = at(d, +a[6].slice(0, 2));
      if (rep === 'none' && from < t) doneOn[from] = at(from, 17);
      put('events', ex('e' + (i + 1)), { goal: ex(a[3]), date: from, start: mh(a[5]), end: mh(a[6]), repeat: rep, doneOn, ...(tags ? { tags: tags.map(ex) } : {}), ...(people ? { people: people.map(ex) } : {}), ...(task ? { task: ex(task) } : {}), ...o });
    });
    X.habits.forEach((a, i) => { const log = {}; for (let j = 1; j < 60; j++) if (j % a[4]) log[add(t, -j)] = 1; put('habits', ex('h' + i), { goal: ex(a[3]), days: [], log, order: i + 1 }); });
    for (const [k, a] of Object.entries(X.people)) { const l = add(t, -a[5]); put('people', ex(k), { role: a[3][L], every: a[4], last: l, log: { [l]: at(l, 19) }, color: a[6], goal: '' }); }
    for (const [k, a] of Object.entries(X.requests)) put('requests', ex(k), { who: ex(a[3]), from: '', date: add(t, a[4]), start: mh(a[5]), end: mh(a[6]), status: 'new', at: Date.now(), goal: '', note: '' });
    for (let j = 0; j < 24; j++) { const d = add(t, -j), b = 22 * 60 + 30 + hit(d, 1, 7) * 15, wk = 6 * 60 + 20 + hit(d, 5, 5) * 15; const p = v => String(Math.floor(v / 60) % 24).padStart(2, '0') + ':' + String(v % 60).padStart(2, '0'); ops.push({ c: 'days', id: d, d: { ex: true, bed: p(b), wake: p(wk), sleep: Math.round((wk + 1440 - b) / 6) / 10, q: String(1 + hit(d, 2, 3)), note: '' } }); }
    return ops;
  }
};
}
