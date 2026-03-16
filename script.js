// SECTION: Question Bank
// A diverse set of global random facts. In a real app this could be fetched from an API.
const QUESTION_BANK = [
  {
    question: "Which country is home to the world's highest uninterrupted waterfall, Angel Falls?",
    region: "South America · Nature",
    difficulty: "Medium",
    choices: [
      "Peru",
      "Venezuela",
      "Brazil",
      "Colombia",
      "Ecuador",
      "Bolivia",
    ],
    correctIndex: 1,
    explanation:
      "Angel Falls, known as Salto Ángel, plunges 979 meters from a tabletop mountain in Canaima National Park, Venezuela.",
  },
  {
    question: "In which country would you find the ancient city of Petra, carved into rose-red cliffs?",
    region: "Middle East · History",
    difficulty: "Easy",
    choices: [
      "Jordan",
      "Lebanon",
      "Israel",
      "Syria",
      "Egypt",
      "Saudi Arabia",
    ],
    correctIndex: 0,
    explanation:
      "Petra, often called the 'Rose City', is in southern Jordan and was the capital of the Nabataean Kingdom.",
  },
  {
    question: "Which city is famously built on more than 100 small islands connected by canals and bridges?",
    region: "Europe · Cities",
    difficulty: "Easy",
    choices: [
      "Amsterdam, Netherlands",
      "Venice, Italy",
      "Stockholm, Sweden",
      "Copenhagen, Denmark",
      "Hamburg, Germany",
      "Bruges, Belgium",
    ],
    correctIndex: 1,
    explanation:
      "Venice is built on over 100 small islands in a lagoon of the Adriatic Sea, with canals instead of roads.",
  },
  {
    question: "Which African country is the only one named after a U.S. president?",
    region: "Africa · History",
    difficulty: "Medium",
    choices: [
      "Liberia",
      "Madagascar",
      "Botswana",
      "Namibia",
      "Mozambique",
      "Tanzania",
    ],
    correctIndex: 0,
    explanation:
      "Liberia's name comes from 'liberty', but its capital Monrovia is named after U.S. President James Monroe.",
  },
  {
    question: "Where would you find the world's largest coral reef system, visible even from space?",
    region: "Oceania · Nature",
    difficulty: "Easy",
    choices: [
      "Philippines",
      "Indonesia",
      "Australia",
      "Fiji",
      "Maldives",
      "Mexico",
    ],
    correctIndex: 2,
    explanation:
      "Australia's Great Barrier Reef stretches over 2,300 km along the Queensland coast and is the largest coral reef system on Earth.",
  },
  {
    question: "Which Asian country has a national flag that is not rectangular?",
    region: "Asia · Symbols",
    difficulty: "Medium",
    choices: [
      "Japan",
      "Bhutan",
      "Nepal",
      "Sri Lanka",
      "Myanmar",
      "Mongolia",
    ],
    correctIndex: 2,
    explanation:
      "Nepal's flag is made of two stacked triangles, making it the world's only non-rectangular national flag.",
  },
  {
    question: "Which country is home to the world's northernmost permanent settlement, Alert?",
    region: "Arctic · Extremes",
    difficulty: "Hard",
    choices: [
      "Russia",
      "Norway",
      "Iceland",
      "Canada",
      "Greenland (Denmark)",
      "United States (Alaska)",
    ],
    correctIndex: 3,
    explanation:
      "Alert is a military and scientific outpost in Nunavut, Canada, just 817 km from the North Pole.",
  },
  {
    question: "Which country drinks the most coffee per person in the world?",
    region: "World · Culture",
    difficulty: "Medium",
    choices: [
      "Italy",
      "Brazil",
      "United States",
      "Finland",
      "Ethiopia",
      "Canada",
    ],
    correctIndex: 3,
    explanation:
      "The Nordic countries top coffee consumption charts, and Finland usually ranks number one per capita.",
  },
  {
    question: "Which country has 11 official languages at the national level?",
    region: "Africa · Culture",
    difficulty: "Hard",
    choices: [
      "Nigeria",
      "South Africa",
      "India",
      "Kenya",
      "Switzerland",
      "Papua New Guinea",
    ],
    correctIndex: 1,
    explanation:
      "South Africa recognizes 11 official languages, reflecting its rich diversity of cultures and peoples.",
  },
  {
    question: "Which country popularized the martial art capoeira, a blend of fighting and dance?",
    region: "South America · Culture",
    difficulty: "Easy",
    choices: [
      "Mexico",
      "Cuba",
      "Brazil",
      "Portugal",
      "Angola",
      "Spain",
    ],
    correctIndex: 2,
    explanation:
      "Capoeira developed among enslaved Africans in Brazil, disguising self-defense techniques as dance.",
  },
  {
    question: "In which country is the world's tallest mountain above sea level, Mount Everest, located?",
    region: "Asia · Nature",
    difficulty: "Easy",
    choices: [
      "China",
      "India",
      "Nepal",
      "Bhutan",
      "Pakistan",
      "Tibet (Autonomous Region)",
    ],
    correctIndex: 2,
    explanation:
      "Mount Everest sits on the border of Nepal and the Tibet Autonomous Region of China, but its summit is often approached from the Nepalese side.",
  },
  {
    question: "Which European country is famous for its fjords, deep narrow inlets carved by glaciers?",
    region: "Europe · Nature",
    difficulty: "Easy",
    choices: [
      "Sweden",
      "Norway",
      "Scotland (UK)",
      "Iceland",
      "Finland",
      "Denmark",
    ],
    correctIndex: 1,
    explanation:
      "Norway's dramatic coastline is lined with fjords like Geirangerfjord and Nærøyfjord, carved by ancient glaciers.",
  },
  {
    question: "Which Asian city-state bans chewing gum sales to keep streets clean?",
    region: "Asia · Culture",
    difficulty: "Medium",
    choices: [
      "Hong Kong",
      "Singapore",
      "Macau",
      "Dubai",
      "Doha",
      "Kuala Lumpur",
    ],
    correctIndex: 1,
    explanation:
      "Singapore has strict rules about chewing gum imports and sales since the 1990s to reduce litter and protect public transport systems.",
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    region: "Asia · Nicknames",
    difficulty: "Easy",
    choices: [
      "China",
      "South Korea",
      "Thailand",
      "Japan",
      "Vietnam",
      "Philippines",
    ],
    correctIndex: 3,
    explanation:
      "Japan lies to the east of the Asian mainland, and its name in Japanese (Nihon/Nippon) means 'origin of the sun'.",
  },
  {
    question: "Which landlocked South American country has a navy despite having no coastline?",
    region: "South America · Oddities",
    difficulty: "Medium",
    choices: [
      "Paraguay",
      "Bolivia",
      "Peru",
      "Uruguay",
      "Ecuador",
      "Colombia",
    ],
    correctIndex: 1,
    explanation:
      "Bolivia lost its coastline to Chile in the 19th century but still maintains a small navy that trains on lakes and rivers.",
  },
];

