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
        { word: "Biglietteria", answers: ["Restauracja", "Kasa biletowa", "Poczekalnia", "Peron"], correct: "Kasa biletowa" }
    ],
    sightseeing: [
        { word: "Museo", answers: ["Muzeum", "Kościół", "Park", "Sklep"], correct: "Muzeum" },
        { word: "Piazza", answers: ["Ulica", "Plac", "Most", "Plaża"], correct: "Plac" },
        { word: "Monumento", answers: ["Restauracja", "Dworzec", "Zabytek / pomnik", "Hotel"], correct: "Zabytek / pomnik" },
        { word: "Chiesa", answers: ["Muzeum", "Kościół", "Sklep", "Zamek"], correct: "Kościół" },
        { word: "Mappa", answers: ["Walizka", "Mapa", "Pocztówka", "Broszura"], correct: "Mapa" }
    ],
    restaurant: [
        { word: "Il menù", answers: ["Menu", "Rachunek", "Kelner", "Stolik"], correct: "Menu" },
        { word: "Il cameriere", answers: ["Kucharz", "Kelner", "Klient", "Właściciel"], correct: "Kelner" },
        { word: "Vorrei...", answers: ["Nie chcę", "Poproszę...", "Gdzie jest...?", "Dziękuję"], correct: "Poproszę..." },
        { word: "Il tavolo", answers: ["Stolik", "Talerz", "Widelec", "Szklanka"], correct: "Stolik" },
        { word: "Il conto", answers: ["Menu", "Rachunek", "Napiwek", "Zamówienie"], correct: "Rachunek" }
    ],
    drinks: [
        { word: "Il caffè", answers: ["Herbata", "Kawa", "Woda", "Sok"], correct: "Kawa" },
        { word: "Il tè", answers: ["Mleko", "Sok", "Herbata", "Woda"], correct: "Herbata" },
        { word: "Il succo", answers: ["Sok", "Kawa", "Lemoniada", "Wino"], correct: "Sok" },
        { word: "L'acqua", answers: ["Mleko", "Woda", "Herbata", "Kawa"], correct: "Woda" },
        { word: "Il latte", answers: ["Sok", "Woda", "Mleko", "Herbata"], correct: "Mleko" }
    ],
    dishes: [
        { word: "La pasta", answers: ["Pizza", "Makaron", "Zupa", "Sałatka"], correct: "Makaron" },
        { word: "La zuppa", answers: ["Zupa", "Chleb", "Ryba", "Ser"], correct: "Zupa" },
        { word: "L'insalata", answers: ["Deser", "Sałatka", "Mięso", "Makaron"], correct: "Sałatka" },
        { word: "Il formaggio", answers: ["Chleb", "Ser", "Ryż", "Owoc"], correct: "Ser" },
        { word: "Il gelato", answers: ["Lody", "Ciasto", "Cukierek", "Jogurt"], correct: "Lody" }
    ],
    paying: [
        { word: "Quanto costa?", answers: ["Gdzie jest?", "Ile kosztuje?", "Co polecasz?", "Czy jest wolne?"], correct: "Ile kosztuje?" },
        { word: "Il conto, per favore", answers: ["Poproszę menu", "Poproszę rachunek", "Poproszę wodę", "Dziękuję bardzo"], correct: "Poproszę rachunek" },
        { word: "Pagare", answers: ["Jeść", "Pić", "Płacić", "Zamawiać"], correct: "Płacić" },
        { word: "La carta", answers: ["Gotówka", "Karta", "Moneta", "Cena"], correct: "Karta" },
        { word: "In contanti", answers: ["Kartą", "Gotówką", "Za darmo", "Na wynos"], correct: "Gotówką" }
    ],
    cafe: [
        { word: "La caffetteria", answers: ["Kawiarnia", "Hotel", "Sklep", "Szkoła"], correct: "Kawiarnia" },
        { word: "Un cappuccino", answers: ["Herbata", "Cappuccino", "Sok", "Woda"], correct: "Cappuccino" },
        { word: "Un cornetto", answers: ["Rogal", "Kanapka", "Ciastko", "Lody"], correct: "Rogal" },
        { word: "Al banco", answers: ["Przy stoliku", "Przy barze", "Na zewnątrz", "W domu"], correct: "Przy barze" },
        { word: "Da portare via", answers: ["Na miejscu", "Na wynos", "Na później", "Dla wszystkich"], correct: "Na wynos" }
    ],
    school: [
        { word: "La scuola", answers: ["Dom", "Szkoła", "Sklep", "Park"], correct: "Szkoła" },
        { word: "Il libro", answers: ["Zeszyt", "Książka", "Długopis", "Biurko"], correct: "Książka" },
        { word: "La penna", answers: ["Długopis", "Książka", "Plecak", "Tablica"], correct: "Długopis" },
        { word: "L'insegnante", answers: ["Uczeń", "Nauczyciel", "Dyrektor", "Kolega"], correct: "Nauczyciel" },
        { word: "Lo zaino", answers: ["Plecak", "Ołówek", "Krzesło", "Lekcja"], correct: "Plecak" }
    ],
    weekdays: [
        { word: "Lunedì", answers: ["Poniedziałek", "Wtorek", "Środa", "Piątek"], correct: "Poniedziałek" },
        { word: "Martedì", answers: ["Środa", "Wtorek", "Czwartek", "Sobota"], correct: "Wtorek" },
        { word: "Mercoledì", answers: ["Piątek", "Niedziela", "Środa", "Poniedziałek"], correct: "Środa" },
        { word: "Venerdì", answers: ["Czwartek", "Piątek", "Wtorek", "Sobota"], correct: "Piątek" },
        { word: "Domenica", answers: ["Sobota", "Poniedziałek", "Niedziela", "Środa"], correct: "Niedziela" }
    ],
    time: [
        { word: "Che ore sono?", answers: ["Jaki dziś dzień?", "Która godzina?", "Gdzie jesteś?", "Ile to kosztuje?"], correct: "Która godzina?" },
        { word: "L'una", answers: ["Pierwsza", "Druga", "Trzecia", "Czwarta"], correct: "Pierwsza" },
        { word: "Mezzogiorno", answers: ["Północ", "Południe", "Wieczór", "Rano"], correct: "Południe" },
        { word: "Mezzanotte", answers: ["Południe", "Północ", "Świt", "Popołudnie"], correct: "Północ" },
        { word: "Oggi", answers: ["Jutro", "Wczoraj", "Dzisiaj", "Zawsze"], correct: "Dzisiaj" }
    ],
    routine: [
        { word: "Svegliarsi", answers: ["Zasypiać", "Budzić się", "Jeść", "Czytać"], correct: "Budzić się" },
        { word: "Fare colazione", answers: ["Jeść śniadanie", "Iść spać", "Iść do szkoły", "Gotować obiad"], correct: "Jeść śniadanie" },
        { word: "Studiare", answers: ["Pracować", "Odpoczywać", "Uczyć się", "Biegać"], correct: "Uczyć się" },
        { word: "Lavorare", answers: ["Spać", "Pracować", "Czytać", "Pływać"], correct: "Pracować" },
        { word: "Dormire", answers: ["Jeść", "Pić", "Spać", "Wstawać"], correct: "Spać" }
    ],

    shopping: [
        { word: "Il negozio", answers: ["Sklep", "Szkoła", "Dworzec", "Dom"], correct: "Sklep" },
        { word: "Il supermercato", answers: ["Apteka", "Supermarket", "Restauracja", "Hotel"], correct: "Supermarket" },
        { word: "Vorrei questo", answers: ["Nie chcę tego", "Poproszę to", "Gdzie jest sklep?", "Ile masz lat?"], correct: "Poproszę to" },
        { word: "La borsa", answers: ["Torba", "Książka", "Koszula", "Woda"], correct: "Torba" },
        { word: "Aperto", answers: ["Zamknięte", "Otwarte", "Drogo", "Małe"], correct: "Otwarte" }
    ],
    clothes: [
        { word: "La maglietta", answers: ["Koszulka", "Spódnica", "Kurtka", "Czapka"], correct: "Koszulka" },
        { word: "I pantaloni", answers: ["Buty", "Spodnie", "Skarpetki", "Rękawiczki"], correct: "Spodnie" },
        { word: "Le scarpe", answers: ["Buty", "Spodnie", "Sukienka", "Płaszcz"], correct: "Buty" },
        { word: "La giacca", answers: ["Kurtka", "Koszula", "Czapka", "Szal"], correct: "Kurtka" },
        { word: "Il vestito", answers: ["Sukienka", "Pasek", "Sweter", "Torebka"], correct: "Sukienka" }
    ],
    prices: [
        { word: "Quanto costa?", answers: ["Gdzie to jest?", "Ile to kosztuje?", "Która godzina?", "Jak się nazywasz?"], correct: "Ile to kosztuje?" },
        { word: "Costa dieci euro", answers: ["Kosztuje dziesięć euro", "Mam dziesięć lat", "Jest dziesiąta", "Poproszę wodę"], correct: "Kosztuje dziesięć euro" },
        { word: "È caro", answers: ["To jest tanie", "To jest drogie", "To jest nowe", "To jest małe"], correct: "To jest drogie" },
        { word: "Lo sconto", answers: ["Rachunek", "Zniżka", "Gotówka", "Karta"], correct: "Zniżka" },
        { word: "I soldi", answers: ["Pieniądze", "Ubrania", "Zakupy", "Prezenty"], correct: "Pieniądze" }
    ],
    sizes: [
        { word: "Grande", answers: ["Duży", "Mały", "Długi", "Krótki"], correct: "Duży" },
        { word: "Piccolo", answers: ["Duży", "Mały", "Szeroki", "Wysoki"], correct: "Mały" },
        { word: "La taglia", answers: ["Kolor", "Rozmiar", "Cena", "Torba"], correct: "Rozmiar" },
        { word: "Di che colore?", answers: ["Jaki rozmiar?", "Jaki kolor?", "Ile kosztuje?", "Gdzie kupić?"], correct: "Jaki kolor?" },
        { word: "Blu", answers: ["Czerwony", "Niebieski", "Zielony", "Żółty"], correct: "Niebieski" }
    ],
    gifts: [
        { word: "Il regalo", answers: ["Prezent", "Sklep", "Bilet", "List"], correct: "Prezent" },
        { word: "Per te", answers: ["Dla mnie", "Dla ciebie", "Dla niego", "Dla nich"], correct: "Dla ciebie" },
        { word: "La sorpresa", answers: ["Niespodzianka", "Urodziny", "Zabawa", "Rodzina"], correct: "Niespodzianka" },
        { word: "Buon compleanno!", answers: ["Wesołych świąt!", "Wszystkiego najlepszego!", "Dobranoc!", "Do zobaczenia!"], correct: "Wszystkiego najlepszego!" },
        { word: "Ti piace?", answers: ["Czy ci się podoba?", "Czy to twoje?", "Gdzie idziesz?", "Co jesz?"], correct: "Czy ci się podoba?" }
    ],
    home: [
        { word: "La casa", answers: ["Dom", "Szkoła", "Sklep", "Ogród"], correct: "Dom" },
        { word: "La cucina", answers: ["Łazienka", "Kuchnia", "Sypialnia", "Salon"], correct: "Kuchnia" },
        { word: "La camera", answers: ["Pokój", "Korytarz", "Balkon", "Garaż"], correct: "Pokój" },
        { word: "Il bagno", answers: ["Kuchnia", "Łazienka", "Ogród", "Salon"], correct: "Łazienka" },
        { word: "Il giardino", answers: ["Ogród", "Dom", "Dach", "Okno"], correct: "Ogród" }
    ],
    furniture: [
        { word: "Il tavolo", answers: ["Stół", "Krzesło", "Łóżko", "Szafa"], correct: "Stół" },
        { word: "La sedia", answers: ["Lampa", "Krzesło", "Drzwi", "Kanapa"], correct: "Krzesło" },
        { word: "Il letto", answers: ["Łóżko", "Stół", "Lustro", "Biurko"], correct: "Łóżko" },
        { word: "La porta", answers: ["Okno", "Drzwi", "Ściana", "Podłoga"], correct: "Drzwi" },
        { word: "La finestra", answers: ["Drzwi", "Okno", "Lampa", "Szafa"], correct: "Okno" }
    ],
    sports: [
        { word: "Il calcio", answers: ["Piłka nożna", "Tenis", "Pływanie", "Bieganie"], correct: "Piłka nożna" },
        { word: "Il nuoto", answers: ["Jazda na rowerze", "Pływanie", "Taniec", "Koszykówka"], correct: "Pływanie" },
        { word: "La corsa", answers: ["Bieganie", "Śpiewanie", "Czytanie", "Gotowanie"], correct: "Bieganie" },
        { word: "Mi piace lo sport", answers: ["Lubię sport", "Nie lubię muzyki", "Idę do szkoły", "Lubię kawę"], correct: "Lubię sport" },
        { word: "La squadra", answers: ["Drużyna", "Piłka", "Trener", "Mecz"], correct: "Drużyna" }
    ],
    hobbies: [
        { word: "La musica", answers: ["Muzyka", "Książka", "Film", "Gra"], correct: "Muzyka" },
        { word: "Leggere", answers: ["Czytać", "Pisać", "Biegać", "Tańczyć"], correct: "Czytać" },
        { word: "Ascoltare", answers: ["Słuchać", "Oglądać", "Rysować", "Gotować"], correct: "Słuchać" },
        { word: "Il film", answers: ["Film", "Koncert", "Muzeum", "Teatr"], correct: "Film" },
        { word: "Mi piace disegnare", answers: ["Lubię rysować", "Lubię pływać", "Lubię gotować", "Lubię tańczyć"], correct: "Lubię rysować" }
    ],
    weekend: [
        { word: "Il fine settimana", answers: ["Weekend", "Poniedziałek", "Wakacje", "Rano"], correct: "Weekend" },
        { word: "Domani", answers: ["Wczoraj", "Dzisiaj", "Jutro", "Teraz"], correct: "Jutro" },
        { word: "Andiamo al parco", answers: ["Idziemy do parku", "Wracamy do domu", "Jemy obiad", "Idziemy do szkoły"], correct: "Idziemy do parku" },
        { word: "Voglio riposare", answers: ["Chcę odpocząć", "Chcę pracować", "Chcę biegać", "Chcę jeść"], correct: "Chcę odpocząć" },
        { word: "Che cosa facciamo?", answers: ["Co robimy?", "Gdzie mieszkasz?", "Jak się czujesz?", "Która godzina?"], correct: "Co robimy?" }
    ],
    weather: [
        { word: "Che tempo fa?", answers: ["Jaka jest pogoda?", "Która godzina?", "Jak się czujesz?", "Gdzie mieszkasz?"], correct: "Jaka jest pogoda?" },
        { word: "C'è il sole", answers: ["Pada deszcz", "Świeci słońce", "Jest zimno", "Wieje wiatr"], correct: "Świeci słońce" },
        { word: "Piove", answers: ["Śnieży", "Pada deszcz", "Jest gorąco", "Jest pochmurno"], correct: "Pada deszcz" },
        { word: "Fa freddo", answers: ["Jest gorąco", "Jest zimno", "Jest słonecznie", "Jest wietrznie"], correct: "Jest zimno" },
        { word: "Fa caldo", answers: ["Jest zimno", "Pada śnieg", "Jest gorąco", "Jest pochmurno"], correct: "Jest gorąco" }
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
                reviews: Array.isArray(saved.reviews) ? saved.reviews : [],
                streak: Number.isFinite(saved.streak) ? Math.max(0, saved.streak) : 0,
                lastStudy: typeof saved.lastStudy === "string" ? saved.lastStudy : ""
            };
        }
    } catch (error) {
        console.warn("Nie udało się odczytać postępów:", error);
    }
    const oldXp = Number(localStorage.getItem(LEGACY_XP_KEY)) || 0;
    return { xp: Math.max(0, oldXp), completed: [], reviews: [], streak: 0, lastStudy: "" };
}

