/**
 * localStorage utilities for notes persistence.
 * Notes are stored under a single key as a JSON array.
 */

const STORAGE_KEY = "retro_notes_v1";

/**
 * PUBLIC_INTERFACE
 * @typedef {Object} Note
 * @property {string} id Stable unique identifier
 * @property {string} title Note title
 * @property {string} content Note body
 * @property {number} createdAt Unix ms timestamp
 * @property {number} updatedAt Unix ms timestamp
 */

/**
 * PUBLIC_INTERFACE
 * Load notes array from localStorage.
 * @returns {Note[]} notes
 */
export function loadNotes() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Defensive normalization for older/invalid shapes
    return parsed
      .filter((n) => n && typeof n === "object")
      .map((n) => ({
        id: String(n.id ?? ""),
        title: String(n.title ?? ""),
        content: String(n.content ?? ""),
        createdAt: Number.isFinite(n.createdAt) ? n.createdAt : Date.now(),
        updatedAt: Number.isFinite(n.updatedAt) ? n.updatedAt : Date.now(),
      }))
      .filter((n) => n.id.length > 0);
  } catch {
    return [];
  }
}

/**
 * PUBLIC_INTERFACE
 * Save notes array to localStorage.
 * @param {Note[]} notes
 * @returns {void}
 */
export function saveNotes(notes) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}
