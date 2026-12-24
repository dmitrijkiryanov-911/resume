const duel = document.querySelector('#demo');
const intro = duel.querySelector('.duel-intro');
const arena = duel.querySelector('.duel-arena');
const finish = duel.querySelector('.duel-finish');
const start = duel.querySelector('[data-duel-start]');
const replay = duel.querySelector('[data-duel-replay]');
const next = duel.querySelector('[data-duel-next]');
const questionTitle = duel.querySelector('.duel-question');
const questionNumber = duel.querySelector('.duel-question-number');
const choices = [...duel.querySelectorAll('.duel-choice')];
const clock = duel.querySelector('.duel-clock');
const clockText = duel.querySelector('.duel-clock-text');
const playerScore = duel.querySelector('.duel-player-score');
const rivalScore = duel.querySelector('.duel-rival-score');
const feedback = duel.querySelector('.duel-feedback');
const resultTitle = duel.querySelector('.duel-result-title');
const resultDetails = duel.querySelector('.duel-result-details');
const review = duel.querySelector('.duel-review');
const roundTime = 15000;

const questions = [
  { text: 'В какую реку впадает Казанка у Казани?', options: ['Лена', 'Волга', 'Обь', 'Дон'], correct: 1, rivalTime: 7200 },
  { text: 'Какой химический элемент обозначается символом Au?', options: ['Серебро', 'Алюминий', 'Аргон', 'Золото'], correct: 3, rivalTime: 8900 },
  { text: 'Какой город стоит на Неве?', options: ['Санкт-Петербург', 'Саратов', 'Омск', 'Воронеж'], correct: 0, rivalTime: 5900 },
  { text: 'Какая планета ближе всего к Солнцу?', options: ['Венера', 'Земля', 'Меркурий', 'Марс'], correct: 2, rivalTime: null },
  { text: 'Сколько граней у куба?', options: ['4', '6', '8', '12'], correct: 1, rivalTime: 6150 }
];

let round;
let playerTotal;
let rivalTotal;
let results;
let deadline;
let ticker;
let accepting;

function points(timeLeft) {
  return Math.round(100 + 50 * timeLeft / roundTime);
}

function updateScores() {
  playerScore.textContent = playerTotal;
  rivalScore.textContent = rivalTotal;
}

function updateClock(timeLeft) {
  clock.value = timeLeft / 1000;
  clockText.textContent = Math.ceil(timeLeft / 1000) + ' с';
}

function showQuestion() {
  const question = questions[round];
  questionNumber.textContent = 'Вопрос ' + (round + 1) + ' из ' + questions.length;
  questionTitle.textContent = question.text;
  choices.forEach((button, index) => {
    button.textContent = question.options[index];
    button.removeAttribute('aria-disabled');
    delete button.dataset.answer;
  });
  feedback.textContent = '';
  next.hidden = true;
  accepting = true;
  deadline = performance.now() + roundTime;
  updateClock(roundTime);
  questionTitle.focus();
  ticker = setInterval(() => {
    const timeLeft = Math.max(0, deadline - performance.now());
    updateClock(timeLeft);
    if (timeLeft === 0) settle(null);
  }, 100);
}

function settle(selected) {
  if (!accepting) return;
  accepting = false;
  clearInterval(ticker);

  const timeLeft = Math.max(0, deadline - performance.now());
  const answer = timeLeft > 0 ? selected : null;
  const question = questions[round];
  const correct = answer === question.correct;
  const earned = correct ? points(timeLeft) : 0;
  const rivalEarned = question.rivalTime === null ? 0 : points(roundTime - question.rivalTime);
  playerTotal += earned;
  rivalTotal += rivalEarned;
  results.push({ question, answer, earned });
  updateScores();
  updateClock(answer === null ? 0 : timeLeft);

  choices.forEach(button => button.setAttribute('aria-disabled', 'true'));
  choices[question.correct].dataset.answer = 'correct';
  if (answer !== null && !correct) choices[answer].dataset.answer = 'incorrect';
  const message = answer === null ? 'Время вышло.' : correct ? 'Верно!' : 'Неверно.';
  feedback.textContent = message + ' Правильный ответ — ' + question.options[question.correct] +
    '. Очки за вопрос — вы ' + earned + ', соперник ' + rivalEarned + '.';
  next.textContent = round + 1 === questions.length ? 'Показать итог' : 'Следующий вопрос';
  next.hidden = false;
}

function begin() {
  round = 0;
  playerTotal = 0;
  rivalTotal = 0;
  results = [];
  updateScores();
  intro.hidden = true;
  finish.hidden = true;
  arena.hidden = false;
  showQuestion();
}

function showResult() {
  const correctCount = results.filter(({ answer, question }) => answer === question.correct).length;
  resultTitle.textContent = playerTotal === rivalTotal ? 'Ничья!' :
    playerTotal > rivalTotal ? 'Вы победили!' : 'Соперник победил';
  resultDetails.textContent = 'Вы — ' + playerTotal + ', соперник — ' + rivalTotal +
    '. Верных ответов: ' + correctCount + ' из ' + questions.length + '.';
  review.replaceChildren(...results.map(({ question, answer, earned }) => {
    const item = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = question.text;
    const detail = document.createElement('span');
    const selected = answer === null ? 'Время вышло.' : 'Ваш ответ — ' + question.options[answer] + '.';
    detail.textContent = selected + ' Верный ответ — ' + question.options[question.correct] + '. +' + earned + ' очков.';
    item.append(title, detail);
    return item;
  }));
  arena.hidden = true;
  finish.hidden = false;
  resultTitle.focus();
}

choices.forEach((button, index) => button.addEventListener('click', () => settle(index)));
next.addEventListener('click', () => {
  round += 1;
  if (round === questions.length) showResult();
  else showQuestion();
});
start.addEventListener('click', begin);
replay.addEventListener('click', begin);
start.hidden = false;
