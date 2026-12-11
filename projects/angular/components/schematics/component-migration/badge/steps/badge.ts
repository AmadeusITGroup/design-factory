import { TmplAstElement } from '@angular/compiler';
import {
  editEndTagName,
  editStartTagName,
  editStaticClassTokens,
  getDescendantElements,
  getStartTagAttributesOffset,
  getStaticClassTokens,
  TemplateEdit
} from '../../shared/template-edits';
import { StandaloneImportRequirement } from '../../shared/types';
import { BADGE_IMPORT, LEGACY_ICON_CLASS, LEGACY_LIGHT_TYPE, SUPPORTED_BADGE_TYPES } from '../constants';
import { isLegacyBadge } from './classify';
import { getBadgeInputs, getBadgeLossyTodoCodes, parseLegacyBadgeClasses } from './static-classes';
import { editBadgeTodos } from './template-todos';

const ICON_COLOR_CLASS = /^text-(.+)$/;

function isIconColorClass(token: string): boolean {
  const color = ICON_COLOR_CLASS.exec(token)?.[1];
  return !!color && (SUPPORTED_BADGE_TYPES.has(color) || color === LEGACY_LIGHT_TYPE);
}

/**
 * Removes `df-badge-icon` from child icons, except inside `excluded` and nested legacy badges. Returns whether one of
 * the remaining icons keeps a color-mix `text-*` class.
 */
export function editBadgeIcons(element: TmplAstElement, edits: TemplateEdit[], excluded?: TmplAstElement): boolean {
  const descendants = getDescendantElements(element);
  const excludedElements = new Set<TmplAstElement>();
  for (const root of [...(excluded ? [excluded] : []), ...descendants.filter(isLegacyBadge)]) {
    excludedElements.add(root);
    getDescendantElements(root).forEach((descendant) => excludedElements.add(descendant));
  }
  let colorMixIcon = false;
  for (const icon of descendants) {
    const tokens = getStaticClassTokens(icon);
    if (!excludedElements.has(icon) && tokens.includes(LEGACY_ICON_CLASS)) {
      editStaticClassTokens(icon, new Set([LEGACY_ICON_CLASS]), edits);
      colorMixIcon ||= tokens.some(isIconColorClass);
    }
  }
  return colorMixIcon;
}

/** Inserts new attributes right after the last existing attribute, so a multi-line start tag keeps its shape. */
export function insertBadgeInputs(element: TmplAstElement, inputs: string[], edits: TemplateEdit[]) {
  if (inputs.length === 0) {
    return;
  }

  const attributeEnds = [...element.attributes, ...element.inputs, ...element.outputs, ...element.references].map(
    (attribute) => attribute.sourceSpan.end.offset
  );
  const offset = attributeEnds.length > 0 ? Math.max(...attributeEnds) : getStartTagAttributesOffset(element);
  edits.push({ start: offset, end: offset, text: ` ${inputs.join(' ')}` });
}

/** Rewrites a read-only legacy badge to `df-badge`. */
export function editBadgeCandidate(element: TmplAstElement, edits: TemplateEdit[]): StandaloneImportRequirement {
  const classes = parseLegacyBadgeClasses(getStaticClassTokens(element));
  const colorMixIcon = editBadgeIcons(element, edits);

  editBadgeTodos(
    element,
    ['badge.review', ...getBadgeLossyTodoCodes(classes), ...(colorMixIcon ? (['badge.icon-color'] as const) : [])],
    edits
  );
  editStaticClassTokens(element, classes.legacyTokens, edits);
  editStartTagName(element, 'df-badge', edits);
  editEndTagName(element, 'df-badge', edits);
  insertBadgeInputs(element, getBadgeInputs(classes), edits);
  return BADGE_IMPORT;
}
