import { computed, type ReadableSignal, writable } from '@amadeus-it-group/tansu';
import type { ModalRef } from './modal';
import { lockBodyScroll } from '../../utils/scrollbars';

interface ModalStackEntry {
  enter(): void;
  isTop(): boolean;
  leave(): void;
}

const openDialogs: HTMLDialogElement[] = [];
const openModalRefs$ = writable<ModalRef<unknown>[]>([]);
let releaseScrollLock: (() => void) | undefined;

const remove = <T>(items: T[], item: T): boolean => {
  const index = items.indexOf(item);
  if (index === -1) {
    return false;
  }
  items.splice(index, 1);
  return true;
};

/** Add a logically open modal reference. */
export const addModalRef = (ref: ModalRef<unknown>): void => {
  openModalRefs$.update((refs) => [...refs, ref]);
};

/** Remove a settled modal reference. */
export const removeModalRef = (ref: ModalRef<unknown>): void => {
  openModalRefs$.update((refs) => refs.filter((candidate) => candidate !== ref));
};

/**
 * Reactive signal indicating whether any modal has a logically active opening.
 *
 * A modal finishing its visual exit transition no longer counts as open after its outcome has settled.
 *
 * @returns `true` when at least one opening remains logically active.
 */
export const hasOpenModals: ReadableSignal<boolean> = computed(() => openModalRefs$().length > 0);

/**
 * Requests programmatic dismissal of every logically active modal in reverse opening order.
 *
 * Programmatic dismissal bypasses each modal's user-dismissal policy.
 */
export const dismissAllModals = (): void => {
  for (const ref of [...openModalRefs$()].reverse()) {
    ref.dismiss();
  }
};

export const createModalStackEntry = (dialog: HTMLDialogElement): ModalStackEntry => ({
  enter() {
    if (openDialogs.includes(dialog)) {
      return;
    }
    if (openDialogs.length === 0) {
      releaseScrollLock = lockBodyScroll();
    }
    openDialogs.push(dialog);
  },
  isTop() {
    for (let index = openDialogs.length - 1; index >= 0; index--) {
      const candidate = openDialogs[index];
      if (candidate.ownerDocument === dialog.ownerDocument) {
        return candidate === dialog;
      }
    }

    return false;
  },
  leave() {
    if (remove(openDialogs, dialog) && openDialogs.length === 0) {
      releaseScrollLock?.();
      releaseScrollLock = undefined;
    }
  }
});
