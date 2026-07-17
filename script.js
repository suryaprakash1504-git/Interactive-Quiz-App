// script.js
const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperTool Multi Language",
      "Home Tool Markup Language"
    ],
    correct: 0
  },
  {
    question: "Which CSS property changes the text color?",
    answers: ["font-style", "text-color", "color", "background-color"],
    correct: 2
  },
  {
    question: "Which language makes a webpage interactive?",
    answers: ["HTML", "CSS", "Java", "JavaScript"],
    correct: 3
  },
  {
    question: "Which symbol is used for an ID selector in CSS?",
    answers: [".", "#", "*", "@"],
    correct: 1
  },
  {
    question: "Which method selects an element by its ID in JavaScript?",
    answers: [
      "document.querySelectorAll()",
      "document.getElementById()",
      "document.getElementsByClassName()",
      "document.createElement()"
    ],
    correct: 1
  }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const questionCount = document.getElementById("question-count");
const scoreElement = document.getElementById("score");
const progress = document.getElementById("progress");
const finalScore = document.getElementById("final-score");

let currentQuestion = 0;
let score = 0;
let selectedAnswer = false;

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}

function showQuestion() {
  selectedAnswer = false;
  nextBtn.disabled = true;
  answersElement.innerHTML = "";

  const current = questions[currentQuestion];
  questionElement.textContent = current.question;
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scoreElement.textContent = `Score: ${score}`;
  progress.style.width = `${(currentQuestion / questions.length) * 100}%`;

  current.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.classList.add("answer-btn");
    button.addEventListener("click", () => selectAnswer(button, index));
    answersElement.appendChild(button);
  });
}

function selectAnswer(button, answerIndex) {
  if (selectedAnswer) return;

  selectedAnswer = true;
  const correctAnswer = questions[currentQuestion].correct;
  const answerButtons = document.querySelectorAll(".answer-btn");

  answerButtons.forEach((btn, index) => {
    btn.disabled = true;

    if (index === correctAnswer) {
      btn.classList.add("correct");
    }
  });

  if (answerIndex === correctAnswer) {
    score++;
  } else {
    button.classList.add("wrong");
  }

  scoreElement.textContent = `Score: ${score}`;
  nextBtn.disabled = false;
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  progress.style.width = "100%";
  finalScore.textContent = `You scored ${score} out of ${questions.length}!`;
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);