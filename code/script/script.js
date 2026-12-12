const lessonSets = {
    greetings: [
        { word: "Ciao", answers: ["Cześć", "Dziękuję", "Dobranoc", "Proszę"], correct: "Cześć" },
        { word: "Buongiorno", answers: ["Do widzenia", "Dzień dobry", "Dobranoc", "Przepraszam"], correct: "Dzień dobry" },
        { word: "Buonasera", answers: ["Dobry wieczór", "Dzień dobry", "Do jutra", "Dziękuję"], correct: "Dobry wieczór" },
        { word: "Arrivederci", answers: ["Cześć", "Witaj", "Do widzenia", "Proszę"], correct: "Do widzenia" },
        { word: "Buonanotte", answers: ["Dzień dobry", "Dobranoc", "Dobry wieczór", "Dziękuję"], correct: "Dobranoc" }
    ],
    basics: [
        { word: "Grazie", answers: ["Tak", "Dziękuję", "Przepraszam", "Nie"], correct: "Dziękuję" },
        { word: "Per favore", answers: ["Proszę", "Do widzenia", "Dobranoc", "Cześć"], correct: "Proszę" },
        { word: "Scusa", answers: ["Dziękuję", "Dzień dobry", "Przepraszam", "Tak"], correct: "Przepraszam" },
        { word: "Sì", answers: ["Nie", "Tak", "Proszę", "Cześć"], correct: "Tak" },
        { word: "No", answers: ["Tak", "Dziękuję", "Nie", "Przepraszam"], correct: "Nie" }
    ],
    numbers: [
        { word: "Uno", answers: ["Jeden", "Dwa", "Trzy", "Pięć"], correct: "Jeden" },
        { word: "Due", answers: ["Cztery", "Dwa", "Pięć", "Jeden"], correct: "Dwa" },
        { word: "Tre", answers: ["Dwa", "Trzy", "Cztery", "Pięć"], correct: "Trzy" },
        { word: "Quattro", answers: ["Jeden", "Pięć", "Cztery", "Trzy"], correct: "Cztery" },
        { word: "Cinque", answers: ["Pięć", "Dwa", "Jeden", "Cztery"], correct: "Pięć" }
    ],
    colors: [
        { word: "Rosso", answers: ["Niebieski", "Czerwony", "Zielony", "Żółty"], correct: "Czerwony" },
        { word: "Blu", answers: ["Zielony", "Czarny", "Niebieski", "Biały"], correct: "Niebieski" },
        { word: "Verde", answers: ["Zielony", "Czerwony", "Żółty", "Czarny"], correct: "Zielony" },
        { word: "Giallo", answers: ["Biały", "Żółty", "Niebieski", "Czerwony"], correct: "Żółty" },
        { word: "Bianco", answers: ["Czarny", "Zielony", "Biały", "Żółty"], correct: "Biały" }
    ],
    family: [
        { word: "Madre", answers: ["Ojciec", "Mama", "Siostra", "Brat"], correct: "Mama" },
        { word: "Padre", answers: ["Mama", "Brat", "Ojciec", "Dziadek"], correct: "Ojciec" },
        { word: "Fratello", answers: ["Siostra", "Brat", "Mama", "Tata"], correct: "Brat" },
        { word: "Sorella", answers: ["Babcia", "Mama", "Siostra", "Brat"], correct: "Siostra" },
        { word: "Famiglia", answers: ["Dom", "Rodzina", "Przyjaciel", "Szkoła"], correct: "Rodzina" }
    ],
    food: [
        { word: "Acqua", answers: ["Chleb", "Woda", "Mleko", "Sok"], correct: "Woda" },
        { word: "Pane", answers: ["Chleb", "Ser", "Woda", "Jabłko"], correct: "Chleb" },
        { word: "Mela", answers: ["Gruszka", "Pomarańcza", "Jabłko", "Banan"], correct: "Jabłko" },
        { word: "Latte", answers: ["Kawa", "Herbata", "Mleko", "Woda"], correct: "Mleko" },
        { word: "Pizza", answers: ["Makaron", "Pizza", "Chleb", "Ser"], correct: "Pizza" }
    ],
    airport: [
        { word: "Aeroporto", answers: ["Lotnisko", "Hotel", "Dworzec", "Muzeum"], correct: "Lotnisko" },
        { word: "Biglietto", answers: ["Paszport", "Bilet", "Walizka", "Mapa"], correct: "Bilet" },
        { word: "Passaporto", answers: ["Bagaż", "Pociąg", "Paszport", "Samolot"], correct: "Paszport" },
        { word: "Valigia", answers: ["Walizka", "Bilet", "Brama", "Samochód"], correct: "Walizka" },
        { word: "Aereo", answers: ["Autobus", "Pociąg", "Statek", "Samolot"], correct: "Samolot" }
    ],
    hotel: [
        { word: "Albergo", answers: ["Restauracja", "Hotel", "Sklep", "Lotnisko"], correct: "Hotel" },
        { word: "Camera", answers: ["Pokój", "Klucz", "Łazienka", "Recepcja"], correct: "Pokój" },
        { word: "Chiave", answers: ["Walizka", "Łóżko", "Klucz", "Okno"], correct: "Klucz" },
        { word: "Prenotazione", answers: ["Rezerwacja", "Śniadanie", "Rachunek", "Adres"], correct: "Rezerwacja" },
        { word: "Colazione", answers: ["Kolacja", "Obiad", "Śniadanie", "Przekąska"], correct: "Śniadanie" }
    ],
    directions: [
        { word: "Dov'è...?", answers: ["Ile to kosztuje?", "Gdzie jest...?", "Która godzina?", "Jak się nazywasz?"], correct: "Gdzie jest...?" },
        { word: "A destra", answers: ["W lewo", "Prosto", "W prawo", "Daleko"], correct: "W prawo" },
        { word: "A sinistra", answers: ["W lewo", "W prawo", "Blisko", "Prosto"], correct: "W lewo" },
        { word: "Dritto", answers: ["W prawo", "Prosto", "W lewo", "Za rogiem"], correct: "Prosto" },
        { word: "Vicino", answers: ["Daleko", "Zamknięte", "Blisko", "Dalej"], correct: "Blisko" }
    ],
    transport: [
        { word: "Treno", answers: ["Autobus", "Pociąg", "Samolot", "Rower"], correct: "Pociąg" },
        { word: "Autobus", answers: ["Autobus", "Samochód", "Statek", "Metro"], correct: "Autobus" },
        { word: "Stazione", answers: ["Lotnisko", "Przystanek", "Dworzec", "Hotel"], correct: "Dworzec" },
        { word: "Fermata", answers: ["Przystanek", "Bilet", "Ulica", "Pociąg"], correct: "Przystanek" },
        { word: " biglietteria", answers: ["Restauracja", "Kasa biletowa", "Poczekalnia", "Peron"], correct: "Kasa biletowa" }
    ],
    sightseeing: [
        { word: "Museo", answers: ["Muzeum", "Kościół", "Park", "Sklep"], correct: "Muzeum" },
        { word: "Piazza", answers: ["Ulica", "Plac", "Most", "Plaża"], correct: "Plac" },
        { word: "Monumento", answers: ["Restauracja", "Dworzec", "Zabytek / pomnik", "Hotel"], correct: "Zabytek / pomnik" },
        { word: "Chiesa", answers: ["Muzeum", "Kościół", "Sklep", "Zamek"], correct: "Kościół" },
        { word: "Mappa", answers: ["Walizka", "Mapa", "Pocztówka", "Broszura"], correct: "Mapa" }
    ]
};

