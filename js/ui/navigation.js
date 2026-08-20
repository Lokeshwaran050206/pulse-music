import { state } from "../state/store.js";
import { queryAll } from "../utils/dom.js";

export function initializeNavigation(onPageChange) {
    const buttons = queryAll("[data-page]");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const page = button.dataset.page;

            state.currentPage = page;

            updateNavigation(buttons, page);
            onPageChange(page);
        });
    });
}

export function updateNavigation(buttons, page = state.currentPage) {
    buttons.forEach(button => {
        button.classList.toggle("active", button.dataset.page === page);
    });
}