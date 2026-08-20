export function searchSongs(songs, query) {
    const text = query.trim().toLowerCase();

    if (!text) return songs;

    return songs.filter(song =>
        song.title.toLowerCase().includes(text) ||
        song.artist.toLowerCase().includes(text) ||
        song.album.toLowerCase().includes(text) ||
        song.fileName.toLowerCase().includes(text)
    );
}