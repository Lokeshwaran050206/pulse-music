import { state } from "../state/store.js";
import { audio, setVolume } from "./audio.js";
import { STORAGE_KEYS } from "../config/constants.js";
import { save } from "../utils/storage.js";

export function toggleShuffle() {
    state.shuffle = !state.shuffle;
    return state.shuffle;
}

export function toggleRepeat() {
    state.repeat = !state.repeat;
    return state.repeat;
}

export function changeVolume(value) {
    state.volume = Math.max(0, Math.min(1, Number(value)));

    setVolume(state.volume);
    save(STORAGE_KEYS.VOLUME, state.volume);

    return state.volume;
}

export function seekFromPercent(percent) {
    if (!audio.duration) return;

    const value = Math.max(0, Math.min(100, Number(percent)));

    audio.currentTime = (value / 100) * audio.duration;
}

export function initializeKeyboardControls(togglePlay, nextSong, previousSong) {
    document.addEventListener("keydown", event => {
        if (event.target.tagName === "INPUT") return;

        switch (event.code) {
            case "Space":
                event.preventDefault();
                togglePlay();
                break;

            case "ArrowRight":
                if (audio.duration) audio.currentTime = Math.min(audio.currentTime + 5, audio.duration);
                break;

            case "ArrowLeft":
                if (audio.duration) audio.currentTime = Math.max(audio.currentTime - 5, 0);
                break;

            case "ArrowUp":
                event.preventDefault();
                changeVolume(state.volume + 0.05);
                break;

            case "ArrowDown":
                event.preventDefault();
                changeVolume(state.volume - 0.05);
                break;

            case "MediaTrackNext":
                nextSong();
                break;

            case "MediaTrackPrevious":
                previousSong();
                break;
        }
    });
}