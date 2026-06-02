'use strict';

const TOTAL_QUESTIONS = 10;
const CANVAS_SIZE = 420;

const questions = [
  {
    type: 'color',
    subtype: 'rojo/verde',
    title: '¿Cuál cuadro se ve más rojo e intenso?',
    help: 'Compare las opciones A y B. También puede indicar que no percibe una diferencia clara.',
    correctOption: 'b',
    options: [
      { id: 'a', label: 'Cuadro A', color: '#8b6f52' },
      { id: 'b', label: 'Cuadro B', color: '#c91f1f' }
    ]
  },
  {
    type: 'color',
    subtype: 'rojo/verde',
    title: '¿Cuál cuadro se ve más verde e intenso?',
    help: 'Elija la opción que destaque más por su tono verde.',
    correctOption: 'a',
    options: [
      { id: 'a', label: 'Cuadro A', color: '#0a8f45' },
      { id: 'b', label: 'Cuadro B', color: '#7d7554' }
    ]
  },
  {
    type: 'color',
    subtype: 'azul/amarillo',
    title: '¿Cuál cuadro se ve más amarillo?',
    help: 'Observe ambos cuadros y responda según la diferencia que perciba.',
    correctOption: 'a',
    options: [
      { id: 'a', label: 'Cuadro A', color: '#e3bf21' },
      { id: 'b', label: 'Cuadro B', color: '#8ba0ad' }
    ]
  },
  {
    type: 'color',
    subtype: 'azul/amarillo',
    title: '¿Cuál cuadro se ve más azul?',
    help: 'No hay límite de tiempo. Puede acercarse a la pantalla si lo necesita.',
    correctOption: 'b',
    options: [
      { id: 'a', label: 'Cuadro A', color: '#9c9068' },
      { id: 'b', label: 'Cuadro B', color: '#2469b2' }
    ]
  },
  {
    type: 'color',
    subtype: 'rojo/verde',
    title: '¿Cuál cuadro se diferencia más del fondo gris?',
    help: 'El fondo no forma parte de la respuesta; compare solo los cuadros A y B.',
    correctOption: 'a',
    options: [
      { id: 'a', label: 'Cuadro A', color: '#ba3030' },
      { id: 'b', label: 'Cuadro B', color: '#7d8069' }
    ]
  },
  {
    type: 'ishihara',
    title: 'Escriba el número que ve en la lámina',
    help: 'Si no distingue ningún número, deje el campo vacío y continúe.',
    answer: '12',
    seed: 1301,
    palette: {
      background: ['#d7b96c', '#c7a455', '#a5a96a', '#d5c47a', '#b8a15f'],
      figure: ['#9f3b32', '#b44b3a', '#7f6b34', '#c05a44']
    }
  },
  {
    type: 'ishihara',
    title: 'Escriba el número que ve en la lámina',
    help: 'Responda solo con los números que perciba.',
    answer: '7',
    seed: 8723,
    palette: {
      background: ['#86a879', '#a0b76e', '#c0b769', '#8da36c', '#b7a565'],
      figure: ['#b34438', '#a33a32', '#cc6344', '#8f4c31']
    }
  },
  {
    type: 'ishihara',
    title: 'Escriba el número que ve en la lámina',
    help: 'La lámina está generada con puntos de distintos tamaños.',
    answer: '45',
    seed: 4129,
    palette: {
      background: ['#b7c277', '#d2c775', '#a5b06d', '#c7b86d', '#9fb47d'],
      figure: ['#3d718c', '#456f9f', '#285f87', '#527aa6']
    }
  },
  {
    type: 'ishihara',
    title: 'Escriba el número que ve en la lámina',
    help: 'Si duda entre dos respuestas, escriba la que vea con mayor claridad.',
    answer: '26',
    seed: 6547,
    palette: {
      background: ['#c9a763', '#d6bd78', '#bba35f', '#aeb06c', '#ccb774'],
      figure: ['#2d756d', '#356f78', '#247a63', '#3e7c73']
    }
  },
  {
    type: 'ishihara',
    title: 'Escriba el número que ve en la lámina',
    help: 'Esta es la última pregunta de la prueba.',
    answer: '8',
    seed: 9911,
    palette: {
      background: ['#b8b768', '#d1bf73', '#a7aa65', '#c4a867', '#d6c37b'],
      figure: ['#a34235', '#8e3a31', '#bc533f', '#7d4a2d']
    }
  }
];

const intro = document.querySelector('#intro');
const test = document.querySelector('#test');
const results = document.querySelector('#results');
const startButton = document.querySelector('#startButton');
const restartButton = document.querySelector('#restartButton');
const questionForm = document.querySelector('#questionForm');
const questionArea = document.querySelector('#questionArea');
const message = document.querySelector('#message');
const progressText = document.querySelector('#progressText');
const progressTrack = document.querySelector('#progressTrack');
const progressBar = document.querySelector('#progressBar');
const resultBadge = document.querySelector('#resultBadge');
const resultDetails = document.querySelector('#resultDetails');

let currentIndex = 0;
let answers = [];

