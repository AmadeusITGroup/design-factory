/**
 * Resolves the container for an overlay relative to its reference element.
 *
 * Overlays requested in `document.body` are instead appended to the closest open dialog so they remain visible and
 * interactive when that dialog is displayed in the browser's top layer. Explicit custom containers are preserved.
 *
 * @param element - Element the overlay is positioned against.
 * @param container - Container requested by the overlay component.
 * @returns The effective overlay container.
 */
export function resolveOverlayContainer(element: HTMLElement, container: HTMLElement): HTMLElement {
  if (container === element.ownerDocument.body) {
    return element.closest<HTMLDialogElement>('dialog[open]') ?? container;
  }

  return container;
}
