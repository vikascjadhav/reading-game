import { worlds, sequence } from './content.js';
import { ruleSections } from './rulebook.js';
import { icon, illustration } from './art.js';

const app = document.querySelector('#app');
const storageKey = 'wordsprout-v1';
const worldById = new Map(worlds.map(world => [world.id, world]));
const lessons = new Map(worlds.flatMap(world =>
  world.lessons.map(lesson => [`${world.id}/${lesson.id}`, lesson])));
const filters = { all: 'All activities', sounds: 'Sounds', words: 'Word play', stories: 'Reading' };
let filter = 'all';
let progress = { completed: {}, checkpoints: {}, skills: {}, last: null, sound: true, mix: [] };

try {
  progress = { ...progress, ...JSON.parse(localStorage.getItem(storageKey) || '{}') };
} catch {
  // Private browsing can make storage unavailable. Play still works in memory.
}

if (!progress.combinedSoundLessons) {
  for (const key of ['c/hard-c', 'c/soft-c', 'g/hard-g', 'g/soft-g']) {
    delete progress.checkpoints[key];
    delete progress.completed[key];
  }
  if (progress.last === 'c/soft-c') progress.last = 'c/hard-c';
  if (progress.last === 'g/soft-g') progress.last = 'g/hard-g';
  progress.combinedSoundLessons = true;
  save();
}
if (!progress.pairedQuestionsVersion) {
  for (const key of ['c/hard-c', 'g/hard-g', 'buddies/sh-ch', 'buddies/th-ck', 'buddies/ph-qu', 'vowels/teams', 'vowels/glides']) delete progress.checkpoints[key];
  progress.pairedQuestionsVersion = true;
  save();
}
if (!progress.quietContrastVersion) {
  delete progress.checkpoints['silent/kn-wr'];
  delete progress.completed['silent/kn-wr'];
  progress.quietContrastVersion = true;
  save();
}

let route;
let stage;
let returningCard;
let voice;
let notice = '';
const speech = window.speechSynthesis;

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Keep this session playable when browser storage is full or disabled.
  }
}

function chooseVoice() {
  const voices = speech?.getVoices() ?? [];
  voice = voices.find(item => item.localService && item.lang === 'en-GB')
    ?? voices.find(item => item.localService && item.lang.startsWith('en'))
    ?? voices.find(item => item.lang.startsWith('en'));
}

chooseVoice();
speech?.addEventListener('voiceschanged', chooseVoice);

function speak(value) {
  if (!progress.sound) {
    setNotice('Sound is off. Tap Sound off at the top to turn it on.');
    return;
  }
  if (!speech || typeof SpeechSynthesisUtterance === 'undefined') {
    setNotice('This browser has no reading voice. You can keep playing.');
    return;
  }
  setNotice('');
  speech.cancel();
  const message = new SpeechSynthesisUtterance(value);
  message.lang = voice?.lang ?? 'en-GB';
  if (voice) message.voice = voice;
  message.rate = 0.56;
  message.addEventListener('error', event => {
    if (!['canceled', 'interrupted'].includes(event.error)) {
      setNotice('The reading voice is unavailable. You can keep playing.');
    }
  });
  speech.speak(message);
}

const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const joined = word => word.replace(/[|*]/g, '');

function setNotice(value) {
  notice = value;
  const output = document.querySelector('#sound-notice');
  if (output) output.textContent = value;
}

function clearStage() {
  stage = { wrong: new Set(), answers: {}, pieces: [], matched: new Set(), selected: null, solved: false, changed: false, feedback: '', neededHelp: false, showWord: false };
}

function button(label, action, symbol, classes = '', extra = '') {
  return `<button type="button" class="button ${classes}" ${action} ${extra}>${symbol ? icon(symbol) : ''}<span>${escape(label)}</span></button>`;
}

function listen(value, label = 'Listen', classes = '') {
  return button(label, `data-say="${escape(value)}"`, 'sound', `listen ${classes}`);
}

function header() {
  const stars = Object.keys(progress.completed).length;
  return `<header class="topbar"><div class="shell top-inner">
    <a class="brand" href="#" aria-label="WordSprout home">
      <img src="./assets/sprout.svg" width="43" height="43" alt="">
      <span>Word<span class="brand-accent">Sprout</span></span>
    </a>
    <div class="top-actions">
      <span class="star-count" aria-label="${stars} ${stars === 1 ? 'star' : 'stars'}">${icon('star')}<span>${stars} <span class="star-label">${stars === 1 ? 'star' : 'stars'}</span></span></span>
      ${button(progress.sound ? 'Sound on' : 'Sound off', 'data-action="sound"', progress.sound ? 'sound' : 'mute', 'sound-toggle', `aria-pressed="${progress.sound}"`)}
    </div>
  </div></header>`;
}

