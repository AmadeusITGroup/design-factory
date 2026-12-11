/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.io/license
 */

import { dirname, posix } from 'path';
import { normalize } from '@angular-devkit/core';
import * as ts from 'typescript';
import { getAngularDecorators } from './typescript/decorators';
import { unwrapExpression } from './typescript/functions';
import { getPropertyNameText } from './typescript/property-name';
import { Tree } from '@angular-devkit/schematics';

export interface ResolvedResource {
  /** Class declaration that contains this resource. */
  container: ts.ClassDeclaration | null;
  /** File content of the given template or stylesheet. */
  content: string;
  /** Start offset of the resource content (e.g. in the inline source file) */
  start: number;
  /** End offset of the original inline template content, before decoding TypeScript escapes. */
  end?: number;
  /** Whether the given resource is inline or not. */
  inline: boolean;
  /** Whether the inline template is a backtick-delimited TypeScript template literal. */
  rawTemplateLiteral?: boolean;
  /** Path to the file that contains this resource. */
  filePath: string;
  /** Absolute path to the file that contains this resource. */
  absFilePath: string;
}

/**
 * Collector that can be used to find Angular templates and stylesheets referenced within TypeScript source files.
 */
export class ComponentResourceCollector {
  resolvedTemplates: ResolvedResource[] = [];
  resolvedStylesheets: ResolvedResource[] = [];

  constructor(
    public typeChecker: ts.TypeChecker,
    private tree: Tree
  ) {}

  visitNode(node: ts.Node) {
    if (node.kind === ts.SyntaxKind.ClassDeclaration) {
      this._visitClassDeclaration(node as ts.ClassDeclaration);
    }
  }

  private _visitClassDeclaration(node: ts.ClassDeclaration) {
    const decorators = ts.getDecorators(node);

    if (!decorators || !decorators.length) {
      return;
    }

    const ngDecorators = getAngularDecorators(this.typeChecker, decorators);
    const componentDecorator = ngDecorators.find((dec) => dec.name === 'Component');

    // In case no "@Component" decorator could be found on the current class, skip.
    if (!componentDecorator) {
      return;
    }

    const decoratorCall = componentDecorator.node.expression;

    // In case the component decorator call is not valid, skip this class declaration.
    if (decoratorCall.arguments.length !== 1) {
      return;
    }

    const componentMetadata = unwrapExpression(decoratorCall.arguments[0]);

    // Ensure that the component metadata is an object literal expression.
    if (!ts.isObjectLiteralExpression(componentMetadata)) {
      return;
    }

    const sourceFile = node.getSourceFile();
    const absFilePath = normalize(posix.resolve('/', normalize(sourceFile.fileName)));
    const filePath = posix.relative(normalize(process.cwd()), absFilePath);
    const sourceFileDirPath = dirname(sourceFile.fileName);

    // Walk through all component metadata properties and determine the referenced
    // templates and stylesheets (either external or inline).
    componentMetadata.properties.forEach((property) => {
      if (!ts.isPropertyAssignment(property)) {
        return;
      }

      const propertyName = getPropertyNameText(property.name);

      if (propertyName === 'styles') {
        const elements = ts.isArrayLiteralExpression(property.initializer)
          ? property.initializer.elements
          : [property.initializer];

        for (const element of elements) {
          if (!ts.isStringLiteralLike(element)) {
            continue;
          }

          const styleStartIdx = element.getStart() + 1;
          this.resolvedStylesheets.push({
            filePath,
            absFilePath,
            container: node,
            content: stripBom(element.getText().slice(1, -1)),
            inline: true,
            start: styleStartIdx
          });
        }
      }

      // In case there is an inline template specified, ensure that the value is statically
      // analyzable by checking if the initializer is a string literal-like node.
      if (propertyName === 'template' && ts.isStringLiteralLike(property.initializer)) {
        // Need to add an offset of one to the start because the template quotes are
        // not part of the template content.
        const templateStartIdx = property.initializer.getStart() + 1;
        this.resolvedTemplates.push({
          filePath,
          absFilePath,
          container: node,
          content: ts.isStringLiteral(property.initializer)
            ? property.initializer.text
            : property.initializer.getText().slice(1, -1),
          inline: true,
          rawTemplateLiteral:
            ts.isNoSubstitutionTemplateLiteral(property.initializer) || ts.isTemplateExpression(property.initializer),
          start: templateStartIdx,
          end: property.initializer.getEnd() - 1
        });
      }

      if (propertyName === 'styleUrls' && ts.isArrayLiteralExpression(property.initializer)) {
        for (const element of property.initializer.elements) {
          if (ts.isStringLiteralLike(element)) {
            this._trackExternalStylesheet(sourceFileDirPath, element.text, node);
          }
        }
      }

      if (propertyName === 'styleUrl' && ts.isStringLiteralLike(property.initializer)) {
        this._trackExternalStylesheet(sourceFileDirPath, property.initializer.text, node);
      }

      if (propertyName === 'templateUrl' && ts.isStringLiteralLike(property.initializer)) {
        const templateUrl = property.initializer.text;
        const absTemplatePath = normalize(posix.resolve('/', normalize(sourceFileDirPath), normalize(templateUrl)));
        const templatePath = posix.relative(normalize(process.cwd()), absTemplatePath);

        // In case the template does not exist in the file system, skip this
        // external template.
        if (!this.tree.exists(templatePath)) {
          return;
        }

        const fileContent = stripBom(this.tree.readText(templatePath) || '');

        if (fileContent) {
          this.resolvedTemplates.push({
            filePath: templatePath,
            absFilePath: absTemplatePath,
            container: node,
            content: fileContent,
            inline: false,
            start: 0
          });
        }
      }
    });
  }

  private _trackExternalStylesheet(sourceFileDirPath: string, stylesheetUrl: string, container: ts.ClassDeclaration) {
    const absFilePath = normalize(posix.resolve('/', normalize(sourceFileDirPath), normalize(stylesheetUrl)));
    const filePath = posix.relative(normalize(process.cwd()), absFilePath);

    if (!this.tree.exists(filePath)) {
      return;
    }

    const content = stripBom(this.tree.readText(filePath) || '');
    if (!content) {
      return;
    }

    this.resolvedStylesheets.push({
      filePath,
      absFilePath,
      container,
      content,
      inline: false,
      start: 0
    });
  }
}

/** Strips the BOM from a string. */
function stripBom(content: string): string {
  return content.replace(/\uFEFF/g, '');
}
