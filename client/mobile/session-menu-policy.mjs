// Pure policy for the session-row delete menu (no DOM, no host imports).
// Structured-only: ctx.contextMenus is the sole menu path (DSH >= 0.2.2-rc.1).
// The touch gate, blank-row gate and archived gate live here so the source and
// its regression test cannot drift.
//
// archived: true hides the item. false / undefined / a missing workspaces
// service keeps it visible — a host with no archive service cannot prove the
// row is archived, and hiding on unknown would silently drop the feature.

/** Whether a row carries a usable, non-whitespace display title. */
export function hasDisplayTitle(displayTitle) {
  return typeof displayTitle === 'string' && displayTitle.trim() !== '';
}

/**
 * Normalize the host's archived membership to a Set.
 * Accepts Set and array/iterable shapes across generations; anything else
 * (including a missing service) is "unknown".
 * @param {unknown} value - getSnapshot().archivedSessionIds.
 * @returns {Set<unknown> | null}
 */
export function normalizeArchivedIds(value) {
  if (value instanceof Set) return value;
  if (Array.isArray(value)) return new Set(value);
  if (value !== null && typeof value === 'object' && typeof value[Symbol.iterator] === 'function') {
    return new Set(value);
  }
  return null;
}

/** Whether the id is in the archived set; unknown membership is not archived. */
export function isSessionArchived(value, sessionId) {
  const archived = normalizeArchivedIds(value);
  return archived !== null && archived.has(sessionId);
}

/**
 * Truth table for one menu occurrence.
 * @param {{ touch?: boolean, displayTitle?: unknown, archived?: boolean | null }} input
 *   touch: pointer-primary device; displayTitle: host row title; archived: true
 *   only when the host positively reports membership.
 * @returns {boolean}
 */
export function shouldOfferSessionDelete(input = {}) {
  const { touch, displayTitle, archived } = input;
  return touch === true && hasDisplayTitle(displayTitle) && archived !== true;
}