function recommendation() {
  return sequence.find(key => !progress.completed[key]) ?? 'practice/mix';
}

function worldCard(world) {
  const wins = world.lessons.filter(lesson => progress.completed[`${world.id}/${lesson.id}`]).length;
  return `<button class="world-card theme-${world.theme}" data-world="${world.id}" type="button">
    <div class="card-picture">${illustration(world.id)}${wins ? `<span class="card-wins" aria-label="${wins} stars">${icon('star')}${wins}</span>` : ''}</div>
    <div class="card-info"><h3>${world.name}</h3><p>${world.description}</p></div>
    <span class="card-play" aria-hidden="true">${icon('play')}</span>
  </button>`;
}

function home() {
  const last = lessons.get(progress.last);
  const onPractice = progress.last === 'practice/mix' && progress.mix.length > 0;
  const lastLength = onPractice ? practiceLesson().steps.length : last?.steps.length ?? 0;
  const resume = progress.last && (progress.checkpoints[progress.last] ?? 0) < lastLength
    ? progress.last : null;
  const next = recommendation();
  const featured = resume ?? next;
  const featuredName = lessons.get(featured)?.name ?? 'Practice Playground';
  const backup = featured !== next ? lessons.get(next)?.name ?? 'Practice Playground' : '';
  const cards = worlds.filter(world => filter === 'all' || world.group === filter);
  return `<main class="shell home" id="main" tabindex="-1">
    <section class="hero" aria-labelledby="welcome">
      <div class="hero-copy">
        <p class="hero-label">${icon('sparkle')} The reading playground</p>
        <h1 id="welcome">Small words.<br><em>Big adventures.</em></h1>
        <p class="hero-description">Play with sounds, crack word clues and read your way through a world of stories.</p>
        <div class="hero-actions">
          <a class="button hero-start" href="#play/${featured}">${icon('play')}<span>${resume ? 'Continue learning' : 'Start playing'}</span></a>
          <a class="button hero-explore" href="#activities" aria-label="Explore activities">${icon('down')}<span>Explore</span></a>
        </div>
        <a href="#play/${backup ? next : featured}" class="hero-next">${icon('arrow')} ${escape(backup ? 'Try next · ' + backup : (resume ? 'Keep going · ' : 'Try first · ') + featuredName)}</a>
      </div>
      <div class="hero-art" aria-hidden="true"><img src="./assets/book.svg" width="630" height="425" alt="" fetchpriority="high"></div>
    </section>
    <section class="rules-promo" aria-labelledby="rules-promo-title">
      <a class="rulebook-promo" href="#rules">
        <div class="rulebook-copy">
          <span class="rulebook-label">${icon('sparkle')} A separate rule book</span>
          <h2 id="rules-promo-title">Discover why words sound the way they do.</h2>
          <p>Explore C, G, vowels, letter teams, quiet letters and more, with examples and surprises.</p>
          <span class="rulebook-open">Explore reading rules ${icon('arrow')}</span>
        </div>
        <img src="./assets/rulebook.svg" width="380" height="200" alt="C, G and a vowel pattern on colourful letter cards">
      </a>
    </section>
    <section class="activities" id="activities" aria-labelledby="choose" tabindex="-1">
      <div class="section-top">
        <div><h2 id="choose">Pick an adventure</h2><p>Tap a card to jump in!</p></div>
        <div class="filters" role="group" aria-label="Filter activities">
          ${Object.entries(filters).map(([id, label]) => `<button type="button" data-filter="${id}" aria-pressed="${id === filter}">${label}</button>`).join('')}
        </div>
      </div>
      <div class="card-grid">${cards.map(worldCard).join('')}</div>
    </section>
    <footer class="footer"><img src="./assets/sprout.svg" width="25" height="25" alt=""><span>WordSprout</span></footer>
  </main>`;
}

