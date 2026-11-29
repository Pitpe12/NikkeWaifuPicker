const welcome = document.querySelector('#welcome');
const quiz = document.querySelector('#quiz');
const result = document.querySelector('#result');
const progress = document.querySelector('#progress');
const stage = document.querySelector('#question-stage');
const count = document.querySelector('#question-count');
const questionTitle = document.querySelector('#question-title');
const resultTitle = document.querySelector('#result-title');
const resultLabel = document.querySelector('#result-label');
const resultUsername = document.querySelector('#result-username');
const artworkLink = document.querySelector('#result-artwork');
const downloadCard = document.querySelector('#download-card');
const downloadStatus = document.querySelector('#download-status');
const answersField = document.querySelector('#answers');
const back = document.querySelector('#back');
const next = document.querySelector('#next');
const answerLabels = ['A', 'B', 'C', 'D'];

let questionIndex = 0;
let answers = [];
let optionOrders = [];
let resultUnit;
let cardRequest;

function showScreen(screen, heading) {
  for (const section of [welcome, quiz, result]) section.hidden = section !== screen;
  heading.focus();
}

function renderQuestion() {
  const question = questions[questionIndex];
  questionTitle.textContent = question.prompt;
  count.textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  stage.textContent = questionIndex < preferenceQuestionCount ? 'What you like' : 'How you show up';
  progress.max = questions.length;
  progress.value = questionIndex + 1;
  back.disabled = questionIndex === 0;
  next.disabled = answers[questionIndex] === undefined;
  next.textContent = questionIndex === questions.length - 1 ? 'Reveal my match' : 'Next';

  const choices = optionOrders[questionIndex].map((optionIndex, displayIndex) => {
    const label = document.createElement('label');
    label.className = 'choice';

    const letter = document.createElement('span');
    letter.className = 'choice-letter';
    letter.setAttribute('aria-hidden', 'true');
    letter.textContent = answerLabels[displayIndex];

    const option = document.createElement('span');
    option.textContent = question.options[optionIndex][0];

    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'answer';
    radio.value = optionIndex;
    radio.required = true;
    radio.checked = answers[questionIndex] === optionIndex;
    label.append(letter, option, radio);
    return label;
  });
  answersField.replaceChildren(...choices);
  showScreen(quiz, questionTitle);
}

function startQuiz() {
  questionIndex = 0;
  answers = [];
  optionOrders = questions.map(question => shuffledOptionIndices(question.options));
  resultUnit = undefined;
  clearResultDownload();
  renderQuestion();
}

function clearResultDownload() {
  if (downloadCard.hasAttribute('href')) URL.revokeObjectURL(downloadCard.href);
  downloadCard.removeAttribute('href');
  downloadStatus.textContent = '';
  cardRequest = undefined;
}

async function prepareResultDownload(unit, matchLabel) {
  clearResultDownload();
  const request = createResultCardImage(unit, matchLabel);
  cardRequest = request;
  try {
    const image = await request;
    if (cardRequest !== request) return;
    downloadCard.href = URL.createObjectURL(image);
    downloadCard.download = `nikke-waifu-picker-${unit.id}.png`;
  } catch {
    if (cardRequest === request) downloadStatus.textContent = 'Couldn’t prepare the result card.';
  }
}

function updateResultPersonalization() {
  if (!resultUnit) return;
  const username = resultUsername.value.trim();
  const matchLabel = username ? `Match for ${username}` : 'Your match';
  resultLabel.textContent = matchLabel;
  prepareResultDownload(resultUnit, matchLabel);
}

function renderResult() {
  const match = findMatch(roster, questions, answers);
  resultUnit = match.unit;
  resultTitle.textContent = match.unit.name;
  document.querySelector('#result-squad').textContent = match.unit.squad;
  document.querySelector('#result-description').textContent = match.unit.description;
  artworkLink.href = match.unit.artworkUrl;
  artworkLink.setAttribute('aria-label', `View unit artwork for ${match.unit.name} (opens in a new tab)`);

  const reasons = describeMatch(match, questions, answers).map(([title, text]) => {
    const item = document.createElement('li');
    const heading = document.createElement('h4');
    const paragraph = document.createElement('p');
    heading.textContent = title;
    paragraph.textContent = text;
    item.append(heading, paragraph);
    return item;
  });
  document.querySelector('#result-reasons').replaceChildren(...reasons);
  updateResultPersonalization();
  showScreen(result, resultTitle);
}

document.querySelector('#start').addEventListener('click', startQuiz);
document.querySelector('#retake').addEventListener('click', startQuiz);
resultUsername.addEventListener('input', updateResultPersonalization);

answersField.addEventListener('change', event => {
  if (!event.target.matches('input[name="answer"]')) return;
  answers[questionIndex] = Number(event.target.value);
  next.disabled = false;
});

back.addEventListener('click', () => {
  if (questionIndex === 0) return;
  questionIndex--;
  renderQuestion();
});

document.querySelector('#quiz-form').addEventListener('submit', event => {
  event.preventDefault();
  if (answers[questionIndex] === undefined) return;

  if (questionIndex === questions.length - 1) {
    renderResult();
  } else {
    questionIndex++;
    renderQuestion();
  }
});