const STORAGE_KEY = "impara-italiano-progress-v2";
const LEGACY_XP_KEY = "impara-italiano-xp";
const THEME_KEY = "impara-italiano-theme";
const levelNames = ["🐣 Początkujący", "🐧 Odkrywca", "🧭 Podróżnik", "🍝 Miłośnik Włoch", "🗣️ Gaduła", "🎓 Uczeń", "⭐ Mistrz słówek", "🏆 Ekspert", "🇮🇹 Ambasador", "👑 Legenda włoskiego"];

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (saved && typeof saved === "object") {
            return {
                xp: Number.isFinite(saved.xp) ? Math.max(0, saved.xp) : 0,
                completed: Array.isArray(saved.completed) ? saved.completed : [],
                streak: Number.isFinite(saved.streak) ? Math.max(0, saved.streak) : 0,
                lastStudy: typeof saved.lastStudy === "string" ? saved.lastStudy : ""
            };
        }
    } catch (error) {
        console.warn("Nie udało się odczytać postępów:", error);
    }
    const oldXp = Number(localStorage.getItem(LEGACY_XP_KEY)) || 0;
    return { xp: Math.max(0, oldXp), completed: [], streak: 0, lastStudy: "" };
}

let progress = loadProgress();
let activeLesson = "greetings";
let questionIndex = 0;
let lessonXp = 0;
let answered = false;

