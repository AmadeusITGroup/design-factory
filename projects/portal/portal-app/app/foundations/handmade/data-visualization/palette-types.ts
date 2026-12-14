/**
 * Type definitions for color palette system
 */

/**
 * Chart type for palette recommendations
 */
export type ChartType = 'bar' | 'line' | 'pie' | 'area' | 'scatter';

/**
 * Metadata for a categorical color
 */
export interface CategoricalColorMeta {
  name: string;
  lightHex: string;
  darkHex: string;
  lcLight: number; // APCA Lc contrast on white background
  lcDark: number; // APCA Lc contrast on dark background
  source: 'amadeus' | 'extended' | 'variant';
}

/**
 * Palette recommendation option
 */
export interface PaletteOption {
  indices: number[]; // Indices into the categorical palette
  label: string; // Display name
  description: string; // Brief description
  tag?: 'recommended' | 'brand' | 'harmonious' | 'contrast' | 'colorblind' | 'semantic' | 'diverging';
}

/**
 * Palette guidance information
 */
export interface PaletteGuidance {
  bestFor: string; // Best use cases
  strength: string; // Key strengths of this palette
  watchOut: string; // Potential pitfalls or warnings
}

/**
 * Enhanced palette guidance (future improvement)
 */
export interface PaletteGuidanceEnhanced {
  use_when: string[]; // Specific scenarios where this palette excels
  avoid_when: string[]; // Scenarios where this palette should be avoided
  best_practices: string[]; // Tips for using this palette effectively
  accessibility: {
    min_lc: number; // Minimum APCA Lc contrast
    warnings: string[]; // Accessibility warnings
  };
}

/**
 * Palette validation result
 */
export interface PaletteValidation {
  contrast_ok: boolean; // Rule 1 (active-surface contrast) + rule 2 (adjacent-order contrast) both pass
  min_lc: number; // Rule 1: minimum APCA Lc against the active chart surface
  min_lc_adjacent: number; // Rule 2: minimum APCA Lc between colors adjacent in the defined order (1v2, 2v3…)
  min_lc_all_pairs: number; // Rule 3: minimum APCA Lc across every pair of colors
  line_dot_ready: boolean; // Rule 3: safe for line/scatter charts (all pairs ≥ PAIRWISE_MINIMUM AND surface ≥ 45)
  suggestion: string | null; // Shape-variation advice when contrast_ok but not line_dot_ready
  issues: ValidationIssue[]; // List of validation issues
}

/**
 * Validation issue
 */
export interface ValidationIssue {
  kind: 'surface-contrast' | 'adjacent-colors' | 'pairwise-colors' | 'palette-size';
  severity: 'error' | 'warning' | 'info';
  message: string;
  affected_colors: number[]; // Indices of affected colors
}

/**
 * Copy/clipboard state
 */
export interface CopyState {
  copiedId: string | null;
  copyHex: (hex: string, id: string) => void;
}

/**
 * Chart preview options
 */
export interface ChartPreviewOptions {
  type: ChartType;
  colors: string[];
  colorLabels: string[];
  isDark: boolean;
  height?: number;
}

/**
 * Power BI theme configuration
 */
export interface PowerBIThemeConfig {
  name: string;
  dataColors: string[];
  background: string;
  foreground: string;
  tableAccent: string;
  minimum: string; // For conditional formatting (error/negative)
  center: string; // For conditional formatting (neutral)
  maximum: string; // For conditional formatting (success/positive)
}

/**
 * Export format options
 */
export type ExportFormat = 'css' | 'scss' | 'json' | 'ts' | 'figma' | 'powerbi' | 'highcharts';

/**
 * Export options configuration
 */
export interface ExportOptions {
  format: ExportFormat;
  naming_convention: 'default' | 'custom';
  include_metadata: boolean;
  custom_prefix?: string;
}

/**
 * Palette preset for quick selection
 */
export interface PalettePreset {
  id: string;
  label: string;
  description: string;
  indices: number[];
}

/**
 * Tag style configuration
 */
export interface TagStyle {
  bg: string;
  text: string;
  label: string;
}

/**
 * Preview mode options
 */
export type PreviewMode = 'chart_type' | 'all' | 'minimal';

/**
 * View mode for recommendation cards
 */
export type RecCardViewMode = 'compact' | 'expanded';

/**
 * Palette theme (light/dark)
 */
export type PaletteTheme = 'light' | 'dark';

/**
 * Color format output
 */
export interface ColorExport {
  name: string;
  hex: string;
  lc?: number;
  role?: string;
}

/**
 * Palette metadata for exports
 */
export interface PaletteMetadata {
  name: string;
  colors: ColorExport[];
  created: string;
  theme: PaletteTheme;
  source: 'custom' | 'recommended' | 'powerbi';
}