startButton.addEventListener('click', startTest);
restartButton.addEventListener('click', restartTest);
questionForm.addEventListener('submit', handleSubmit);

function startTest() {
  currentIndex = 0;
  answers = [];
  intro.hidden = true;
  results.hidden = true;
  test.hidden = false;
  renderQuestion();
}

function restartTest() {
  currentIndex = 0;
  answers = [];
  results.hidden = true;
  intro.hidden = false;
  startButton.focus();
}

function renderQuestion() {
  const question = questions[currentIndex];
  const humanIndex = currentIndex + 1;

  message.textContent = '';
  progressText.textContent = `Pregunta ${humanIndex} de ${TOTAL_QUESTIONS}`;
  progressTrack.setAttribute('aria-valuenow', String(humanIndex));
  progressBar.style.width = `${(humanIndex / TOTAL_QUESTIONS) * 100}%`;

  questionArea.replaceChildren();

  if (question.type === 'color') {
    questionArea.appendChild(renderColorQuestion(question, humanIndex));
  } else {
    questionArea.appendChild(renderIshiharaQuestion(question, humanIndex));
  }

  const firstInput = questionArea.querySelector('input');
  if (firstInput) {
    firstInput.focus();
  }
}

function renderColorQuestion(question, humanIndex) {
  const wrapper = document.createElement('div');

  const kicker = document.createElement('p');
  kicker.className = 'question-kicker';
  kicker.textContent = `Discriminación de color: ${question.subtype}`;

  const title = document.createElement('h2');
  title.id = 'questionTitle';
  title.className = 'question-title';
  title.textContent = question.title;

  const help = document.createElement('p');
  help.id = `ayuda-${humanIndex}`;
  help.className = 'question-help';
  help.textContent = question.help;

  const fieldset = document.createElement('fieldset');
  fieldset.setAttribute('aria-describedby', `ayuda-${humanIndex}`);

  const legend = document.createElement('legend');
  legend.className = 'visually-hidden';
  legend.textContent = 'Opciones de respuesta';

  fieldset.appendChild(legend);

  const grid = document.createElement('div');
  grid.className = 'choice-grid';

  question.options.forEach((option) => {
    const label = document.createElement('label');
    label.className = 'choice-card';

    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.value = option.id;

    const swatch = document.createElement('span');
    swatch.className = 'swatch';
    swatch.style.backgroundColor = option.color;
    swatch.setAttribute('aria-hidden', 'true');

    const letter = document.createElement('span');
    letter.className = 'swatch-letter';
    letter.textContent = option.id.toUpperCase();
    swatch.appendChild(letter);

    const labelText = document.createElement('span');
    labelText.className = 'choice-label';
    labelText.textContent = option.label;

    label.append(input, swatch, labelText);
    grid.appendChild(label);
  });

  const noDifference = document.createElement('label');
  noDifference.className = 'choice-card no-difference';

  const noDifferenceInput = document.createElement('input');
  noDifferenceInput.type = 'radio';
  noDifferenceInput.name = 'answer';
  noDifferenceInput.value = 'none';

  const noDifferenceText = document.createElement('span');
  noDifferenceText.className = 'choice-label';
  noDifferenceText.textContent = 'No percibo diferencia clara';

  noDifference.append(noDifferenceInput, noDifferenceText);
  grid.appendChild(noDifference);
  fieldset.appendChild(grid);
  wrapper.append(kicker, title, help, fieldset);

  return wrapper;
}

function renderIshiharaQuestion(question, humanIndex) {
  const wrapper = document.createElement('div');

  const kicker = document.createElement('p');
  kicker.className = 'question-kicker';
  kicker.textContent = 'Lámina de puntos';

  const title = document.createElement('h2');
  title.id = 'questionTitle';
  title.className = 'question-title';
  title.textContent = question.title;

  const help = document.createElement('p');
  help.id = `ayuda-${humanIndex}`;
  help.className = 'question-help';
  help.textContent = question.help;

  const ishiharaArea = document.createElement('div');
  ishiharaArea.className = 'ishihara-area';

  const canvas = document.createElement('canvas');
  canvas.className = 'ishihara-canvas';
  canvas.width = CANVAS_SIZE;
  canvas.height = CANVAS_SIZE;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute(
    'aria-label',
    'Lámina de puntos de colores con un posible número oculto.'
  );
  drawIshiharaPlate(canvas, question);

  const answerRow = document.createElement('div');
  answerRow.className = 'answer-row';

  const label = document.createElement('label');
  label.htmlFor = 'numberAnswer';
  label.textContent = 'Número observado';

  const input = document.createElement('input');
  input.id = 'numberAnswer';
  input.name = 'answer';
  input.type = 'text';
  input.inputMode = 'numeric';
  input.autocomplete = 'off';
  input.setAttribute('aria-describedby', `ayuda-${humanIndex}`);
  input.setAttribute('aria-label', 'Escriba el número que observa en la lámina');

  answerRow.append(label, input);
  ishiharaArea.append(canvas, answerRow);
  wrapper.append(kicker, title, help, ishiharaArea);

  return wrapper;
}