function rulesPage() {
  const total = ruleSections.reduce((count, section) => count + section.rules.length, 0);
  return `<main class="shell rulebook-page" id="main" tabindex="-1">
    <div class="activity-nav"><a class="button" href="#">${icon('home')} Home</a></div>
    <header class="rulebook-heading" data-heading tabindex="-1">
      <span class="rulebook-label">${icon('sparkle')} A separate rule book</span>
      <h1>Reading rules</h1>
      <p>${total} common reading clues, with examples and surprises. Tap examples to hear them.</p>
    </header>
    <nav class="rulebook-nav" aria-label="Browse reading rule sections">
      ${ruleSections.map(section => `<a href="#rules-${section.id}">${escape(section.title)}</a>`).join('')}
    </nav>
    ${ruleSections.map((section, sectionIndex) => `
      <section class="rule-group group-${sectionIndex}" id="rules-${section.id}" aria-labelledby="title-${section.id}" tabindex="-1">
        <div class="rule-group-heading">
          <span class="rule-group-number" aria-hidden="true">${String(sectionIndex + 1).padStart(2, '0')}</span>
          <div><h2 id="title-${section.id}">${escape(section.title)}</h2><p>${escape(section.summary)}</p></div>
        </div>
        <div class="rule-list">${section.rules.map(rule => `
          <article class="rule-entry">
            <h3>${icon('sparkle')}<span>${escape(rule.title)}</span></h3>
            <p class="rule-pattern">${escape(rule.pattern)}</p>
            <p class="rule-clue">${escape(rule.clue)}</p>
            <button class="rule-examples" type="button" data-say="${escape(rule.examples)}" aria-label="Hear the examples: ${escape(rule.examples)}">
              ${icon('sound')}<span>${escape(rule.examples)}</span>
            </button>
            ${rule.note ? `<p class="rule-note">${escape(rule.note)}</p>` : ''}
          </article>`).join('')}</div>
      </section>`).join('')}
    <footer class="rulebook-footer"><a class="button primary" href="#">Back to the Reading Playground ${icon('arrow')}</a></footer>
  </main>`;
}

function makeMix() {
  const played = [...lessons.keys()].filter(key => progress.skills[key]
    && lessons.get(key)?.steps.some(step => ['pick', 'build'].includes(step.type)));
  played.sort((a, b) => {
    const first = progress.skills[a];
    const second = progress.skills[b];
    return second.misses - first.misses || first.time - second.time;
  });
  return [...new Set([...played, 'c/hard-c', 'magic/a-e', 'buddies/sh-ch', 'vowels/short'])].slice(0, 4);
}

function practiceLesson() {
  if (!progress.mix.length) {
    progress.mix = makeMix();
    save();
  }
  let steps = progress.mix.flatMap(key => {
    const options = lessons.get(key)?.steps ?? [];
    const item = options.find(step => step.type === 'pick') ?? options.find(step => step.type === 'build');
    return item ? [{ ...item, skill: key }] : [];
  });
  if (!steps.length) {
    progress.mix = makeMix();
    steps = progress.mix.map(key => ({ ...lessons.get(key).steps.find(step => ['pick', 'build'].includes(step.type)), skill: key }));
  }
  return { id: 'mix', name: 'A little bit of everything', steps };
}

