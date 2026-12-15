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
        { word: "Uno", answers: ["Jeden","Dwa","Trzy","Cztery"], correct: "Jeden" },
        { word: "Due", answers: ["Dwa","Jeden","Trzy","Cztery"], correct: "Dwa" },
        { word: "Tre", answers: ["Trzy","Jeden","Dwa","Cztery"], correct: "Trzy" },
        { word: "Quattro", answers: ["Cztery","Dwa","Trzy","Pięć"], correct: "Cztery" },
        { word: "Cinque", answers: ["Pięć","Trzy","Cztery","Sześć"], correct: "Pięć" },
        { word: "Sei", answers: ["Sześć","Cztery","Pięć","Siedem"], correct: "Sześć" },
        { word: "Sette", answers: ["Siedem","Pięć","Sześć","Osiem"], correct: "Siedem" },
        { word: "Otto", answers: ["Osiem","Sześć","Siedem","Dziewięć"], correct: "Osiem" },
        { word: "Nove", answers: ["Dziewięć","Siedem","Osiem","Dziesięć"], correct: "Dziewięć" },
        { word: "Dieci", answers: ["Dziesięć","Osiem","Dziewięć","Jedenaście"], correct: "Dziesięć" },
    ],
    numbers_teens: [
        { word: "Undici", answers: ["Jedenaście","Dziewięć","Dziesięć","Dwanaście"], correct: "Jedenaście" },
        { word: "Dodici", answers: ["Dwanaście","Dziesięć","Jedenaście","Trzynaście"], correct: "Dwanaście" },
        { word: "Tredici", answers: ["Trzynaście","Jedenaście","Dwanaście","Czternaście"], correct: "Trzynaście" },
        { word: "Quattordici", answers: ["Czternaście","Dwanaście","Trzynaście","Piętnaście"], correct: "Czternaście" },
        { word: "Quindici", answers: ["Piętnaście","Trzynaście","Czternaście","Szesnaście"], correct: "Piętnaście" },
        { word: "Sedici", answers: ["Szesnaście","Czternaście","Piętnaście","Siedemnaście"], correct: "Szesnaście" },
        { word: "Diciassette", answers: ["Siedemnaście","Piętnaście","Szesnaście","Osiemnaście"], correct: "Siedemnaście" },
        { word: "Diciotto", answers: ["Osiemnaście","Szesnaście","Siedemnaście","Dziewiętnaście"], correct: "Osiemnaście" },
        { word: "Diciannove", answers: ["Dziewiętnaście","Siedemnaście","Osiemnaście","Dwadzieścia"], correct: "Dziewiętnaście" },
        { word: "Venti", answers: ["Dwadzieścia","Osiemnaście","Dziewiętnaście","Trzydzieści"], correct: "Dwadzieścia" },
    ],
    numbers_tens: [
        { word: "Trenta", answers: ["Trzydzieści","Dziewiętnaście","Dwadzieścia","Czterdzieści"], correct: "Trzydzieści" },
        { word: "Quaranta", answers: ["Czterdzieści","Dwadzieścia","Trzydzieści","Pięćdziesiąt"], correct: "Czterdzieści" },
        { word: "Cinquanta", answers: ["Pięćdziesiąt","Trzydzieści","Czterdzieści","Sześćdziesiąt"], correct: "Pięćdziesiąt" },
        { word: "Sessanta", answers: ["Sześćdziesiąt","Czterdzieści","Pięćdziesiąt","Siedemdziesiąt"], correct: "Sześćdziesiąt" },
        { word: "Settanta", answers: ["Siedemdziesiąt","Pięćdziesiąt","Sześćdziesiąt","Osiemdziesiąt"], correct: "Siedemdziesiąt" },
        { word: "Ottanta", answers: ["Osiemdziesiąt","Sześćdziesiąt","Siedemdziesiąt","Dziewięćdziesiąt"], correct: "Osiemdziesiąt" },
        { word: "Novanta", answers: ["Dziewięćdziesiąt","Siedemdziesiąt","Osiemdziesiąt","Sto"], correct: "Dziewięćdziesiąt" },
        { word: "Cento", answers: ["Sto","Osiemdziesiąt","Dziewięćdziesiąt","Cztery"], correct: "Sto" }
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
    ],

    a2_intro: [
        { word: "Mi chiamo Luca", answers: ["Mam na imię Luca", "Mieszkam w Rzymie", "Lubię muzykę", "Mam dwadzieścia lat"], correct: "Mam na imię Luca" },
        { word: "Abito vicino al centro", answers: ["Pracuję w centrum", "Mieszkam blisko centrum", "Idę do centrum", "Centrum jest daleko"], correct: "Mieszkam blisko centrum" },
        { word: "Nel tempo libero", answers: ["W wolnym czasie", "W poniedziałek", "W zeszłym roku", "W przyszłym tygodniu"], correct: "W wolnym czasie" },
        { word: "Sono appassionato di sport", answers: ["Nie lubię sportu", "Interesuję się sportem", "Uprawiam sport zawodowo", "Szukam boiska"], correct: "Interesuję się sportem" },
        { word: "Piacere di conoscerti", answers: ["Miło cię poznać", "Do zobaczenia jutro", "Jak się nazywasz?", "Gdzie mieszkasz?"], correct: "Miło cię poznać" }
    ],
    a2_past: [
        { word: "Ieri ho studiato", answers: ["Jutro będę się uczyć", "Wczoraj się uczyłem", "Dzisiaj odpoczywam", "Często czytam"], correct: "Wczoraj się uczyłem" },
        { word: "Siamo andati al cinema", answers: ["Poszliśmy do kina", "Wracamy do domu", "Jesteśmy w szkole", "Pójdziemy do kina"], correct: "Poszliśmy do kina" },
        { word: "Ho mangiato una pizza", answers: ["Zamówię pizzę", "Zjadłem pizzę", "Lubię pizzę", "Robię pizzę"], correct: "Zjadłem pizzę" },
        { word: "La settimana scorsa", answers: ["W przyszłym tygodniu", "W zeszłym tygodniu", "W każdy weekend", "W tym miesiącu"], correct: "W zeszłym tygodniu" },
        { word: "Che cosa hai fatto?", answers: ["Co zrobiłeś?", "Co teraz robisz?", "Co będziesz robić?", "Dokąd idziesz?"], correct: "Co zrobiłeś?" }
    ],
    a2_health: [
        { word: "Mi fa male la testa", answers: ["Boli mnie głowa", "Mam dobry humor", "Jestem głodny", "Boli mnie noga"], correct: "Boli mnie głowa" },
        { word: "Ho la febbre", answers: ["Jestem zmęczony", "Mam gorączkę", "Jest mi zimno", "Mam katar"], correct: "Mam gorączkę" },
        { word: "Mi sento meglio", answers: ["Czuję się gorzej", "Czuję się lepiej", "Jestem spóźniony", "Jestem zajęty"], correct: "Czuję się lepiej" },
        { word: "Ho bisogno di riposo", answers: ["Potrzebuję odpoczynku", "Potrzebuję wody", "Szukam lekarza", "Idę do szkoły"], correct: "Potrzebuję odpoczynku" },
        { word: "Dov'è la farmacia?", answers: ["Gdzie jest apteka?", "Gdzie jest dworzec?", "Gdzie jest hotel?", "Gdzie jest szkoła?"], correct: "Gdzie jest apteka?" }
    ],
    a2_city: [
        { word: "L'ufficio postale", answers: ["Poczta", "Biblioteka", "Dworzec", "Muzeum"], correct: "Poczta" },
        { word: "La banca", answers: ["Bank", "Sklep", "Apteka", "Piekarnia"], correct: "Bank" },
        { word: "Il municipio", answers: ["Ratusz", "Szpital", "Kino", "Park"], correct: "Ratusz" },
        { word: "Devo prelevare", answers: ["Muszę wypłacić pieniądze", "Muszę kupić bilet", "Muszę zadzwonić", "Muszę odpocząć"], correct: "Muszę wypłacić pieniądze" },
        { word: "È dall'altra parte della strada", answers: ["Jest po drugiej stronie ulicy", "Jest za miastem", "Jest obok dworca", "Jest na końcu parku"], correct: "Jest po drugiej stronie ulicy" }
    ],
    a2_hairdresser: [
        { word: "Vorrei tagliare i capelli", answers: ["Chciałbym obciąć włosy", "Chciałbym umyć samochód", "Chciałbym kupić buty", "Chciałbym zmienić pokój"], correct: "Chciałbym obciąć włosy" },
        { word: "Solo le punte", answers: ["Tylko końcówki", "Bardzo krótko", "Na czarno", "Na jutro"], correct: "Tylko końcówki" },
        { word: "Lo shampoo", answers: ["Szampon", "Grzebień", "Lustro", "Ręcznik"], correct: "Szampon" },
        { word: "Quanto tempo ci vuole?", answers: ["Ile to kosztuje?", "Ile to potrwa?", "O której otwieracie?", "Gdzie mam usiąść?"], correct: "Ile to potrwa?" },
        { word: "Va benissimo così", answers: ["Tak jest bardzo dobrze", "To jest za krótkie", "Proszę poczekać", "Nie podoba mi się"], correct: "Tak jest bardzo dobrze" }
    ],
    a2_post: [
        { word: "Vorrei spedire un pacco", answers: ["Chciałbym wysłać paczkę", "Chciałbym odebrać list", "Chciałbym kupić znaczek", "Chciałbym znaleźć adres"], correct: "Chciałbym wysłać paczkę" },
        { word: "Il francobollo", answers: ["Znaczek pocztowy", "Koperta", "Paczka", "Pocztówka"], correct: "Znaczek pocztowy" },
        { word: "Quanto pesa?", answers: ["Ile waży?", "Ile kosztuje?", "Jak daleko?", "Kiedy przyjdzie?"], correct: "Ile waży?" },
        { word: "L'indirizzo", answers: ["Adres", "Numer telefonu", "Nazwisko", "Kod kraju"], correct: "Adres" },
        { word: "Quando arriva?", answers: ["Kiedy przyjdzie?", "Gdzie to wysłać?", "Kto to odbierze?", "Ile to waży?"], correct: "Kiedy przyjdzie?" }
    ],
    a2_booking: [
        { word: "Vorrei prenotare una camera", answers: ["Chciałbym zarezerwować pokój", "Chciałbym zamówić obiad", "Chciałbym kupić bilet", "Chciałbym wynająć rower"], correct: "Chciałbym zarezerwować pokój" },
        { word: "Per due notti", answers: ["Na dwie noce", "Na dwa tygodnie", "Dla dwóch osób", "O drugiej godzinie"], correct: "Na dwie noce" },
        { word: "A che ora è la partenza?", answers: ["O której jest odjazd?", "Gdzie jest wejście?", "Kiedy jest śniadanie?", "Ile kosztuje bilet?"], correct: "O której jest odjazd?" },
        { word: "La conferma", answers: ["Potwierdzenie", "Rezerwacja", "Walizka", "Podróż"], correct: "Potwierdzenie" },
        { word: "C'è una camera libera?", answers: ["Czy jest wolny pokój?", "Czy jest wolny stolik?", "Czy jest autobus?", "Czy jest bilet?"], correct: "Czy jest wolny pokój?" }
    ],
    a2_compare: [
        { word: "Più grande", answers: ["Większy", "Mniejszy", "Tańszy", "Wolniejszy"], correct: "Większy" },
        { word: "Meno caro", answers: ["Mniej drogi", "Bardzo drogi", "Największy", "Bardziej nowy"], correct: "Mniej drogi" },
        { word: "Il migliore", answers: ["Najlepszy", "Najgorszy", "Najmniejszy", "Najstarszy"], correct: "Najlepszy" },
        { word: "Come questo", answers: ["Taki jak ten", "Większy od tego", "Mniejszy od tego", "Inny niż tamten"], correct: "Taki jak ten" },
        { word: "È più facile", answers: ["To jest łatwiejsze", "To jest trudniejsze", "To jest droższe", "To jest wolniejsze"], correct: "To jest łatwiejsze" }
    ],
    a2_phone: [
        { word: "Pronto, chi parla?", answers: ["Halo, kto mówi?", "Dzień dobry, kto idzie?", "Proszę wejść", "Do kogo to jest?"], correct: "Halo, kto mówi?" },
        { word: "Puoi richiamarmi?", answers: ["Możesz oddzwonić?", "Możesz napisać?", "Możesz poczekać?", "Możesz przyjść?"], correct: "Możesz oddzwonić?" },
        { word: "La linea è occupata", answers: ["Linia jest zajęta", "Telefon jest nowy", "Nie ma zasięgu", "Bateria jest pełna"], correct: "Linia jest zajęta" },
        { word: "Ti passo Marco", answers: ["Przełączę cię do Marco", "Poczekam na Marco", "Zadzwonię do Marco", "Napiszę do Marco"], correct: "Przełączę cię do Marco" },
        { word: "Ci sentiamo dopo", answers: ["Usłyszymy się później", "Spotkamy się wczoraj", "Zobaczymy się rano", "Porozmawiajmy teraz"], correct: "Usłyszymy się później" }
    ],
    a2_seasons: [
        { word: "La primavera", answers: ["Wiosna", "Lato", "Jesień", "Zima"], correct: "Wiosna" },
        { word: "In autunno piove spesso", answers: ["Jesienią często pada", "Latem jest gorąco", "Zimą pada śnieg", "Wiosną wieje wiatr"], correct: "Jesienią często pada" },
        { word: "Fa molto caldo", answers: ["Jest bardzo gorąco", "Jest bardzo zimno", "Pada deszcz", "Wieje wiatr"], correct: "Jest bardzo gorąco" },
        { word: "La temperatura", answers: ["Temperatura", "Pogoda", "Chmura", "Burza"], correct: "Temperatura" },
        { word: "Preferisco l'inverno", answers: ["Wolę zimę", "Lubię lato", "Nie lubię jesieni", "Wybieram wiosnę"], correct: "Wolę zimę" }
    ],
    b1_story: [
        { word: "All'improvviso", answers: ["Nagle", "Na końcu", "Na początku", "Powoli"], correct: "Nagle" },
        { word: "Mentre camminavo", answers: ["Kiedy spacerowałem", "Zanim wyszedłem", "Kiedy zasnąłem", "Gdy wróciłem"], correct: "Kiedy spacerowałem" },
        { word: "Dopo qualche minuto", answers: ["Po kilku minutach", "Przed chwilą", "Za kilka dni", "Przez cały tydzień"], correct: "Po kilku minutach" },
        { word: "Alla fine", answers: ["Na końcu", "Na początku", "W międzyczasie", "Następnego dnia"], correct: "Na końcu" },
        { word: "È successo qualcosa", answers: ["Coś się wydarzyło", "Nic się nie stało", "Coś się zgubiło", "Ktoś zadzwonił"], correct: "Coś się wydarzyło" }
    ],
    b1_opinion: [
        { word: "Secondo me", answers: ["Moim zdaniem", "Z twojej strony", "Na przykład", "Z tego powodu"], correct: "Moim zdaniem" },
        { word: "Sono d'accordo", answers: ["Zgadzam się", "Nie rozumiem", "Nie pamiętam", "Mam wątpliwości"], correct: "Zgadzam się" },
        { word: "Non sono convinto", answers: ["Nie jestem przekonany", "Jestem zachwycony", "Nie mam czasu", "Jestem gotowy"], correct: "Nie jestem przekonany" },
        { word: "Da una parte", answers: ["Z jednej strony", "Z drugiej strony", "W każdym razie", "W tej chwili"], correct: "Z jednej strony" },
        { word: "A mio parere", answers: ["Według mnie", "Według ciebie", "Na szczęście", "Niestety"], correct: "Według mnie" }
    ],
    b1_future: [
        { word: "Mi piacerebbe viaggiare", answers: ["Chciałbym podróżować", "Podróżowałem wczoraj", "Nie lubię podróży", "Muszę wracać"], correct: "Chciałbym podróżować" },
        { word: "Il mio obiettivo", answers: ["Mój cel", "Moja przeszłość", "Moja decyzja", "Mój problem"], correct: "Mój cel" },
        { word: "Ho intenzione di studiare", answers: ["Zamierzam się uczyć", "Skończyłem naukę", "Uczę się od rana", "Nie chcę się uczyć"], correct: "Zamierzam się uczyć" },
        { word: "In futuro", answers: ["W przyszłości", "W przeszłości", "W tej chwili", "W zeszłym roku"], correct: "W przyszłości" },
        { word: "Spero di riuscirci", answers: ["Mam nadzieję, że mi się uda", "Wiem, że to niemożliwe", "Nie chcę próbować", "Muszę to kupić"], correct: "Mam nadzieję, że mi się uda" }
    ],
    b1_work: [
        { word: "Il colloquio", answers: ["Rozmowa kwalifikacyjna", "Przerwa", "Wykład", "Spotkanie rodzinne"], correct: "Rozmowa kwalifikacyjna" },
        { word: "Le competenze", answers: ["Umiejętności", "Obowiązki", "Wynagrodzenie", "Wakacje"], correct: "Umiejętności" },
        { word: "Frequentare un corso", answers: ["Uczęszczać na kurs", "Prowadzić samochód", "Szukać pracy", "Odpoczywać"], correct: "Uczęszczać na kurs" },
        { word: "L'esperienza", answers: ["Doświadczenie", "Wykształcenie", "Wynik", "Zadanie"], correct: "Doświadczenie" },
        { word: "Lavoro a tempo pieno", answers: ["Pracuję na pełny etat", "Pracuję z domu", "Pracuję w weekend", "Szukam pracy"], correct: "Pracuję na pełny etat" }
    ],
    b1_tech: [
        { word: "Scaricare un file", answers: ["Pobrać plik", "Usunąć zdjęcie", "Wysłać list", "Włączyć muzykę"], correct: "Pobrać plik" },
        { word: "La password", answers: ["Hasło", "Ekran", "Klawiatura", "Ładowarka"], correct: "Hasło" },
        { word: "Aggiornare il programma", answers: ["Zaktualizować program", "Zamknąć okno", "Zapisać dokument", "Wyłączyć komputer"], correct: "Zaktualizować program" },
        { word: "La connessione è lenta", answers: ["Połączenie jest wolne", "Bateria jest słaba", "Ekran jest jasny", "Plik jest duży"], correct: "Połączenie jest wolne" },
        { word: "Condividere una foto", answers: ["Udostępnić zdjęcie", "Wydrukować zdjęcie", "Zrobić zdjęcie", "Usunąć zdjęcie"], correct: "Udostępnić zdjęcie" }
    ],
    b1_culture: [
        { word: "La tradizione", answers: ["Tradycja", "Podróż", "Wystawa", "Wiadomość"], correct: "Tradycja" },
        { word: "La festa nazionale", answers: ["Święto narodowe", "Urodziny", "Festiwal filmowy", "Wakacje szkolne"], correct: "Święto narodowe" },
        { word: "Un'opera d'arte", answers: ["Dzieło sztuki", "Przedstawienie", "Książka kucharska", "Zabytek"], correct: "Dzieło sztuki" },
        { word: "La mostra", answers: ["Wystawa", "Koncert", "Parada", "Lekcja"], correct: "Wystawa" },
        { word: "Celebrare insieme", answers: ["Świętować razem", "Podróżować samotnie", "Pracować wspólnie", "Uczyć się szybko"], correct: "Świętować razem" }
    ],
    b1_environment: [
        { word: "La raccolta differenziata", answers: ["Segregacja odpadów", "Ochrona zabytków", "Prognoza pogody", "Energia słoneczna"], correct: "Segregacja odpadów" },
        { word: "Risparmiare energia", answers: ["Oszczędzać energię", "Zużywać wodę", "Sadzać kwiaty", "Sortować ubrania"], correct: "Oszczędzać energię" },
        { word: "L'inquinamento", answers: ["Zanieczyszczenie", "Oczyszczenie", "Krajobraz", "Ochrona"], correct: "Zanieczyszczenie" },
        { word: "Proteggere la natura", answers: ["Chronić przyrodę", "Podziwiać miasto", "Podróżować pociągiem", "Oszczędzać czas"], correct: "Chronić przyrodę" },
        { word: "Le energie rinnovabili", answers: ["Odnawialne źródła energii", "Paliwa kopalne", "Zasoby wody", "Odpady domowe"], correct: "Odnawialne źródła energii" }
    ],
    b1_problems: [
        { word: "Ho un problema con la prenotazione", answers: ["Mam problem z rezerwacją", "Mam pytanie o drogę", "Chcę zmienić termin", "Zgubiłem bilet"], correct: "Mam problem z rezerwacją" },
        { word: "Potrebbe aiutarmi?", answers: ["Czy mógłby mi pan pomóc?", "Czy może pan poczekać?", "Czy mogę zapłacić?", "Czy mogę wejść?"], correct: "Czy mógłby mi pan pomóc?" },
        { word: "Propongo una soluzione", answers: ["Proponuję rozwiązanie", "Szukam odpowiedzi", "Zgłaszam problem", "Zmieniam zdanie"], correct: "Proponuję rozwiązanie" },
        { word: "È necessario controllare", answers: ["Trzeba sprawdzić", "Nie trzeba czekać", "Można zapłacić", "Warto odpocząć"], correct: "Trzeba sprawdzić" },
        { word: "Possiamo trovare un accordo", answers: ["Możemy znaleźć porozumienie", "Możemy odwołać spotkanie", "Możemy zmienić drogę", "Możemy zadzwonić później"], correct: "Możemy znaleźć porozumienie" }
    ],
    b1_people: [
        { word: "Ci vediamo sabato?", answers: ["Widzimy się w sobotę?", "Pracujesz w sobotę?", "Wyjeżdżasz w sobotę?", "Uczysz się w sobotę?"], correct: "Widzimy się w sobotę?" },
        { word: "Mi fa piacere rivederti", answers: ["Miło znów cię widzieć", "Nie chcę cię widzieć", "Miło cię poznać", "Do zobaczenia jutro"], correct: "Miło znów cię widzieć" },
        { word: "Ci conosciamo da anni", answers: ["Znamy się od lat", "Poznaliśmy się wczoraj", "Mieszkamy obok siebie", "Pracujemy razem"], correct: "Znamy się od lat" },
        { word: "Che ne dici di uscire?", answers: ["Co powiesz na wyjście?", "Dokąd teraz idziesz?", "Kiedy wracasz?", "Czy chcesz coś zjeść?"], correct: "Co powiesz na wyjście?" },
        { word: "È stato un piacere", answers: ["To była przyjemność", "To było trudne", "To było daleko", "To było ciekawe"], correct: "To była przyjemność" }
    ],
    b1_debate: [
        { word: "Da questo punto di vista", answers: ["Z tego punktu widzenia", "Z drugiej strony", "W tym samym czasie", "Na przykład"], correct: "Z tego punktu widzenia" },
        { word: "Vorrei aggiungere che", answers: ["Chciałbym dodać, że", "Chciałbym zapytać, czy", "Muszę powiedzieć, że", "Nie zgadzam się, bo"], correct: "Chciałbym dodać, że" },
        { word: "Tuttavia", answers: ["Jednak", "Dlatego", "Ponieważ", "Oprócz"], correct: "Jednak" },
        { word: "In conclusione", answers: ["Podsumowując", "Na początku", "Na przykład", "W międzyczasie"], correct: "Podsumowując" },
        { word: "È importante considerare", answers: ["Ważne jest, aby wziąć pod uwagę", "Warto o tym zapomnieć", "Nie trzeba tego zmieniać", "Trudno to zrozumieć"], correct: "Ważne jest, aby wziąć pod uwagę" }
    ],
};


