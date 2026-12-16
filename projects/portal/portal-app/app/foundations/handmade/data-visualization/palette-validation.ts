/**
 * Palette validation utilities
 * Checks contrast, accessibility, and provides warnings
 */

import { apcaLc, chartOutlineColor } from './color-utils';
import type { ChartType, PaletteValidation, ValidationIssue } from './palette-types';

/**
 * APCA Lc thresholds for different use cases
 */
export const APCA_THRESHOLDS = {
  RECOMMENDED: 45, // Recommended for all chart elements
  GOOD: 30, // Good for charts, avoid thin lines
  MINIMUM: 15 // Use only for large filled shapes
} as const;

/**
 * APCA has no official threshold for how different two arbitrary colors must be
 * from *each other* — it's designed for foreground-vs-background legibility, not
 * swatch-vs-swatch distinguishability. Two color blocks sitting side by side
 * (not overlapping) remain tellable apart at a lower bar than APCA_THRESHOLDS.MINIMUM,
 * so rules 2 and 3 below use this dedicated, slightly more permissive bar instead.
 */
export const PAIRWISE_MINIMUM = 10;

export const MITIGATION_LABELS = {
  markers: 'Use distinct markers',
  shapes: 'Use distinct point shapes',
  'line-styles': 'Use different line styles',
  'line-halos': 'Add contrasting line halos',
  outlines: 'Add contrasting boundaries',
  labels: 'Show category labels and values'
} as const;

export type MitigationId = keyof typeof MITIGATION_LABELS;
export type ChartMitigations = Record<MitigationId, boolean>;

export const CHART_MITIGATIONS: Record<ChartType, MitigationId[]> = {
  bar: ['outlines', 'labels'],
  pie: ['outlines', 'labels'],
  area: ['outlines', 'labels'],
  line: ['markers', 'line-styles', 'line-halos'],
  scatter: ['shapes', 'outlines']
};

export interface ChartFinding {
  kind: 'surface-contrast' | 'series-identification' | 'boundaries';
  colors: string[];
  message: string;
  mitigations: MitigationId[];
  status: 'needs-attention' | 'mitigated';
  explanation: string;
}

export function chartFindings(
  colors: { name: string; hex: string }[],
  background: string,
  foreground: string,
  type: ChartType,
  applied: Partial<ChartMitigations> = {}
): ChartFinding[] {
  const findings: ChartFinding[] = [];
  const smallMarks = type === 'line' || type === 'scatter';
  const validation = validatePalette(
    colors.map((color) => color.hex),
    background,
    type
  );
  const weakColors = validation.issues
    .filter((issue) => issue.kind === 'surface-contrast' && (smallMarks || issue.severity !== 'info'))
    .flatMap((issue) => issue.affected_colors.map((index) => colors[index]));
  const visibleBoundary = apcaLc(foreground, background) >= APCA_THRESHOLDS.RECOMMENDED;
  const outlined = visibleBoundary && (type === 'line' ? applied['line-halos'] : applied.outlines);
  const touching = type === 'pie' || type === 'area';

  if (weakColors.length) {
    findings.push({
      kind: 'surface-contrast',
      colors: weakColors.map((color) => color.name),
      message: `Limited contrast against the chart background can make ${type === 'line' ? 'lines' : type === 'scatter' ? 'points' : 'filled marks'} difficult to see.`,
      mitigations: [type === 'line' ? 'line-halos' : 'outlines'],
      status: outlined ? 'mitigated' : 'needs-attention',
      explanation: outlined
        ? 'Contrasting boundaries improve mark visibility. The original color contrast has not changed.'
        : 'Apply contrasting boundaries to preview their effect, or choose colors with stronger background contrast. Labels and shapes alone do not fix mark visibility.'
    });
  }

  const closePairs = validation.issues
    .filter(
      (issue) =>
        (issue.kind === 'adjacent-colors' && (smallMarks || touching)) ||
        (issue.kind === 'pairwise-colors' && smallMarks)
    )
    .map((issue) => issue.affected_colors);
  const closeColors = [...new Set(closePairs.flat())].map((index) => colors[index].name);
  if (closeColors.length) {
    const identityOptions: MitigationId[] =
      type === 'scatter' ? ['shapes'] : type === 'line' ? ['markers', 'line-styles'] : ['labels'];
    const visibleMarkers =
      applied.markers &&
      closePairs.every((pair) =>
        pair.every((index) => apcaLc(colors[index].hex, background) >= APCA_THRESHOLDS.RECOMMENDED || outlined)
      );
    const identified =
      type === 'line' ? visibleMarkers || applied['line-styles'] : type === 'scatter' ? applied.shapes : applied.labels;
    findings.push({
      kind: 'series-identification',
      colors: closeColors,
      message: 'The pairwise color check flags these series as potentially difficult to distinguish by color alone.',
      mitigations: identityOptions,
      status: identified ? 'mitigated' : 'needs-attention',
      explanation: identified
        ? 'Additional cues identify the series without relying on color alone. Their colors remain unchanged; check the preview in context.'
        : 'Apply the suggested non-color cues to compare the result. Outlines alone do not identify which series a mark belongs to.'
    });
    if (touching) {
      const separated =
        applied.outlines &&
        closePairs.every((pair) =>
          pair.every((index) => {
            const stroke = chartOutlineColor(colors[index].hex, { text: foreground, background });
            return pair.every((neighbor) => apcaLc(stroke, colors[neighbor].hex) >= APCA_THRESHOLDS.MINIMUM);
          })
        );
      findings.push({
        kind: 'boundaries',
        colors: closeColors,
        message: `Neighboring ${type === 'pie' ? 'pie slices' : 'stacked areas'} may blend together where they meet.`,
        mitigations: ['outlines'],
        status: separated ? 'mitigated' : 'needs-attention',
        explanation: separated
          ? 'Contrasting separators reveal region boundaries. Labels are still needed to identify similar-colored regions.'
          : 'Apply contrasting boundaries to reveal each region, or choose more distinct colors if boundaries are insufficient. Labels alone do not separate the filled shapes.'
      });
    }
  }
  return findings;
}