const byId = id => document.getElementById(id);
const xpCounter = byId("xp-counter");
const levelCounter = byId("level-counter");
const streakCounter = byId("streak-counter");
const quizPanel = byId("quiz");
const questionNumber = byId("question-number");
const quizScore = byId("quiz-score");
const progressFill = byId("progress-fill");
const quizProgress = byId("quiz-progress");
const questionText = byId("question-text");
const answersBox = byId("answers");
const feedback = byId("quiz-feedback");
const nextButton = byId("next-question");

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
        localStorage.setItem(LEGACY_XP_KEY, String(progress.xp));
    } catch (error) {
        console.warn("Nie udało się zapisać postępów:", error);
    }
}

function getLevel() {
    return Math.floor(progress.xp / 50) + 1;
}

function updateStats() {
    const level = getLevel();
    const levelXp = progress.xp % 50;
    const lessonIds = Object.keys(lessonSets);
    const completedCount = progress.completed.filter(id => lessonSets[id]).length;
    const badges = Number(completedCount >= 1) + Number(progress.xp >= 20) + Number(progress.streak >= 3);

    xpCounter.textContent = `⭐ ${progress.xp} XP`;
    levelCounter.textContent = `Poziom ${level}`;
    streakCounter.textContent = `🔥 ${progress.streak} dni`;
    byId("summary-xp").textContent = progress.xp;
    byId("summary-lessons").textContent = `${completedCount}/${lessonIds.length}`;
    byId("summary-badges").textContent = badges;
    byId("progress-level").textContent = `Poziom ${level}`;
    byId("level-rank").textContent = levelNames[Math.min(level - 1, levelNames.length - 1)];
    byId("progress-xp").textContent = `${levelXp} / 50 XP`;
    byId("level-progress").style.width = `${(levelXp / 50) * 100}%`;
    byId("progress-hint").textContent = `${50 - levelXp} XP do następnego poziomu.`;

    setBadge("badge-first", completedCount >= 1);
    setBadge("badge-xp", progress.xp >= 20);
    setBadge("badge-streak", progress.streak >= 3);

    lessonIds.forEach(id => {
        byId(`complete-${id}`).hidden = !progress.completed.includes(id);
    });
}

function setBadge(id, earned) {
    const card = byId(id);
    card.classList.toggle("earned", earned);
    card.querySelector("em").textContent = earned ? "Zdobyto ✓" : "Nie zdobyto";
}

