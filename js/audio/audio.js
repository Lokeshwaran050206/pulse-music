export const audio = document.getElementById("audioPlayer");

export function loadAudio(url) {
    audio.src = url;
    audio.load();
}

export function playAudio() {
    return audio.play();
}

export function pauseAudio() {
    audio.pause();
}

export function toggleAudio() {
    if (audio.paused) return playAudio();

    pauseAudio();
}

export function seekAudio(time) {
    if (!Number.isFinite(time)) return;

    audio.currentTime = time;
}

export function setVolume(volume) {
    audio.volume = Math.max(0, Math.min(1, Number(volume)));
}