/**
 * Validate a palette against 3 rules:
 *   1. Minimum contrast of each color against the supplied chart surface.
 *   2. Sequential contrast — Lc between colors *adjacent in the order they're
 *      defined* (1v2, 2v3, 3v4…), plus the closing pair for pie/donut charts.
 *      Minimum Lc 15.
 *   3. Line / small-dot readiness — Lc between *every* pair of colors (not
 *      just adjacent ones), since a line or scatter series can land next to
 *      any other series regardless of definition order. Requires Lc ≥ 15
 *      between all pairs AND Lc ≥ 45 against white for every color. If this
 *      fails but rules 1 and 2 pass, the palette is still fine for bars/pies —
 *      `suggestion` recommends adding marker shapes for line/scatter charts.
 */
export function validatePalette(
  colors: string[],
  background = '#FFFFFF',
  chartType: ChartType = 'bar'
): PaletteValidation {
  const issues: ValidationIssue[] = [];

  // ── Rule 1: minimum contrast on the active chart surface ──
  const lcSurface = colors.map((color) => Math.abs(apcaLc(color, background)));
  const minLcSurface = lcSurface.length ? Math.min(...lcSurface) : 0;

  colors.forEach((color, idx) => {
    const lc = lcSurface[idx];
    if (lc < APCA_THRESHOLDS.MINIMUM) {
      issues.push({
        kind: 'surface-contrast',
        severity: 'error',
        message: `Color ${idx + 1} (${color}) has insufficient contrast on the chart surface (Lc ${lc.toFixed(1)}). Choose a different color or add labels.`,
        affected_colors: [idx]
      });
    } else if (lc < APCA_THRESHOLDS.GOOD) {
      issues.push({
        kind: 'surface-contrast',
        severity: 'warning',
        message: `Color ${idx + 1} (${color}) has marginal contrast on the chart surface (Lc ${lc.toFixed(1)}). Use only for large filled shapes.`,
        affected_colors: [idx]
      });
    } else if (lc < APCA_THRESHOLDS.RECOMMENDED) {
      issues.push({
        kind: 'surface-contrast',
        severity: 'info',
        message: `Color ${idx + 1} (${color}) is below the recommended contrast on the chart surface (Lc ${lc.toFixed(1)}). Avoid thin lines and small dots.`,
        affected_colors: [idx]
      });
    }
  });

  // ── Rule 2: sequential contrast — adjacent colors in the order they're defined ──
  let minLcAdjacent = Infinity;
  for (let i = 0; i < colors.length - 1; i++) {
    const lc = Math.abs(apcaLc(colors[i], colors[i + 1]));
    minLcAdjacent = Math.min(minLcAdjacent, lc);
    if (lc < PAIRWISE_MINIMUM) {
      issues.push({
        kind: 'adjacent-colors',
        severity: 'warning',
        message: `Colors ${i + 1} and ${i + 2} are too close together in sequence (Lc ${lc.toFixed(1)}, minimum ${PAIRWISE_MINIMUM}). Hard to tell apart where they sit side by side (stacked bars, adjacent legend rows).`,
        affected_colors: [i, i + 1]
      });
    }
  }
  if (chartType === 'pie' && colors.length > 2) {
    const lastIndex = colors.length - 1;
    const lc = Math.abs(apcaLc(colors[lastIndex], colors[0]));
    minLcAdjacent = Math.min(minLcAdjacent, lc);
    if (lc < PAIRWISE_MINIMUM) {
      issues.push({
        kind: 'adjacent-colors',
        severity: 'warning',
        message: `Colors 1 and ${colors.length} are too close together at the closing edge of the pie (Lc ${lc.toFixed(1)}, minimum ${PAIRWISE_MINIMUM}). Hard to tell apart where they meet.`,
        affected_colors: [0, lastIndex]
      });
    }
  }
  if (!Number.isFinite(minLcAdjacent)) minLcAdjacent = minLcSurface;

  // ── Rule 3: line / small-dot readiness — every pair, not just adjacent ──
  let minLcAllPairs = Infinity;
  for (let i = 0; i < colors.length; i++) {
    for (let j = i + 1; j < colors.length; j++) {
      const lc = Math.abs(apcaLc(colors[i], colors[j]));
      minLcAllPairs = Math.min(minLcAllPairs, lc);
      // Adjacent pairs are already reported by rule 2 — only flag new (non-adjacent) clashes here
      const isPieClosingPair = chartType === 'pie' && i === 0 && j === colors.length - 1;
      if (lc < PAIRWISE_MINIMUM && j !== i + 1 && !isPieClosingPair) {
        issues.push({
          kind: 'pairwise-colors',
          severity: 'info',
          message: `Colors ${i + 1} and ${j + 1} fall below Lc ${PAIRWISE_MINIMUM} against each other (Lc ${lc.toFixed(1)}). Fine for bars or pies, but risky for line/scatter charts where they won't sit next to each other.`,
          affected_colors: [i, j]
        });
      }
    }
  }
  if (!Number.isFinite(minLcAllPairs)) minLcAllPairs = minLcSurface;

  const lineDotReady = minLcAllPairs >= PAIRWISE_MINIMUM && minLcSurface >= APCA_THRESHOLDS.RECOMMENDED;
  const contrastOk = minLcSurface >= APCA_THRESHOLDS.MINIMUM && minLcAdjacent >= PAIRWISE_MINIMUM;

  let suggestion: string | null = null;
  if (contrastOk && !lineDotReady) {
    suggestion =
      "For line charts or small dot markers, also vary point/marker shapes (circle, square, triangle…) — at this contrast level, color alone isn't enough to tell every series apart.";
  }

  // Check palette size recommendations
  if (colors.length > 6) {
    issues.push({
      kind: 'palette-size',
      severity: 'info',
      message: `Palette has ${colors.length} colors. Consider using direct labels or a compact legend for clarity.`,
      affected_colors: []
    });
  }

  return {
    contrast_ok: contrastOk,
    min_lc: minLcSurface,
    min_lc_adjacent: minLcAdjacent,
    min_lc_all_pairs: minLcAllPairs,
    line_dot_ready: lineDotReady,
    suggestion,
    issues
  };
}

