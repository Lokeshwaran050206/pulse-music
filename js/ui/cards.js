import { state } from "../state/store.js";
import { cloneTemplate, query } from "../utils/dom.js";
import { refreshIcons } from "./icons.js";

export function renderSongCards(container, songs, onPlay) {
    if (!container) return;

    container.replaceChildren();

    songs.forEach(song => {
        const fragment = cloneTemplate("songCardTemplate");
        const card = fragment.querySelector(".song-card");
        const playButton = fragment.querySelector(".card-play");
        const index = state.songs.findIndex(item => item.id === song.id);

        query(".card-title", fragment).textContent = song.title;
        query(".card-artist", fragment).textContent = song.artist;

        card.dataset.index = index;
        playButton.dataset.index = index;

        card.addEventListener("click", () => onPlay(index));

        playButton.addEventListener("click", event => {
            event.stopPropagation();
            onPlay(index);
        });

        container.appendChild(fragment);
    });

    refreshIcons();
}