let progress = loadProgress();
const levelLessonIds = {
    A1: ["greetings", "basics", "numbers", "colors", "family", "food", "airport", "hotel", "directions", "transport"],
    A2: ["sightseeing", "restaurant", "drinks", "dishes", "paying", "cafe", "school", "weekdays", "time", "routine"],
    B1: ["weather", "shopping", "clothes", "prices", "sizes", "gifts", "home", "furniture", "sports", "hobbies", "weekend"]
};
const levelOrder = ["A1", "A2", "B1"];

let activeLesson = "greetings";
let activeQuestionSet = null;
let isReviewMode = false;
let activeReviewLevel = null;
let currentCorrectAnswer = "";
let currentPromptIsItalian = true;
let currentPromptText = "";
let questionIndex = 0;
let lessonXp = 0;
let answered = false;

const byId = id => document.getElementById(id);
const xpCounter = byId("xp-counter");
const levelCounter = byId("level-counter");
const streakCounter = byId("streak-counter");
const quizPanel = byId("quiz");
const lessonScreen = byId("lesson-screen");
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
        const marker = byId(`complete-${id}`);
        if (marker) marker.hidden = !progress.completed.includes(id);
    });
    updateLevelPath();
}

function updateLevelPath() {
    levelOrder.forEach((level, levelIndex) => {
        const ids = levelLessonIds[level];
        const section = document.querySelector(`[data-level="${level}"]`);
        if (!section) return;
        const completedCount = ids.filter(id => progress.completed.includes(id)).length;
        const unlocked = levelIndex === 0 || progress.reviews.includes(levelOrder[levelIndex - 1]);
        const reviewUnlocked = unlocked && completedCount === ids.length;
        const fill = byId(`level-fill-${level}`);
        const countLabel = byId(`level-progress-${level}`);
        const unlockLabel = byId(`level-unlock-${level}`);
        if (fill) fill.style.width = `${(completedCount / ids.length) * 100}%`;
        if (countLabel) countLabel.textContent = `${completedCount}/${ids.length} lekcji`;
        if (unlockLabel) unlockLabel.textContent = unlocked ? (progress.reviews.includes(level) ? "Poziom ukończony ✓" : "Dostępny") : "🔒 Ukończ poprzedni poziom";
        section.classList.toggle("level-locked", !unlocked);
        ids.forEach((id, index) => {
            const button = section.querySelector(`[data-lesson="${id}"]`);
            if (!button) return;
            const lessonUnlocked = unlocked && (index === 0 || progress.completed.includes(ids[index - 1]));
            button.disabled = !lessonUnlocked;
            button.title = lessonUnlocked ? "Rozpocznij lekcję" : "Najpierw ukończ poprzednią lekcję";
            button.textContent = progress.completed.includes(id) ? "Powtórz" : (lessonUnlocked ? "Rozpocznij" : "🔒 Zablokowano");
        });
        const reviewButton = section.querySelector(`[data-review-level="${level}"]`);
        const reviewStatus = byId(`review-status-${level}`);
        if (reviewButton) {
            reviewButton.disabled = !reviewUnlocked;
            reviewButton.textContent = progress.reviews.includes(level) ? "Powtórz poziom ↻" : "Rozpocznij powtórkę →";
        }
        if (reviewStatus) {
            reviewStatus.textContent = progress.reviews.includes(level)
                ? "Powtórka zaliczona ✓ Możesz ją zrobić ponownie."
                : (!unlocked ? "Najpierw zalicz poprzedni poziom." : (reviewUnlocked ? "Odblokowano! 20 losowych zadań." : `Ukończ ${ids.length} lekcji, aby odblokować.`));
        }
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

function openLessonScreen(title, label) {
    document.querySelectorAll("[data-app-view]").forEach(section => { section.hidden = true; });
    lessonScreen.hidden = false;
    document.body.classList.add("lesson-mode");
    byId("lesson-screen-title").textContent = title;
    byId("lesson-mode-label").textContent = label;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function shuffleArray(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function startLesson(lessonId) {
    if (!lessonSets[lessonId]) return;
    const button = document.querySelector(`[data-lesson="${lessonId}"]`);
    if (button?.disabled) return;
    activeLesson = lessonId;
    activeQuestionSet = shuffleArray(lessonSets[lessonId].map(question => ({ ...question, answers: [...question.answers] })));
    isReviewMode = false;
    activeReviewLevel = null;
    questionIndex = 0;
    lessonXp = 0;
    openLessonScreen(button?.closest(".lesson-card")?.querySelector("h3")?.textContent || "Twoja lekcja", "LEKCJA · ALLENAMENTO");
    quizPanel.hidden = false;
    showQuestion();
}

function startReview(level) {
    const ids = levelLessonIds[level];
    if (!ids || !ids.every(id => progress.completed.includes(id))) return;
    const pool = ids.flatMap(id => lessonSets[id] || []);
    activeLesson = "review";
    activeReviewLevel = level;
    activeQuestionSet = shuffleArray(pool).slice(0, 20);
    isReviewMode = true;
    questionIndex = 0;
    lessonXp = 0;
    openLessonScreen(`Powtórka poziomu ${level}`, "GRANDE RIPASSO · POWTÓRKA POZIOMU");
    quizPanel.hidden = false;
    showQuestion();
}

function exitLessonScreen() {
    lessonScreen.hidden = true;
    quizPanel.hidden = true;
    document.body.classList.remove("lesson-mode");
    showAppView("learn");
}

function showQuestion() {
    answered = false;
    const question = activeQuestionSet[questionIndex];
    const isReverse = Math.random() < 0.45;
    currentPromptIsItalian = !isReverse;
    currentPromptText = isReverse ? question.correct : question.word;
    currentCorrectAnswer = isReverse ? question.word : question.correct;

    const distractors = isReverse
        ? activeQuestionSet.map(item => item.word).filter(word => word !== question.word)
        : question.answers.filter(answer => answer !== question.correct);
    const options = shuffleArray([currentCorrectAnswer, ...shuffleArray(distractors).slice(0, 3)]);

    questionNumber.textContent = `Pytanie ${questionIndex + 1} z ${activeQuestionSet.length}`;
    quizScore.textContent = isReviewMode ? `🎯 ${lessonXp / 2} / ${activeQuestionSet.length}` : `⭐ ${lessonXp} XP`;
    const percent = (questionIndex / activeQuestionSet.length) * 100;
    progressFill.style.width = `${percent}%`;
    quizProgress.setAttribute("aria-valuenow", String(Math.round(percent)));
    byId("question-instruction").textContent = isReverse
        ? "Wybierz włoskie słowo pasujące do polskiego tłumaczenia."
        : "Wybierz poprawne polskie tłumaczenie.";
    questionText.textContent = currentPromptText;
    byId("speak-question").hidden = !currentPromptIsItalian;
    answersBox.replaceChildren();
    feedback.textContent = "";
    feedback.className = "quiz-feedback";
    nextButton.hidden = true;

    options.forEach(answer => {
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
    const buttons = [...answersBox.querySelectorAll("button")];
    buttons.forEach(button => {
        button.disabled = true;
        if (button.textContent === currentCorrectAnswer) button.classList.add("correct");
    });

    if (answer === currentCorrectAnswer) {
        lessonXp += 2;
        feedback.textContent = isReviewMode ? "Świetnie! Poprawna odpowiedź. 🎉" : "Świetnie! Poprawna odpowiedź. +2 XP 🎉";
        feedback.classList.add("good");
    } else {
        chosenButton.classList.add("wrong");
        feedback.textContent = `Tym razem nie! Poprawna odpowiedź: ${currentCorrectAnswer}.`;
        feedback.classList.add("bad");
    }

    quizScore.textContent = isReviewMode ? `🎯 ${lessonXp / 2} / ${activeQuestionSet.length}` : `⭐ ${lessonXp} XP`;
    nextButton.textContent = questionIndex === activeQuestionSet.length - 1
        ? (isReviewMode ? "Zakończ powtórkę" : "Zakończ lekcję")
        : "Następne pytanie";
    nextButton.hidden = false;
}

function finishLesson() {
    if (isReviewMode) {
        const correctCount = lessonXp / 2;
        const passed = correctCount >= Math.ceil(activeQuestionSet.length * 0.6);
        if (passed && activeReviewLevel && !progress.reviews.includes(activeReviewLevel)) {
            progress.reviews.push(activeReviewLevel);
        }
        recordStudyDay();
        saveProgress();
        updateStats();
        progressFill.style.width = "100%";
        quizProgress.setAttribute("aria-valuenow", "100");
        questionNumber.textContent = passed ? "Poziom zaliczony!" : "Powtórka ukończona";
        questionText.textContent = passed ? "Bravissimo! 🏆" : "Ottimo tentativo! 💪";
        answersBox.replaceChildren();
        feedback.textContent = `Twój wynik: ${correctCount} z ${activeQuestionSet.length}. ${passed ? "Świetnie! Odblokowano kolejny poziom." : "Potrzebujesz 60%, aby zaliczyć poziom. Możesz spróbować ponownie."}`;
        feedback.className = passed ? "quiz-feedback good" : "quiz-feedback bad";
        nextButton.hidden = true;
        return;
    }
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
    if (questionIndex < activeQuestionSet.length - 1) {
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
document.querySelectorAll("[data-review-level]").forEach(button => {
    button.addEventListener("click", () => startReview(button.dataset.reviewLevel));
});
byId("back-to-path").addEventListener("click", exitLessonScreen);
byId("close-quiz").addEventListener("click", exitLessonScreen);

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
    lessonScreen.hidden = true;
    document.body.classList.remove("lesson-mode");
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