// SECTION: State
const state = {
  score: 0,
  questionsAnswered: 0,
  correctCount: 0,
  currentQuestion: null,
  hasAnswered: false,
};

// SECTION: DOM Elements
const questionTextEl = document.getElementById("question-text");
const regionPillEl = document.getElementById("region-pill");
const difficultyPillEl = document.getElementById("difficulty-pill");
const questionIndexEl = document.getElementById("question-index");
const choicesContainer = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const feedbackLabelEl = document.getElementById("feedback-label");
const feedbackTextEl = document.getElementById("feedback-text");

const scoreEl = document.getElementById("score");
const questionsAnsweredEl = document.getElementById("questions-answered");
const correctCountEl = document.getElementById("correct-count");
const accuracyEl = document.getElementById("accuracy");

const nextQuestionBtn = document.getElementById("next-question");
const newSessionBtn = document.getElementById("new-session");
const endGameBtn = document.getElementById("end-game");
const progressNoteEl = document.getElementById("progress-note");

const summaryModalEl = document.getElementById("summary-modal");
const summaryScoreEl = document.getElementById("summary-score");
const summaryQuestionsEl = document.getElementById("summary-questions");
const summaryCorrectEl = document.getElementById("summary-correct");
const summaryAccuracyEl = document.getElementById("summary-accuracy");
const summaryMessageEl = document.getElementById("summary-message");

const closeSummaryBtn = document.getElementById("close-summary");
const summaryContinueBtn = document.getElementById("summary-continue");
const summaryRestartBtn = document.getElementById("summary-restart");

// SECTION: Utilities
function getRandomQuestion() {
  const index = Math.floor(Math.random() * QUESTION_BANK.length);
  return QUESTION_BANK[index];
}

function updateStatsDisplay() {
  scoreEl.textContent = state.score;
  questionsAnsweredEl.textContent = state.questionsAnswered;
  correctCountEl.textContent = state.correctCount;

  const accuracy = state.questionsAnswered
    ? Math.round((state.correctCount / state.questionsAnswered) * 100)
    : 0;
  accuracyEl.textContent = `${accuracy}% accuracy`;
}

function resetFeedback() {
  feedbackEl.classList.remove("feedback--correct", "feedback--wrong");
  feedbackLabelEl.textContent = "Pick an answer to reveal the story behind it.";
  feedbackTextEl.textContent = "";
}

function setButtonsDisabled(disabled) {
  const buttons = choicesContainer.querySelectorAll(".choice-btn");
  buttons.forEach((btn) => {
    if (disabled) {
      btn.classList.add("disabled");
      btn.setAttribute("aria-disabled", "true");
    } else {
      btn.classList.remove("disabled");
      btn.removeAttribute("aria-disabled");
    }
  });
}