const sentenceModules = {"presentarsi":{"title":"Przedstaw się","icon":"👋","description":"Imię, wiek, pochodzenie, języki i kilka informacji o sobie.","sentences":[["Mi chiamo Anna.","Mam na imię Anna."],["Come ti chiami?","Jak masz na imię?"],["Ho tredici anni.","Mam trzynaście lat."],["Quanti anni hai?","Ile masz lat?"],["Sono polacco.","Jestem Polakiem."],["Sono polacca.","Jestem Polką."],["Vengo dalla Polonia.","Pochodzę z Polski."],["Di dove sei?","Skąd jesteś?"],["Abito a Varsavia.","Mieszkam w Warszawie."],["Dove abiti?","Gdzie mieszkasz?"],["Parlo polacco.","Mówię po polsku."],["Studio italiano.","Uczę się włoskiego."],["Parlo un po' di italiano.","Mówię trochę po włosku."],["Quali lingue parli?","Jakimi językami mówisz?"],["Sono uno studente.","Jestem uczniem."],["Sono una studentessa.","Jestem uczennicą."],["Mi piace la musica.","Lubię muzykę."],["Mi piace giocare ai videogiochi.","Lubię grać w gry komputerowe."],["Ho un fratello e una sorella.","Mam brata i siostrę."],["Vivo con la mia famiglia.","Mieszkam z moją rodziną."],["Piacere di conoscerti.","Miło cię poznać."],["Piacere, anche per me.","Mnie również miło."],["Questa è la mia amica.","To jest moja przyjaciółka."],["Lui è mio fratello.","On jest moim bratem."],["E tu, raccontami di te.","A ty opowiedz mi o sobie."]]},"dove_sei":{"title":"Opowiedz, gdzie jesteś","icon":"🗺️","description":"Mów, gdzie się znajdujesz, pytaj o drogę i opisuj okolicę.","sentences":[["Sono in Italia.","Jestem we Włoszech."],["Mi trovo a Roma.","Znajduję się w Rzymie."],["Dove sei?","Gdzie jesteś?"],["Sono in centro.","Jestem w centrum."],["Sono vicino alla stazione.","Jestem blisko dworca."],["La piazza è qui vicino.","Plac jest tutaj niedaleko."],["Dov'è il museo?","Gdzie jest muzeum?"],["Il museo è davanti alla banca.","Muzeum jest przed bankiem."],["La farmacia è a destra.","Apteka jest po prawej."],["La scuola è a sinistra.","Szkoła jest po lewej."],["Vai sempre dritto.","Idź cały czas prosto."],["Gira a destra alla prossima strada.","Skręć w prawo na następnej ulicy."],["Gira a sinistra al semaforo.","Skręć w lewo przy światłach."],["Quanto dista il centro?","Jak daleko jest centrum?"],["È molto lontano?","Czy to bardzo daleko?"],["È a cinque minuti a piedi.","To pięć minut pieszo."],["Sono in albergo.","Jestem w hotelu."],["La mia camera è al secondo piano.","Mój pokój jest na drugim piętrze."],["Cerco una fermata dell'autobus.","Szukam przystanku autobusowego."],["L'autobus arriva tra dieci minuti.","Autobus przyjedzie za dziesięć minut."],["Vorrei andare al Colosseo.","Chciałbym pojechać do Koloseum."],["Può indicarmi la strada?","Czy może mi pan wskazać drogę?"],["Mi sono perso.","Zgubiłem się."],["Ho una mappa sul telefono.","Mam mapę w telefonie."],["Grazie per il suo aiuto.","Dziękuję za pańską pomoc."]]},"al_caffe":{"title":"Zamawiaj w kawiarni","icon":"☕","description":"Zamawiaj napoje i przekąski, pytaj o ceny i rozmawiaj z obsługą.","sentences":[["Buongiorno, vorrei un cappuccino.","Dzień dobry, poproszę cappuccino."],["Vorrei un caffè, per favore.","Poproszę kawę."],["Avete un tavolo libero?","Czy macie wolny stolik?"],["Un tavolo per due, per favore.","Stolik dla dwóch osób, proszę."],["Posso vedere il menù?","Czy mogę zobaczyć menu?"],["Che cosa mi consiglia?","Co mi pan/pani poleca?"],["Prendo un tè caldo.","Wezmę gorącą herbatę."],["Vorrei anche un cornetto.","Poproszę również rogalika."],["Avete qualcosa senza latte?","Czy macie coś bez mleka?"],["Sono allergico alle noci.","Mam alergię na orzechy."],["Per me un succo d'arancia.","Dla mnie sok pomarańczowy."],["Con zucchero, per favore.","Z cukrem, proszę."],["Senza zucchero, grazie.","Bez cukru, dziękuję."],["È possibile pagare con la carta?","Czy można zapłacić kartą?"],["Quanto costa il cappuccino?","Ile kosztuje cappuccino?"],["Il conto, per favore.","Poproszę rachunek."],["Da portare via, per favore.","Na wynos, proszę."],["Vorrei un bicchiere d'acqua.","Poproszę szklankę wody."],["Possiamo sederci fuori?","Czy możemy usiąść na zewnątrz?"],["Questo tavolo è libero?","Czy ten stolik jest wolny?"],["La colazione è inclusa?","Czy śniadanie jest wliczone?"],["È tutto molto buono.","Wszystko jest bardzo dobre."],["Mi porta un altro cucchiaino?","Czy przyniesie mi pan/pani kolejną małą łyżeczkę?"],["Posso avere una bustina di zucchero?","Czy mogę prosić o saszetkę cukru?"],["Grazie, buona giornata!","Dziękuję, miłego dnia!"]]}};

