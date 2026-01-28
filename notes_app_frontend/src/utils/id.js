/**
 * Generate IDs without external dependencies.
 */

/**
 * PUBLIC_INTERFACE
 * Create a reasonably-unique string ID.
 * @returns {string} id
 */
export function createId() {
  // Combine time + random for uniqueness across reloads.
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}
