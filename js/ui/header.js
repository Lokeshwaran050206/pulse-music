import { state } from "../state/store.js";
import { query, queryAll } from "../utils/dom.js";
import { searchSongs } from "../library/search.js";

export function initializeHeader(onSearch, onFolderSelect) {
    const searchInput = query("#searchInput");
    const folderInput = query("#folderInput");
    const folderButtons = queryAll("#chooseFolder, #chooseFolderDesktop");

    searchInput.addEventListener("input", event => {
        state.searchQuery = event.target.value;
        onSearch(searchSongs(state.songs, state.searchQuery));
    });

    folderButtons.forEach(button => {
        button.addEventListener("click", () => {
            folderInput.click();
        });
    });

    folderInput.addEventListener("change", event => {
        if (!event.target.files.length) return;

        onFolderSelect(event.target.files);

        event.target.value = "";
    });
}