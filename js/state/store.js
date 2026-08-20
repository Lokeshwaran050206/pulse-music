import { DEFAULT_VOLUME, STORAGE_KEYS } from "../config/constants.js";
import { load } from "../utils/storage.js";

export const state = {
    currentPage: "home",
    songs: [],
    currentSongIndex: -1,
    isPlaying: false,
    searchQuery: "",
    shuffle: false,
    repeat: false,
    volume: load(STORAGE_KEYS.VOLUME, DEFAULT_VOLUME),
    likedSongs: load(STORAGE_KEYS.LIKED, []),
    recentlyPlayed: load(STORAGE_KEYS.RECENT, []),
    playlists: load(STORAGE_KEYS.PLAYLISTS, {})
};