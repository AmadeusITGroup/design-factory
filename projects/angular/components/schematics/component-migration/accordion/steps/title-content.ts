import { TmplAstElement } from '@angular/compiler';

const SIMPLE_LEGACY_TITLE_CLASSES = new Set(['flex-grow-1', 'd-flex', 'align-items-center', 'mb-2']);

export interface MigratedTitleContent {
  title: string;
  number: string | null;
  subtitle: string | null;
  subtitleType: 'inline' | 'block' | null;
  hasRemainingLegacySubtitle: boolean;
}

function getDirectChildElements(element: TmplAstElement): TmplAstElement[] {
  return element.children.filter((child): child is TmplAstElement => child instanceof TmplAstElement);
}

function hasStaticClass(element: TmplAstElement, className: string): boolean {
  return element.attributes.some(
    (attribute) => attribute.name === 'class' && attribute.value.split(/\s+/).includes(className)
  );
}

function hasDirectLegacySubtitle(button: TmplAstElement): boolean {
  return getDirectChildElements(button).some((element) => hasStaticClass(element, 'df-subtitle'));
}

function extractLegacyTitlePart(source: string, className: string): { content: string; source: string } | null {
  const pattern = new RegExp(
    `<(?<tag>[a-zA-Z][\\w:-]*)\\b(?<attributes>[^>]*)class=["'][^"']*\\b${className}\\b[^"']*["'][^>]*>(?<content>[\\s\\S]*?)<\\/\\k<tag>>`
  );
  const match = pattern.exec(source);
  const groups = match?.groups;

  if (!match || !groups || /<[^>]+>/.test(groups['content'])) {
    return null;
  }

  return {
    content: groups['content'].trim(),
    source: source.slice(0, match.index) + source.slice(match.index + match[0].length)
  };
}

function simplifyLegacyTitleMarkup(title: string): string {
  const trimmed = title.trim();

  if (!trimmed.includes('<')) {
    return trimmed;
  }

  for (const match of trimmed.matchAll(/<(?<closing>\/?)(?<tag>[a-zA-Z][\w:-]*)(?<attributes>[^>]*)>/g)) {
    const groups = match.groups;
    if (!groups || groups['closing']) {
      continue;
    }

    if (groups['tag'] !== 'div' && groups['tag'] !== 'span') {
      return title;
    }

    const attributes = groups['attributes'].trim();
    const classMatch = /^class=["']([^"']*)["']$/.exec(attributes);
    if (attributes && !classMatch) {
      return title;
    }

    const classes = classMatch?.[1].split(/\s+/).filter(Boolean) ?? [];
    if (classes.some((className) => !SIMPLE_LEGACY_TITLE_CLASSES.has(className))) {
      return title;
    }
  }

  const text = trimmed
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text || title;
}

export function migrateTitleContent(title: string, button: TmplAstElement): MigratedTitleContent {
  let migratedTitle = title;
  const numberMatch = extractLegacyTitlePart(migratedTitle, 'df-accordion-number');
  const number = numberMatch?.content.replace(/\.$/, '').trim() || null;

  if (numberMatch) {
    migratedTitle = numberMatch.source;
  }

  const subtitleMatch = extractLegacyTitlePart(migratedTitle, 'df-subtitle');
  const subtitle = subtitleMatch?.content || null;

  if (subtitleMatch) {
    migratedTitle = subtitleMatch.source;
  }

  return {
    title: number || subtitle ? simplifyLegacyTitleMarkup(migratedTitle) : migratedTitle,
    number,
    subtitle,
    subtitleType: subtitle ? (hasDirectLegacySubtitle(button) ? 'inline' : 'block') : null,
    hasRemainingLegacySubtitle: /\bclass\s*=\s*["'][^"']*\bdf-subtitle\b/.test(migratedTitle)
  };
}
