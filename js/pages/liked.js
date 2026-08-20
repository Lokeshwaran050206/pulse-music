import { getLikedSongs } from "../library/liked.js";
import { renderSongList } from "../ui/song-list.js";

export function renderLiked(container, onPlay) {
    container.replaceChildren();

    const songs = getLikedSongs();

    const section = document.createElement("section");
    section.className = "space-y-5";

    const header = document.createElement("div");
    header.className = "flex items-center gap-4";

    const icon = document.createElement("div");
    icon.className = "flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-900 sm:h-20 sm:w-20";

    const iconElement = document.createElement("i");
    iconElement.dataset.lucide = "heart";
    iconElement.className = "h-8 w-8";

    icon.appendChild(iconElement);

    const titleGroup = document.createElement("div");

    const label = document.createElement("p");
    label.className = "text-xs font-semibold uppercase tracking-widest text-gray-500";
    label.textContent = "Playlist";

    const title = document.createElement("h2");
    title.className = "text-2xl font-bold sm:text-3xl";
    title.textContent = "Liked Songs";

    const count = document.createElement("p");
    count.className = "mt-1 text-sm text-gray-500";
    count.textContent = `${songs.length} songs`;

    titleGroup.append(label, title, count);
    header.append(icon, titleGroup);

    const list = document.createElement("div");
    list.className = "space-y-1";

    renderSongList(list, songs, onPlay);

    section.append(header, list);
    container.appendChild(section);
}