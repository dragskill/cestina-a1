/* The course is read-only. Timer deadlines and checkmarks are stored on this browser. */
const { weeks, decks } = window.CZECH_COURSE;
const phraseBook = window.CZECH_PHRASES;
const weeklyTopics = [
  [6, 2, 6], [8, 9, 8], [0, 17, 17], [15, 9, 16], [2, 16, 2],
  [17, 3, 17], [4, 5, 10], [9, 15, 17], [12, 13, 19], [8, 11, 10],
  [], [9], [17]
];

const rulePractice = {
  1: {
    text: 'После Dám si («я возьму»), mám («у меня есть») и chci («я хочу») слово описывает то, что мы берём, имеем или хотим. В этих примерах женский род меняет окончание: káva → kávu, voda → vodu, rýže → rýži. Слова čaj и pivo сохраняют форму. Формы být для повтора: jsem, jsi, je, jsme, jste, jsou.',
    examples: [['Dám si kávu.', 'Я возьму кофе.'], ['Dám si čaj.', 'Я возьму чай.']],
    prompt: 'Сравни káva → kávu и čaj → čaj. Затем закрой примеры и скажи «Я возьму воду». Слово «вода» по-чешски — voda.',
    answer: 'Dám si vodu.'
  },
  2: {
    examples: [['Bydlím v Praze.', 'Я живу в Праге.'], ['Jsem na poště.', 'Я на почте.']],
    prompt: 'Закрой примеры и скажи «Я в школе». Начни с Jsem, используй слово škola.',
    answer: 'Jsem ve škole.'
  },
  3: {
    text: 'Глагол mít: mám, máš, má, máme, máte, mají. Сравни můj bratr, moje sestra и moje auto. После mám формы некоторых одушевлённых существительных мужского рода меняются: bratr → bratra, pes → psa.',
    examples: [['To je můj bratr.', 'Это мой брат.'], ['Mám bratra.', 'У меня есть брат.']],
    prompt: 'Скажи «У меня есть собака». Начни с Mám, используй слово pes.',
    answer: 'Mám psa.'
  },
  4: {
    examples: [['Jsou dvě hodiny.', 'Сейчас два часа.'], ['Je pět hodin.', 'Сейчас пять часов.']],
    prompt: 'Закрой примеры и скажи «Сейчас три часа». Слово «три» — tři.',
    answer: 'Jsou tři hodiny.'
  },
  5: {
    examples: [['Dívám se na film.', 'Я смотрю фильм.'], ['Večer se dívám na film.', 'Вечером я смотрю фильм.']],
    prompt: 'Скажи «Вечером я возьму чай». Начни с Večer, затем используй dám si čaj. Проверь, где оказалось si.',
    answer: 'Večer si dám čaj.'
  },
  6: {
    examples: [['Včera jsem pracoval.', 'Вчера я работал.'], ['Jana včera pracovala.', 'Яна вчера работала.']],
    prompt: 'Скажи «Я вчера был дома» или «Я вчера была дома». Начни с Včera. «Дома» — doma.',
    answer: 'Včera jsem byl doma. / Včera jsem byla doma.'
  },
  7: {
    examples: [['To je nový dům.', 'Это новый дом.'], ['To je nová taška.', 'Это новая сумка.'], ['To je nové auto.', 'Это новая машина.']],
    prompt: 'Скажи «Это новая кухня». Слово «кухня» — kuchyně, женский род.',
    answer: 'To je nová kuchyně.'
  },
  8: {
    examples: [['Zítra budu pracovat.', 'Завтра я буду работать.'], ['V sobotu půjdeme do kina.', 'В субботу мы пойдём в кино.']],
    prompt: 'Замени «я буду» на «мы будем» в первом примере.',
    answer: 'Zítra budeme pracovat.'
  },
  9: {
    examples: [['Musím odpočívat.', 'Мне нужно отдыхать.'], ['Můžu přijít zítra.', 'Я могу прийти завтра.'], ['Chci pít čaj.', 'Я хочу пить чай.']],
    prompt: 'Скажи «Я хочу отдыхать». Возьми chci из третьей фразы и odpočívat из первой.',
    answer: 'Chci odpočívat.'
  },
  10: {
    examples: [['Jsem z Prahy.', 'Я из Праги.'], ['Jdu ze školy.', 'Я иду из школы.']],
    prompt: 'Скажи «Я иду из города». Начни с Jdu z, используй слово město.',
    answer: 'Jdu z města.'
  },
  12: {
    examples: [['Jedu do Prahy.', 'Я еду в Прагу.'], ['Jedu na dovolenou.', 'Я еду в отпуск.']],
    prompt: 'Скажи «Я еду в Италию». Начни с Jedu и используй слово Itálie.',
    answer: 'Jedu do Itálie.'
  },
  13: {
    examples: [['Narozeniny mám prvního ledna.', 'У меня день рождения первого января.'], ['Štědrý den je dvacátého čtvrtého prosince.', 'Сочельник — двадцать четвёртого декабря.']],
    prompt: 'Назови по-чешски дату «первого января».',
    answer: 'prvního ledna'
  }
};