/**
 * Get a human-readable description of APCA Lc value
 */
export function getContrastLabel(lc: number): {
  label: string;
  color: string;
  description: string;
} {
  const absLc = Math.abs(lc);

  if (absLc >= APCA_THRESHOLDS.RECOMMENDED) {
    return {
      label: 'Excellent',
      color: 'text-green-700 bg-green-100',
      description: 'Recommended for all chart elements including thin lines and small text'
    };
  }

  if (absLc >= APCA_THRESHOLDS.GOOD) {
    return {
      label: 'Good',
      color: 'text-blue-700 bg-blue-100',
      description: 'Good for charts - avoid very thin lines and small dots'
    };
  }

  if (absLc >= APCA_THRESHOLDS.MINIMUM) {
    return {
      label: 'Marginal',
      color: 'text-orange-700 bg-orange-100',
      description: 'Use only for large filled shapes like bars and pie slices'
    };
  }

  return {
    label: 'Poor',
    color: 'text-red-700 bg-red-100',
    description: 'Insufficient contrast - add labels or choose a different color'
  };
}

/**
 * Get severity badge styling
 */
export function getSeverityStyle(severity: ValidationIssue['severity']): {
  text: string;
  icon: string;
} {
  switch (severity) {
    case 'error':
      return { text: 'text-danger', icon: 'fa-light fa-circle-exclamation' };
    case 'warning':
      return { text: 'text-warning', icon: 'fa-light fa-triangle-exclamation' };
    case 'info':
      return { text: 'text-info', icon: 'fa-light fa-circle-info' };
  }
}

/**
 * Validate color against a specific background
 */
export function validateColorOnBackground(
  color: string,
  background: string
): {
  lc: number;
  isValid: boolean;
  recommendation: string;
} {
  const lc = apcaLc(color, background);
  const absLc = Math.abs(lc);

  const isValid = absLc >= APCA_THRESHOLDS.MINIMUM;
  let recommendation: string;

  if (absLc < APCA_THRESHOLDS.MINIMUM) {
    recommendation = 'Choose a different color or add text labels';
  } else if (absLc < APCA_THRESHOLDS.GOOD) {
    recommendation = 'Use only for large filled shapes';
  } else if (absLc < APCA_THRESHOLDS.RECOMMENDED) {
    recommendation = 'Avoid very thin lines and small markers';
  } else {
    recommendation = 'Suitable for all chart elements';
  }

  return { lc, isValid, recommendation };
}
