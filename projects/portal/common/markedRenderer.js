// @ts-check
import { escapeAttribute } from 'entities';
import { Renderer } from 'marked';

const customElementRegExp = /^<\w+-\w/;

/** @type {Record<string, string>} */
const headingClassnames = {
  h2: 'mt-9 mb-7',
  h3: 'mt-8 mb-6',
  h4: 'mt-7 mb-5',
  h5: 'mt-6 mb-3',
  h6: 'mt-5 mb-2'
};

export const codeComponentImport = {
  importName: 'CodeComponent',
  importFile: '@design-factory/df-portal-common/components/code'
};

export const titleComponentImport = {
  importName: 'TitleComponent',
  importFile: '@design-factory/df-portal-common/components/title'
};

export const separatorComponentImport = {
  importName: 'DfSeparator',
  importFile: '@design-factory/angular/separator'
};

const relativeLinkRegExp = /^[/.]/;

const angularLiteral = (value) => {
  const escapedValue = String(value)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');
  return escapeAttribute(`'${escapedValue}'`);
};

export default class DFCustomRenderer extends Renderer {
  /** @type {(importInfo: { importName: string; importFile: string }) => void } */
  addAngularImport;
  /** @type {(syntax: string) => string} */
  useAngularSyntax;
  /** @type {(value: any) => string} */
  addAngularField;

  /**
   * @param {{
   *   addAngularImport: (importInfo: { importName: string; importFile: string }) => void,
   *   useAngularSyntax: (syntax: string) => string,
   *   addAngularField: (value: any) => string
   * }} config
   */
  constructor({ addAngularImport, useAngularSyntax, addAngularField }) {
    super();
    this.addAngularImport = addAngularImport;
    this.useAngularSyntax = useAngularSyntax;
    // The angular-markdown-builder (gen-md) instantiates this renderer without supplying
    // addAngularField, so default to angularLiteral: a safe escaper that emits a quoted,
    // escaped Angular string literal. Without it, heading()/code() would call undefined(...).
    this.addAngularField = addAngularField ?? angularLiteral;
  }

  /**
   * @override
   * @param {import("marked").Tokens.Heading} token
   * @returns {string}
   */
  heading(token) {
    const depth = token.depth;
    if (depth === 1) {
      this.addAngularImport(titleComponentImport);
      return this.useAngularSyntax(`<df-portal-common-title [title]="${this.addAngularField(token.text)}"/>`);
    } else {
      const tag = `h${depth + 1}`;
      const classname = headingClassnames[tag];
      if (classname) {
        return `<${tag} class="${classname}">${this.parser.parseInline(token.tokens)}</${tag}>`;
      }
    }
    return super.heading({ ...token, depth: token.depth + 1 });
  }

  /**
   * @override
   * @param {import("marked").Tokens.Link} token
   * @returns {string}
   */
  link(token) {
    if (relativeLinkRegExp.test(token.href)) {
      // For relative links, angular-markdown-builder sets up the routerLink directive automatically through a post-processor.
      // See https://github.com/AmadeusITGroup/angular-markdown-builder/blob/main/src/gen-md-component.ts
      return super.link(token);
    } else {
      return `<a href="${escapeAttribute(token.href)}" target="_blank">${this.parser.parseInline(token.tokens)}</a>`;
    }
  }

  /**
   * @override
   * @param {import("marked").Tokens.Paragraph} token
   * @returns {string}
   */
  paragraph(token) {
    const htmlContent = this.parser.parseInline(token.tokens);
    // consider custom elements as block elements, they should not be wrapped in a <div>
    if (token.tokens[0]?.type === 'html' && customElementRegExp.test(token.tokens[0].text)) {
      return htmlContent;
    } else {
      return `<div class="mb-5">${htmlContent}</div>`;
    }
  }

  /**
   * @override
   * @param {import("marked").Tokens.Code} token
   * @returns {string}
   */
  code(token) {
    const lang = token.lang;
    if (lang) {
      this.addAngularImport(codeComponentImport);
      return this.useAngularSyntax(
        `<df-portal-common-code [code]="${this.addAngularField(token.text)}" [language]="${this.addAngularField(lang)}"/>`
      );
    }
    return super.code(token);
  }

  /**
   * @override
   * @param {import("marked").Tokens.Table} token
   * @returns {string}
   */
  table(token) {
    const tableContent = super.table(token);
    return tableContent
      .replace(/^<table>/, `<div class="table-responsive" tabindex="0"><table class="table" style="min-width: 800px">`)
      .replace(/<\/table>/, `</table></div>`);
  }

  /**
   * @override
   * @returns {string}
   */
  hr() {
    this.addAngularImport(separatorComponentImport);
    return this.useAngularSyntax(`<df-separator class="my-6"/>`);
  }
}
