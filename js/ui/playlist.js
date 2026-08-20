import { state } from "../state/store.js";
import { save } from "../utils/storage.js";
import { STORAGE_KEYS } from "../config/constants.js";
import { cloneTemplate, query } from "../utils/dom.js";
import { refreshIcons } from "./icons.js";

export function createPlaylist(name) {
    const id = crypto.randomUUID();

    state.playlists[id] = {
        id,
        name,
        songs: []
    };

    save(STORAGE_KEYS.PLAYLISTS, state.playlists);

    return state.playlists[id];
}

export function deletePlaylist(id) {
    delete state.playlists[id];
    save(STORAGE_KEYS.PLAYLISTS, state.playlists);
}

export function addSongToPlaylist(playlistId, songId) {
    const playlist = state.playlists[playlistId];

    if (!playlist || playlist.songs.includes(songId)) return;

    playlist.songs.push(songId);
    save(STORAGE_KEYS.PLAYLISTS, state.playlists);
}

export function removeSongFromPlaylist(playlistId, songId) {
    const playlist = state.playlists[playlistId];

    if (!playlist) return;

    playlist.songs = playlist.songs.filter(id => id !== songId);
    save(STORAGE_KEYS.PLAYLISTS, state.playlists);
}

export function renderPlaylists(container, onSelect) {
    container.replaceChildren();

    Object.values(state.playlists).forEach(playlist => {
        const fragment = cloneTemplate("playlistCardTemplate");
        const card = fragment.querySelector(".playlist-card");

        query(".playlist-name", fragment).textContent = playlist.name;
        query(".playlist-count", fragment).textContent = `${playlist.songs.length} songs`;

        card.dataset.id = playlist.id;

        card.addEventListener("click", () => onSelect(playlist.id));

        container.appendChild(fragment);
    });

    refreshIcons();
}

export function getPlaylistSongs(playlistId) {
    const playlist = state.playlists[playlistId];

    if (!playlist) return [];

    return playlist.songs.map(id => state.songs.find(song => song.id === id)).filter(Boolean);
}