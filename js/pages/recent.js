import { state } from "../state/store.js";
import { renderSongList } from "../ui/song-list.js";

export function getRecentlyPlayedSongs() {
    return state.recentlyPlayed.map(id => state.songs.find(song => song.id === id)).filter(Boolean);
}

export function renderRecent(container, onPlay) {
    container.replaceChildren();

    const songs = getRecentlyPlayedSongs();

    const section = document.createElement("section");
    section.className = "space-y-5";

    const title = document.createElement("h2");
    title.className = "text-2xl font-bold sm:text-3xl";
    title.textContent = "Recently Played";

    const list = document.createElement("div");
    list.className = "space-y-1";

    renderSongList(list, songs, onPlay);

    section.append(title, list);
    container.appendChild(section);
}