import { speakItalian } from "./speech.js?v=20261213-2";

// Pliki z repozytorium są pobierane z własnego GitHub Pages,
// zamiast z raw.githubusercontent.com.
const soundFiles = {
    "Arrivederci": "arrivederci.mp3",
    "Scusa": "scusa.mp3",
    "Grazie": "grazie.mp3",
    "Sì": "sì.mp3",
    "No": "no.mp3",
    "Per favore": "per favore.mp3",
    "Uno": "uno.mp3",
    "Due": "due.mp3",
    "Tre": "tre.mp3",
    "Bravissimo": "bravissimo.mp3",
    "Dove abiti": "dove abiti.mp3",
    "Sono polacca": "sono polacca.mp3",
    "Sono polacco": "sono polacco.mp3",
    "Vengo dalla Polonia": "vengo dalla Polonia.mp3"
};

const heygenAudio = {
    "Ciao": "https://resource2.heygen.ai/text_to_speech/6c77674e5b0348969c897f23c4629465/4f653609f7ae41d7a5d6dc35e4cc5dd9/id=792623287aec498a8af0c22e4238b3c8.mp3",
    "Buongiorno": "https://resource2.heygen.ai/text_to_speech/6c77674e5b0348969c897f23c4629465/4f653609f7ae41d7a5d6dc35e4cc5dd9/id=5be95ecf66cd4bc9afeee3fa0376f9c0.mp3"
};

const audioSources = Object.fromEntries(
    Object.entries(soundFiles).map(([word, file]) => [
        word,
        new URL(`../../sounds/${encodeURIComponent(file).replaceAll("%2F", "/")}`, import.meta.url).href
    ])
);
Object.assign(audioSources, heygenAudio);

const audioPlayers = new Map();
let activeAudio = null;

function getAudio(word, url) {
    if (!audioPlayers.has(word)) {
        const audio = new Audio(url);
        audio.preload = "auto";
        audioPlayers.set(word, audio);
    }
    return audioPlayers.get(word);
}

// Dopasowuj słowa także wtedy, gdy lekcja dodaje kropkę lub znak zapytania.
function normalizeWord(value) {
    return String(value ?? "")
        .normalize("NFC")
        .toLocaleLowerCase("it-IT")
        .replace(/[.,!?¿¡;:…]+/g, "")
        .replace(/\\s+/g, " ")
        .trim();
}

// Przygotuj krótkie nagrania wcześniej, aby kliknięcie nie czekało na pobranie.
for (const [word, url] of Object.entries(audioSources)) {
    const audio = getAudio(word, url);
    audio.load();
}

export function playItalianWord(word) {
    const requestedKey = normalizeWord(word);
    const match = Object.entries(audioSources).find(([savedWord]) => normalizeWord(savedWord) === requestedKey);

    if (activeAudio) {
        activeAudio.pause();
        try { activeAudio.currentTime = 0; } catch {}
        activeAudio = null;
    }

    if (!match) {
        speakItalian(word);
        return;
    }

    const [savedWord, url] = match;
    const audio = getAudio(savedWord, url);
    try { audio.currentTime = 0; } catch {}
    activeAudio = audio;

    audio.play().catch((error) => {
        if (activeAudio === audio) activeAudio = null;
        console.warn(`Nie udało się odtworzyć własnego nagrania dla „${word}”.`, error);
    });
}
