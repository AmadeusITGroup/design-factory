/**
 * Which buttons in the group are disabled.
 * - `none`: no button is disabled (default)
 * - `one`: only the "Middle" button is disabled, so it keeps a normal neighbour on each side
 * - `all`: every button is disabled
 */
export type DisabledMode = 'none' | 'one' | 'all';

/** Whether the button at `index` is disabled for the given `mode`. */
export function isButtonDisabled(mode: DisabledMode, index: number): boolean {
  return mode === 'all' || (mode === 'one' && index === 2);
}
