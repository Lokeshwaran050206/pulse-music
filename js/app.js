import { state } from "./state/store.js";
import { processFolder } from "./library/folder.js";
import { playSong, togglePlay, nextSong, previousSong, handleSongEnded } from "./audio/player.js";
import { initializeKeyboardControls } from "./audio/controls.js";
import { audio } from "./audio/audio.js";
import { initializeNavigation, updateNavigation } from "./ui/navigation.js";
import { initializeHeader } from "./ui/header.js";
import { initializePlayer, updatePlayerUI, updatePlayerTime } from "./ui/player-ui.js";
import { renderHome } from "./pages/home.js";
import { renderSearch } from "./pages/search.js";
import { renderLibrary } from "./pages/library.js";
import { renderLiked } from "./pages/liked.js";
import { renderRecent } from "./pages/recent.js";
import { renderPlaylists } from "./ui/playlist.js";
import { renderSongList } from "./ui/song-list.js";
import { query, queryAll } from "./utils/dom.js";
import { refreshIcons } from "./ui/icons.js";

const content = query("#content");
const desktopPlayer = query("#desktopPlayer");
const mobilePlayer = query("#mobilePlayer");
const playlistList = query("#playlistList");

function renderPage(page = state.currentPage) {
    state.currentPage = page;

    switch (page) {
        case "search":
            renderSearch(content, playSong);
            break;

        case "library":
            renderLibrary(content, playSong);
            break;

        case "liked":
            renderLiked(content, playSong);
            break;

        case "recent":
            renderRecent(content, playSong);
            break;

        default:
            renderHome(content, playSong);
            break;
    }

    updateNavigation(queryAll("[data-page]"), page);
}

function renderPlaylistPage(playlistId) {
    const playlist = state.playlists[playlistId];

    if (!playlist) return;

    const songs = playlist.songs
        .map(id => state.songs.find(song => song.id === id))
        .filter(Boolean);

    content.replaceChildren();

    const section = document.createElement("section");
    section.className = "space-y-5";

    const header = document.createElement("div");
    header.className = "flex items-center gap-4";

    const icon = document.createElement("div");
    icon.className = "flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white/10 sm:h-20 sm:w-20";

    const iconElement = document.createElement("i");
    iconElement.dataset.lucide = "list-music";
    iconElement.className = "h-8 w-8";

    icon.appendChild(iconElement);

    const titleGroup = document.createElement("div");

    const label = document.createElement("p");
    label.className = "text-xs font-semibold uppercase tracking-widest text-gray-500";
    label.textContent = "Playlist";

    const title = document.createElement("h2");
    title.className = "text-2xl font-bold sm:text-3xl";
    title.textContent = playlist.name;

    const count = document.createElement("p");
    count.className = "mt-1 text-sm text-gray-500";
    count.textContent = `${songs.length} songs`;

    titleGroup.append(label, title, count);
    header.append(icon, titleGroup);

    const list = document.createElement("div");
    list.className = "space-y-1";

    renderSongList(list, songs, playSong);

    section.append(header, list);
    content.appendChild(section);

    state.currentPage = "playlist";

    updateNavigation(queryAll("[data-page]"), "");

    refreshIcons();
}

function refreshApplication() {
    renderPage();

    renderPlaylists(playlistList, playlistId => {
        renderPlaylistPage(playlistId);
    });

    updatePlayerUI();
    refreshIcons();
}

function handleFolderSelect(files) {
    processFolder(files);
    refreshApplication();
}

function handleSearch() {
    if (state.currentPage !== "search") {
        renderPage("search");
        return;
    }

    renderSearch(content, playSong);
}

function initialize() {
    initializeNavigation(page => {
        renderPage(page);
    });

    initializeHeader(
        handleSearch,
        handleFolderSelect
    );

    initializePlayer(
        desktopPlayer,
        togglePlay,
        nextSong,
        previousSong
    );

    initializePlayer(
        mobilePlayer,
        togglePlay,
        nextSong,
        previousSong
    );

    initializeKeyboardControls(
        togglePlay,
        nextSong,
        previousSong
    );

    audio.addEventListener("timeupdate", () => {
        updatePlayerTime();
    });

    audio.addEventListener("loadedmetadata", () => {
        const song = state.songs[state.currentSongIndex];

        if (song) {
            song.duration = audio.duration;
        }

        updatePlayerUI();
    });

    audio.addEventListener("play", () => {
        state.isPlaying = true;
        updatePlayerUI();
    });

    audio.addEventListener("pause", () => {
        state.isPlaying = false;
        updatePlayerUI();
    });

    audio.addEventListener("ended", () => {
        handleSongEnded();
    });

    query("#createPlaylistButton").addEventListener("click", async () => {
        const name = prompt("Playlist name");

        if (!name?.trim()) return;

        const { createPlaylist } = await import("./ui/playlist.js");

        createPlaylist(name.trim());

        renderPlaylists(
            playlistList,
            playlistId => {
                renderPlaylistPage(playlistId);
            }
        );
    });

    renderPage("home");

    renderPlaylists(
        playlistList,
        playlistId => {
            renderPlaylistPage(playlistId);
        }
    );

    updatePlayerUI();
    refreshIcons();
}

initialize();