function handleSubmit(event) {
  event.preventDefault();

  const question = questions[currentIndex];
  const result = question.type === 'color' ? evaluateColorAnswer(question) : evaluateIshiharaAnswer(question);

  if (!result) {
    return;
  }

  answers.push(result);
  currentIndex += 1;

  if (currentIndex >= questions.length) {
    showResults();
    return;
  }

  renderQuestion();
}

function evaluateColorAnswer(question) {
  const selected = questionArea.querySelector('input[name="answer"]:checked');

  if (!selected) {
    message.textContent = 'Seleccione una opción antes de continuar.';
    const firstRadio = questionArea.querySelector('input[type="radio"]');
    if (firstRadio) {
      firstRadio.focus();
    }
    return null;
  }

  return {
    type: question.type,
    expected: question.correctOption,
    received: selected.value,
    correct: selected.value === question.correctOption
  };
}

function evaluateIshiharaAnswer(question) {
  const input = questionArea.querySelector('#numberAnswer');
  const received = normalizeNumericAnswer(input.value);

  return {
    type: question.type,
    expected: question.answer,
    received: received || 'sin respuesta',
    correct: received === question.answer
  };
}

function normalizeNumericAnswer(value) {
  const digits = value.match(/\d/g);
  return digits ? digits.join('') : '';
}

function showResults() {
  const correct = answers.filter((answer) => answer.correct).length;
  const incorrect = answers.length - correct;
  const colorCorrect = answers.filter((answer) => answer.type === 'color' && answer.correct).length;
  const ishiharaCorrect = answers.filter((answer) => answer.type === 'ishihara' && answer.correct).length;
  const percentage = Math.round((correct / questions.length) * 100);
  const interpretation = getInterpretation(percentage);

  test.hidden = true;
  results.hidden = false;

  resultBadge.className = `result-badge ${interpretation.level}`;
  resultBadge.textContent = interpretation.text;

  resultDetails.innerHTML = `
    <dl aria-label="Resumen de puntuación">
      <dt>Puntuación total</dt>
      <dd>${correct} de ${questions.length}</dd>
      <dt>Porcentaje</dt>
      <dd>${percentage}%</dd>
      <dt>Respuestas correctas</dt>
      <dd>${correct}</dd>
      <dt>Respuestas incorrectas</dt>
      <dd>${incorrect}</dd>
      <dt>Discriminación de color</dt>
      <dd>${colorCorrect} de 5</dd>
      <dt>Láminas de puntos</dt>
      <dd>${ishiharaCorrect} de 5</dd>
    </dl>
  `;

  resultBadge.focus();
}

function getInterpretation(percentage) {
  if (percentage >= 80) {
    return {
      level: 'clear',
      text: 'Sin indicios claros de alteración'
    };
  }

  if (percentage >= 50) {
    return {
      level: 'mild',
      text: 'Posible alteración leve'
    };
  }

  return {
    level: 'high',
    text: 'Posible daltonismo moderado o alto'
  };
}

function drawIshiharaPlate(canvas, question) {
  const context = canvas.getContext('2d');
  const mask = createNumberMask(question.answer);
  const random = createSeededRandom(question.seed);
  const center = CANVAS_SIZE / 2;
  const radius = CANVAS_SIZE * 0.46;

  context.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  context.save();
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.clip();
  context.fillStyle = '#f7f2df';
  context.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  // Los puntos se superponen para que la lámina tenga apariencia orgánica sin usar imágenes.
  for (let i = 0; i < 1050; i += 1) {
    const point = randomPointInCircle(random, center, radius);
    const dotRadius = 4 + random() * 8;
    const belongsToNumber = isPointInMask(mask, point.x, point.y);
    const palette = belongsToNumber ? question.palette.figure : question.palette.background;
    const color = palette[Math.floor(random() * palette.length)];

    context.beginPath();
    context.arc(point.x, point.y, dotRadius, 0, Math.PI * 2);
    context.fillStyle = color;
    context.fill();
  }

  context.restore();
}

function createNumberMask(number) {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_SIZE;
  canvas.height = CANVAS_SIZE;

  const context = canvas.getContext('2d');
  const fontSize = number.length > 1 ? 150 : 210;

  context.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  context.fillStyle = '#000000';
  context.font = `800 ${fontSize}px Arial, Helvetica, sans-serif`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(number, CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 8);

  return context.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
}

function isPointInMask(maskData, x, y) {
  const clampedX = Math.max(0, Math.min(CANVAS_SIZE - 1, Math.floor(x)));
  const clampedY = Math.max(0, Math.min(CANVAS_SIZE - 1, Math.floor(y)));
  const alphaIndex = (clampedY * CANVAS_SIZE + clampedX) * 4 + 3;
  return maskData[alphaIndex] > 20;
}

function randomPointInCircle(random, center, radius) {
  const angle = random() * Math.PI * 2;
  const distance = Math.sqrt(random()) * radius;

  return {
    x: center + Math.cos(angle) * distance,
    y: center + Math.sin(angle) * distance
  };
}

function createSeededRandom(seed) {
  let value = seed;

  return function random() {
    value += 0x6d2b79f5;
    let mixed = value;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}
