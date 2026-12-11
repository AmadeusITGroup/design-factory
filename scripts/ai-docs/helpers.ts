/**
 * Markdown transformation helpers for the AI docs pipeline.
 *
 * These functions strip or transform Design Factory custom HTML tags
 * (`<df-md-dos>`, `<df-demo-*-wrapped>`, `<df-md-col-2>`, etc.) found in
 * the portal markdown source files, producing clean markdown suitable for
 * AI agent consumption.
 */
import { readFileSync } from 'fs';
import path from 'path';

/**
 * Replace `<source md-code src="...">` tags with the referenced file content
 * wrapped in a fenced code block. The src path is resolved relative to `baseDir`.
 */
export function inlineSourceTags(content: string, baseDir: string): string {
  return content.replace(/<source\s+md-code\s+src="([^"]+)"[^>]*>/g, (_, src) => {
    const ext = path.extname(src).replace('.', '') || 'typescript';
    try {
      const code = readFileSync(path.resolve(baseDir, src), 'utf8').trim();
      return `\`\`\`${ext}\n${code}\n\`\`\``;
    } catch {
      return '';
    }
  });
}

/**
 * Aggressively strip all DF custom tags, media elements, HTML tables, and markdown images.
 * Collapses 3+ consecutive blank lines to 2.
 */
export function stripAllCustomTags(content: string): string {
  // Protect fenced code blocks from tag stripping
  const codeBlocks: string[] = [];
  // Strip YAML frontmatter
  let result = content.replace(/^---\n[\s\S]*?\n---\n?/, '');

  result = result.replace(/```[\s\S]*?```/g, (match) => {
    codeBlocks.push(match);
    return `%%CODEBLOCK${codeBlocks.length - 1}%%`;
  });

  // Convert alerts to blockquotes, preserving inner text
  result = result.replace(
    /<df-md-alert(?:-collapsible)?\s+type="(\w+)"[^>]*>([\s\S]*?)<\/df-md-alert(?:-collapsible)?>/g,
    (_, type, inner) => {
      const label = type.charAt(0).toUpperCase() + type.slice(1);
      const text = inner
        .replace(/<\/?(p|div|span|strong|em|br\s*\/?)>/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      return text ? `> **${label}:** ${text}` : '';
    }
  );

  result = result
    .replace(/<\/?df-md-col-\d+>/g, '')
    .replace(/<\/?df-md-col-item>/g, '')
    .replace(/<df-md-caption>[\s\S]*?<\/df-md-caption>/g, '')
    .replace(/<df-md-img[^>]*>[\s\S]*?<\/df-md-img>/g, '')
    .replace(/<df-md-img[^>]*\/?>/g, '')
    .replace(/<df-md-card[^>]*\/?>/g, '')
    .replace(/<\/df-md-card>/g, '')
    .replace(/<df-demo-[^>]*>[\s\S]*?<\/df-demo-[^>]*>/g, '')
    .replace(/<df-demo-[^>]*\/?>/g, '')
    .replace(/<table[\s\S]*?<\/table>/g, '')
    .replace(/<div[\s\S]*?<\/div>/g, '')
    .replace(/<picture[\s\S]*?<\/picture>/g, '')
    .replace(/<img[^>]*\/?>/g, '')
    .replace(/<source[^>]*\/?>/g, '')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Remove empty sections (heading followed directly by same-or-higher-level heading)
  let prev = '';
  while (prev !== result) {
    prev = result;
    result = result.replace(/^(#{1,6})\s+.+\n+(?=(#{1,6})\s)(?=\2(?!#))/gm, '');
  }
  result = result.replace(/^(#{1,6})\s+.+\n*$/gm, (match, _hashes, _offset) => {
    // Remove trailing heading at end of content
    return '';
  });
  result = result.replace(/\n{3,}/g, '\n\n').trim();

  // Restore code blocks
  return result.replace(/%%CODEBLOCK(\d+)%%/g, (_, i) => codeBlocks[parseInt(i)]);
}

/**
 * Strip DF wrapper tags but preserve the text content inside them.
 * Converts `<df-md-dos>` / `<df-md-donts>` into `#### Do` / `#### Don't`
 * headings, strips layout wrappers (`<df-md-col-*>`), then delegates to
 * {@link stripAllCustomTags} for media/image cleanup.
 */
export function stripTagWrappers(content: string): string {
  return stripAllCustomTags(
    content
      .replace(/<df-md-dos>/g, '#### Do\n')
      .replace(/<\/df-md-dos>/g, '')
      .replace(/<df-md-donts>/g, "#### Don't\n")
      .replace(/<\/df-md-donts>/g, '')
      .replace(/<df-md-col-\d+>/g, '')
      .replace(/<\/df-md-col-\d+>/g, '')
      .replace(/<df-md-col-item>/g, '')
      .replace(/<\/df-md-col-item>/g, '')
  );
}

/** Returns true if content contains `<df-demo-*-wrapped>` tags. */
export function hasDemoTags(content: string): boolean {
  return /<df-demo-[a-z0-9-]+-wrapped/.test(content);
}

/** Default to the original slug; an explicit `replacedBy: null` means there is no replacement. */
export function resolveReplacementSlug(slug: string, frontmatter: { replacedBy?: string | null }): string | null {
  return frontmatter.replacedBy === undefined ? slug.replace(/-deprecated$/, '') : frontmatter.replacedBy;
}

/**
 * Sentinel string present in every deprecation banner. Used to detect an
 * already-bannered doc so the prepend stays idempotent (never stacks).
 */
export const BANNER_MARKER = 'CRITICAL — DEPRECATED COMPONENT';

/**
 * Build the CRITICAL deprecation banner prepended to a deprecated component's docs.
 * Uses a package-qualified TEXT reference (not a relative link) because the new
 * component ships in a separate npm package installed at a different path.
 */
export function deprecationBanner(title: string, replacement?: { title: string; slug: string }): string {
  const guidance = replacement
    ? `> Use the new **${replacement.title}** from \`@design-factory/angular\` instead.
> See its docs in that package under \`.ai/docs/components/${replacement.slug}/\`.`
    : '> No Design Factory replacement is available.';
  return `> **${BANNER_MARKER}**
>
> **${title}** is deprecated and MUST NOT be used for new work.
${guidance}

`;
}

/**
 * Transform an `examples.md` file into structured, AI-readable markdown.
 *
 * Replaces `<df-demo-{name}-wrapped>` tags with `### {Title}` section headings
 * and a blockquote linking to the demo source directory, then delegates to
 * {@link stripTagWrappers} for do/don't headings and remaining tag cleanup.
 *
 * @param content - Raw examples.md content with DF custom tags
 * @param slug - Component slug, used in demo source link paths
 * @param tagInfo - Lookup map from demo tag name to display title and variant directory,
 *   built from the portal's demo-list.json files
 */
export function transformExamples(
  content: string,
  slug: string,
  tagInfo: Map<string, { title: string; variantDir: string }>
): string {
  return stripTagWrappers(
    content.replace(/<df-demo-([a-z0-9-]+)-wrapped(?:\s[^>]*)?>(?:<\/df-demo-[a-z0-9-]+-wrapped>)?/g, (_, name) => {
      const info = tagInfo.get(`df-demo-${name}`);
      const title =
        info?.title ??
        name
          .split('-')
          .join(' ')
          .replace(/^./, (c: string) => c.toUpperCase());
      return `### ${title}\n\n> Demo source: [docs/demos/${slug}/${info?.variantDir ?? name}/](../../demos/${slug}/${info?.variantDir ?? name}/)\n`;
    })
  );
}