for (const week of weeks) {
  for (const [day, session] of week.sessions.entries()) {
    const rule = session.tasks.find(task => task.key === 'rule');
    if (rule && rulePractice[week.id]) {
      const practice = rulePractice[week.id];
      rule.instruction = practice.prompt;
      if (practice.text) rule.text = practice.text;
      rule.examples = practice.examples;
      rule.answer = practice.answer;
    }
    if (week.id === 11) {
      session.tasks.push(
        { key: 'test-retry', title: 'Повторная попытка', minutes: 15,
          instruction: 'Выбери сложное задание из модельного теста и выполни его ещё раз без подсказки.' },
        { key: 'test-review', title: 'Что повторить', minutes: 15,
          instruction: 'Сверь вторую попытку. Запиши три ошибки или сложные фразы и проговори правильные варианты вслух.' }
      );
    } else {
      const topic = weeklyTopics[week.id - 1][day];
      const pack = phraseBook[topic];
      session.tasks.push(
        { key: 'daily-phrases', title: 'Живые фразы', minutes: 15, phraseTopic: topic,
          instruction: 'Открой тему «' + pack.name + '». Выбери 5 фраз, повтори их вслух и попробуй сказать по русским подсказкам.' },
        { key: 'daily-dialogue', title: 'Разыграй диалог', minutes: 15, phraseTopic: topic,
          instruction: 'Открой диалог «' + pack.title + '». Прочитай его в обеих ролях, а затем поменяй одну деталь и повтори разговор без текста.' }
      );
    }
  }
}
const storageKey = 'czech-a1-study-v1';
const app = document.querySelector('#app');
const dayNames = ['Чт', 'Пт', 'Сб'];
const dateFormat = new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'long' });
const fullDateFormat = new Intl.DateTimeFormat('ru', { day: 'numeric', month: 'long', weekday: 'long' });
let hint = '';
let phraseTopic = 0;
let phraseQuery = '';

function localDate(value) {
  return new Date(value + 'T12:00:00');
}
function todayKey() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-');
}
function taskId(week, day, key) {
  return [week.id, day, key].join(':');
}

function loadProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return { checked: data.checked || {}, known: data.known || {}, timers: data.timers || {},
      selection: data.selection, activeId: data.activeId || null,
      audio: data.audio || { editing: false, voice: '' } };
  } catch {
    return { checked: {}, known: {}, timers: {}, activeId: null, audio: { editing: false, voice: '' } };
  }
}
const progress = loadProgress();
const recordings = new Set();
let audioDatabase;
let audioPlayer;
let audioURL;
let currentAudioKey;
let playbackRequest = 0;
const today = weeks.flatMap(w => w.sessions.map((s, i) => [w.id, i, s.date]))
  .find(([, , date]) => date === todayKey());

function validSelection(value) {
  const w = weeks.find(w => w.id === value?.week);
  return w?.sessions[value.day] ? { week: w.id, day: value.day } : null;
}

function restoredTask() {
  const tasks = weekById(selection.week).sessions[selection.day].tasks;
  return tasks.find(task => progress.activeId === taskId(weekById(selection.week), selection.day, task.key))?.key
    || tasks.find(task => task.key === progress.selection?.task)?.key || null;
}

function firstUnfinished(after) {
  for (const week of weeks.filter(w => !w.bonus && (!after || w.id >= after.week))) {
    const day = week.sessions.findIndex((session, day) =>
      (!after || week.id > after.week || day > after.day) &&
      session.tasks.some(t => !progress.checked[taskId(week, day, t.key)]));
    if (day >= 0) return { week: week.id, day };
  }
  return after ? firstUnfinished() : { week: 1, day: 0 };
}

let selection = validSelection(progress.selection) || (today ? { week: today[0], day: today[1] } : firstUnfinished());
let view = 'plan';
let selectedTask = restoredTask();
let showTaskDetails = true;
const deckState = { deck: 1, start: 0, stop: null, index: 0, flip: false, reverse: false, pendingOnly: false, order: [] };

function save() {
  progress.selection = { ...selection, task: selectedTask };
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    hint = 'Браузер ограничил сохранение. Прогресс доступен, пока открыта страница.';
  }
}

