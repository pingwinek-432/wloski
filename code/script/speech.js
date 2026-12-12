let requestId = 0;

function waitForItalianVoice() {
    const synth = window.speechSynthesis;
    const findVoice = () => {
        const voices = synth.getVoices();
        return voices.find(voice => voice.lang?.toLowerCase().replaceAll("_", "-") === "it-it")
            || voices.find(voice => voice.lang?.toLowerCase().replaceAll("_", "-").startsWith("it-"))
            || null;
    };

    const available = findVoice();
    if (available) return Promise.resolve(available);

    return new Promise(resolve => {
        let finished = false;
        const finish = voice => {
            if (finished) return;
            finished = true;
            clearTimeout(timeout);
            synth.removeEventListener("voiceschanged", onChanged);
            resolve(voice);
        };
        const onChanged = () => {
            const voice = findVoice();
            if (voice) finish(voice);
        };
        const timeout = setTimeout(() => finish(findVoice()), 1200);
        synth.addEventListener("voiceschanged", onChanged);
    });
}

export async function speakItalian(text) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        alert("Ta przeglądarka nie obsługuje odtwarzania wymowy.");
        return;
    }

    const thisRequest = ++requestId;
    const synth = window.speechSynthesis;

    // Wyczyść poprzednie odtwarzanie, żeby dwa słowa nie nakładały się na siebie.
    synth.cancel();
    await new Promise(resolve => setTimeout(resolve, 220));
    if (thisRequest !== requestId) return;

    const voice = await waitForItalianVoice();
    if (thisRequest !== requestId) return;

    const utterance = new SpeechSynthesisUtterance(String(text).trim());
    utterance.lang = "it-IT";
    if (voice) utterance.voice = voice;

    // Nieco wolniej niż normalna mowa, ale bez nadmiernego spowalniania.
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onerror = event => {
        if (event.error !== "canceled" && event.error !== "interrupted") {
            console.warn("Problem z odtwarzaniem wymowy:", event.error);
        }
    };

    synth.speak(utterance);
}