const writingModules = {
 presentarsi:[
  [["Chcę się przedstawić.","Vorrei presentarmi."],["Jestem Polakiem.","Sono polacco."],["Pochodzę z Polski.","Vengo dalla Polonia."],["Mieszkam w Warszawie.","Abito a Varsavia."],["Uczę się włoskiego.","Studio italiano."]],
  [["Jak masz na imię?","Come ti chiami?"],["Ile masz lat?","Quanti anni hai?"],["Skąd jesteś?","Di dove sei?"],["Gdzie mieszkasz?","Dove abiti?"],["Miło cię poznać.","Piacere di conoscerti."]],
  [["Mam trzynaście lat.","Ho tredici anni."],["Mówię po polsku.","Parlo polacco."],["Mówię trochę po włosku.","Parlo un po' di italiano."],["Lubię muzykę.","Mi piace la musica."],["Jestem uczniem.","Sono uno studente."]],
  [["Jakimi językami mówisz?","Quali lingue parli?"],["To jest moja przyjaciółka.","Questa è la mia amica."],["On jest moim bratem.","Lui è mio fratello."],["Mieszkam z moją rodziną.","Vivo con la mia famiglia."],["Opowiedz mi o sobie.","Raccontami di te."]],
  [["Jestem Polką.","Sono polacca."],["Mnie również miło.","Piacere, anche per me."],["Lubię grać w gry.","Mi piace giocare ai videogiochi."],["Mam brata i siostrę.","Ho un fratello e una sorella."],["Jestem tutaj nowy.","Sono nuovo qui."]]
 ],
 dove_sei:[
  [["Jestem we Włoszech.","Sono in Italia."],["Gdzie jesteś?","Dove sei?"],["Jestem w centrum.","Sono in centro."],["Jestem w hotelu.","Sono in albergo."],["Plac jest niedaleko.","La piazza è qui vicino."]],
  [["Gdzie jest muzeum?","Dov'è il museo?"],["Apteka jest po prawej.","La farmacia è a destra."],["Szkoła jest po lewej.","La scuola è a sinistra."],["Idź prosto.","Vai sempre dritto."],["Czy to daleko?","È molto lontano?"]],
  [["Jestem w Rzymie.","Mi trovo a Roma."],["Jestem blisko dworca.","Sono vicino alla stazione."],["To pięć minut pieszo.","È a cinque minuti a piedi."],["Zgubiłem się.","Mi sono perso."],["Mam mapę w telefonie.","Ho una mappa sul telefono."]],
  [["Szukam przystanku autobusowego.","Cerco una fermata dell'autobus."],["Autobus przyjedzie za dziesięć minut.","L'autobus arriva tra dieci minuti."],["Chcę jechać do Koloseum.","Vorrei andare al Colosseo."],["Dziękuję za pomoc.","Grazie per il suo aiuto."],["Może mi pan wskazać drogę?","Può indicarmi la strada?"]],
  [["Muzeum jest przed bankiem.","Il museo è davanti alla banca."],["Skręć w prawo.","Gira a destra."],["Skręć w lewo.","Gira a sinistra."],["Mój pokój jest na drugim piętrze.","La mia camera è al secondo piano."],["Ile kosztuje bilet?","Quanto costa il biglietto?"]]
 ],
 al_caffe:[
  [["Dzień dobry, poproszę cappuccino.","Buongiorno, vorrei un cappuccino."],["Poproszę kawę.","Vorrei un caffè, per favore."],["Poproszę herbatę.","Vorrei un tè."],["Poproszę rogalika.","Vorrei un cornetto."],["Poproszę szklankę wody.","Vorrei un bicchiere d'acqua."]],
  [["Czy mogę zobaczyć menu?","Posso vedere il menù?"],["Co mi polecasz?","Che cosa mi consiglia?"],["Ile kosztuje cappuccino?","Quanto costa il cappuccino?"],["Poproszę rachunek.","Il conto, per favore."],["Na wynos, proszę.","Da portare via, per favore."]],
  [["Stolik dla dwóch osób, proszę.","Un tavolo per due, per favore."],["Wezmę gorącą herbatę.","Prendo un tè caldo."],["Dla mnie sok pomarańczowy.","Per me un succo d'arancia."],["Z cukrem, proszę.","Con zucchero, per favore."],["Bez cukru, dziękuję.","Senza zucchero, grazie."]],
  [["Czy macie wolny stolik?","Avete un tavolo libero?"],["Czy można zapłacić kartą?","È possibile pagare con la carta?"],["Możemy usiąść na zewnątrz?","Possiamo sederci fuori?"],["Wszystko jest bardzo dobre.","È tutto molto buono."],["Dziękuję, miłego dnia!","Grazie, buona giornata!"]],
  [["Czy macie coś bez mleka?","Avete qualcosa senza latte?"],["Mam alergię na orzechy.","Sono allergico alle noci."],["Czy ten stolik jest wolny?","Questo tavolo è libero?"],["Czy śniadanie jest wliczone?","La colazione è inclusa?"],["Poproszę saszetkę cukru.","Posso avere una bustina di zucchero?"]]
 ]
};
const writingModuleIds={};
const writingLessonSets={};
Object.entries(writingModules).forEach(([moduleId,lessons])=>{
 writingModuleIds[moduleId]=[];
 lessons.forEach((items,index)=>{
  const id="write_"+moduleId+"_"+String(index+1).padStart(2,"0");
  writingModuleIds[moduleId].push(id);
  writingLessonSets[id]=items.map(([prompt,answer])=>({prompt,answer}));
 });
});

