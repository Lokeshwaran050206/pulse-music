import { state } from "../state/store.js";
import { loadAudio, playAudio, pauseAudio, audio } from "./audio.js";
import { save } from "../utils/storage.js";
import { STORAGE_KEYS, MAX_RECENT_SONGS } from "../config/constants.js";

export function playSong(index) {
    const song = state.songs[index];

    if (!song) return;

    state.currentSongIndex = index;
    loadAudio(song.url);

    playAudio().then(() => {
        state.isPlaying = true;
        addRecentlyPlayed(song.id);
    }).catch(error => {
        console.error("Playback error:", error);
        state.isPlaying = false;
    });
}

export function togglePlay() {
    if (!state.songs.length) return;

    if (state.currentSongIndex === -1) {
        playSong(0);
        return;
    }

    if (audio.paused) {
        playAudio();
        state.isPlaying = true;
    } else {
        pauseAudio();
        state.isPlaying = false;
    }
}

export function nextSong() {
    if (!state.songs.length) return;

    let nextIndex;

    if (state.shuffle) {
        if (state.songs.length === 1) {
            nextIndex = 0;
        } else {
            do {
                nextIndex = Math.floor(Math.random() * state.songs.length);
            } while (nextIndex === state.currentSongIndex);
        }
    } else {
        nextIndex = state.currentSongIndex + 1;

        if (nextIndex >= state.songs.length) nextIndex = 0;
    }

    playSong(nextIndex);
}

export function previousSong() {
    if (!state.songs.length) return;

    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    let previousIndex = state.currentSongIndex - 1;

    if (previousIndex < 0) previousIndex = state.songs.length - 1;

    playSong(previousIndex);
}

export function handleSongEnded() {
    if (state.repeat) {
        playSong(state.currentSongIndex);
        return;
    }

    nextSong();
}

function addRecentlyPlayed(songId) {
    state.recentlyPlayed = state.recentlyPlayed.filter(id => id !== songId);
    state.recentlyPlayed.unshift(songId);
    state.recentlyPlayed = state.recentlyPlayed.slice(0, MAX_RECENT_SONGS);

    save(STORAGE_KEYS.RECENT, state.recentlyPlayed);
}