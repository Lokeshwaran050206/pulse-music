import { state } from "../state/store.js";
import { save } from "../utils/storage.js";
import { STORAGE_KEYS } from "../config/constants.js";

export function isLiked(songId) {
    return state.likedSongs.includes(songId);
}

export function toggleLike(songId) {
    const index = state.likedSongs.indexOf(songId);

    if (index === -1) {
        state.likedSongs.push(songId);
    } else {
        state.likedSongs.splice(index, 1);
    }

    save(STORAGE_KEYS.LIKED, state.likedSongs);
}

export function getLikedSongs() {
    return state.songs.filter(song => state.likedSongs.includes(song.id));
}