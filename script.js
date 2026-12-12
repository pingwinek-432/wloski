const questions = [
    { word: "Ciao", answers: ["Cześć", "Dziękuję", "Dobranoc", "Proszę"], correct: "Cześć" },
    { word: "Buongiorno", answers: ["Do widzenia", "Dzień dobry", "Dobranoc", "Przepraszam"], correct: "Dzień dobry" },
    { word: "Grazie", answers: ["Tak", "Nie", "Dziękuję", "Proszę"], correct: "Dziękuję" },
    { word: "Arrivederci", answers: ["Do widzenia", "Cześć", "Dobry wieczór", "Witaj"], correct: "Do widzenia" },
    { word: "Per favore", answers: ["Przepraszam", "Dziękuję", "Proszę", "Dzień dobry"], correct: "Proszę" }
];

const xpKey = "impara-italiano-xp";
let xp = Number(localStorage.getItem(xpKey)) || 0;
let questionIndex = 0;
let lessonXp = 0;
let answered = false;

const xpCounter = document.getElementById("xp-counter");
const levelCounter = document.getElementById("level-counter");
const quizPanel = document.getElementById("quiz");
const questionNumber = document.getElementById("question-number");
const quizScore = document.getElementById("quiz-score");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const answersBox = document.getElementById("answers");
const feedback = document.getElementById("quiz-feedback");
const nextButton = document.getElementById("next-question");

function updateStats() {
    xpCounter.textContent = `⭐ ${xp} XP`;
    levelCounter.textContent = `Poziom ${Math.floor(xp / 50) + 1}`;
}

function startLesson() {
    questionIndex = 0;
    lessonXp = 0;
    quizPanel.hidden = false;
    quizPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    showQuestion();
}

function showQuestion() {
    answered = false;
    const question = questions[questionIndex];
    questionNumber.textContent = `Pytanie ${questionIndex + 1} z ${questions.length}`;
    quizScore.textContent = `⭐ ${lessonXp} XP`;
    progressFill.style.width = `${(questionIndex / questions.length) * 100}%`;
    questionText.textContent = question.word;
    answersBox.replaceChildren();
    feedback.textContent = "";
    feedback.className = "quiz-feedback";
    nextButton.hidden = true;

    question.answers.forEach(answer => {
        const button = document.createElement("button");
        button.className = "answer-button";
        button.type = "button";
        button.textContent = answer;
        button.addEventListener("click", () => chooseAnswer(answer, button));
        answersBox.appendChild(button);
    });
}

function chooseAnswer(answer, chosenButton) {
    if (answered) return;
    answered = true;

    const question = questions[questionIndex];
    const buttons = [...answersBox.querySelectorAll("button")];
    buttons.forEach(button => {
        button.disabled = true;
        if (button.textContent === question.correct) button.classList.add("correct");
    });

    if (answer === question.correct) {
        lessonXp += 2;
        feedback.textContent = "Świetnie! Poprawna odpowiedź. +2 XP 🎉";
        feedback.classList.add("good");
    } else {
        chosenButton.classList.add("wrong");
        feedback.textContent = `Tym razem nie! Poprawna odpowiedź: ${question.correct}.`;
        feedback.classList.add("bad");
    }

    quizScore.textContent = `⭐ ${lessonXp} XP`;
    nextButton.textContent = questionIndex === questions.length - 1 ? "Zakończ lekcję" : "Następne pytanie";
    nextButton.hidden = false;
}

function nextQuestion() {
    if (!answered) return;

    if (questionIndex < questions.length - 1) {
        questionIndex++;
        showQuestion();
        return;
    }

    xp += lessonXp;
    localStorage.setItem(xpKey, String(xp));
    updateStats();
    progressFill.style.width = "100%";
    questionNumber.textContent = "Lekcja ukończona!";
    questionText.textContent = "Bravissimo! 🎉";
    answersBox.replaceChildren();
    feedback.textContent = `Zdobywasz ${lessonXp} XP. Możesz powtórzyć lekcję i utrwalać słówka!`;
    feedback.className = "quiz-feedback good";
    nextButton.hidden = true;
}

document.getElementById("start-lesson").addEventListener("click", startLesson);
nextButton.addEventListener("click", nextQuestion);
document.getElementById("close-quiz").addEventListener("click", () => {
    quizPanel.hidden = true;
});

updateStats();
