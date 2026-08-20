export function getElement(id) {
    return document.getElementById(id);
}

export function query(selector, parent = document) {
    return parent.querySelector(selector);
}

export function queryAll(selector, parent = document) {
    return [...parent.querySelectorAll(selector)];
}

export function cloneTemplate(id) {
    const template = getElement(id);

    if (!template) {
        console.error(`Template not found: ${id}`);
        return null;
    }

    return template.content.cloneNode(true);
}

export function clearElement(element) {
    if (element) element.replaceChildren();
}

export function showElement(element) {
    if (element) element.classList.remove("hidden");
}

export function hideElement(element) {
    if (element) element.classList.add("hidden");
}

export function toggleElement(element, show) {
    if (element) element.classList.toggle("hidden", !show);
}