function resolve() {
  if (location.hash === '#rules' || location.hash.startsWith('#rules-')) {
    return { type: 'rules' };
  }
  const [, worldId, lessonId] = location.hash.match(/^#play\/([a-z]+)(?:\/([a-z0-9-]+))?$/) ?? [];
  const world = worldById.get(worldId);
  if (!world) return { type: 'home' };
  if (!lessonId) return { type: 'collection', world };
  const key = lessonId === `soft-${world.id}` && ['c', 'g'].includes(world.id)
    ? `${world.id}/hard-${world.id}` : `${world.id}/${lessonId}`;
  const lesson = key === 'practice/mix' ? practiceLesson() : lessons.get(key);
  if (!lesson) return { type: 'collection', world };
  const stored = progress.checkpoints[key] ?? 0;
  const index = Math.min(lesson.steps.length, Math.max(0, stored));
  return { type: 'play', world, lesson, key, index };
}

function collection({ world }) {
  const list = world.id === 'practice' ? [{ id: 'mix', name: 'Play a practice mix' }] : world.lessons;
  return `<main class="shell activity" id="main" tabindex="-1"><div class="activity-nav">
    <a class="button" href="#">${icon('home')} Home</a>
  </div>
  <section class="collection theme-${world.theme}"><div>
    <h1 tabindex="-1" data-heading>${world.name}</h1><p>${world.description}</p>
  </div>${illustration(world.id)}</section>
  <div class="lesson-grid">${list.map(lesson => {
    const key = `${world.id}/${lesson.id}`;
    return `<a href="#play/${key}" class="lesson-link theme-${world.theme}">${icon(progress.completed[key] ? 'star' : 'play')} ${lesson.name} ${icon('arrow')}</a>`;
  }).join('')}</div>${world.id === 'pairing' ? `<div class="pairing-restart">${button('Start pairing again', 'data-action="reset-pairing"', 'replay', 'primary')}</div>` : ''}</main>`;
}

const stepLabel = { show: 'Discover', pick: 'Try it', paired: 'Try both', change: 'Word magic', quiet: 'Find the clue', build: 'Make a word', split: 'Word beats', read: 'Read aloud', match: 'Pair it up', animate: 'Watch it move' };

function ruleCard(readingRule, showExamples = false) {
  if (!readingRule) return '';
  return `<aside class="rule-card" aria-label="Compare examples">
    ${showExamples && readingRule.comparisonPairs ? `<div class="contrast-table" role="table" aria-label="Quiet letters and letters you can hear">
      <div class="contrast-row contrast-heading" role="row"><span role="columnheader">Quiet letter</span><span role="columnheader">Letter you can hear</span></div>
      ${readingRule.comparisonPairs.map(pair => `<div class="contrast-row" role="row">${pair.map(word => `<div role="cell"><button type="button" class="comparison-word" data-say="${escape(word)}" aria-label="Hear ${escape(word)}">${escape(word)} ${icon('sound')}</button></div>`).join('')}</div>`).join('')}</div>` : showExamples ? `<ul class="comparison-cards">${readingRule.rows.map(row => `<li>
      <span class="rule-clue">${escape(row.before)}</span>
      <span class="comparison-words">${row.examples.split(' · ').map(word => `<button type="button" class="comparison-word" data-say="${escape(word)}" aria-label="Hear ${escape(word)}">${escape(word)} ${icon('sound')}</button>`).join('')}</span>
    </li>`).join('')}</ul>` : ''}
    <details class="rule-explanation"><summary>${icon('sparkle')} <span>Show reading rule</span></summary>
    <h3>${escape(readingRule.label)}</h3>
    <ul>${readingRule.rows.map(row => `<li><span class="rule-clue">${escape(row.before)}</span><span class="rule-arrow" aria-hidden="true">→</span><span class="rule-says">${escape(row.says)}</span></li>`).join('')}</ul>
    ${readingRule.note ? `<p>${escape(readingRule.note)}</p>` : ''}
    </details></aside>`;
}

function patternWord(word) {
  const parts = word.split('|');
  return `<button class="pattern-word" type="button" data-say="${escape(joined(word))}" aria-label="Hear ${escape(joined(word))}">
    <span aria-hidden="true">${parts.map(part => part.startsWith('*')
      ? `<span class="marked">${escape(part.slice(1))}</span>` : escape(part)).join('')}</span>${icon('sound')}
  </button>`;
}

function stepContent(step) {
  const readingRule = step.rule ?? route.lesson.rule;
  switch (step.type) {
    case 'show':
      return `${(['c', 'g'].includes(route.world.id) || readingRule?.comparisonPairs) && readingRule ? '' : `<div class="pattern-row">${step.words.map(patternWord).join('')}</div>`}
        ${ruleCard(readingRule, true)}
        ${listen(step.words.map(joined).join('. '), 'Hear the words')}`;
    case 'paired':
      return `${ruleCard(readingRule)}<div class="paired-questions">${step.questions.map((question, q) => {
        const state = stage.answers[q] ?? { wrong: [], solved: false, feedback: '' };
        return `<section class="paired-question" aria-labelledby="question-${q}"><h3 id="question-${q}">${escape(question.title)}</h3>
          ${listen(question.word ?? question.title, question.word ? 'Hear the word' : 'Hear the question')}
          ${question.word ? `<p class="paired-target">${escape(question.word)}</p>` : ''}
          <div class="choice-row">${question.options.map((option, i) => `<button type="button" class="choice ${state.wrong.includes(i) ? 'wrong' : ''} ${state.solved && i === question.answer ? 'correct' : ''}" data-paired-question="${q}" data-paired-choice="${i}" ${state.solved || state.wrong.includes(i) ? 'disabled' : ''}>${escape(option)}${state.solved && i === question.answer ? icon('check') : ''}</button>`).join('')}</div>
          <p class="paired-feedback" role="status">${escape(state.feedback)}</p></section>`;
      }).join('')}</div>`;
    case 'pick':
      return `${ruleCard(readingRule)}
        ${step.word ? `<div class="target-word">${step.word}</div>${listen(step.word, 'Hear the word')}` : listen(step.title, 'Hear the question')}
        <div class="choice-row">${step.options.map((option, index) => {
          const wrong = stage.wrong.has(index);
          const correct = stage.solved && index === step.answer;
          return `<button type="button" class="choice ${wrong ? 'wrong' : ''} ${correct ? 'correct' : ''}" data-choice="${index}" ${stage.solved || wrong ? 'disabled' : ''}>${escape(option)}${correct ? icon('check') : ''}</button>`;
        }).join('')}</div>`;
    case 'change': {
      const word = stage.changed ? step.base + step.ending : step.base;
      return `${ruleCard(readingRule)}<div class="transform-word ${stage.changed ? 'is-changed' : ''}">
        <span aria-label="${word}">${[...step.base].map((char, i) => `<span class="${i === 1 ? 'vowel' : ''}">${char}</span>`).join('')}${stage.changed ? '<span class="final-e">e</span>' : ''}</span>
        <button type="button" class="letter-tile magic-tile" data-action="change" aria-label="${stage.changed ? 'Remove final e' : 'Add final e'}">${stage.changed ? '− e' : '+ e'}</button>
      </div>${listen(word, 'Hear this word')}`;
    }
    case 'quiet':
      return `${ruleCard(readingRule)}${listen(step.word, 'Hear the word')}
        <div class="tile-bank quiet-bank" aria-label="Letters in ${escape(step.word)}">${[...step.word].map(char =>
          `<button type="button" class="letter-tile ${stage.solved && char === step.letter ? 'faded-letter' : ''}" data-quiet="${escape(char)}" ${stage.solved ? 'disabled' : ''}>${escape(char)}</button>`).join('')}</div>`;
    case 'build':
      return `${ruleCard(readingRule)}<div class="word-tools">${listen(step.word, 'Hear the word')}
        ${button(stage.showWord ? 'Hide word' : 'Show word', 'data-action="show-word"', 'book', '', `aria-expanded="${stage.showWord}" aria-controls="build-model"`)}
        </div><p class="build-model" id="build-model" ${stage.showWord ? '' : 'hidden'}>${escape(step.word)}</p>
        <div class="build-slots" aria-label="${stage.solved ? 'Built word' : 'Word slots'}">${step.pieces.map((_, index) =>
          `<span class="build-slot ${stage.pieces.length === index + 1 ? 'snapped' : ''}">${escape(stage.pieces[index] ?? ' ')}</span>`).join('')}</div>
        <div class="tile-bank">${step.bank.map(piece => `<button type="button" class="letter-tile" data-tile="${escape(piece)}" ${stage.solved ? 'disabled' : ''}>${escape(piece)}</button>`).join('')}</div>
        ${button('Start again', 'data-action="retry"', 'replay', 'small-button')}`;
    case 'split':
      return `${ruleCard(readingRule)}<div class="target-word ${stage.solved ? 'join-word' : ''}">${escape(step.word)}</div>
        <div class="tile-bank chunk-bank">${step.pieces.map((piece, index) =>
          `<button type="button" class="letter-tile ${index < stage.pieces.length ? 'collected' : ''}" data-part="${index}" ${index < stage.pieces.length ? 'disabled' : ''}>${escape(piece)}</button>`).join('')}</div>
        ${listen(step.word, 'Hear the whole word')}`;
    case 'read':
      return `${ruleCard(readingRule)}<div class="reading-text">${step.lines.map(line =>
        `<p><span>${escape(line)}</span><button class="line-audio" type="button" data-say="${escape(line)}" aria-label="Hear ${escape(line)}">${icon('sound')}</button></p>`).join('')}</div>
        ${listen(step.lines.join(' '), 'Hear it all')}`;
    case 'match': {
      const lane = (side, pairs) => `<div class="pair-lane"><h3>${side === 'left' ? 'Word' : 'Find its match'}</h3>
        ${pairs.map(pair => {
          const word = pair[side];
          const id = `${pair.id}-${side}`;
          const selected = stage.selected?.id === id;
          const matched = stage.matched.has(pair.id);
          return `<button type="button" class="match-card ${selected ? 'selected' : ''} ${matched ? 'matched' : ''}" data-match-card="${id}" data-match-pair="${pair.id}" data-match-word="${word}" data-match-side="${side}" ${matched ? 'disabled' : ''} aria-label="${matched ? 'Matched' : `Choose ${word} from the ${side === 'left' ? 'word' : 'match'} lane`}">${escape(word)}</button>`;
        }).join('')}</div>`;
      return `<p class="stage-note match-instruction">Read a word. Then connect it to its sound twin.</p>
        <div class="pair-board" data-pair-board role="group" aria-label="Connect words that share a vowel team">
          <svg class="pair-lines" data-pair-lines aria-hidden="true" focusable="false"></svg>
          ${lane('left', step.pairs)}${lane('right', [...step.pairs].reverse())}
        </div>`;
    }
    case 'animate':
      return `<div class="motion-scene ${stage.solved ? 'played' : ''}" aria-label="${stage.solved ? `${step.parts.join(' and ')} make ${step.word}` : 'Word parts ready to join'}">
          <span class="motion-orb" aria-hidden="true"></span>
          <span class="motion-part first-part">${escape(step.parts[0])}</span><span class="motion-plus" aria-hidden="true">+</span>
          <span class="motion-part second-part">${escape(step.parts[1])}</span>
          <span class="motion-result" aria-hidden="true">${escape(step.word)}</span>
        </div>
        ${button(stage.solved ? 'Play the word again' : 'Make the word', 'data-action="animate"', stage.solved ? 'replay' : 'sparkle', 'motion-button')}`;
    default:
      return '';
  }
}

function nextLesson({ world, lesson, key }) {
  const index = world.lessons.indexOf(lesson);
  const sibling = world.lessons[index + 1];
  if (index >= 0 && sibling && !progress.completed[`${world.id}/${sibling.id}`]) {
    const orderedNext = recommendation();
    if (orderedNext === `${world.id}/${sibling.id}`) return orderedNext;
  }
  const next = recommendation();
  return next === key ? '' : next;
}

function activity(current) {
  const { world, lesson, index } = current;
  const length = lesson.steps.length;
  const step = lesson.steps[index];
  const done = !step;
  const allowed = done || !['pick', 'paired', 'change', 'quiet', 'build', 'split', 'match', 'animate'].includes(step.type) || stage.solved;
  const feedback = stage.feedback || (!stage.solved && step?.type === 'pick' ? 'Tap an answer before Next.' : '');
  const next = done ? nextLesson(current) : '';
  return `<main class="shell activity theme-${world.theme}" id="main" tabindex="-1">
    <nav class="activity-nav" aria-label="Activity navigation">
      <a class="button" href="#">${icon('home')} Home</a>
      <a class="button" href="#play/${world.id}">${icon('book')} Lessons</a>
      ${world.id === 'pairing' ? button('Start over', 'data-action="reset-pairing"', 'replay', 'small-button') : ''}
    </nav>
    <div class="activity-banner"><div><p>${world.name}</p><h1>${lesson.name}</h1></div>${illustration(world.id)}</div>
    <div class="progress" aria-label="Step ${Math.min(index + 1, length)} of ${length}">
      <div class="progress-track" aria-hidden="true">${lesson.steps.map((_, i) => `<span class="${i < index ? 'complete' : ''} ${i === index ? 'current' : ''}"></span>`).join('')}</div>
      <span>${done ? 'All done!' : `${index + 1} of ${length}`}</span>
    </div>
    <section class="stage ${done ? 'celebrate' : ''}" aria-labelledby="stage-title">
      ${done ? `<div class="celebration-star">${icon('star')}</div>
        <h2 id="stage-title" data-heading tabindex="-1">You did it!</h2>
        <p class="stage-note">${world.id === 'practice' ? 'You gave your reading skills a workout.' : 'A star for finishing this lesson.'}</p>
        <div class="completion-actions">${button('Play again', 'data-action="replay"', 'replay')}
        ${next ? `<a class="button primary" href="#play/${next}">Try next ${icon('arrow')}</a>` : '<a class="button primary" href="#">Back to play</a>'}</div>`
        : `<p class="step-label">${stepLabel[step.type]}</p>
          <h2 id="stage-title" data-heading tabindex="-1">${step.title}</h2>
          ${step.type === 'quiet' ? '<p class="stage-note">Listen to the word. Which letter can you see and never hear here?</p>'
            : step.note ? `<p class="stage-note">${step.type === 'change' ? 'Say the word. Add an e. What sound changes?' : step.note}</p>` : ''}
          ${stepContent(step)}
          <p class="feedback ${stage.solved ? 'success' : ''}" tabindex="-1" role="status">${escape(feedback)}</p>
          <div class="step-actions">
            ${index > 0 ? button('Back', 'data-action="back"', 'back') : `<a class="button" href="#play/${world.id}">${icon('back')} Back</a>`}
            ${button(index === length - 1 ? 'Finish' : 'Next', 'data-action="next"', 'arrow', 'primary', allowed ? '' : 'disabled')}
          </div>`}
    </section>
  </main>`;
}

function render(target, resetScroll = false) {
  const screen = route.type === 'home' ? home() : route.type === 'rules' ? rulesPage()
    : route.type === 'collection' ? collection(route) : activity(route);
  app.innerHTML = `${header()}${screen}<p class="sound-notice" id="sound-notice" role="status">${escape(notice)}</p>`;
  drawPairLines();
  if (resetScroll) window.scrollTo(0, 0);
  if (target) document.querySelector(target)?.focus({ preventScroll: true });
}

function drawPairLines() {
  const board = app.querySelector('[data-pair-board]');
  const svg = board?.querySelector('[data-pair-lines]');
  if (!board || !svg || route?.type !== 'play') return;
  const bounds = board.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  svg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
  svg.replaceChildren();
  const step = route.lesson.steps[route.index];
  step.pairs.forEach((pair, index) => {
    if (!stage.matched.has(pair.id)) return;
    const start = board.querySelector(`[data-match-card="${CSS.escape(`${pair.id}-left`)}"]`)?.getBoundingClientRect();
    const end = board.querySelector(`[data-match-card="${CSS.escape(`${pair.id}-right`)}"]`)?.getBoundingClientRect();
    if (!start || !end) return;
    const x1 = start.right - bounds.left;
    const y1 = start.top + start.height / 2 - bounds.top;
    const x2 = end.left - bounds.left;
    const y2 = end.top + end.height / 2 - bounds.top;
    const middle = (x1 + x2) / 2;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    line.setAttribute('d', `M ${x1} ${y1} C ${middle} ${y1}, ${middle} ${y2}, ${x2} ${y2}`);
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', ['#7b4bc2', '#e18540', '#318a77'][index % 3]);
    line.setAttribute('stroke-width', '5');
    line.setAttribute('stroke-linecap', 'round');
    line.setAttribute('class', 'pair-connection');
    svg.append(line);
    [ [x1, y1], [x2, y2] ].forEach(([cx, cy]) => {
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('cx', String(cx));
      dot.setAttribute('cy', String(cy));
      dot.setAttribute('r', '5');
      dot.setAttribute('fill', line.getAttribute('stroke'));
      svg.append(dot);
    });
  });
}

window.addEventListener('resize', drawPairLines);

function navigate() {
  const hash = location.hash;
  if ((hash === '#activities' || hash === '#main') && route?.type === 'home') {
    document.querySelector(hash)?.focus({ preventScroll: true });
    return;
  }
  speech?.cancel();
  notice = '';
  route = resolve();
  clearStage();
  if (route.type === 'play' && route.index < route.lesson.steps.length) {
    progress.last = route.key;
    save();
  }
  const fallback = route.type === 'home' ? '#main' : '[data-heading]';
  const backTo = route.type === 'home' && returningCard ? `[data-world="${returningCard}"]` : fallback;
  render(backTo, backTo === fallback);
  if (backTo !== fallback) document.querySelector(backTo)?.scrollIntoView({ block: 'nearest' });
  if (hash === '#activities' || hash === '#main') {
    document.querySelector(hash)?.scrollIntoView();
  }
  if (hash.startsWith('#rules-')) {
    document.querySelector(hash)?.scrollIntoView({ block: 'start' });
  }
}

function record(step, wrong) {
  const key = step.skill ?? route.key;
  const entry = progress.skills[key] ?? { misses: 0, time: 0 };
  if (wrong) {
    entry.misses += 1;
    stage.neededHelp = true;
  } else if (!stage.neededHelp) {
    entry.misses = Math.max(0, entry.misses - 1);
  }
  entry.time = Date.now();
  progress.skills[key] = entry;
  save();
}

function move(index) {
  speech?.cancel();
  route.index = index;
  progress.checkpoints[route.key] = index;
  if (index === route.lesson.steps.length && route.world.id !== 'practice') {
    progress.completed[route.key] = true;
  }
  save();
  clearStage();
  render('[data-heading]');
  document.querySelector('.progress')?.scrollIntoView({ block: 'nearest' });
}

function playAgain() {
  if (route.world.id === 'pairing') return resetPairing();
  if (route.world.id === 'practice') {
    progress.mix = [];
    route.lesson = practiceLesson();
  }
  progress.last = route.key;
  move(0);
}

function resetPairing() {
  for (const key of lessons.keys()) {
    if (!key.startsWith('pairing/')) continue;
    delete progress.completed[key];
    delete progress.checkpoints[key];
    delete progress.skills[key];
  }
  progress.last = 'pairing/sound-twins';
  returningCard = 'pairing';
  save();
  const destination = '#play/pairing/sound-twins';
  if (location.hash === destination) navigate();
  else location.hash = destination;
}

app.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) {
    if (event.target.closest('a.brand, .activity-nav a[href="#"]')) returningCard ??= route.world?.id;
    return;
  }
  const { world, filter: category, action, say, tile, part, quiet, choice: answer, matchCard, matchPair, matchWord, matchSide } = button.dataset;
  if (matchCard !== undefined && route?.type === 'play') {
    const step = route.lesson.steps[route.index];
    if (step?.type !== 'match') return;
    speak(matchWord);
    if (stage.matched.has(matchPair)) return;
    const current = { id: matchCard, pair: matchPair, side: matchSide };
    if (!stage.selected || stage.selected.side === matchSide) {
      stage.selected = current;
      stage.feedback = 'Now connect it to a word in the other lane.';
      render(`[data-match-card="${CSS.escape(matchCard)}"]`);
      return;
    }
    if (stage.selected.pair === matchPair) {
      stage.matched.add(matchPair);
      stage.selected = null;
      stage.solved = stage.matched.size === step.pairs.length;
      stage.feedback = stage.solved ? 'You found all the sound twins!' : 'A match! Find another pair.';
      record(step, false);
      render(stage.solved ? '[data-action="next"]' : '[data-match-card]:not(:disabled)');
      return;
    }
    stage.selected = current;
    stage.feedback = 'That pair does not match. Try another connection.';
    record(step, true);
    render(`[data-match-card="${CSS.escape(matchCard)}"]`);
    return;
  }
  if (say) return speak(say.replaceAll('·', ',').replaceAll('→', ' becomes '));
  if (world) {
    returningCard = world;
    const selected = worldById.get(world);
    const available = selected.lessons.find(lesson => !progress.completed[`${world}/${lesson.id}`]);
    const key = progress.last?.startsWith(`${world}/`) && !progress.completed[progress.last]
      ? progress.last : available ? `${world}/${available.id}`
      : world === 'practice' ? 'practice/mix' : world;
    location.hash = `play/${key}`;
    return;
  }
  if (category) {
    filter = category;
    render(`[data-filter="${filter}"]`);
    return;
  }
  if (action === 'sound') {
    progress.sound = !progress.sound;
    speech?.cancel();
    setNotice('');
    save();
    render('[data-action="sound"]');
    return;
  }
  if (action === 'reset-pairing') {
    resetPairing();
    return;
  }
  if (route.type !== 'play') return;
  const step = route.lesson.steps[route.index];
  if (button.dataset.pairedQuestion !== undefined && step.type === 'paired') {
    const q = Number(button.dataset.pairedQuestion);
    const choice = Number(button.dataset.pairedChoice);
    const question = step.questions[q];
    const state = stage.answers[q] ?? { wrong: [], solved: false, feedback: '' };
    if (!question || state.solved) return;
    state.solved = choice === question.answer;
    if (!state.solved) state.wrong.push(choice);
    state.feedback = state.solved ? question.success : `Try another. ${question.hint}`;
    stage.answers[q] = state;
    stage.solved = step.questions.every((_, index) => stage.answers[index]?.solved);
    record(step, !state.solved);
    render(stage.solved ? '[data-action="next"]' : `[data-paired-question="${q}"]:enabled`);
    return;
  }
  if (action === 'back') return move(route.index - 1);
  if (action === 'next') return move(route.index + 1);
  if (action === 'replay') return playAgain();
  if (action === 'show-word') {
    stage.showWord = !stage.showWord;
    stage.neededHelp ||= stage.showWord;
    render('[data-action="show-word"]');
    return;
  }
  if (action === 'retry') {
    clearStage();
    render('[data-tile]');
    return;
  }
  if (action === 'animate' && step.type === 'animate') {
    if (stage.solved) {
      render('[data-action="animate"]');
      speak(`${step.parts.join('. ')}. ${step.word}.`);
      return;
    }
    stage.solved = true;
    stage.feedback = `${step.parts.join(' and ')} make ${step.word}!`;
    record(step, false);
    render('[data-action="animate"]');
    speak(`${step.parts.join('. ')}. ${step.word}.`);
    return;
  }
  if (action === 'change') {
    stage.changed = !stage.changed;
    stage.solved ||= stage.changed;
    stage.feedback = stage.changed ? step.note : 'Back to the first word.';
    if (stage.changed) record(step, false);
    render('[data-action="change"]');
    speak(step.base + (stage.changed ? step.ending : ''));
    return;
  }
  if (quiet !== undefined) {
    stage.solved = quiet === step.letter;
    stage.feedback = stage.solved ? step.note : 'Try another letter. Listen to the word again.';
    record(step, !stage.solved);
    render(stage.solved ? '[data-action="next"]' : `[data-quiet="${CSS.escape(quiet)}"]`);
    if (stage.solved && progress.sound) speak(step.word);
    return;
  }
  if (answer !== undefined) {
    const index = Number(answer);
    stage.solved = index === step.answer;
    if (!stage.solved) stage.wrong.add(index);
    stage.feedback = stage.solved ? step.success : `Try another. ${step.hint}`;
    record(step, !stage.solved);
    render(stage.solved ? '[data-action="next"]' : '[data-choice]:enabled');
    return;
  }
  if (tile !== undefined || part !== undefined) {
    const index = stage.pieces.length;
    const correct = tile !== undefined ? tile === step.pieces[index] : Number(part) === index;
    if (correct) stage.pieces.push(step.pieces[index]);
    stage.solved = stage.pieces.length === step.pieces.length;
    if (!correct || stage.solved) record(step, !correct);
    stage.feedback = stage.solved ? `You made ${step.word}!` : correct ? '' : 'Try a different part next.';
    render(stage.solved ? '[data-action="next"]' : part !== undefined ? '[data-part]:enabled' : `[data-tile="${CSS.escape(tile)}"]`);
    if (stage.solved && progress.sound) speak(step.word);
  }
});

app.addEventListener('pointermove', event => {
  const hero = event.target.closest('.hero');
  if (!hero || event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = hero.getBoundingClientRect();
  hero.style.setProperty('--move-x', `${(event.clientX - box.left - box.width / 2) / 36}px`);
  hero.style.setProperty('--move-y', `${(event.clientY - box.top - box.height / 2) / 32}px`);
});

app.addEventListener('pointerout', event => {
  const hero = event.target.closest('.hero');
  if (!hero || hero.contains(event.relatedTarget)) return;
  hero.style.removeProperty('--move-x');
  hero.style.removeProperty('--move-y');
});

window.addEventListener('hashchange', navigate);
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  const main = document.querySelector('#main');
  main.focus();
  main.scrollIntoView();
});
navigate();