const sentenceLessonSets = {};
const sentenceModuleIds = {};
Object.entries(sentenceModules).forEach(([moduleId, module]) => {
    sentenceModuleIds[moduleId] = [];
    for (let i=0;i<25;i++) {
        const id=moduleId+"_"+String(i+1).padStart(2,"0");
        sentenceModuleIds[moduleId].push(id);
        const questions=[];
        for(let q=0;q<5;q++){
            const index=(i+q)%module.sentences.length;
            const pair=module.sentences[index];
            const wrong=module.sentences.filter((_,n)=>n!==index).map(x=>x[1]);
            const start=(index*3)%wrong.length;
            questions.push({word:pair[0],correct:pair[1],answers:[pair[1],wrong[start],wrong[(start+1)%wrong.length],wrong[(start+2)%wrong.length]]});
        }
        sentenceLessonSets[id]=questions;
    }
});
const allLessonSets={...lessonSets,...sentenceLessonSets};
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
                fish: Number.isFinite(saved.fish) ? Math.max(0, saved.fish) : 0,
                fishLessons: Array.isArray(saved.fishLessons) ? saved.fishLessons : [],
                fedDate: typeof saved.fedDate === "string" ? saved.fedDate : "",
                feedCount: Number.isFinite(saved.feedCount) ? Math.max(0, Math.min(3, saved.feedCount)) : 0,
                lastFeedAt: Number.isFinite(saved.lastFeedAt) ? saved.lastFeedAt : 0,
                fedUntil: Number.isFinite(saved.fedUntil) ? saved.fedUntil : 0,
                bonusUntil: Number.isFinite(saved.bonusUntil) ? saved.bonusUntil : 0,
                lastResult: Number.isFinite(saved.lastResult) ? Math.max(0, Math.min(100, saved.lastResult)) : null,
                lastStudy: typeof saved.lastStudy === "string" ? saved.lastStudy : ""
            };
        }
    } catch (error) {
        console.warn("Nie udało się odczytać postępów:", error);
    }
    const oldXp = Number(localStorage.getItem(LEGACY_XP_KEY)) || 0;
    return { xp: Math.max(0, oldXp), completed: [], reviews: [], streak: 0, fish: 0, fishLessons: [], fedDate: "", feedCount: 0, lastFeedAt: 0, fedUntil: 0, bonusUntil: 0, lastResult: null, lastStudy: "" };
}

