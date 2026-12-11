import { beforeEach, describe, expect, test } from 'vitest';
import { resolveOverlayContainer } from './overlayContainer';

describe('resolveOverlayContainer', () => {
  let testArea: HTMLElement;

  beforeEach(() => {
    testArea = document.body.appendChild(document.createElement('div'));
    return () => testArea.remove();
  });

  test('uses the closest open dialog instead of the document body', () => {
    testArea.innerHTML = `
      <dialog open>
        <dialog open>
          <button>Reference</button>
        </dialog>
      </dialog>
    `;
    const referenceElement = testArea.querySelector('button')!;
    const closestDialog = referenceElement.closest('dialog')!;

    expect(resolveOverlayContainer(referenceElement, document.body)).toBe(closestDialog);
  });

  test('uses the document body when there is no open dialog', () => {
    testArea.innerHTML = `<dialog><button>Reference</button></dialog>`;
    const referenceElement = testArea.querySelector('button')!;

    expect(resolveOverlayContainer(referenceElement, document.body)).toBe(document.body);
  });

  test('preserves an explicit custom container', () => {
    testArea.innerHTML = `
      <dialog open><button>Reference</button></dialog>
      <div class="custom-container"></div>
    `;
    const referenceElement = testArea.querySelector('button')!;
    const customContainer = testArea.querySelector<HTMLElement>('.custom-container')!;

    expect(resolveOverlayContainer(referenceElement, customContainer)).toBe(customContainer);
  });
});
