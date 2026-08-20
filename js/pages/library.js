import { state } from "../state/store.js";
import { renderSongList } from "../ui/song-list.js";

export function renderLibrary(container, onPlay) {
    container.replaceChildren();

    const section = document.createElement("section");
    section.className = "space-y-5";

    const header = document.createElement("div");
    header.className = "flex items-end justify-between gap-4";

    const titleGroup = document.createElement("div");

    const title = document.createElement("h2");
    title.className = "text-2xl font-bold sm:text-3xl";
    title.textContent = "Your Library";

    const count = document.createElement("p");
    count.className = "mt-1 text-sm text-gray-500";
    count.textContent = `${state.songs.length} songs`;

    titleGroup.append(title, count);
    header.appendChild(titleGroup);

    const list = document.createElement("div");
    list.className = "space-y-1";

    renderSongList(list, state.songs, onPlay);

    section.append(header, list);
    container.appendChild(section);
}