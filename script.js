// ============================
// 🎀 NAVIGATION
// ============================

// From Home to About

const startBtn = document.getElementById("start-btn");

if (startBtn) {
  startBtn.addEventListener("click", () => {
    window.location.href = "about.html";
  });
}

// From About to Quiz

const readyBtn = document.getElementById("ready-btn");

if (readyBtn) {
  readyBtn.addEventListener("click", () => {
    window.location.href = "quiz.html";
  });
}

// ============================
// 💖 QUIZ QUESTIONS
// ============================

const questions = [
  {
    question: "What is my favorite food? 🍕",

    answers: ["Pizza", "Pasta", "Burger", "Sushi"],

    correct: "Pizza",
  },

  {
    question: "What is my favorite color? 🎀",

    answers: ["Pink", "Green", "Yellow", "blue"],

    correct: "blue",
  },

  {
    question: "Who is my favorite singer? 🎵",

    answers: ["Lana Del Rey", "Justin Bieber", "Billie Eilish", "Ellisa"],

    correct: "Lana Del Rey",
  },

  {
    question: "What is my dream place to visit? 🌍",

    answers: ["Paris", "Japan", "Italy", "Turkey"],

    correct: "Paris",
  },

  {
    question: "What do I like to do? 🌸",

    answers: ["Drawing", "Reading", "Cooking", "Sport"],

    correct: "Drawing",
  },

  {
    question: "Which animal do I like the most? 🦋",

    answers: ["Cat", "Dog", "Rabbit", "Butterfly"],

    correct: "Cat",
  },

  {
    question: "How would my friends describe me? 💗",

    answers: ["Funny", "Kind", "Quiet", "Crazy"],

    correct: "Kind",
  },
];

// ============================
// QUIZ SYSTEM
// ============================

let currentQuestion = 0;

let score = 0;

const questionText = document.getElementById("question");

const answerButtons = document.querySelectorAll(".answer-btn");

const progress = document.getElementById("progress");

const nextQuestionBtn = document.getElementById("next-btn");

let selectedAnswer = "";

// Show question

function showQuestion() {
  if (!questionText) return;

  let q = questions[currentQuestion];

  questionText.innerHTML = q.question;

  progress.innerHTML = `Question ${currentQuestion + 1} / 7`;

  answerButtons.forEach((button, index) => {
    button.innerHTML = q.answers[index];

    button.classList.remove("selected");

    button.onclick = () => {
      selectedAnswer = button.innerHTML;

      answerButtons.forEach((btn) => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
    };
  });
}

showQuestion();

// Next button

if (nextQuestionBtn) {
  nextQuestionBtn.addEventListener("click", () => {
    if (selectedAnswer === "") {
      alert("Choose an answer first 💗");
      return;
    }

    if (selectedAnswer === questions[currentQuestion].correct) {
      score++;
    }

    selectedAnswer = "";

    currentQuestion++;

    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      localStorage.setItem("minouScore", score);

      window.location.href = "result.html";
    }
  });
}

// ============================
// RESULT PAGE
// ============================

const finalScore = document.getElementById("score");

const message = document.getElementById("message");

if (finalScore) {
  let result = localStorage.getItem("minouScore");

  finalScore.innerHTML = `Your Score: ${result} / 7`;

  if (result == 7) {
    message.innerHTML = "OMG!! You're my real bestie 👑💖 Mwaaah 💕😘";
  } else if (result >= 5) {
    message.innerHTML =
      "You're officially one of my best friends 🙂💕 Mwaaah 💕😘";
  } else {
    message.innerHTML = "You need to know me better 🤭💗";
  }
}

// Restart

const restartBtn = document.getElementById("restart-btn");

if (restartBtn) {
  restartBtn.onclick = () => {
    localStorage.removeItem("minouScore");

    window.location.href = "quiz.html";
  };
}