let progress = loadProgress();
const levelLessonIds = {
    A1: ["greetings","basics","numbers","numbers_teens","numbers_tens","colors","family","food","airport","hotel","directions","transport","sightseeing","restaurant","drinks","dishes","paying","cafe","school","weekdays","time","routine","weather","shopping","clothes","prices","sizes","gifts","home","furniture","sports","hobbies","weekend"],
    A2: ["a2_intro","a2_past","a2_health","a2_city","a2_hairdresser","a2_post","a2_booking","a2_compare","a2_phone","a2_seasons"],
    B1: ["b1_story","b1_opinion","b1_future","b1_work","b1_tech","b1_culture","b1_environment","b1_problems","b1_people","b1_debate"]
};
const levelOrder = ["A1", "A2", "B1"];

let activeLesson = "greetings";
let activeQuestionSet = null;
let isReviewMode = false;
let activeReviewLevel = null;
let currentCorrectAnswer = "";
let currentPromptIsItalian = true;
let currentPromptText = "";
let currentItalianWord = "";
let questionIndex = 0;
let lessonXp = 0;
let correctAnswers = 0;
let answered = false;
let isWritingMode = false;
let activeWritingSet = null;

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

function getLocalDateKey() {
    const now = new Date();
    return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
}
function isPenguinFed() {
    return Number(progress.fedUntil || 0) > Date.now();
}
function isPointBonusActive() {
    return Number(progress.bonusUntil || 0) > Date.now();
}
function getTaskXpReward() {
    if (isReviewMode) return 2;
    const baseXp = isPenguinFed() ? 2 : 1;
    return baseXp * (isPointBonusActive() ? 2 : 1);
}
function formatRemainingTime(until) {
    const remaining = Math.max(0, until - Date.now());
    const hours = Math.floor(remaining / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    return hours > 0 ? hours + " godz. " + minutes + " min" : minutes + " min";
}
function getDailyFeedCount() {
    return progress.fedDate === getLocalDateKey() ? Number(progress.feedCount || 0) : 0;
}
function feedPenguin() {
    const dailyCount = getDailyFeedCount();
    if (isPenguinFed() || progress.fish < 1 || dailyCount >= 2) return;
    progress.fish -= 1;
    progress.fedDate = getLocalDateKey();
    progress.feedCount = dailyCount + 1;
    progress.lastFeedAt = Date.now();
    progress.fedUntil = Date.now() + 3 * 60 * 60 * 1000;
    saveProgress();
    updateStats();
}
function buyExtraFeed() {
    const count = getDailyFeedCount();
    const readyAfter = Number(progress.lastFeedAt || 0) + 3 * 60 * 60 * 1000;
    if (count !== 2 || isPenguinFed() || Date.now() < readyAfter || progress.xp < 50) return;
    progress.xp -= 50;
    progress.feedCount = 3;
    progress.lastFeedAt = Date.now();
    progress.fedUntil = Date.now() + 3 * 60 * 60 * 1000;
    saveProgress();
    updateStats();
}
function buyFish() {
    if (progress.xp < 50) return;
    progress.xp -= 50;
    progress.fish += 1;
    saveProgress();
    updateStats();
}
function buyPointBonus() {
    if (progress.xp < 100 || isPointBonusActive()) return;
    progress.xp -= 100;
    progress.bonusUntil = Date.now() + 60 * 60 * 1000;
    saveProgress();
    updateStats();
}

function updateStats() {
    const level = getLevel();
    const levelXp = progress.xp % 50;
    const lessonIds = Object.keys(allLessonSets);
    const completedCount = progress.completed.filter(id => allLessonSets[id]).length;
    const badges = Number(completedCount >= 1) + Number(progress.xp >= 20) + Number(progress.streak >= 3);

    xpCounter.textContent = `⭐ ${progress.xp} XP`;
    levelCounter.textContent = `Poziom ${level}`;
    streakCounter.textContent = `🔥 ${progress.streak} dni`;
    byId("summary-xp").textContent = progress.xp;
    byId("summary-lessons").textContent = `${completedCount}/${lessonIds.length}`;
    byId("summary-badges").textContent = badges;
    byId("mini-result").textContent = progress.lastResult === null ? "—" : `${progress.lastResult}%`;
    byId("mini-lessons").textContent = completedCount;
    byId("mini-badges").textContent = badges;
    byId("mini-xp").textContent = progress.xp;
    byId("mini-streak").textContent = `🔥 ${progress.streak}`;
    byId("mini-fish").textContent = `🐟 ${progress.fish}`;
    byId("mini-peek-xp").textContent = `${progress.xp} XP`;
    byId("mini-peek-fish").textContent = `🐟 ${progress.fish}`;
    const feedButton = byId("feed-penguin-button");
    const feedStatus = byId("feed-penguin-status");
    const fed = isPenguinFed();
    const bonus = isPointBonusActive();
    const shopXp = byId("shop-xp-balance");
    const shopFish = byId("shop-fish-balance");
    const shopFed = byId("shop-fed-status");
    if (shopXp) shopXp.textContent = progress.xp + " XP";
    if (shopFish) shopFish.textContent = progress.fish;
    if (shopFed) shopFed.textContent = fed ? "Najedzony 🐧" : "Głodny 🐟";
    const dailyFeeds = getDailyFeedCount();
    if (feedButton) {
        feedButton.disabled = fed || progress.fish < 1 || dailyFeeds >= 2;
        feedButton.textContent = fed ? "🐧 Pingwin najedzony!" : dailyFeeds >= 2 ? "🐟 Wykorzystano 2 karmienia" : "🐟 Nakarm pingwinka (1 ryba · 3 godz.)";
    }
    if (feedStatus) {
        feedStatus.textContent = fed
            ? "🐧 Najedzony jeszcze przez " + formatRemainingTime(progress.fedUntil) + " · zadanie daje 2 XP. Karmienia dziś: " + dailyFeeds + "/2."
            : dailyFeeds < 2
                ? (progress.fish > 0 ? "Masz rybkę! Karmienia dziś: " + dailyFeeds + "/2." : "Bez karmienia zadanie daje 1 XP. Karmienia dziś: " + dailyFeeds + "/2.")
                : "Wykorzystano 2 karmienia. Dodatkowe odblokuje się po 3 godzinach i kosztuje 50 XP.";
    }
    const extraFeedButton = byId("buy-extra-feed-button");
    if (extraFeedButton) {
        const extraReady = dailyFeeds === 2 && !fed && Date.now() >= Number(progress.lastFeedAt || 0) + 3 * 60 * 60 * 1000;
        extraFeedButton.disabled = !extraReady || progress.xp < 50;
        extraFeedButton.textContent = dailyFeeds >= 3 ? "Dodatkowe karmienie wykorzystane" : extraReady ? "Kup dodatkowe karmienie" : "Odblokuje się po 3 godz.";
    }
    const bonusStatus = byId("point-bonus-status");
    if (bonusStatus) bonusStatus.textContent = bonus
        ? "✨ Bonus ×2 aktywny jeszcze przez " + formatRemainingTime(progress.bonusUntil) + "."
        : "Bonus ×2 podwaja XP przez 1 godzinę.";
    const buyFishButton = byId("buy-fish-button");
    if (buyFishButton) buyFishButton.disabled = progress.xp < 50;
    const buyBonusButton = byId("buy-bonus-button");
    if (buyBonusButton) {
        buyBonusButton.disabled = progress.xp < 100 || bonus;
        buyBonusButton.textContent = bonus ? "Bonus aktywny ✓" : "Kup za 100 XP";
    }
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
    updateSentenceModuleProgress();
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

import { playItalianWord } from "./sounds.js?v=20261213-4";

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


function renderSentenceModules(){
 const root=byId("sentence-modules"); if(!root)return; root.replaceChildren();
 Object.entries(sentenceModules).forEach(([moduleId,module])=>{
  const section=document.createElement("section"); section.className="sentence-module";
  const heading=document.createElement("div"); heading.className="sentence-module-heading";
  heading.innerHTML=`<span class="sentence-module-icon">${module.icon}</span><div><p class="eyebrow">MODUŁ · 30 LEKCJI</p><h2>${module.title}</h2><p>${module.description}</p><div class="sentence-module-progress"><span id="sentence-progress-${moduleId}">0/30 ukończonych</span><span class="sentence-progress-track"><i id="sentence-fill-${moduleId}"></i></span></div></div>`;
  section.appendChild(heading);
  const grid=document.createElement("div"); grid.className="sentence-lesson-grid";
  const writingPositions=new Set([4,9,14,19,24]);
  let regularIndex=0, writingIndex=0;
  for(let position=1;position<=30;position++){
   const card=document.createElement("article"); card.className="sentence-lesson-card";
   if(writingPositions.has(position)){
    const id=writingModuleIds[moduleId][writingIndex];
    card.classList.add("writing-lesson-card");
    card.innerHTML='<span class="sentence-lesson-number" data-lesson-number="'+position+'">'+position+'</span><div class="sentence-lesson-copy"><strong>Lekcja '+position+' · Pisanie</strong><small>5 zdań do samodzielnego wpisania</small><span class="difficulty-tag">TRUDNE</span></div><button type="button" class="button sentence-start" data-writing-lesson="'+id+'">Start</button>';
    writingIndex++;
   } else {
    const id=sentenceModuleIds[moduleId][regularIndex];
    card.innerHTML='<span class="sentence-lesson-number">'+position+'</span><div class="sentence-lesson-copy"><strong>Lekcja '+position+'</strong><small>7 zadań · 5 odpowiedzi + 2 układanki</small></div><button type="button" class="button sentence-start" data-sentence-lesson="'+id+'">Start</button>';
    regularIndex++;
   }
   grid.appendChild(card);
  }
  section.appendChild(grid); root.appendChild(section);
 }); updateSentenceModuleProgress();
}
function updateSentenceModuleProgress(){
 Object.entries(sentenceModuleIds).forEach(([moduleId,ids])=>{
  const writingIds=writingModuleIds[moduleId]||[];
  const orderedIds=[];
  let regularIndex=0,writingIndex=0;
  for(let position=1;position<=30;position++){
   if([4,9,14,19,24].includes(position)) orderedIds.push(writingIds[writingIndex++]);
   else orderedIds.push(ids[regularIndex++]);
  }
  const count=orderedIds.filter(id=>progress.completed.includes(id)).length;
  const total=orderedIds.length;
  const label=byId("sentence-progress-"+moduleId),fill=byId("sentence-fill-"+moduleId);
  if(label)label.textContent=count+"/"+total+" ukończonych";
  if(fill)fill.style.width=(count/total*100)+"%";

  orderedIds.forEach((id,index)=>{
   const done=progress.completed.includes(id);
   const unlocked=index===0||progress.completed.includes(orderedIds[index-1]);
   const regularButton=document.querySelector('[data-sentence-lesson="'+id+'"]');
   const writingButton=document.querySelector('[data-writing-lesson="'+id+'"]');
   const button=regularButton||writingButton;
   if(!button)return;
   button.disabled=!done&&!unlocked;
   button.title=done?"Możesz powtórzyć tę lekcję":(unlocked?"Rozpocznij lekcję":"Najpierw ukończ poprzednią lekcję");
   button.textContent=done?(writingButton?"Powtórz pisanie":"Powtórz"):(unlocked?(writingButton?"Start pisania":"Start"):"🔒 Zablokowano");
   const small=button.parentElement.querySelector("small");
   if(small)small.textContent=done?"Ukończono ✓":(unlocked?(writingButton?"5 zdań do samodzielnego wpisania":"7 zadań · 5 odpowiedzi + 2 układanki"):"🔒 Ukończ poprzednią lekcję");
  });
 });
}

function makeDragQuestion(question, pool) {
    const targetTokens = question.word.trim().split(/\s+/);
    const used = new Set(targetTokens.map(token => token.toLocaleLowerCase("it-IT")));
    const distractors = [];
    for (const candidate of pool) {
        if (candidate.word === question.word) continue;
        for (const token of candidate.word.trim().split(/\s+/)) {
            const key = token.toLocaleLowerCase("it-IT");
            if (!used.has(key) && !distractors.some(item => item.toLocaleLowerCase("it-IT") === key)) distractors.push(token);
            if (distractors.length >= 3) break;
        }
        if (distractors.length >= 3) break;
    }
    return { type: "drag", word: question.word, correct: question.correct, answers: [], distractors };
}

function startLesson(lessonId) {
    if (!allLessonSets[lessonId]) return;
    const button = document.querySelector(`[data-lesson="${lessonId}"], [data-sentence-lesson="${lessonId}"]`);
    if (button?.disabled) return;
    activeLesson = lessonId;
    const baseQuestions = shuffleArray(allLessonSets[lessonId].map(question => ({ ...question, answers: [...question.answers] })));
    const dragQuestions = baseQuestions.slice(0, 2).map(question => makeDragQuestion(question, baseQuestions));
    activeQuestionSet = shuffleArray([...baseQuestions, ...dragQuestions]);
    isWritingMode = false;
    activeWritingSet = null;
    isReviewMode = false;
    activeReviewLevel = null;
    questionIndex = 0;
    lessonXp = 0;
    correctAnswers = 0;
    openLessonScreen(button?.closest(".lesson-card")?.querySelector("h3")?.textContent || "Twoja lekcja", "LEKCJA · ALLENAMENTO");
    quizPanel.hidden = false;
    showQuestion();
}

function startWritingLesson(lessonId){
 const set=writingLessonSets[lessonId];if(!set)return;
 const button=document.querySelector('[data-writing-lesson="'+lessonId+'"]');
 if(button?.disabled)return;
 activeLesson=lessonId;activeWritingSet=shuffleArray(set.map(x=>({...x})));activeQuestionSet=activeWritingSet;
 isWritingMode=true;isReviewMode=false;activeReviewLevel=null;questionIndex=0;lessonXp=0;correctAnswers=0;
 openLessonScreen(button?.closest(".sentence-lesson-card")?.querySelector("strong")?.textContent||"Lekcja pisania","✍️ SCRITTURA · PISANIE");
 quizPanel.hidden=false;showQuestion();
}
function startReview(level) {
    const ids = levelLessonIds[level];
    if (!ids || !ids.every(id => progress.completed.includes(id))) return;
    const pool = ids.flatMap(id => lessonSets[id] || []);
    activeLesson = "review";
    isWritingMode = false;
    activeWritingSet = null;
    activeReviewLevel = level;
    activeQuestionSet = shuffleArray(pool).slice(0, 20);
    isReviewMode = true;
    questionIndex = 0;
    lessonXp = 0;
    correctAnswers = 0;
    openLessonScreen(`Powtórka poziomu ${level}`, "GRANDE RIPASSO · POWTÓRKA POZIOMU");
    quizPanel.hidden = false;
    showQuestion();
}

function exitLessonScreen() {
    lessonScreen.hidden = true;
    quizPanel.hidden = true;
    document.body.classList.remove("lesson-mode");
    showAppView(currentAppView);
}

function showQuestion() {
    resetDuolingoResultView();
    answered = false;
    nextButton.disabled = true;
    if(isWritingMode){showWritingQuestion();return;}
    const question = activeQuestionSet?.[questionIndex];

    if (question?.type === "drag") {
        showDragQuestion(question);
        return;
    }

    // Zabezpieczenie: nie pokazuj pustego pytania, jeśli zestaw jest niekompletny.
    if (!question || !question.word || !question.correct || !Array.isArray(question.answers)) {
        questionText.textContent = "Nie udało się wczytać tego pytania.";
        answersBox.replaceChildren();
        feedback.textContent = "Wróć do ścieżki i uruchom lekcję ponownie.";
        feedback.className = "quiz-feedback bad";
        nextButton.hidden = true;
        return;
    }

    const isReverse = Math.random() < 0.45;
    currentPromptIsItalian = !isReverse;
    currentItalianWord = question.word;
    currentPromptText = isReverse ? question.correct : question.word;
    currentCorrectAnswer = isReverse ? question.word : question.correct;

    const sourceOptions = isReverse
        ? activeQuestionSet.map(item => item.word)
        : question.answers;
    const distractors = [...new Set(sourceOptions)].filter(value => value && value !== currentCorrectAnswer);
    const options = shuffleArray([currentCorrectAnswer, ...shuffleArray(distractors).slice(0, 3)]);

    questionNumber.textContent = `Pytanie ${questionIndex + 1} z ${activeQuestionSet.length}`;
    quizScore.textContent = isReviewMode ? `🎯 ${lessonXp / 2} / ${activeQuestionSet.length}` : `⭐ ${lessonXp} XP`;
    const percent = (questionIndex / activeQuestionSet.length) * 100;
    progressFill.style.width = `${percent}%`;
    quizProgress.setAttribute("aria-valuenow", String(Math.round(percent)));
    byId("question-instruction").textContent = isReverse
        ? "Wybierz włoskie zdanie pasujące do polskiego tłumaczenia."
        : "Wybierz poprawne polskie tłumaczenie zdania.";
    questionText.textContent = currentPromptText;
    // W trybie polskie pytanie → włoskie odpowiedzi ukrywamy głośnik,
    // aby nie podpowiadał poprawnej odpowiedzi przed wyborem.
    byId("speak-question").hidden = isReverse;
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

function showDragQuestion(question) {
    questionNumber.textContent = `Zadanie ${questionIndex + 1} z ${activeQuestionSet.length}`;
    quizScore.textContent = isReviewMode ? `🎯 ${lessonXp / 2} / ${activeQuestionSet.length}` : `⭐ ${lessonXp} XP`;
    const percent = (questionIndex / activeQuestionSet.length) * 100;
    progressFill.style.width = `${percent}%`;
    quizProgress.setAttribute("aria-valuenow", String(Math.round(percent)));
    byId("question-instruction").textContent = "UŁÓŻ WŁOSKIE SŁOWA NA LINIJCE";
    questionText.textContent = question.correct;
    currentItalianWord = question.word;
    byId("speak-question").hidden = true;
    answersBox.replaceChildren();
    feedback.textContent = "";
    feedback.className = "quiz-feedback";
    nextButton.hidden = true;

    const area = document.createElement("div");
    area.className = "drag-exercise";
    const lineLabel = document.createElement("p");
    lineLabel.className = "drag-area-label";
    lineLabel.textContent = "Twoja odpowiedź — przeciągnij tutaj:";
    const line = document.createElement("div");
    line.className = "drag-answer-line";
    line.setAttribute("aria-label", "Linijka na włoskie słowa");
    const bankLabel = document.createElement("p");
    bankLabel.className = "drag-area-label";
    bankLabel.textContent = "Dostępne słowa:";
    const bank = document.createElement("div");
    bank.className = "drag-word-bank";

    let draggedTile = null;
    let suppressClickUntil = 0;
    const targetTokens = question.word.trim().split(/\s+/);
    const tileTexts = shuffleArray([...targetTokens, ...(question.distractors || [])]);
    tileTexts.forEach((word, index) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "word-tile";
        tile.textContent = word;
        tile.draggable = true;
        tile.dataset.tokenId = String(index);
        tile.addEventListener("dragstart", event => {
            draggedTile = tile;
            suppressClickUntil = Date.now() + 500;
            event.dataTransfer?.setData("text/plain", String(index));
            if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
        });
        tile.addEventListener("dragend", () => {
            draggedTile = null;
            suppressClickUntil = Date.now() + 500;
        });
        tile.addEventListener("click", () => {
            if (Date.now() < suppressClickUntil || answered) return;
            (tile.parentElement === line ? bank : line).appendChild(tile);
        });
        bank.appendChild(tile);
    });

    line.addEventListener("dragover", event => event.preventDefault());
    line.addEventListener("drop", event => {
        event.preventDefault();
        if (draggedTile && !answered) line.appendChild(draggedTile);
        draggedTile = null;
    });

    const controls = document.createElement("div");
    controls.className = "drag-controls";
    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "button button-secondary";
    clear.textContent = "Wyczyść linijkę";
    clear.addEventListener("click", () => {
        if (answered) return;
        [...line.querySelectorAll(".word-tile")].forEach(tile => bank.appendChild(tile));
    });
    const check = document.createElement("button");
    check.type = "button";
    check.className = "button drag-check";
    check.textContent = "Sprawdź";
    check.addEventListener("click", submitDragAnswer);
    controls.append(clear, check);
    area.append(lineLabel, line, bankLabel, bank, controls);
    answersBox.appendChild(area);
}

function submitDragAnswer() {
    if (answered) return;
    const question = activeQuestionSet?.[questionIndex];
    const line = answersBox.querySelector(".drag-answer-line");
    if (!question || !line) return;
    const selected = [...line.querySelectorAll(".word-tile")].map(tile => tile.textContent);
    if (!selected.length) {
        feedback.textContent = "Przeciągnij lub kliknij przynajmniej jeden kafelek.";
        feedback.className = "quiz-feedback bad";
        return;
    }

    answered = true;
    const expected = question.word.trim().split(/\s+/);
    const normalize = value => value.normalize("NFC").toLocaleLowerCase("it-IT");
    const correct = selected.length === expected.length && selected.every((word, index) => normalize(word) === normalize(expected[index]));
    answersBox.querySelectorAll("button").forEach(button => { button.disabled = true; });

    if (correct) {
        correctAnswers += 1;
        const earned = getTaskXpReward();
        lessonXp += earned;
        feedback.textContent = `Perfetto! Świetnie ułożone słowa. +${earned} XP 🎉`;
        feedback.className = "quiz-feedback good";
    } else {
        feedback.textContent = `Jeszcze nie! Poprawna kolejność: ${question.word}`;
        feedback.className = "quiz-feedback bad";
    }
    quizScore.textContent = isReviewMode ? `🎯 ${lessonXp / 2} / ${activeQuestionSet.length}` : `⭐ ${lessonXp} XP`;
    nextButton.textContent = questionIndex === activeQuestionSet.length - 1 ? "Zakończ lekcję" : "Następne zadanie";
    nextButton.disabled = false;
    nextButton.hidden = false;
}

function showWritingQuestion(){
 const task=activeWritingSet?.[questionIndex];if(!task)return;
 questionNumber.textContent="Zdanie "+(questionIndex+1)+" z "+activeWritingSet.length;
 quizScore.textContent="⭐ "+lessonXp+" XP";
 const percent=questionIndex/activeWritingSet.length*100;progressFill.style.width=percent+"%";quizProgress.setAttribute("aria-valuenow",String(Math.round(percent)));
 byId("question-instruction").textContent="PRZETŁUMACZ NA WŁOSKI I WPISZ ODPOWIEDŹ";
 questionText.textContent=task.prompt;byId("speak-question").hidden=true;answersBox.replaceChildren();
 const input=document.createElement("input");input.type="text";input.id="writing-answer";input.className="writing-answer-input";input.placeholder="Wpisz zdanie po włosku…";input.autocomplete="off";input.spellcheck=false;input.setAttribute("aria-label","Wpisz odpowiedź po włosku");
 const submit=document.createElement("button");submit.type="button";submit.className="button writing-submit";submit.textContent="Sprawdź";submit.addEventListener("click",submitWritingAnswer);
 input.addEventListener("keydown",event=>{if(event.key==="Enter")submitWritingAnswer();});answersBox.append(input,submit);
 feedback.textContent="";feedback.className="quiz-feedback";nextButton.hidden=true;input.focus();
}
function submitWritingAnswer(){
 if(answered)return;const input=byId("writing-answer");if(!input)return;
 if(!input.value.trim()){feedback.textContent="Wpisz odpowiedź, zanim ją sprawdzisz.";feedback.className="quiz-feedback bad";return;}
 const clean=value=>value.trim().replace(/[.!?]+$/g,"").replace(/\\s+/g," ").toLocaleLowerCase("it");
 const task=activeWritingSet[questionIndex],correct=clean(input.value)===clean(task.answer);answered=true;input.disabled=true;answersBox.querySelector(".writing-submit").disabled=true;
 if(correct){correctAnswers+=1;const earned=getTaskXpReward();lessonXp+=earned;feedback.textContent="Perfetto! Poprawnie napisane zdanie. +"+earned+" XP 🎉";feedback.className="quiz-feedback good";}
 else{feedback.textContent="Poprawna odpowiedź: "+task.answer;feedback.className="quiz-feedback bad";}
 quizScore.textContent="⭐ "+lessonXp+" XP";nextButton.textContent=questionIndex===activeWritingSet.length-1?"Zakończ lekcję":"Następne zdanie";nextButton.disabled=false;nextButton.hidden=false;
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
        correctAnswers += 1;
        const earned = getTaskXpReward();
        lessonXp += earned;
        feedback.textContent = isReviewMode ? "Świetnie! Poprawna odpowiedź. 🎉" : `Świetnie! Poprawna odpowiedź. +${earned} XP 🎉`;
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
    nextButton.disabled = false;
    nextButton.hidden = false;
}

function resetDuolingoResultView() {
    const result = byId("duolingo-results");
    if (result) result.remove();
    quizPanel.querySelectorAll(".quiz-top, .progress-track, #question-instruction, .question-line, #answers, #quiz-feedback, .quiz-actions").forEach(el => { el.hidden = false; });
}
function showDuolingoResultView(data) {
    quizPanel.querySelectorAll(".quiz-top, .progress-track, #question-instruction, .question-line, #answers, #quiz-feedback, .quiz-actions").forEach(el => { el.hidden = true; });
    const percent = data.total ? Math.round((data.correctCount / data.total) * 100) : 0;
    const result = document.createElement("section");
    result.id = "duolingo-results";
    result.className = "duolingo-results";
    const title = data.passed ? (data.isReview ? "Powtórka zaliczona!" : "Lekcja ukończona!") : "Dobra próba!";
    const subtitle = data.passed ? "Świetna robota! Każde ćwiczenie przybliża Cię do płynnego włoskiego." : "Nie poddawaj się — powtórz lekcję i spróbuj zdobyć jeszcze więcej punktów.";
    const note = data.isReview ? "Powtórka pomaga utrwalić cały poziom." : (data.alreadyCompleted ? "Ta lekcja była już wcześniej zaliczona — tym razem ćwiczyłeś bez dodatkowych XP ani rybek." : (data.fishEarned ? "🐟 Zdobywasz " + data.fishCount + " rybki! " + (data.fishCount === 3 ? "Perfekcyjna lekcja z nakarmionym pingwinkiem!" : "Świetna robota!") : "Postęp zapisany! Kolejna lekcja jest gotowa."));
    result.innerHTML = '<div class="duolingo-result-mascot" aria-hidden="true">' + (data.passed ? '🏆' : '💪') + '</div>' + '<p class="eyebrow">PODSUMOWANIE NAUKI</p><h2>' + title + '</h2><p class="duolingo-result-subtitle">' + subtitle + '</p>' + '<div class="duolingo-result-stats"><div class="duolingo-result-stat"><span class="duolingo-result-icon">🎯</span><strong>' + data.correctCount + '/' + data.total + '</strong><small>Poprawne</small></div><div class="duolingo-result-stat"><span class="duolingo-result-icon">📊</span><strong>' + percent + '%</strong><small>Wynik</small></div><div class="duolingo-result-stat"><span class="duolingo-result-icon">⭐</span><strong>+' + data.earnedXp + '</strong><small>XP</small></div></div>' + '<div class="duolingo-result-progress"><span style="width:' + percent + '%"></span></div><p class="duolingo-result-note">' + note + '</p><button class="button duolingo-result-button" type="button">Wróć do nauki →</button>';
    result.querySelector("button").addEventListener("click", exitLessonScreen);
    quizPanel.appendChild(result);
}
function finishLesson() {
    const correctCount = correctAnswers;
    const passed = correctCount >= Math.ceil(activeQuestionSet.length * 0.6);

    if (isReviewMode) {
        if (passed && activeReviewLevel && !progress.reviews.includes(activeReviewLevel)) {
            progress.reviews.push(activeReviewLevel);
        }
        progress.lastResult = activeQuestionSet?.length ? Math.round((correctCount / activeQuestionSet.length) * 100) : 0;
        recordStudyDay();
        saveProgress();
        updateStats();
        progressFill.style.width = "100%";
        quizProgress.setAttribute("aria-valuenow", "100");
        questionNumber.textContent = passed ? "Poziom zaliczony!" : "Powtórka ukończona";
        questionText.textContent = passed ? "Bravissimo! 🏆" : "Nie przejmuj się! Każdy robi błędy. 💛";
        currentItalianWord = passed ? "Bravissimo" : "Coraggio";
        byId("speak-question").hidden = false;
        answersBox.replaceChildren();
        feedback.textContent = `Twój wynik: ${correctCount} z ${activeQuestionSet.length}. ${passed ? "Świetnie! Odblokowano kolejny poziom." : "Nie zrażaj się — błędy pomagają w nauce. Spróbuj ponownie!"}`;
        feedback.className = passed ? "quiz-feedback good" : "quiz-feedback";
        nextButton.hidden = true;
        nextButton.disabled = true;
        showDuolingoResultView({ passed, correctCount, total: activeQuestionSet.length, earnedXp: 0, isReview: true });
        return;
    }

    const isFirstCompletion = !progress.completed.includes(activeLesson);
    const mistakes = Math.max(0, activeQuestionSet.length - correctCount);
    let fishEarned = false;
    let fishEarnedCount = 0;
    if (isFirstCompletion) {
        progress.completed.push(activeLesson);
        progress.xp += lessonXp;
        if (!progress.fishLessons.includes(activeLesson)) {
            const perfectWithBonuses = mistakes === 0 && isPenguinFed() && isPointBonusActive();
            const fishCount = perfectWithBonuses ? 3 : (mistakes <= 2 ? 1 : 0);
            fishEarnedCount = fishCount;
            if (fishCount > 0) {
                progress.fish += fishCount;
                fishEarned = true;
            }
            progress.fishLessons.push(activeLesson);
            if (perfectWithBonuses) {
                progress.xp += 10;
            }
        }
    }
    progress.lastResult = activeQuestionSet?.length ? Math.round((correctCount / activeQuestionSet.length) * 100) : 0;
    recordStudyDay();
    saveProgress();
    updateStats();

    progressFill.style.width = "100%";
    quizProgress.setAttribute("aria-valuenow", "100");
    questionNumber.textContent = "Lekcja ukończona!";
    questionText.textContent = passed ? "Bravissimo! 🎉" : "Nie przejmuj się! Każdy robi błędy. 💛";
    currentItalianWord = passed ? "Bravissimo" : "Coraggio";
    byId("speak-question").hidden = false;
    answersBox.replaceChildren();
    const fishRewardMessage = !isFirstCompletion
        ? ""
        : fishEarnedCount === 3
            ? " 🐟🐟🐟 Idealna lekcja z nakarmionym pingwinkiem i bonusem ×2: zdobywasz 3 ryby!"
            : fishEarnedCount === 1
                ? " 🐟 Zdobywasz 1 rybę za maksymalnie 2 błędy."
                : " Tym razem bez rybki — spróbuj zdobyć maksymalnie 2 błędy.";
    const completionMessage = isFirstCompletion
        ? `Zdobywasz ${lessonXp} XP! Ukończono Twoją pierwszą próbę tej lekcji.` + fishRewardMessage
        : "Ta lekcja jest już zaliczona. Możesz ją powtórzyć, aby utrwalić materiał!";
    feedback.textContent = passed
        ? completionMessage
        : `Twój wynik: ${correctCount} z ${activeQuestionSet.length}. ${completionMessage} Nie zrażaj się — błędy pomagają w nauce. Spróbuj ponownie!`;
    feedback.className = passed ? "quiz-feedback good" : "quiz-feedback";
    nextButton.hidden = true;
    nextButton.disabled = true;
    const extraPerfectBonus = isFirstCompletion && mistakes === 0 && isPenguinFed() && isPointBonusActive() ? 10 : 0;
    showDuolingoResultView({ passed, correctCount, total: activeQuestionSet.length, earnedXp: isFirstCompletion ? lessonXp + extraPerfectBonus : 0, alreadyCompleted: !isFirstCompletion, fishEarned, fishCount: fishEarnedCount, mistakes });
}
function nextQuestion() {
    if (!answered || nextButton.disabled) return;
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
byId("sentence-modules")?.addEventListener("click",event=>{
 const wb=event.target.closest("[data-writing-lesson]");if(wb){startWritingLesson(wb.dataset.writingLesson);return;}
 const button=event.target.closest("[data-sentence-lesson]");if(button)startLesson(button.dataset.sentenceLesson);
});


nextButton.addEventListener("click", nextQuestion);
document.querySelectorAll("[data-review-level]").forEach(button => {
    button.addEventListener("click", () => startReview(button.dataset.reviewLevel));
});
byId("back-to-path").addEventListener("click", exitLessonScreen);
byId("close-quiz").addEventListener("click", exitLessonScreen);

byId("speak-question").addEventListener("click", () => {
    playItalianWord(currentItalianWord);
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

const miniProgressPanel = byId("mini-progress-panel");
const miniProgressTrigger = byId("mini-progress-trigger");
byId("feed-penguin-button")?.addEventListener("click", feedPenguin);
byId("buy-fish-button")?.addEventListener("click", buyFish);
byId("buy-bonus-button")?.addEventListener("click", buyPointBonus);
byId("buy-extra-feed-button")?.addEventListener("click", buyExtraFeed);
miniProgressTrigger?.addEventListener("click", () => {
    const isOpen = miniProgressPanel.classList.toggle("is-open");
    miniProgressPanel.classList.toggle("is-dismissed", !isOpen);
    miniProgressTrigger.setAttribute("aria-expanded", String(isOpen));
});
miniProgressPanel?.addEventListener("pointerleave", () => {
    miniProgressPanel.classList.remove("is-dismissed");
});
miniProgressPanel?.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        miniProgressPanel.classList.remove("is-open");
        miniProgressTrigger?.setAttribute("aria-expanded", "false");
        miniProgressTrigger?.focus();
    }
});

const themeSelect = byId("theme-select");
const availableThemes = ["light", "dark", "italy", "ocean", "dark-ocean", "fire-light", "fire-dark"];
function applyTheme(theme) {
    const safeTheme = availableThemes.includes(theme) ? theme : "light";
    document.body.dataset.theme = safeTheme;
    document.documentElement.style.colorScheme = ["dark", "dark-ocean", "fire-dark"].includes(safeTheme) ? "dark" : "light";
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

// Położenie menu (domyślnie boczne, w stylu Duolingo).
const navLayoutSelect = byId("nav-layout-select");
function applyNavLayout(layout) {
    const safeLayout = layout === "top" ? "top" : "sidebar";
    document.body.dataset.navLayout = safeLayout;
    if (navLayoutSelect) navLayoutSelect.value = safeLayout;
    try { localStorage.setItem("impara-italiano-nav-layout", safeLayout); } catch (error) {
        console.warn("Nie udało się zapisać układu menu:", error);
    }
}
let savedNavLayout = "sidebar";
try { savedNavLayout = localStorage.getItem("impara-italiano-nav-layout") || "sidebar"; } catch (error) {
    console.warn("Nie udało się odczytać układu menu:", error);
}
applyNavLayout(savedNavLayout);
navLayoutSelect?.addEventListener("change", () => applyNavLayout(navLayoutSelect.value));

renderSentenceModules();
updateStats();


document.querySelector("[data-open-lessons]")?.addEventListener("click",event=>{event.preventDefault();showAppView("lessons");});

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
let currentAppView="words";
function showAppView(viewName) {
    lessonScreen.hidden = true;
    document.body.classList.remove("lesson-mode");
    const safeView = ["words","pronunciation","lessons","shop"].includes(viewName) ? viewName : "words";
    currentAppView=safeView;
    document.querySelectorAll("[data-app-view]").forEach(section => {
        section.hidden = section.dataset.appView !== safeView;
    });
    document.querySelectorAll("[data-view]").forEach(button => {
        const active = button.dataset.view === safeView;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("impara-italiano-view-v2", safeView); } catch (error) {
        console.warn("Nie udało się zapisać ekranu:", error);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => showAppView(button.dataset.view));
});

// Kliknięcie dowolnego logo zawsze wraca do ekranu startowego (widok Słówka).
document.addEventListener("click", event => {
    const homeLink = event.target.closest("[data-home-view]");
    if (!homeLink) return;
    event.preventDefault();
    showAppView("words");
}, true);

let savedView="words";
try {
    const currentSavedView=localStorage.getItem("impara-italiano-view-v2");
    if (currentSavedView) {
        savedView=currentSavedView;
    } else {
        const previousSavedView=localStorage.getItem("impara-italiano-view");
        savedView=previousSavedView==="words" ? "pronunciation" : "words";
    }
} catch(error) {
    console.warn("Nie udało się odczytać ekranu:",error);
}
showAppView(savedView);

// Odświeżaj pozostały czas karmienia i bonusu bez przeładowywania strony.
window.setInterval(updateStats, 30000);
