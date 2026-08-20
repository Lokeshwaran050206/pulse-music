export function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

export function load(key, fallback = null) {
    const value = localStorage.getItem(key);

    if (value === null) return fallback;

    try {
        return JSON.parse(value);
    } catch (error) {
        console.error(`Failed to load storage key: ${key}`, error);
        return fallback;
    }
}

export function remove(key) {
    localStorage.removeItem(key);
}

export function clear() {
    localStorage.clear();
}