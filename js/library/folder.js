import { AUDIO_EXTENSIONS } from "../config/constants.js";
import { state } from "../state/store.js";
import { createSong, sortSongs, revokeSongURLs } from "./songs.js";

export function openMusicFolder() {
    document.getElementById("folderInput").click();
}

export function isAudioFile(file) {
    const extension = "." + file.name.split(".").pop().toLowerCase();
    return AUDIO_EXTENSIONS.includes(extension);
}

export function processFolder(files) {
    revokeSongURLs(state.songs);

    const audioFiles = [...files].filter(isAudioFile);

    state.songs = sortSongs(audioFiles.map(createSong));
    state.currentSongIndex = -1;
    state.isPlaying = false;

    return state.songs;
}