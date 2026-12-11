import * as ts from 'typescript';
import {
  ComponentNamedImport,
  editComponentScopeImports,
  findIdentifierReferencesOutsideImports,
  getComponentNamedImports
} from '../../shared/component-imports';
import { sourceFileNeedsComponentTemplate } from '../../shared/component-context';
import { addNamedImports, removeNamedImports } from '../../shared/import-edits';
import { editSourceTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';
import { ComponentMigrationSourceContext } from '../../shared/types';

const LEGACY_RATING_IMPORTS = new Set(['@ng-bootstrap/ng-bootstrap/rating', '@ng-bootstrap/ng-bootstrap']);
const NEW_RATING_IMPORT = '@design-factory/angular/rating';
const NGB_RATING = 'NgbRating';
const NGB_RATING_MODULE = 'NgbRatingModule';
const DF_RATING = 'DfRating';

function componentUsesDfRating(templates: string[]): boolean {
  return templates.some((template) => template.includes('<df-rating') || template.includes('</df-rating>'));
}

function sourceFileNeedsDfRating(context: ComponentMigrationSourceContext): boolean {
  return sourceFileNeedsComponentTemplate(context, componentUsesDfRating);
}

function getLegacyRatingImports(sourceFile: ts.SourceFile): ComponentNamedImport[] {
  return getComponentNamedImports(sourceFile, LEGACY_RATING_IMPORTS, [NGB_RATING, NGB_RATING_MODULE]);
}

function getNewImportName(legacyImport: ComponentNamedImport): string {
  return legacyImport.importedName === NGB_RATING && legacyImport.localName !== NGB_RATING
    ? `${DF_RATING} as ${legacyImport.localName}`
    : DF_RATING;
}

function getScopeName(legacyImport: ComponentNamedImport): string {
  return legacyImport.importedName === NGB_RATING && legacyImport.localName !== NGB_RATING
    ? legacyImport.localName
    : DF_RATING;
}

function editNgbRatingReferences(
  sourceFile: ts.SourceFile,
  legacyImports: ComponentNamedImport[],
  newImports: Set<string>
): { edits: TemplateEdit[]; migrated: boolean } {
  const edits: TemplateEdit[] = [];
  const ratingImports = legacyImports.filter((legacyImport) => legacyImport.importedName === NGB_RATING);
  const ratingImportsByLocalName = new Map(ratingImports.map((legacyImport) => [legacyImport.localName, legacyImport]));
  let migrated = false;

  for (const reference of findIdentifierReferencesOutsideImports(sourceFile, ratingImportsByLocalName.keys())) {
    const legacyImport = ratingImportsByLocalName.get(reference.name)!;
    const replacement = getScopeName(legacyImport);
    newImports.add(getNewImportName(legacyImport));
    migrated = true;
    if (reference.name !== replacement) {
      edits.push({ start: reference.start, end: reference.end, text: replacement });
    }
  }

  return { edits, migrated };
}

export function editRatingImports(context: ComponentMigrationSourceContext): TemplateEdit[] {
  const newImports = new Set<string>();
  const legacyImports = getLegacyRatingImports(context.sourceFile);
  const programmaticReferences = editNgbRatingReferences(context.sourceFile, legacyImports, newImports);

  if (!sourceFileNeedsDfRating(context) && !programmaticReferences.migrated) {
    return [];
  }

  const scopeEdits = editComponentScopeImports({
    context,
    newImport: { moduleName: NEW_RATING_IMPORT, symbolName: DF_RATING },
    componentNeedsNewImport: componentUsesDfRating,
    legacyImports,
    legacyScopeImportedNames: [NGB_RATING, NGB_RATING_MODULE],
    getReplacement: (legacyImport) => ({
      scopeName: getScopeName(legacyImport),
      importName: getNewImportName(legacyImport)
    }),
    indirectComponentImportsTodo: {
      code: 'rating.review',
      message: 'Component imports use an indirect value. Add DfRating after verifying the imports expression.'
    },
    addTopLevelImport: false
  });
  for (const newImport of scopeEdits.newImports) {
    newImports.add(newImport);
  }

  const programmaticTodo = programmaticReferences.migrated
    ? editSourceTodo(context.sourceFile, context.sourceFile, {
        code: 'rating.programmatic-api',
        message:
          'NgbRating TypeScript references were migrated to DfRating. Migrate direct property, method, or CVA usage using the rating guide.'
      })
    : null;
  const edits = [
    ...scopeEdits.edits,
    ...programmaticReferences.edits,
    ...(programmaticTodo ? [programmaticTodo] : []),
    ...removeNamedImports(context.sourceFile, LEGACY_RATING_IMPORTS, [NGB_RATING, NGB_RATING_MODULE])
  ];

  return [...edits, ...addNamedImports(context.sourceFile, NEW_RATING_IMPORT, [...newImports])];
}