function todayKey() {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function yesterdayKey() {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function recordStudyDay() {
    const today = todayKey();
    if (progress.lastStudy === today) return;
    progress.streak = progress.lastStudy === yesterdayKey() ? progress.streak + 1 : 1;
    progress.lastStudy = today;
}

import { speakItalian } from "./speech.js";

const heygenWordAudio = {
    "Ciao": "https://resource2.heygen.ai/text_to_speech/6c77674e5b0348969c897f23c4629465/4f653609f7ae41d7a5d6dc35e4cc5dd9/id=792623287aec498a8af0c22e4238b3c8.mp3",
    "Buongiorno": "https://resource2.heygen.ai/text_to_speech/6c77674e5b0348969c897f23c4629465/4f653609f7ae41d7a5d6dc35e4cc5dd9/id=5be95ecf66cd4bc9afeee3fa0376f9c0.mp3",
    "Arrivederci": "https://raw.githubusercontent.com/pingwinek-432/wloski/main/sounds/arrivederci.mp3",
    "Scusa": "https://raw.githubusercontent.com/pingwinek-432/wloski/main/sounds/scusa.mp3",
    "Grazie": "https://raw.githubusercontent.com/pingwinek-432/wloski/main/sounds/grazie.mp3",
    "Sì": "https://raw.githubusercontent.com/pingwinek-432/wloski/main/sounds/s%C3%AC.mp3"
};

const heygenAudioPlayers = {};

function preloadHeyGenAudio() {
    Object.entries(heygenWordAudio).forEach(([word, url]) => {
        const audio = new Audio();
        audio.preload = "auto";
        audio.src = url;
        audio.load();
        heygenAudioPlayers[word] = audio;
    });
}

function playItalianWord(word) {
    const audio = heygenAudioPlayers[word];
    if (!audio) {
        speakItalian(word);
        return;
    }

    audio.currentTime = 0;
    audio.play().catch(() => speakItalian(word));
}

preloadHeyGenAudio();

function startLesson(lessonId) {
    if (!lessonSets[lessonId]) return;
    activeLesson = lessonId;
    questionIndex = 0;
    lessonXp = 0;
    quizPanel.hidden = false;
    showQuestion();
    quizPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showQuestion() {
    answered = false;
    const questions = lessonSets[activeLesson];
    const question = questions[questionIndex];
    questionNumber.textContent = `Pytanie ${questionIndex + 1} z ${questions.length}`;
    quizScore.textContent = `⭐ ${lessonXp} XP`;
    const percent = (questionIndex / questions.length) * 100;
    progressFill.style.width = `${percent}%`;
    quizProgress.setAttribute("aria-valuenow", String(Math.round(percent)));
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
    const question = lessonSets[activeLesson][questionIndex];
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
    nextButton.textContent = questionIndex === lessonSets[activeLesson].length - 1 ? "Zakończ lekcję" : "Następne pytanie";
    nextButton.hidden = false;
}

function finishLesson() {
    const isFirstCompletion = !progress.completed.includes(activeLesson);
    if (isFirstCompletion) {
        progress.completed.push(activeLesson);
        progress.xp += lessonXp;
    }
    recordStudyDay();
    saveProgress();
    updateStats();

    progressFill.style.width = "100%";
    quizProgress.setAttribute("aria-valuenow", "100");
    questionNumber.textContent = "Lekcja ukończona!";
    questionText.textContent = "Bravissimo! 🎉";
    answersBox.replaceChildren();
    feedback.textContent = isFirstCompletion
        ? `Zdobywasz ${lessonXp} XP! Ukończono Twoją pierwszą próbę tej lekcji.`
        : "Ta lekcja jest już zaliczona. Możesz ją powtórzyć, aby utrwalić słówka!";
    feedback.className = "quiz-feedback good";
    nextButton.hidden = true;
}

function nextQuestion() {
    if (!answered) return;
    if (questionIndex < lessonSets[activeLesson].length - 1) {
        questionIndex++;
        showQuestion();
    } else {
        finishLesson();
    }
}

document.querySelectorAll(".start-lesson").forEach(button => {
    button.addEventListener("click", () => startLesson(button.dataset.lesson));
});

nextButton.addEventListener("click", nextQuestion);
byId("close-quiz").addEventListener("click", () => {
    quizPanel.hidden = true;
});

byId("speak-question").addEventListener("click", () => {
    playItalianWord(questionText.textContent);
});

document.querySelectorAll(".word-sound").forEach(button => {
    button.addEventListener("click", () => playItalianWord(button.dataset.word));
});

byId("word-search").addEventListener("input", event => {
    const query = event.target.value.trim().toLocaleLowerCase("pl");
    let visibleCount = 0;
    document.querySelectorAll(".word-card").forEach(card => {
        const match = card.dataset.search.toLocaleLowerCase("pl").includes(query);
        card.hidden = !match;
        if (match) visibleCount++;
    });
    byId("empty-search").hidden = visibleCount !== 0;
});

const themeSelect = byId("theme-select");
const availableThemes = ["light", "dark", "italy", "ocean"];
function applyTheme(theme) {
    const safeTheme = availableThemes.includes(theme) ? theme : "light";
    document.body.dataset.theme = safeTheme;
    document.documentElement.style.colorScheme = safeTheme === "dark" ? "dark" : "light";
    if (themeSelect) themeSelect.value = safeTheme;
    try { localStorage.setItem(THEME_KEY, safeTheme); } catch (error) {
        console.warn("Nie udało się zapisać motywu:", error);
    }
}
let savedTheme = "light";
try { savedTheme = localStorage.getItem(THEME_KEY) || "light"; } catch (error) {
    console.warn("Nie udało się odczytać motywu:", error);
}
applyTheme(savedTheme);
themeSelect?.addEventListener("change", () => applyTheme(themeSelect.value));

updateStats();


// Okna Ustawienia i O stronie
document.querySelectorAll("[data-open-dialog]").forEach(button => {
    button.addEventListener("click", () => {
        const dialog = byId(button.dataset.openDialog);
        if (dialog && !dialog.open) dialog.showModal();
    });
});
document.querySelectorAll("[data-close-dialog]").forEach(button => {
    button.addEventListener("click", () => button.closest("dialog")?.close());
});
document.querySelectorAll("dialog.app-dialog").forEach(dialog => {
    dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close();
    });
});


// Nawigacja między dwoma ekranami: Nauka i Słówka
function showAppView(viewName) {
    const safeView = viewName === "words" ? "words" : "learn";
    document.querySelectorAll("[data-app-view]").forEach(section => {
        section.hidden = section.dataset.appView !== safeView;
    });
    document.querySelectorAll("[data-view]").forEach(button => {
        const active = button.dataset.view === safeView;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("impara-italiano-view", safeView); } catch (error) {
        console.warn("Nie udało się zapisać ekranu:", error);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => showAppView(button.dataset.view));
});

let savedView = "learn";
try { savedView = localStorage.getItem("impara-italiano-view") || "learn"; } catch (error) {
    console.warn("Nie udało się odczytać ekranu:", error);
}
showAppView(savedView);
