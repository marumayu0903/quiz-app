const questions = [
  {
    question: "日本で最も高い山はどれですか？",
    choices: ["北岳", "槍ヶ岳", "富士山", "白山"],
    answer: 2,
    explanation: "富士山（3,776m）は日本最高峰です。2位は北岳（3,193m）です。"
  },
  {
    question: "水の化学式として正しいものはどれですか？",
    choices: ["CO₂", "H₂O", "NaCl", "O₂"],
    answer: 1,
    explanation: "水は水素原子2つと酸素原子1つからなる H₂O です。"
  },
  {
    question: "世界で最も面積が大きい国はどこですか？",
    choices: ["中国", "アメリカ", "カナダ", "ロシア"],
    answer: 3,
    explanation: "ロシアの面積は約1,710万km²で、世界最大の国家です。"
  },
  {
    question: "名画「モナ・リザ」を描いた芸術家は誰ですか？",
    choices: ["ミケランジェロ", "ラファエロ", "ボッティチェリ", "レオナルド・ダ・ヴィンチ"],
    answer: 3,
    explanation: "モナ・リザはルネサンス期のイタリア人芸術家レオナルド・ダ・ヴィンチの作品です。"
  },
  {
    question: "光の速さに最も近いのはどれですか？",
    choices: ["秒速約3,000km", "秒速約30,000km", "秒速約300,000km", "秒速約3,000,000km"],
    answer: 2,
    explanation: "光の速度は真空中で秒速約30万km（299,792,458m/s）です。"
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;
let results = [];

const startScreen  = document.getElementById("start-screen");
const quizScreen   = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionNumber = document.getElementById("question-number");
const progressFill   = document.getElementById("progress-fill");
const questionText   = document.getElementById("question-text");
const choicesEl      = document.getElementById("choices");
const feedbackEl     = document.getElementById("feedback");
const nextBtn        = document.getElementById("next-btn");
const scoreText      = document.getElementById("score-text");
const resultMessage  = document.getElementById("result-message");
const resultReview   = document.getElementById("result-review");

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("home-btn").addEventListener("click", goHome);
nextBtn.addEventListener("click", goNext);
document.getElementById("retry-btn").addEventListener("click", retryQuiz);
document.getElementById("go-home-btn").addEventListener("click", goHome);

function startQuiz() {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  answered = false;
  const q = questions[currentIndex];

  questionNumber.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${(currentIndex / questions.length) * 100}%`;

  questionText.textContent = q.question;
  feedbackEl.className = "feedback hidden";
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");

  choicesEl.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.type = "button";
    btn.textContent = choice;
    btn.addEventListener("click", () => selectAnswer(i, btn, li));
    li.appendChild(btn);
    choicesEl.appendChild(li);
  });
}

function selectAnswer(selectedIndex, selectedBtn) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const allBtns = choicesEl.querySelectorAll(".choice-btn");

  allBtns.forEach(btn => {
    btn.disabled = true;
    btn.setAttribute("aria-disabled", "true");
  });

  const isCorrect = selectedIndex === q.answer;
  if (isCorrect) {
    score++;
    selectedBtn.classList.add("correct");
    feedbackEl.className = "feedback correct";
    feedbackEl.textContent = "✓ 正解！ " + q.explanation;
  } else {
    selectedBtn.classList.add("incorrect");
    allBtns[q.answer].classList.add("correct");
    feedbackEl.className = "feedback incorrect";
    feedbackEl.textContent = "✗ 不正解。" + q.explanation;
  }

  results.push({
    question: q.question,
    selected: q.choices[selectedIndex],
    correct: q.choices[q.answer],
    isCorrect
  });

  nextBtn.classList.remove("hidden");
  nextBtn.textContent = currentIndex < questions.length - 1 ? "次の問題へ →" : "結果を見る";
}

function goNext() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  progressFill.style.width = "100%";

  scoreText.textContent = `${questions.length}問中 ${score}問 正解`;

  const ratio = score / questions.length;
  if (ratio === 1) {
    resultMessage.textContent = "完璧です！素晴らしい！";
  } else if (ratio >= 0.6) {
    resultMessage.textContent = "よくできました！";
  } else {
    resultMessage.textContent = "もう一度チャレンジしてみましょう！";
  }

  renderReview();
}

function renderReview() {
  resultReview.innerHTML = "";
  results.forEach((r, i) => {
    const li = document.createElement("li");
    li.className = `review-item ${r.isCorrect ? "correct" : "incorrect"}`;

    const icon = document.createElement("span");
    icon.className = "review-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = r.isCorrect ? "✓" : "✗";

    const body = document.createElement("div");
    body.className = "review-body";

    const qText = document.createElement("p");
    qText.className = "review-question";
    qText.textContent = `Q${i + 1}. ${r.question}`;

    const aText = document.createElement("p");
    aText.className = "review-answer";
    if (r.isCorrect) {
      aText.innerHTML = `正解：<strong>${r.correct}</strong>`;
    } else {
      aText.innerHTML = `あなたの回答：${r.selected}　／　正解：<strong>${r.correct}</strong>`;
    }

    body.appendChild(qText);
    body.appendChild(aText);
    li.appendChild(icon);
    li.appendChild(body);
    resultReview.appendChild(li);
  });
}

function retryQuiz() {
  resetState();
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

function goHome() {
  resetState();
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}

function resetState() {
  currentIndex = 0;
  score = 0;
  answered = false;
  results = [];
  progressFill.style.width = "0%";
}
