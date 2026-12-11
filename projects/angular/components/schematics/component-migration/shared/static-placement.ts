const STATIC_PLACEMENT_MAP = new Map<string, string>([
  ['top', 'top'],
  ['bottom', 'bottom'],
  ['left', 'start'],
  ['right', 'end'],
  ['start', 'start'],
  ['end', 'end'],
  ['auto', 'auto'],
  ['vertical', 'vertical'],
  ['horizontal', 'horizontal'],
  ['top-start', 'top-start'],
  ['top-left', 'top-start'],
  ['top-end', 'top-end'],
  ['top-right', 'top-end'],
  ['bottom-start', 'bottom-start'],
  ['bottom-left', 'bottom-start'],
  ['bottom-end', 'bottom-end'],
  ['bottom-right', 'bottom-end'],
  ['left-start', 'start-start'],
  ['left-top', 'start-start'],
  ['start-start', 'start-start'],
  ['start-top', 'start-start'],
  ['left-end', 'start-end'],
  ['left-bottom', 'start-end'],
  ['start-end', 'start-end'],
  ['start-bottom', 'start-end'],
  ['right-start', 'end-start'],
  ['right-top', 'end-start'],
  ['end-start', 'end-start'],
  ['end-top', 'end-start'],
  ['right-end', 'end-end'],
  ['right-bottom', 'end-end'],
  ['end-end', 'end-end'],
  ['end-bottom', 'end-end']
]);

export function mapStaticPlacement(value: string): string | null {
  const placements = value
    .split(/\s+/)
    .filter(Boolean)
    .map((placement) => STATIC_PLACEMENT_MAP.get(placement) ?? placement);
  return placements.length > 0 ? placements.join(' ') : null;
}
