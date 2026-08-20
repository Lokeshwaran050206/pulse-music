import { DEFAULT_ARTIST, DEFAULT_ALBUM } from "../config/constants.js";
import { removeExtension, getFileExtension } from "../utils/format.js";

export function createSong(file) {
    return {
        id: crypto.randomUUID(),
        title: removeExtension(file.name),
        artist: DEFAULT_ARTIST,
        album: DEFAULT_ALBUM,
        genre: "",
        year: "",
        track: "",
        fileName: file.name,
        extension: getFileExtension(file.name),
        path: file.webkitRelativePath || file.name,
        size: file.size,
        url: URL.createObjectURL(file),
        file,
        duration: 0
    };
}

export function findSongById(songs, id) {
    return songs.find(song => song.id === id);
}

export function getSongIndex(songs, id) {
    return songs.findIndex(song => song.id === id);
}

export function sortSongs(songs) {
    return [...songs].sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: "base" }));
}

export function revokeSongURLs(songs) {
    songs.forEach(song => {
        if (song.url) URL.revokeObjectURL(song.url);
    });
}