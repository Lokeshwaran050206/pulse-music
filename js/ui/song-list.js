import { state } from "../state/store.js";
import { cloneTemplate, query } from "../utils/dom.js";
import { formatTime } from "../utils/format.js";
import { isLiked, toggleLike } from "../library/liked.js";
import { refreshIcons } from "./icons.js";

export function renderSongList(container, songs, onPlay) {
    if (!container) return;

    container.replaceChildren();

    if (!songs.length) {
        const empty = document.createElement("div");
        empty.className = "py-16 text-center";
        empty.innerHTML = `<i data-lucide="music" class="mx-auto mb-4 h-10 w-10 text-gray-600"></i><p class="text-gray-500">No songs found</p>`;
        container.appendChild(empty);
        refreshIcons();
        return;
    }

    songs.forEach((song, index) => {
        const fragment = cloneTemplate("songRowTemplate");
        const row = fragment.querySelector(".song-row");
        const playButton = fragment.querySelector(".song-play");
        const songInfo = fragment.querySelector(".song-info");
        const likeButton = fragment.querySelector(".like-button");

        const actualIndex = state.songs.findIndex(item => item.id === song.id);
        const liked = isLiked(song.id);
        const active = actualIndex === state.currentSongIndex;

        query(".song-number", fragment).textContent = index + 1;
        query(".song-title", fragment).textContent = song.title;
        query(".song-artist", fragment).textContent = song.artist;
        query(".song-album", fragment).textContent = song.album;
        query(".song-duration", fragment).textContent = formatTime(song.duration);

        row.dataset.index = actualIndex;
        playButton.dataset.index = actualIndex;
        songInfo.dataset.index = actualIndex;
        likeButton.dataset.id = song.id;

        if (active) {
            query(".song-title", fragment).classList.add("text-purple-400");
        }

        if (liked) {
            likeButton.classList.add("liked");
        }

        playButton.querySelector("[data-lucide]").setAttribute("data-lucide", active && state.isPlaying ? "pause" : "play");

        playButton.addEventListener("click", event => {
            event.stopPropagation();
            onPlay(actualIndex);
        });

        songInfo.addEventListener("click", () => {
            onPlay(actualIndex);
        });

        likeButton.addEventListener("click", event => {
            event.stopPropagation();
            toggleLike(song.id);
            renderSongList(container, songs, onPlay);
        });

        container.appendChild(fragment);
    });

    refreshIcons();
}