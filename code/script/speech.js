let requestId = 0;
let italianVoice = null;

// Zapamiętujemy głos, gdy przeglądarka go udostępni.
// Dzięki temu nie trzeba czekać na listę głosów przy każdym kliknięciu.
function refreshItalianVoice() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices();
    italianVoice =
        voices.find(voice => voice.lang?.toLowerCase().replaceAll("_", "-") === "it-it")
        || voices.find(voice => voice.lang?.toLowerCase().replaceAll("_", "-").startsWith("it-"))
        || null;
}

if ("speechSynthesis" in window) {
    refreshItalianVoice();
    window.speechSynthesis.addEventListener("voiceschanged", refreshItalianVoice);
}

export function speakItalian(text) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        console.warn("Ta przeglądarka nie obsługuje odtwarzania wymowy.");
        return;
    }

    const phrase = String(text ?? "").trim();
    if (!phrase) return;

    const thisRequest = ++requestId;
    const synth = window.speechSynthesis;

    // Zatrzymaj poprzednią wypowiedź. Nie czekamy już 220 ms
    // ani nie pobieramy ponownie listy głosów przy każdym kliknięciu.
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.lang = "it-IT";
    if (italianVoice) utterance.voice = italianVoice;

    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onerror = event => {
        if (event.error !== "canceled" && event.error !== "interrupted") {
            console.warn("Problem z odtwarzaniem wymowy:", event.error);
        }
    };

    // Krótki cykl kolejki pozwala przeglądarce zakończyć cancel().
    // Jeśli w międzyczasie kliknięto inne słowo, starsze nie zostanie odtworzone.
    setTimeout(() => {
        if (thisRequest !== requestId) return;
        synth.resume();
        synth.speak(utterance);
    }, 0);
}
