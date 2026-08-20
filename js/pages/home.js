import { state } from "../state/store.js";
import { cloneTemplate, query } from "../utils/dom.js";
import { renderSongCards } from "../ui/cards.js";
import { renderSongList } from "../ui/song-list.js";
import { refreshIcons } from "../ui/icons.js";

export function renderHome(container, onPlay) {
    container.replaceChildren();

    const wrapper = document.createElement("div");
    wrapper.className = "space-y-10";

    const welcome = document.createElement("section");
    welcome.className = "space-y-2";

    const title = document.createElement("h2");
    title.className = "text-3xl font-bold sm:text-4xl";
    title.textContent = "Good afternoon";

    const subtitle = document.createElement("p");
    subtitle.className = "text-sm text-gray-500";
    subtitle.textContent = state.songs.length ? `${state.songs.length} songs in your library` : "Choose a music folder to get started";

    welcome.append(title, subtitle);
    wrapper.appendChild(welcome);

    if (!state.songs.length) {
        const empty = cloneTemplate("emptyStateTemplate");

        if (empty) {
            query(".empty-message", empty).textContent = "Choose a music folder to start listening";
            wrapper.appendChild(empty);
        }
    } else {
        const recentSection = document.createElement("section");
        recentSection.className = "space-y-4";

        const recentTitle = document.createElement("h3");
        recentTitle.className = "text-xl font-bold";
        recentTitle.textContent = "Recently Added";

        const recentGrid = document.createElement("div");
        recentGrid.className = "grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5";

        renderSongCards(recentGrid, state.songs.slice(0, 10), onPlay);

        recentSection.append(recentTitle, recentGrid);
        wrapper.appendChild(recentSection);

        const songsSection = document.createElement("section");
        songsSection.className = "space-y-4";

        const songsTitle = document.createElement("h3");
        songsTitle.className = "text-xl font-bold";
        songsTitle.textContent = "Your Music";

        const songsList = document.createElement("div");
        songsList.className = "space-y-1";

        renderSongList(songsList, state.songs.slice(0, 20), onPlay);

        songsSection.append(songsTitle, songsList);
        wrapper.appendChild(songsSection);
    }

    container.appendChild(wrapper);
    refreshIcons();
}