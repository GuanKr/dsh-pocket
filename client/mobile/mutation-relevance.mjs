// MutationObserver relevance filters for pocket-owned mobile observers.
//
// Why: the three armOnNarrow observers in mobile-apply.tsx used to schedule a
// full-document scan whenever *any* element was added or removed. Streaming
// tokens churn the message flow every frame, so each token expanded into a
// document-wide querySelectorAll/querySelector. These pure predicates decide
// whether a batch is worth a scan; the observers keep owning the scan itself.
//
// Contract (no DOM imports, callable from Node tests with fake nodes):
// - A record is relevant only when its target is outside [data-chat-flow]
//   (chat flow is a body-level marker; portals/dialogs/frames never live in it).
// - childList relevance comes from element nodes among addedNodes/removedNodes:
//   each node either matches the selector or *contains* a match (scoped
//   subtree querySelector — never a document-wide query).
// - Text-only childList batches are not relevant: streaming tokens must not
//   wake a scan.
// - Attribute records are the caller's business; these helpers ignore them.

const CHAT_FLOW_SELECTOR = '[data-chat-flow]';

/** True for DOM elements (nodeType 1); text/comment/document nodes are false. */
export function isElementNode(node) {
  return node !== null && typeof node === 'object' && node.nodeType === 1;
}

/** True when target is an element inside the chat flow (or a descendant of one). */
function isInsideChatFlow(target) {
  if (target === null || typeof target !== 'object') return false;
  if (typeof target.closest !== 'function') return false;
  return target.closest(CHAT_FLOW_SELECTOR) !== null;
}

/**
 * Whether one node matches the selector or contains a match in its subtree.
 * The subtree query is scoped to the node, so a large added wrapper costs one
 * descendant walk of that wrapper rather than a whole-document scan.
 * @param {unknown} node
 * @param {string} selector
 * @returns {boolean}
 */
export function nodeMatchesOrContains(node, selector) {
  if (!isElementNode(node)) return false;
  if (typeof node.matches === 'function' && node.matches(selector)) return true;
  return typeof node.querySelector === 'function' && node.querySelector(selector) !== null;
}

/** True when the node list (NodeList/array) has an element satisfying predicate. */
function anyNode(nodes, predicate) {
  if (nodes === null || nodes === undefined) return false;
  for (let i = 0; i < nodes.length; i += 1) {
    if (predicate(nodes[i])) return true;
  }
  return false;
}

/**
 * Whether any childList record added or removed an element matching the
 * selector. Attribute records are ignored (callers handle their own filters).
 * @param {Iterable<MutationRecord>} records
 * @param {string} selector
 * @param {{ skipChatFlow?: boolean }} [options] - skipChatFlow defaults to true.
 * @returns {boolean}
 */
export function mutationsTouchSelector(records, selector, options = {}) {
  const skipChatFlow = options.skipChatFlow !== false;
  for (const record of records ?? []) {
    if (record === null || typeof record !== 'object') continue;
    if (record.type !== 'childList') continue;
    if (skipChatFlow && isInsideChatFlow(record.target)) continue;
    if (anyNode(record.addedNodes, (node) => nodeMatchesOrContains(node, selector))) return true;
    if (anyNode(record.removedNodes, (node) => nodeMatchesOrContains(node, selector))) return true;
  }
  return false;
}

/**
 * Whether any childList record outside [data-chat-flow] changed elements.
 * elementChangesOnly (default true) ignores text-node churn; false counts any
 * childList node. Attribute/characterData records never count here.
 * @param {Iterable<MutationRecord>} records
 * @param {{ elementChangesOnly?: boolean }} [options]
 * @returns {boolean}
 */
export function mutationsOutsideChatFlow(records, options = {}) {
  const elementChangesOnly = options.elementChangesOnly !== false;
  for (const record of records ?? []) {
    if (record === null || typeof record !== 'object') continue;
    if (record.type !== 'childList') continue;
    if (isInsideChatFlow(record.target)) continue;
    const relevant = elementChangesOnly
      ? (node) => isElementNode(node)
      : (node) => node !== null && typeof node === 'object';
    if (anyNode(record.addedNodes, relevant)) return true;
    if (anyNode(record.removedNodes, relevant)) return true;
  }
  return false;
}
