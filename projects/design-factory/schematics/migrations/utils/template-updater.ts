import { Tree } from '@angular-devkit/schematics';
import { normalize } from '@angular-devkit/core';
import { ComponentResourceCollector } from './component-resource-collector';
import * as ts from 'typescript';
import { posix } from 'path';

export class TemplateUpdater {
  private _analyzedFiles: Set<string> = new Set();

  constructor(
    private tree: Tree,
    private replaceContent: (arg: string) => string
  ) {}

  update(file: ts.SourceFile, typeChecker: ts.TypeChecker) {
    const filePath = normalize(posix.resolve(file.fileName));
    if (this._analyzedFiles.has(filePath)) {
      return;
    }
    this._analyzedFiles.add(filePath);
    const resourceCollector = new ComponentResourceCollector(typeChecker, this.tree);
    const visitNodeAndCollectResources = (node: ts.Node) => {
      ts.forEachChild(node, visitNodeAndCollectResources);
      resourceCollector.visitNode(node);
    };
    visitNodeAndCollectResources(file);
    for (const template of resourceCollector.resolvedTemplates) {
      if (template.inline || !this._analyzedFiles.has(template.absFilePath)) {
        const content = this.replaceContent(template.content);
        if (content !== template.content) {
          const recorder = this.tree.beginUpdate(template.filePath);
          recorder.remove(template.start, template.content.length);
          recorder.insertRight(template.start, content);
          this.tree.commitUpdate(recorder);
        }
        this._analyzedFiles.add(template.absFilePath);
      }
    }
  }
}
