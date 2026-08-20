import { state } from "../state/store.js";
import { searchSongs } from "../library/search.js";
import { renderSongList } from "../ui/song-list.js";

export function renderSearch(container, onPlay) {
    container.replaceChildren();

    const results = searchSongs(state.songs, state.searchQuery);

    const section = document.createElement("section");
    section.className = "space-y-5";

    const title = document.createElement("h2");
    title.className = "text-2xl font-bold sm:text-3xl";
    title.textContent = state.searchQuery ? `Results for "${state.searchQuery}"` : "Search";

    const list = document.createElement("div");
    list.className = "space-y-1";

    renderSongList(list, results, onPlay);

    section.append(title, list);
    container.appendChild(section);
}