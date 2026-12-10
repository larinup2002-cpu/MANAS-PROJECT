
const questions = [
  {
    id: 1,
    q: "«Манас» эпосу кайсы элдин улуттук мурасы?",
    a: ["Кыргыз элинин", "Казак элинин", "Өзбек элинин", "Тажик элинин"],
    correct: 0
  },
  {
    id: 2,
    q: "Манастын атасы ким?",
    a: ["Жакып", "Бакай", "Кошой", "Алмамбет"],
    correct: 0
  },
  {
    id: 3,
    q: "Манастын апасы ким?",
    a: ["Каныкей", "Чыйырды", "Айчүрөк", "Сайкал"],
    correct: 1
  },
  {
    id: 4,
    q: "Манастын жары ким?",
    a: ["Чыйырды", "Каныкей", "Айчүрөк", "Сайкал"],
    correct: 1
  },
  {
    id: 5,
    q: "Манастын уулу ким?",
    a: ["Семетей", "Сейтек", "Бакай", "Алмамбет"],
    correct: 0
  },
  {
    id: 6,
    q: "Манастын небереси ким?",
    a: ["Бакай", "Семетей", "Сейтек", "Кошой"],
    correct: 2
  },
  {
    id: 7,
    q: "Манастын акылман кеңешчиси ким?",
    a: ["Бакай", "Жакып", "Сыргак", "Чубак"],
    correct: 0
  },
  {
    id: 8,
    q: "Манастын ишенимдүү чоролорунун бири ким?",
    a: ["Алмамбет", "Жакып", "Семетей", "Сейтек"],
    correct: 0
  },
  {
    id: 9,
    q: "«Манас» эпосу кандай чыгарма?",
    a: ["Элдик баатырдык эпос", "Роман", "Жомок гана", "Ырлар жыйнагы"],
    correct: 0
  },
  {
    id: 10,
    q: "«Манас» эпосунун башкы каарманы ким?",
    a: ["Семетей", "Манас", "Бакай", "Сейтек"],
    correct: 1
  }
];

let playerName = "";
let currentQuestion = null;
let answering = false;

function getProgress() {
  return JSON.parse(
    localStorage.getItem("manasProgress") || "[]"
  );
}

function saveProgress(progress) {
  localStorage.setItem(
    "manasProgress",
    JSON.stringify(progress)
  );
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.add("hidden");
  });

  document.getElementById(id).classList.remove("hidden");
}

function startApp() {
  const name = document.getElementById("playerInput").value.trim();

  if (!name) {
    alert("Атыңды жаз!");
    return;
  }

  playerName = name;

  localStorage.setItem("manasPlayerName", playerName);

  updateHome();
  showScreen("home");
}

function updateHome() {
  const progress = getProgress();

  document.getElementById("playerName").textContent = playerName;
  document.getElementById("homeProgress").textContent =
    progress.length + "/" + questions.length;

  document.getElementById("homeLevel").textContent =
    Math.min(10, Math.floor(progress.length / 10) + 1);
}

function changeName() {
  playerName = "";
  localStorage.removeItem("manasPlayerName");
  document.getElementById("playerInput").value = "";
  showScreen("welcome");
}

function openGame() {
  const progress = getProgress();

  const nextQuestion = questions.find(
    question => !progress.includes(question.id)
  );

  if (!nextQuestion) {
    document.getElementById("resultTitle").textContent =
      "Тест аяктады!";
    document.getElementById("resultText").textContent =
      "Бардык тесттик суроолорго туура жооп бердиң!";
    showScreen("result");
    return;
  }

  currentQuestion = nextQuestion;
  answering = false;

  const number = progress.length + 1;
  const level = Math.floor(progress.length / 10) + 1;

  document.getElementById("levelLabel").textContent =
    level + "-ДЕҢГЭЭЛ";

  document.getElementById("questionCount").textContent =
    number + "/" + questions.length;

  document.getElementById("progressBar").style.width =
    (progress.length / questions.length * 100) + "%";

  document.getElementById("questionText").textContent =
    currentQuestion.q;

  document.getElementById("gameMessage").textContent = "";

  const answers = document.getElementById("answers");
  answers.innerHTML = "";

  currentQuestion.a.forEach((answer, index) => {
    const button = document.createElement("button");

    button.className = "answer-btn";
    button.textContent = answer;

    button.onclick = () => answerQuestion(index, button);

    answers.appendChild(button);
  });

  showScreen("game");
}

function answerQuestion(index, selectedButton) {
  if (answering) return;

  answering = true;

  document.querySelectorAll(".answer-btn").forEach(button => {
    button.disabled = true;
  });

  const progress = getProgress();

  if (index === currentQuestion.correct) {
    progress.push(currentQuestion.id);
    saveProgress(progress);

    document.getElementById("gameMessage").textContent =
      "✦ Туура жооп! Азаматсың!";

    selectedButton.style.borderColor = "#e8c875";

    updateHome();

    setTimeout(openGame, 1000);

  } else {
    document.getElementById("gameMessage").textContent =
      "Туура эмес жооп. Аракет аяктады.";

    document.getElementById("resultTitle").textContent =
      "Аракет аяктады";

    document.getElementById("resultText").textContent =
      "Туура жооптор: " + progress.length +
      ". Кийинки аракетте уланта аласың.";

    setTimeout(() => showScreen("result"), 1200);
  }
}

// Приложение открывается
(function init() {
  const savedName = localStorage.getItem("manasPlayerName");

  if (savedName) {
    playerName = savedName;
    updateHome();
    showScreen("home");
  } else {
    showScreen("welcome");
  }
})();
