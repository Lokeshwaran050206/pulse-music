import { state } from "../state/store.js";
import { cloneTemplate, query } from "../utils/dom.js";
import { formatTime } from "../utils/format.js";
import { isLiked, toggleLike } from "../library/liked.js";
import { refreshIcons } from "./icons.js";
import { audio } from "../audio/audio.js";
import { toggleShuffle, toggleRepeat, changeVolume, seekFromPercent } from "../audio/controls.js";

let playerElements = [];

export function initializePlayer(container, togglePlay, nextSong, previousSong) {
    const fragment = cloneTemplate("playerTemplate");

    if (!fragment) return;

    container.replaceChildren(fragment);

    const elements = {
        title: query(".player-title", container),
        artist: query(".player-artist", container),
        like: query(".player-like", container),
        play: query(".play-button", container),
        previous: query(".previous-button", container),
        next: query(".next-button", container),
        shuffle: query(".shuffle-button", container),
        repeat: query(".repeat-button", container),
        progress: query(".progress-range", container),
        currentTime: query(".current-time", container),
        duration: query(".duration-time", container),
        volume: query(".volume-range", container)
    };

    playerElements.push(elements);

    elements.play.addEventListener("click", togglePlay);
    elements.previous.addEventListener("click", previousSong);
    elements.next.addEventListener("click", nextSong);

    elements.shuffle.addEventListener("click", () => {
        toggleShuffle();
        updatePlayerUI();
    });

    elements.repeat.addEventListener("click", () => {
        toggleRepeat();
        updatePlayerUI();
    });

    elements.progress.addEventListener("input", event => {
        seekFromPercent(event.target.value);
    });

    elements.volume.value = state.volume;

    elements.volume.addEventListener("input", event => {
        changeVolume(event.target.value);
        updatePlayerUI();
    });

    elements.like.addEventListener("click", () => {
        const song = state.songs[state.currentSongIndex];

        if (!song) return;

        toggleLike(song.id);
        updatePlayerUI();
    });

    refreshIcons();
    updatePlayerUI();
}

export function updatePlayerUI() {
    const song = state.songs[state.currentSongIndex];

    playerElements.forEach(elements => {
        if (!song) {
            elements.title.textContent = "Nothing playing";
            elements.artist.textContent = "Select a song";
            elements.like.classList.add("hidden");
        } else {
            elements.title.textContent = song.title;
            elements.artist.textContent = song.artist;
            elements.like.classList.remove("hidden");
            elements.like.classList.toggle("liked", isLiked(song.id));
        }

        elements.progress.value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
        elements.currentTime.textContent = formatTime(audio.currentTime);
        elements.duration.textContent = formatTime(audio.duration);

        elements.play.querySelector("[data-lucide]").setAttribute("data-lucide", state.isPlaying ? "pause" : "play");
        elements.shuffle.classList.toggle("active", state.shuffle);
        elements.repeat.classList.toggle("active", state.repeat);
        elements.volume.value = state.volume;
    });

    refreshIcons();
}

export function updatePlayerTime() {
    playerElements.forEach(elements => {
        elements.progress.value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
        elements.currentTime.textContent = formatTime(audio.currentTime);
        elements.duration.textContent = formatTime(audio.duration);
    });
}