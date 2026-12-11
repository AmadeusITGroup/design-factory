/**
 * A comparision function between DOM elements, based on {@link https://developer.mozilla.org/fr/docs/Web/API/Node/compareDocumentPosition | Node.compareDocumentPosition}.
 *
 * @param element1 - the first node
 * @param element2 - the second node
 * @returns 1, 0 or -1
 */
export const compareDomOrder = (element1: Node, element2: Node): 0 | 1 | -1 => {
  if (element1 === element2) {
    return 0;
  }
  const result = element1.compareDocumentPosition(element2);
  if (result & Node.DOCUMENT_POSITION_FOLLOWING) {
    return -1;
  } else if (result & Node.DOCUMENT_POSITION_PRECEDING) {
    return 1;
  }
  throw new Error('failed to compare elements');
};