function escaped(text = '') {
  return String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function weekById(id) { return weeks.find(w => w.id === id); }
function currentWeek() { return weekById(selection.week); }
function currentSession() { return currentWeek().sessions[selection.day]; }
function getTask() {
  const tasks = currentSession().tasks;
  return tasks.find(t => t.key === selectedTask)
    || tasks.find(t => !progress.checked[taskId(currentWeek(), selection.day, t.key)]) || tasks[0];
}
function sessionCompleted(week, day) {
  return week.sessions[day].tasks.filter(t => progress.checked[taskId(week, day, t.key)]).length;
}
function weekCompleted(week) {
  return week.sessions.filter((s, i) => sessionCompleted(week, i) === s.tasks.length).length;
}
function metrics() {
  const regular = weeks.filter(w => !w.bonus);
  const total = regular.reduce((sum, w) => sum + w.sessions.length, 0);
  const complete = regular.reduce((sum, w) => sum + weekCompleted(w), 0);
  const allCards = decks.reduce((sum, d) => sum + d.pairs.length, 0);
  const known = decks.reduce((sum, d) => sum + d.pairs.filter((_, i) => progress.known[d.id + ':' + i]).length, 0);
  return { total, complete, allCards, known, percent: Math.round(100 * complete / total) };
}
function meter(value, label) {
  return `<div class="meter" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}">
      <span style="width:${value}%"></span></div>`;
}

function sidebar() {
  const nav = [['plan','▤','План занятий'], ['cards','◫','Карточки'], ['phrases','≋','Фразы и диалоги'], ['progress','↗','Прогресс'], ['audio','♫','Озвучка']];
  return `<aside class="sidebar" aria-label="Меню курса">
      <button class="brand" data-action="view" data-value="plan">
        <span class="brand-mark" aria-hidden="true">Č</span><span>Čeština<span class="brand-period">.</span><small>Чешский A1</small></span>
      </button>
      <nav class="nav" aria-label="Разделы">${nav.map(([key, icon, label]) =>
        `<button class="nav-item ${view === key ? 'current' : ''}" data-action="view" data-value="${key}" ${view === key ? 'aria-current="page"' : ''}><span aria-hidden="true">${icon}</span>${label}</button>`).join('')}</nav>
      <div class="sidebar-weeks">
        <div class="sidebar-heading">Недели курса</div>
        <div class="week-list">${weeks.map(w => {
          const current = view === 'plan' && selection.week === w.id;
          const done = weekCompleted(w) === w.sessions.length;
          return `<button class="week-item ${current ? 'current' : ''}" data-action="week" data-value="${w.id}" ${current ? 'aria-current="step"' : ''}>
            <span class="week-index">${w.bonus ? '+' : String(w.id).padStart(2,'0')}</span><span>${escaped(w.title)}</span>${done ? '<span class="week-check" aria-label="Выполнено">✓</span>' : ''}</button>`;
        }).join('')}</div>
      </div>
    </aside>`;
}

function mobileWeeks() {
  return `<label class="mobile-weeks"><span>Тема</span><select id="mobile-weeks">${weeks.map(w =>
    `<option value="${w.id}" ${selection.week === w.id ? 'selected' : ''}>${w.bonus ? 'Дополнительно' : 'Неделя ' + w.id} · ${escaped(w.title)}</option>`).join('')}</select></label>`;
}

function header(title, context = '') {
  return `<header class="topbar"><span>${title}</span>${context ? `<span class="date-label">${escaped(context)}</span>` : ''}</header>`;
}

function hero(week, session) {
  const day = session.date ? dateFormat.format(localDate(session.date)) : 'В своём темпе';
  const total = session.tasks.reduce((sum, task) => sum + task.minutes, 0);
  return `<section class="hero">
    <div class="hero-content">
      <p class="hero-kicker">${week.bonus ? 'Дополнительная тема' : 'Неделя ' + week.id + ' из 11'}</p>
      <h1>${escaped(week.title)}</h1>
      <div class="hero-meta"><span>${escaped(day)}</span><span aria-hidden="true">·</span><span>${total} мин</span>${session.date === todayKey() ? '<span class="today-badge">Сегодня</span>' : ''}</div>
    </div>
    <div class="hero-art" aria-hidden="true"><span class="orbit"></span><span class="hero-card back"></span>
      <span class="hero-card front"><span class="hero-corner">A1</span><strong>Č</strong><span class="hero-line"></span></span><span class="art-spark">✦</span></div>
    </section>`;
}

function dayChooser(week) {
  if (week.sessions.length === 1) return '';
  return `<nav class="day-tabs" aria-label="Дни занятия">${week.sessions.map((s, i) => {
    const done = sessionCompleted(week, i) === s.tasks.length;
    return `<button class="day-tab ${i === selection.day ? 'selected' : ''}" data-action="day" data-value="${i}" ${i === selection.day ? 'aria-current="date"' : ''}>
      <span class="day-name">${escaped(s.day)}</span>
      <span class="day-date">${dateFormat.format(localDate(s.date))}</span>${done ? '<span class="day-check" aria-label="Выполнено">✓</span>' : ''}</button>`;
  }).join('')}</nav>`;
}

function pairsTable(pairs) {
  return `<dl class="term-pairs">${pairs.map(([term, translation]) =>
    `<div><dt lang="cs">${escaped(term)}</dt><dd>${escaped(translation)}</dd></div>`).join('')}</dl>`;
}
function answerBox(answer, label = 'Ответы для сверки') {
  if (!answer) return '';
  return `<details class="answers"><summary>${label}</summary>${Array.isArray(answer)
    ? `<ol>${answer.map(a => `<li lang="cs">${escaped(a)}</li>`).join('')}</ol>`
    : `<p lang="cs">${escaped(answer)}</p>`}</details>`;
}

function taskDetails(task) {
  return `<div class="task-details">
    ${task.examples ? `
      <div style="display:grid;gap:9px;width:100%">
        <p class="task-example">${escaped(task.text)}</p>
        <details class="answers" open><summary>Примеры с переводом</summary>${pairsTable(task.examples)}</details>
        <p><b>Попробуй сам.</b> ${escaped(task.instruction)}</p>
      </div>` : `<p>${escaped(task.dictation ? 'Для записи на слух сверни «Текст диктанта» и нажми «Прослушать». Затем раскрой текст и сверь запись.' : task.instruction)}</p>
      ${task.text ? `<p class="task-example">${escaped(task.text)}</p>` : ''}`}
    ${task.items ? `<ul class="exercise-list">${task.items.map(text => `<li>${escaped(text)}</li>`).join('')}</ul>` : ''}
    ${task.cards ? `<button class="button subtle" data-action="task-cards" data-value="${task.key}">Открыть карточки <span aria-hidden="true">→</span></button>` : ''}
    ${Number.isInteger(task.phraseTopic) ? `<button class="button subtle" data-action="open-phrase" data-value="${task.phraseTopic}">Открыть фразы и диалог</button>` : ''}
    ${task.dictation ? `<button class="button subtle" data-action="play-audio" data-value="task:${selection.week}:${selection.day}:${task.key}">Прослушать</button>
    ${audioTools('task:' + selection.week + ':' + selection.day + ':' + task.key)}
    <details class="answers" open><summary>Текст диктанта</summary>
      <p class="task-example" lang="cs">${escaped(task.dictation)}</p>
    </details>` : ''}
    ${task.pairs ? pairsTable(task.pairs) : ''}
    ${task.table ? `<details class="answers"><summary>Таблица глаголов</summary><div class="table-scroll"><table>
      <thead><tr>${task.table[0].map(col => `<th scope="col">${escaped(col)}</th>`).join('')}</tr></thead>
      <tbody>${task.table.slice(1).map(row => `<tr>${row.map(col => `<td lang="cs">${escaped(col)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>` : ''}
    ${task.link ? `<a class="button subtle" href="${escaped(task.link[0])}" target="_blank" rel="noopener">${escaped(task.link[1])} ↗</a>` : ''}
    ${answerBox(task.answer, task.examples ? 'Проверить ответ' : undefined)}
    ${task.alternative ? `<details class="answers"><summary>Если больше двух ошибок в «Пишу»</summary><b>${escaped(task.alternative.title)}</b>
      <ul class="exercise-list">${task.alternative.items.map(text => `<li>${escaped(text)}</li>`).join('')}</ul>
      ${answerBox(task.alternative.answer)}</details>` : ''}
    </div>`;
}

function taskList(week, session) {
  const active = getTask().key;
  let time = 0;
  const tasks = session.tasks.map(t => {
    const id = taskId(week, selection.day, t.key);
    const checked = !!progress.checked[id];
    const opened = active === t.key && showTaskDetails;
    const start = String(time).padStart(2, '0');
    time += t.minutes;
    const end = String(time).padStart(2, '0');
    return `<article class="task ${opened ? 'task-open' : ''} ${checked ? 'task-done' : ''}">
      <div class="task-row">
        <input type="checkbox" class="task-check" data-task="${t.key}" aria-label="Выполнено: ${escaped(t.title)}" ${checked ? 'checked' : ''}>
        <button class="task-toggle" data-action="task" data-value="${t.key}" aria-expanded="${opened}" ${opened ? `aria-controls="task-${t.key}"` : ''}>
          <span class="task-name"><b>${escaped(t.title)}</b><span class="task-range">${start}–${end} мин занятия</span></span>
          <span class="task-duration">${t.minutes} мин</span><span class="chevron" aria-hidden="true">${opened ? '⌃' : '⌄'}</span>
        </button>
      </div>
      ${opened ? `<div id="task-${t.key}">${taskDetails(t)}</div>` : ''}
    </article>`;
  }).join('');
  const done = sessionCompleted(week, selection.day);
  return `<section class="lesson-list" aria-labelledby="list-title">
    <div class="section-head"><h2 id="list-title">Задания занятия</h2><span>${done} из ${session.tasks.length} выполнено</span></div>
    ${tasks}
    ${done === session.tasks.length ? '<button class="button primary next-session" data-action="next">Продолжить курс →</button>' : ''}
  </section>`;
}

function remaining(id, duration) {
  const timer = progress.timers[id];
  if (!timer) return duration * 60;
  return timer.endsAt ? Math.max(0, Math.ceil((timer.endsAt - Date.now()) / 1000)) : timer.left;
}
function activeTimerTask() {
  const [w, day, key] = (progress.activeId || '').split(':');
  const task = weekById(Number(w))?.sessions[Number(day)]?.tasks.find(t => t.key === key);
  return task ? { task, week: Number(w), day: Number(day) } : null;
}
function timerPanel() {
  const t = getTask();
  const id = taskId(currentWeek(), selection.day, t.key);
  const other = progress.activeId && progress.activeId !== id ? activeTimerTask() : null;
  return `<section class="timer-panel panel" aria-labelledby="timer-title">
    <div class="timer-heading"><h2 id="timer-title">Таймер</h2><span id="timer-tag" class="timer-tag"></span></div>
    <div class="timer-name">${escaped(t.title)}</div>
    <div class="timer-clock" id="timer-clock" role="timer" aria-live="off">00:00</div>
    <div class="timer-meter" aria-hidden="true"><span id="timer-fill"></span></div>
    <div class="timer-buttons">
      <button class="button primary" id="timer-button" data-action="timer">Старт</button>
      <button class="button icon-button" aria-label="Сбросить таймер" title="Сбросить до ${t.minutes} мин" data-action="reset">↺</button>
    </div>
    ${other ? `<button class="other-timer" data-action="active">Таймер «${escaped(other.task.title)}» в другом задании →</button>` : ''}
  </section>`;
}

function plan() {
  const w = currentWeek();
  const s = currentSession();
  const m = metrics();
  return `${header('План занятий',s.date ? fullDateFormat.format(localDate(s.date)) : '')}${mobileWeeks()}
    ${hero(w,s)}${dayChooser(w)}
    <div class="lesson-layout">${taskList(w,s)}
      <aside class="lesson-aside">${timerPanel()}
      <section class="panel course-progress"><h2>Прогресс курса</h2>
      <div class="course-count"><b>${m.complete}<span>/${m.total}</span></b><span>занятий пройдено</span></div>
      ${meter(m.percent,'Прогресс курса')}<button class="inline-link" data-action="view" data-value="progress">Весь прогресс →</button></section>
      </aside>
    </div>`;
}

function chosenDeck() { return decks.find(d => d.id === deckState.deck) || decks[0]; }
function visibleCards() {
  const deck = chosenDeck();
  return deckState.order.filter(i => !deckState.pendingOnly || !progress.known[deck.id + ':' + i]);
}
function setDeck(id, start = 0, stop = null) {
  deckState.deck = id;
  deckState.start = start;
  deckState.stop = stop;
  deckState.order = chosenDeck().pairs.map((_, i) => i).slice(start, stop ?? undefined);
  deckState.index = 0;
  deckState.flip = false;
}

function flashcards() {
  const d = chosenDeck();
  const visible = visibleCards();
  deckState.index = Math.min(deckState.index, Math.max(0, visible.length - 1));
  const i = visible[deckState.index];
  const pair = d.pairs[i];
  const side = deckState.reverse === deckState.flip ? 0 : 1;
  const known = !!progress.known[d.id + ':' + i];
  const knownCount = deckState.order.filter(i => progress.known[d.id + ':' + i]).length;
  return `${header('Карточки')}
    <section class="page-intro"><p class="hero-kicker">Чешский ↔ русский</p><h1>Карточки</h1><p>Вспомни перевод, переверни карточку и отметь слова, которые уже знаешь.</p></section>
    <div class="flash-layout"><section class="flash-main">
      <div class="flash-tools">
        <label class="select-label">Набор <select id="deck-select">${decks.map(d => `<option value="${d.id}" ${d.id === deckState.deck ? 'selected' : ''}>${escaped(d.title)} · ${d.pairs.length}</option>`).join('')}</select></label>
        <button class="button subtle" data-action="reverse" aria-pressed="${deckState.reverse}" title="Поменять направление перевода">⇄ ${deckState.reverse ? 'Русский первым' : 'Чешский первым'}</button>
      </div>
      ${deckState.stop !== null ? `<p class="flash-slice">Карточки ${deckState.start+1}–${Math.min(deckState.stop, d.pairs.length)} из набора
        <button class="inline-link" data-action="full-deck">Открыть весь набор →</button></p>` : ''}
      ${pair ? `<button class="flashcard ${deckState.flip ? 'flipped' : ''}" data-action="flip">
        <span class="flash-language">${side === 0 ? 'Чешский' : 'Русский'}</span>
        <strong lang="${side === 0 ? 'cs' : 'ru'}">${escaped(pair[side])}</strong>
        <span class="flash-hint">Нажми, чтобы перевернуть ↻</span></button>
        <div class="flash-controls">
          <button class="button icon-button" data-action="play-audio" data-value="card:${d.id}:${i}" aria-label="Прослушать по-чешски" title="Прослушать по-чешски">♫</button>
          <button class="button icon-button" data-action="previous-card" aria-label="Предыдущая карточка" ${visible.length<2 ? 'disabled' : ''}>←</button>
          <span aria-live="polite">${deckState.index + 1} / ${visible.length}</span>
          <button class="button icon-button" data-action="next-card" aria-label="Следующая карточка" ${visible.length<2 ? 'disabled' : ''}>→</button>
          <button class="button ${known ? 'subtle' : 'primary'} know-card" data-action="known" aria-pressed="${known}">${known ? '✓ Уже знаю' : 'Отметить «Знаю»'}</button>
        </div>${audioTools('card:' + d.id + ':' + i)}` : '<div class="flashcard empty"><strong>Все слова выучены</strong><p>Выключи фильтр, чтобы повторить этот набор целиком.</p></div>'}
      </section>
      <aside class="panel flash-settings">
        <h2>${escaped(d.title)}</h2><div class="course-count"><b>${knownCount}<span>/${deckState.order.length}</span></b><span>слов отмечено</span></div>
        ${meter(Math.round(100 * knownCount / deckState.order.length) || 0,'Слова в наборе')}
        <label class="filter-label"><input type="checkbox" id="pending-only" ${deckState.pendingOnly ? 'checked' : ''}> Только те, что ещё учу</label>
        <button class="button subtle" data-action="shuffle">Перемешать</button>
        <button class="inline-link return-plan" data-action="view" data-value="plan">← Вернуться к занятию</button>
      </aside>
    </div>`;
}

function phraseWords(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ё','е');
}

function phraseRow(row, index, packId, dialogue = false) {
  return `<div class="phrase-row">
    ${dialogue ? `<span class="phrase-role" aria-label="Собеседник ${row.role}">${row.role}</span>` : ''}
    <div><b lang="cs">${escaped(row.czech)}</b><p>${escaped(row.russian)}</p></div>
    <div class="phrase-controls">
      <button class="button icon-button phrase-audio" aria-label="Озвучить: ${escaped(row.czech)}"
        title="Прослушать" data-action="play-audio" data-value="line:${packId}:${dialogue ? 'dialogue' : 'phrases'}:${index}">♫</button>
      ${audioTools('line:' + packId + ':' + (dialogue ? 'dialogue' : 'phrases') + ':' + index)}
    </div>
  </div>`;
}

function phraseResults() {
  const search = phraseWords(phraseQuery.trim());
  if (search) {
    const matches = phraseBook.flatMap((pack, packId) => ['phrases','dialogue'].flatMap(group =>
      pack[group].flatMap((row, i) => phraseWords(pack.name + ' ' + row.czech + ' ' + row.russian).includes(search)
        ? [{ pack, packId, group, row, i }] : [])));
    if (!matches.length) return '<section class="panel"><h2>Ничего не найдено</h2><p class="phrase-help">Попробуй другое слово или название ситуации.</p></section>';
    return `<section class="panel phrase-group"><h2>Найдено: ${matches.length}</h2>
      ${matches.map(({pack, packId, group, row, i}) =>
        `<div class="phrase-match"><button class="inline-link" data-action="open-phrase" data-value="${packId}">${escaped(pack.name)}</button>
        ${phraseRow(row,i,packId,group === 'dialogue')}</div>`).join('')}</section>`;
  }
  const pack = phraseBook[phraseTopic];
  return `<section class="panel phrase-group"><h2>${escaped(pack.name)}</h2>
    ${pack.phrases.map((row,i) => phraseRow(row,i,phraseTopic)).join('')}</section>
    <section class="panel phrase-group dialogue-group">
      <div class="section-head"><h2>${escaped(pack.title)}</h2><button class="button subtle" data-action="play-audio" data-value="dialogue:${phraseTopic}">Озвучить диалог</button></div>
      ${audioTools('dialogue:' + phraseTopic)}
      ${pack.dialogue.map((row,i) => phraseRow(row,i,phraseTopic,true)).join('')}
    </section>`;
}

function phrasesPage() {
  return `${header('Фразы и диалоги')}
    <section class="page-intro"><p class="hero-kicker">Разговорный чешский</p><h1>Фразы на каждый день</h1>
    <p>Выбери ситуацию или найди нужную фразу по-чешски либо по-русски.</p></section>
    <label class="phrase-search" for="phrase-search">Поиск по фразам
      <input type="search" id="phrase-search" value="${escaped(phraseQuery)}" placeholder="Например: чек, запись, dobrý den">
    </label>
    <div class="phrase-layout">
      <section class="panel phrase-topics" aria-label="Ситуации">
        ${phraseBook.map((pack,i) => `<button class="phrase-topic ${i === phraseTopic ? 'selected' : ''}" data-action="open-phrase" data-value="${i}" ${i === phraseTopic ? 'aria-current="true"' : ''}>${escaped(pack.name)}</button>`).join('')}
      </section>
      <div id="phrase-results" class="phrase-results">${phraseResults()}</div>
    </div>`;
}

function progressPage() {
  const m = metrics();
  const next = firstUnfinished();
  return `${header('Прогресс')}<section class="page-intro"><p class="hero-kicker">Чешский A1</p><h1>Твой прогресс</h1>
    <p>Занятие засчитывается, когда отмечены все его задания.</p></section>
    <div class="progress-overview">
    <section class="panel"><h2>Занятия курса</h2><div class="course-count"><b>${m.complete}<span>/${m.total}</span></b><span>${m.percent}% курса</span></div>${meter(m.percent,'Занятия курса')}</section>
    <section class="panel"><h2>Выученные карточки</h2><div class="course-count"><b>${m.known}<span>/${m.allCards}</span></b><span>отмечены «Знаю»</span></div>${meter(Math.round(100 * m.known / m.allCards),'Выученные карточки')}</section>
    </div>
    <section class="panel progress-list"><div class="section-head"><h2>По неделям</h2>${m.complete < m.total
    ? `<button class="inline-link" data-action="jump" data-value="${next.week}:${next.day}">К первому незавершённому →</button>` : ''}</div>
    ${weeks.filter(w => !w.bonus).map(w => `<div class="progress-row"><div><span class="progress-index">${String(w.id).padStart(2, '0')}</span> <b>${escaped(w.title)}</b></div>
      <div class="session-dots">${w.sessions.map((s,i) => {
        const done = sessionCompleted(w,i) === s.tasks.length;
        return `<button class="session-dot ${done ? 'complete' : ''}" title="${escaped(s.day)}" aria-label="${escaped(w.title)} · ${s.day}${done ? ' · выполнено' : ''}"
          data-action="jump" data-value="${w.id}:${i}">${done ? '✓' : dayNames[i]}</button>`;
      }).join('')}</div></div>`).join('')}</section>`;
}

function render(focusAction = '') {
  app.innerHTML = `<div class="shell">${sidebar()}<main id="main" tabindex="-1" class="main">
     ${view === 'plan' ? plan() : view === 'cards' ? flashcards() : view === 'phrases' ? phrasesPage() : view === 'audio' ? audioSettings() : progressPage()}
     <p id="status" class="status" role="status">${escaped(hint)}</p>
     </main></div>`;
  updateTimer();
  if (focusAction) app.querySelector(`[data-action="${focusAction}"]`)?.focus({ preventScroll: true });
}

function stopAtTimeout() {
  const id = progress.activeId;
  if (id && progress.timers[id]?.endsAt <= Date.now()) {
    const currentId = view === 'plan' && taskId(currentWeek(),selection.day,getTask().key);
    progress.timers[id] = { left: 0 };
    progress.activeId = null;
    hint = 'Время вышло. Отметь задание, если закончил.';
    save();
    if (id !== currentId && view === 'plan') render();
  }
}
function updateTimer() {
  stopAtTimeout();
  const status = document.querySelector('#status');
  if (status && status.textContent !== hint) status.textContent = hint;
  const clock = document.querySelector('#timer-clock');
  if (!clock) return;
  const t = getTask();
  const id = taskId(currentWeek(), selection.day, t.key);
  const left = remaining(id, t.minutes);
  const display = [Math.floor(left / 60), left % 60].map(x => String(x).padStart(2, '0')).join(':');
  if (clock.textContent !== display) clock.textContent = display;
  const running = progress.activeId === id;
  const button = document.querySelector('#timer-button');
  const buttonText = running ? 'Пауза' : left === 0 ? 'Заново' : left === t.minutes * 60 ? 'Старт' : 'Продолжить';
  const tag = document.querySelector('#timer-tag');
  const tagText = running ? 'Идёт' : left === 0 ? 'Время вышло' : left === t.minutes * 60 ? 'Готов' : 'На паузе';
  if (button.textContent !== buttonText) button.textContent = buttonText;
  if (tag.textContent !== tagText) tag.textContent = tagText;
  document.querySelector('#timer-fill').style.width = (100 * left / (t.minutes * 60)) + '%';
}

function pause(id) {
  const timer = progress.timers[id];
  if (timer?.endsAt) progress.timers[id] = { left: Math.max(0, Math.ceil((timer.endsAt - Date.now()) / 1000)) };
  progress.activeId = null;
}
function editTimer(reset = false) {
  stopAtTimeout();
  const t = getTask();
  const id = taskId(currentWeek(), selection.day, t.key);
  const wasRunning = progress.activeId === id;
  if (reset || wasRunning) {
    if (wasRunning) pause(id);
    if (reset) delete progress.timers[id];
  } else {
    if (progress.activeId) pause(progress.activeId);
    const left = remaining(id, t.minutes) || t.minutes * 60;
    progress.timers[id] = { endsAt: Date.now() + left * 1000 };
    progress.activeId = id;
  }
  hint = '';
  save();
  render(reset ? 'reset' : 'timer');
}

function openSession(week, day) {
  selection = { week, day };
  selectedTask = null;
  showTaskDetails = true;
  view = 'plan';
  hint = '';
  save();
  render();
}

function stepCard(offset) {
  const count = visibleCards().length;
  if (!count) return;
  deckState.index = (deckState.index + offset + count) % count;
  deckState.flip = false;
  render(offset > 0 ? 'next-card' : 'previous-card');
}
function audioSettings() {
  const voices = czechVoices();
  const available = voices.some(voice => voice.voiceURI === progress.audio.voice);
  return `${header('Озвучка')}
    <section class="page-intro"><h1>Настройка озвучки</h1><p>Используй чешский голос устройства или добавляй свои аудиофайлы.</p></section>
    <section class="panel audio-settings">
      <h2>Своя озвучка</h2>
      <label class="filter-label"><input id="audio-edit" type="checkbox" ${progress.audio.editing ? 'checked' : ''}> Показать кнопки добавления аудио</label>
      <p>Включи настройку, затем открой нужную фразу, диалог, карточку или диктант. Нажми «Добавить аудио» и выбери файл, например MP3, M4A или WAV.</p>
      <p>Файлы сохраняются на этом устройстве в браузере. Запись воспроизводится кнопкой прослушивания.</p>
    </section>
    <section class="panel audio-settings">
      <h2>Автоматическая озвучка</h2>
      ${voices.length ? `<label class="select-label">Чешский голос
          <select id="audio-voice"><option value="" ${available ? '' : 'selected'}>По умолчанию</option>
          ${voices.map(voice => `<option value="${escaped(voice.voiceURI)}" ${voice.voiceURI === progress.audio.voice ? 'selected' : ''}>${escaped(voice.name)}</option>`).join('')}</select>
        </label><button class="button subtle" data-action="audio-test">Проверить голос</button>` :
        '<p>Браузер пока не нашёл чешский голос. Можно добавить аудиофайл или установить чешский голос в настройках устройства.</p>'}
    </section>`;
}

function audioTools(key) {
  const hasAudio = recordings.has(key);
  return `${hasAudio ? '<span class="audio-badge">Своя запись</span>' : ''}${progress.audio.editing ?
     `<label class="button subtle audio-upload audio-picker">
      ${hasAudio ? 'Заменить аудио' : 'Добавить аудио'}
      <input type="file" data-audio-key="${escaped(key)}" accept="audio/*,.mp3,.m4a,.wav,.ogg,.webm,.aac,.flac,.mp4">
     </label>
     ${hasAudio ? `<button class="button subtle audio-upload" data-action="remove-audio" data-value="${escaped(key)}">Убрать запись</button>` : ''}` : ''}`;
}

function audioStore() {
  if (!window.indexedDB) return Promise.reject(new Error('Хранилище недоступно'));
  if (!audioDatabase) audioDatabase = new Promise((resolve, reject) => {
    const request = window.indexedDB.open('czech-a1-audio', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('recordings');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
  return audioDatabase;
}

async function audioTransaction(mode, operation) {
  const db = await audioStore();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('recordings', mode);
    const request = operation(transaction.objectStore('recordings'));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = transaction.onerror = () => reject(transaction.error || request.error);
  });
}

function notifyAudio(message) {
  let status = document.querySelector('#audio-notice');
  if (!status) {
    status = document.createElement('div');
    status.id = 'audio-notice';
    status.className = 'audio-notice';
    status.setAttribute('role','status');
    document.body.append(status);
  }
  status.hidden = false;
  status.textContent = message;
  window.clearTimeout(notifyAudio.hide);
  notifyAudio.hide = window.setTimeout(() => { status.hidden = true; }, 6500);
}

async function saveAudio(key, file) {
  if (!file) return;
  if (!file.type.startsWith('audio/') && !/\.(mp3|m4a|wav|ogg|webm|aac|flac|mp4)$/i.test(file.name)) {
    notifyAudio('Выбери аудиофайл, например MP3, M4A или WAV.');
    return;
  }
  try {
    await audioTransaction('readwrite', store => store.put(file, key));
    if (currentAudioKey === key) stopAudio();
    recordings.add(key);
    render();
    notifyAudio('Запись сохранена. Нажми кнопку прослушивания.');
  } catch {
    notifyAudio('Браузер не смог сохранить запись. Проверь свободное место и попробуй снова.');
  }
}

async function removeAudio(key) {
  if (!window.confirm('Убрать свою запись для этого фрагмента?')) return;
  try {
    await audioTransaction('readwrite', store => store.delete(key));
    if (currentAudioKey === key) stopAudio();
    recordings.delete(key);
    render();
    notifyAudio('Запись убрана.');
  } catch {
    notifyAudio('Не удалось убрать запись. Попробуй снова.');
  }
}

function textForAudio(key) {
  const [kind, a, b, c] = key.split(':');
  if (kind === 'card') return decks.find(d => d.id === Number(a))?.pairs[Number(b)]?.[0];
  if (kind === 'line') return phraseBook[Number(a)]?.[b]?.[Number(c)]?.czech;
  if (kind === 'dialogue') return phraseBook[Number(a)]?.dialogue.map(row => row.czech).join(' ');
  if (kind === 'task') return weekById(Number(a))?.sessions[Number(b)]?.tasks.find(task => task.key === c)?.dictation;
  return '';
}

function czechVoices() {
  return (window.speechSynthesis?.getVoices() || []).filter(voice => /^cs(?:-|$)/i.test(voice.lang));
}

function showAudioStop() {
  const control = document.createElement('button');
  control.type = 'button';
  control.id = 'audio-stop';
  control.className = 'button primary audio-playback';
  control.textContent = 'Остановить озвучку';
  control.addEventListener('click', stopAudio, { once: true });
  document.body.append(control);
}
function stopAudio() {
  playbackRequest++;
  document.querySelector('#audio-stop')?.remove();
  window.speechSynthesis?.cancel();
  document.querySelector('#audio-playback')?.remove();
  if (audioPlayer) {
    audioPlayer.pause();
    audioPlayer = null;
  }
  if (audioURL) {
    URL.revokeObjectURL(audioURL);
    audioURL = null;
  }
  currentAudioKey = null;
}

async function playAudio(key) {
  stopAudio();
  const request = playbackRequest;
  try {
    const file = await audioTransaction('readonly', store => store.get(key));
    if (request !== playbackRequest) return;
    if (file) {
      audioURL = URL.createObjectURL(file);
      const player = new Audio(audioURL);
      audioPlayer = player;
      currentAudioKey = key;
      player.addEventListener('ended', () => { if (audioPlayer === player) stopAudio(); }, { once: true });
      player.addEventListener('error', () => {
        if (audioPlayer === player) {
          stopAudio();
          notifyAudio('Этот аудиоформат не воспроизводится. Попробуй MP3 или WAV.');
        }
      }, { once: true });
      try {
        await player.play();
        if (audioPlayer === player) showAudioStop();
      } catch {
        if (audioPlayer !== player) return;
        player.controls = true;
        player.id = 'audio-playback';
        player.className = 'audio-playback';
        player.setAttribute('aria-label', 'Воспроизвести свою запись');
        document.body.append(player);
        player.focus();
      }
      return;
    }
  } catch {
    if (request !== playbackRequest) return;
  }
  const text = textForAudio(key);
  if (text) speak({ dictation: text }, true);
}

function speak(task, isPhrase = false) {
  const engine = window.speechSynthesis;
  if (!engine || typeof SpeechSynthesisUtterance !== 'function') {
    hint = isPhrase ? 'Озвучка недоступна в этом браузере.' : 'Озвучка недоступна в этом браузере. Текст диктанта можно открыть ниже.';
  } else {
    const voices = czechVoices();
    const voice = voices.find(v => v.voiceURI === progress.audio.voice) || voices[0];
    if (!voice) {
      hint = 'Чешский голос не найден. В разделе «Озвучка» можно включить добавление своих записей.';
    } else {
      const phrase = new SpeechSynthesisUtterance(task.dictation);
      phrase.voice = voice;
      phrase.lang = 'cs-CZ';
      phrase.rate = 0.78;
      const request = playbackRequest;
      phrase.onend = () => { if (request === playbackRequest) stopAudio(); };
      phrase.onerror = () => {
        if (request !== playbackRequest) return;
        stopAudio();
        hint = 'Не удалось запустить чешскую озвучку.';
        notifyAudio(hint);
        updateTimer();
      };
      showAudioStop();
      engine.speak(phrase);
      hint = '';
    }
  }
  if (hint) notifyAudio(hint);
  updateTimer();
}
window.addEventListener?.('storage', event => {
  if (event.key !== storageKey) return;
  const saved = loadProgress();
  Object.assign(progress, saved);
  render();
});
window.speechSynthesis?.getVoices();
window.speechSynthesis?.addEventListener('voiceschanged', () => { if (view === 'audio') render(); });
if (window.indexedDB) audioTransaction('readonly', store => store.getAllKeys()).then(keys => {
  for (const key of keys) recordings.add(key);
  if (keys.length) render();
}).catch(() => {});

app.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action, value } = button.dataset;
  switch (action) {
    case 'view':
      view = value;
      hint = '';
      render();
      window.scrollTo(0, 0);
      break;
    case 'week':
      openSession(Number(value), 0);
      window.scrollTo(0, 0);
      break;
    case 'day':
      openSession(selection.week, Number(value));
      break;
    case 'jump': {
      const [week, day] = value.split(':').map(Number);
      openSession(week, day);
      window.scrollTo(0, 0);
      break;
    }
    case 'next': {
      const next = firstUnfinished(selection);
      if (metrics().complete === metrics().total) {
        view = 'progress';
        render();
      } else {
        openSession(next.week,next.day);
      }
      window.scrollTo(0, 0);
      break;
    }
    case 'task':
      showTaskDetails = getTask().key === value ? !showTaskDetails : true;
      selectedTask = value;
      save();
      render();
      app.querySelector(`[data-action="task"][data-value="${value}"]`)?.focus({ preventScroll: true });
      break;
    case 'task-cards': {
      const task = currentSession().tasks.find(t => t.key === value);
      setDeck(task.cards.deck, task.cards.start, task.cards.stop);
      view = 'cards';
      hint = '';
      render();
      window.scrollTo(0, 0);
      break;
    }
    case 'timer': editTimer(); break;
    case 'reset': editTimer(true); break;
    case 'active': {
      const active = activeTimerTask();
      if (active) {
        openSession(active.week, active.day);
        selectedTask = active.task.key;
        save();
        render();
      }
      break;
    }
    case 'open-phrase':
      phraseTopic = Number(value);
      phraseQuery = '';
      hint = '';
      view = 'phrases';
      render();
      window.scrollTo(0, 0);
      break;
    case 'play-audio': void playAudio(value); break;
    case 'remove-audio': void removeAudio(value); break;
    case 'audio-test':
      stopAudio();
      speak({ dictation: 'Dobrý den! Jak se máte?' }, true);
      break;
    case 'flip':
      deckState.flip = !deckState.flip;
      render('flip');
      break;
    case 'previous-card': stepCard(-1); break;
    case 'next-card': stepCard(1); break;
    case 'reverse':
      deckState.reverse = !deckState.reverse;
      deckState.flip = false;
      render('reverse');
      break;
    case 'full-deck':
      setDeck(deckState.deck);
      render();
      break;
    case 'known': {
      const i = visibleCards()[deckState.index];
      const key = deckState.deck + ':' + i;
      if (progress.known[key]) delete progress.known[key];
      else progress.known[key] = true;
      if (deckState.pendingOnly) deckState.flip = false;
      save();
      render('known');
      break;
    }
    case 'shuffle':
      for (let i = deckState.order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deckState.order[i], deckState.order[j]] = [deckState.order[j],deckState.order[i]];
      }
      deckState.index = 0;
      deckState.flip = false;
      render('shuffle');
      break;
  }
});

app.addEventListener('input', event => {
  if (event.target.id !== 'phrase-search') return;
  phraseQuery = event.target.value;
  document.querySelector('#phrase-results').innerHTML = phraseResults();
});

app.addEventListener('change', event => {
  const input = event.target;
  if (input.dataset.audioKey) {
    const file = input.files[0];
    input.value = '';
    void saveAudio(input.dataset.audioKey, file);
  } else if (input.id === 'audio-edit') {
    progress.audio.editing = input.checked;
    save();
    render();
    document.querySelector('#audio-edit')?.focus({ preventScroll: true });
  } else if (input.id === 'audio-voice') {
    progress.audio.voice = input.value;
    save();
  } else if (input.dataset.task) {
    const id = taskId(currentWeek(), selection.day, input.dataset.task);
    if (input.checked) {
      progress.checked[id] = true;
      if (progress.activeId === id) pause(id);
    } else {
      delete progress.checked[id];
    }
    selectedTask = input.dataset.task;
    showTaskDetails = true;
    save();
    render();
    app.querySelector(`[data-task="${input.dataset.task}"]`)?.focus({ preventScroll: true });
  } else if (input.id === 'deck-select') {
    setDeck(Number(input.value));
    render();
    document.querySelector('#deck-select').focus({ preventScroll: true });
  } else if (input.id === 'pending-only') {
    deckState.pendingOnly = input.checked;
    deckState.index = 0;
    deckState.flip = false;
    render();
    document.querySelector('#pending-only').focus({ preventScroll: true });
  } else if (input.id === 'mobile-weeks') {
    openSession(Number(input.value), 0);
  }
});

setDeck(1);
render();
setInterval(updateTimer, 250);
