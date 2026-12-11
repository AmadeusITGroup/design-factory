export function isButtonDisabled(mode: string | null, index: number): boolean {
  return mode === 'all' || (mode === 'one' && index === 2);
}
