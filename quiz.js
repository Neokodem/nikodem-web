const questionsByLevel = {
  "ŁATWY": [
    {
      question: "Który samolot ma dwa pokłady pasażerskie?",
      answers: ["Airbus A380", "Cessna 172", "Boeing 737"],
      correct: 0,
      explanation: "Airbus A380 ma dwa pokłady pasażerskie!"
    },
    {
      question: "Gdzie pasażerowie czekają na swój lot?",
      answers: ["W hangarze", "W terminalu", "W wieży"],
      correct: 1,
      explanation: "Pasażerowie czekają na lot w terminalu!"
    },
    {
      question: "Do czego służy pas startowy?",
      answers: ["Do parkowania autobusów", "Do napraw samolotów", "Do startów i lądowań"],
      correct: 2,
      explanation: "Samoloty startują i lądują na pasie startowym!"
    },
    {
      question: "Który samolot jest popularnym samolotem szkolnym?",
      answers: ["Cessna 172", "Airbus A380", "Boeing 747"],
      correct: 0,
      explanation: "Cessna 172 jest często używana do nauki latania!"
    }
  ],
  "ŚREDNI": [
    {
      question: "Do czego służą klapy na skrzydłach?",
      answers: ["Do zwiększania siły nośnej i oporu", "Do sterowania radiem", "Do otwierania drzwi"],
      correct: 0,
      explanation: "Klapy pomagają zwiększyć siłę nośną, ale również opór!"
    },
    {
      question: "Czym zajmuje się system ILS na lotnisku?",
      answers: ["Liczy pasażerów", "Pomaga w podejściu do lądowania", "Mierzy temperaturę silnika"],
      correct: 1,
      explanation: "ILS pomaga pilotom podczas podejścia do lądowania!"
    },
    {
      question: "Co wskazuje wysokościomierz?",
      answers: ["Prędkość", "Temperaturę", "Wysokość"],
      correct: 2,
      explanation: "Wysokościomierz wskazuje wysokość samolotu!"
    },
    {
      question: "Co wytwarza ciąg w silniku odrzutowym?",
      answers: ["Przyspieszane powietrze i gazy wylotowe", "Obracające się koła", "Powietrze z kabiny"],
      correct: 0,
      explanation: "Silnik odrzutowy wytwarza ciąg, przyspieszając powietrze i gazy wylotowe!"
    }
  ],
  "TRUDNY": [
    {
      question: "Do czego służą spojlery na skrzydłach?",
      answers: ["Zwiększają siłę nośną", "Zmniejszają siłę nośną i zwiększają opór", "Zwiększają ilość paliwa"],
      correct: 1,
      explanation: "Spojlery zmniejszają siłę nośną i zwiększają opór!"
    },
    {
      question: "Co daje zastosowanie wingletów na końcach skrzydeł?",
      answers: ["Zmniejsza opór indukowany", "Zwiększa długość kadłuba", "Chłodzi silniki"],
      correct: 0,
      explanation: "Winglety pomagają ograniczać opór indukowany!"
    },
    {
      question: "Do czego służy rurka Pitota?",
      answers: ["Do pomiaru temperatury", "Do pomiaru ciśnienia wykorzystywanego przy wskazywaniu prędkości", "Do pomiaru ilości paliwa"],
      correct: 1,
      explanation: "Rurka Pitota dostarcza informacji o ciśnieniu wykorzystywanym przy pomiarze prędkości!"
    },
    {
      question: "Po co samoloty pasażerskie mają kabinę ciśnieniową?",
      answers: ["Żeby zwiększyć prędkość", "Żeby zmniejszyć hałas silników", "Żeby utrzymywać odpowiednie ciśnienie w kabinie na dużej wysokości"],
      correct: 2,
      explanation: "Kabina ciśnieniowa pomaga utrzymać odpowiednie ciśnienie podczas lotu na dużej wysokości!"
    }
  ]
};

function startQuiz() {
  const difficultyButtons = document.getElementById("difficultyButtons");
  const questionElement = document.getElementById("question");
  const answersElement = document.getElementById("answers");
  const feedbackElement = document.getElementById("feedback");
  const nextButton = document.getElementById("nextBtn");
  const scoreElement = document.getElementById("score");

  if (!difficultyButtons || !questionElement || !answersElement || !feedbackElement || !nextButton || !scoreElement) {
    return;
  }

  let currentLevel = "ŁATWY";
  let questionIndex = 0;
  let score = 0;
  let answered = false;
  let completed = false;
  const levelButtons = {};

  function updateDifficultyButtons() {
    Object.entries(levelButtons).forEach(([level, button]) => {
      button.setAttribute("aria-pressed", String(level === currentLevel));
      button.classList.toggle("selected-level", level === currentLevel);
    });
  }

  function showQuestion() {
    answered = false;
    const questions = questionsByLevel[currentLevel];

    if (questionIndex >= questions.length) {
      completed = true;
      questionElement.textContent = "Ukończyłeś poziom " + currentLevel + "!";
      answersElement.replaceChildren();
      feedbackElement.textContent = "Brawo za ukończenie quizu!";
      nextButton.textContent = "Zagraj ponownie";
      nextButton.disabled = false;
      scoreElement.textContent = "Twój wynik: " + score + " z " + questions.length + " punktów.";
      return;
    }

    const question = questions[questionIndex];
    questionElement.textContent = question.question;
    answersElement.replaceChildren();
    feedbackElement.textContent = "Wybierz jedną odpowiedź!";
    nextButton.textContent = "Następne pytanie";
    nextButton.disabled = true;
    scoreElement.textContent = "Poziom: " + currentLevel + " | Pytanie " + (questionIndex + 1) + " z " + questions.length + " | Punkty: " + score;

    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = answer;
      button.addEventListener("click", () => checkAnswer(index));
      answersElement.appendChild(button);
    });
  }

  function checkAnswer(selectedIndex) {
    if (answered) return;
    answered = true;

    const question = questionsByLevel[currentLevel][questionIndex];
    Array.from(answersElement.querySelectorAll("button")).forEach(button => {
      button.disabled = true;
    });

    if (selectedIndex === question.correct) {
      score += 1;
      feedbackElement.textContent = "Świetnie! " + question.explanation;
    } else {
      feedbackElement.textContent = "Spróbuj następnym razem! " + question.explanation;
    }

    scoreElement.textContent = "Poziom: " + currentLevel + " | Punkty: " + score;
    nextButton.disabled = false;
  }

  Object.keys(questionsByLevel).forEach(level => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = level;
    button.addEventListener("click", () => {
      currentLevel = level;
      questionIndex = 0;
      score = 0;
      completed = false;
      updateDifficultyButtons();
      showQuestion();
    });
    levelButtons[level] = button;
    difficultyButtons.appendChild(button);
  });

  nextButton.addEventListener("click", () => {
    if (completed) {
      questionIndex = 0;
      score = 0;
      completed = false;
    } else {
      questionIndex += 1;
    }
    showQuestion();
  });

  updateDifficultyButtons();
  showQuestion();
}

document.addEventListener("DOMContentLoaded", startQuiz);
