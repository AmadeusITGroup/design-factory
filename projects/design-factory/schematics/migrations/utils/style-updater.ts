import { Tree } from '@angular-devkit/schematics';
import { normalize } from '@angular-devkit/core';
import { ComponentResourceCollector } from './component-resource-collector';
import * as ts from 'typescript';
import { posix } from 'path';

export class StyleUpdater {
  private _analyzedFiles: Set<string> = new Set();

  constructor(
    private tree: Tree,
    private replaceContent: (arg: string, filePath: string) => string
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
    for (const styleSheet of resourceCollector.resolvedStylesheets) {
      if (styleSheet.inline || !this._analyzedFiles.has(styleSheet.absFilePath)) {
        const content = this.replaceContent(styleSheet.content, styleSheet.filePath);
        if (content !== styleSheet.content) {
          const recorder = this.tree.beginUpdate(styleSheet.filePath);
          recorder.remove(styleSheet.start, styleSheet.content.length);
          recorder.insertRight(styleSheet.start, content);
          this.tree.commitUpdate(recorder);
        }
        this._analyzedFiles.add(styleSheet.absFilePath);
      }
    }
  }
}