// SECTION: Rendering
function renderQuestion() {
  const q = getRandomQuestion();
  state.currentQuestion = q;
  state.hasAnswered = false;

  questionTextEl.textContent = q.question;
  regionPillEl.textContent = q.region || "Global · Random";
  difficultyPillEl.textContent = `Difficulty: ${q.difficulty || "Mixed"}`;
  questionIndexEl.textContent = `Question #${state.questionsAnswered + 1}`;

  // Clear choices
  choicesContainer.innerHTML = "";

  const labels = ["A", "B", "C", "D", "E", "F"];

  q.choices.forEach((choiceText, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.dataset.index = index.toString();

    const prefix = document.createElement("span");
    prefix.className = "choice-prefix";
    prefix.textContent = labels[index];

    const textWrap = document.createElement("span");
    textWrap.className = "choice-text";

    const mainLabel = document.createElement("span");
    mainLabel.className = "choice-label";
    mainLabel.textContent = choiceText;

    textWrap.appendChild(mainLabel);

    btn.appendChild(prefix);
    btn.appendChild(textWrap);

    btn.addEventListener("click", () => handleAnswer(index));
    choicesContainer.appendChild(btn);
  });

  resetFeedback();
  setButtonsDisabled(false);
  nextQuestionBtn.disabled = true;
  progressNoteEl.textContent = "Question will advance after you answer.";
}

// SECTION: Answer Handling
function handleAnswer(selectedIndex) {
  if (!state.currentQuestion || state.hasAnswered) return;

  state.hasAnswered = true;
  const q = state.currentQuestion;
  const correctIndex = q.correctIndex;

  const buttons = choicesContainer.querySelectorAll(".choice-btn");

  buttons.forEach((btn) => {
    const idx = Number(btn.dataset.index);
    if (idx === correctIndex) {
      btn.classList.add("correct");
    }
    if (idx === selectedIndex && selectedIndex !== correctIndex) {
      btn.classList.add("wrong");
    }
  });

  setButtonsDisabled(true);
  nextQuestionBtn.disabled = false;

  state.questionsAnswered += 1;

  if (selectedIndex === correctIndex) {
    state.score += 5;
    state.correctCount += 1;
    feedbackEl.classList.add("feedback--correct");
    feedbackEl.classList.remove("feedback--wrong");
    feedbackLabelEl.textContent = "+5 points · Correct!";
  } else {
    feedbackEl.classList.add("feedback--wrong");
    feedbackEl.classList.remove("feedback--correct");
    feedbackLabelEl.textContent = "Not quite · Here's the right answer:";
  }

  feedbackTextEl.textContent = q.explanation;
  progressNoteEl.textContent = "Review the explanation, then jump to the next question.";

  updateStatsDisplay();
}

// SECTION: Summary Modal
function openSummaryModal() {
  const accuracy = state.questionsAnswered
    ? Math.round((state.correctCount / state.questionsAnswered) * 100)
    : 0;

  summaryScoreEl.textContent = state.score;
  summaryQuestionsEl.textContent = state.questionsAnswered;
  summaryCorrectEl.textContent = state.correctCount;
  summaryAccuracyEl.textContent = `${accuracy}%`;

  if (state.questionsAnswered === 0) {
    summaryMessageEl.textContent =
      "You ended the run before answering any questions. Take a deep breath and try a quick world tour!";
  } else if (accuracy >= 80) {
    summaryMessageEl.textContent =
      "Globe-trotting genius! Your accuracy shows you really know your way around world facts.";
  } else if (accuracy >= 50) {
    summaryMessageEl.textContent =
      "Solid world explorer! Keep playing and you'll uncover even more hidden facts about the planet.";
  } else {
    summaryMessageEl.textContent =
      "Everyone starts somewhere. Each question teaches you a new fact—keep going and watch that accuracy climb!";
  }

  summaryModalEl.classList.remove("hidden");
  summaryModalEl.setAttribute("aria-hidden", "false");
}

function closeSummaryModal() {
  summaryModalEl.classList.add("hidden");
  summaryModalEl.setAttribute("aria-hidden", "true");
}

// SECTION: Session Controls
function resetRun() {
  state.score = 0;
  state.questionsAnswered = 0;
  state.correctCount = 0;
  state.currentQuestion = null;
  state.hasAnswered = false;
  updateStatsDisplay();
  resetFeedback();
  renderQuestion();
}

// SECTION: Event Listeners
nextQuestionBtn.addEventListener("click", () => {
  renderQuestion();
});

newSessionBtn.addEventListener("click", () => {
  resetRun();
});

endGameBtn.addEventListener("click", () => {
  openSummaryModal();
});

closeSummaryBtn.addEventListener("click", () => {
  closeSummaryModal();
});

summaryContinueBtn.addEventListener("click", () => {
  closeSummaryModal();
});

summaryRestartBtn.addEventListener("click", () => {
  closeSummaryModal();
  resetRun();
});

// Close modal on backdrop click
summaryModalEl.addEventListener("click", (event) => {
  if (event.target === summaryModalEl) {
    closeSummaryModal();
  }
});

// Initial setup
updateStatsDisplay();
renderQuestion();
