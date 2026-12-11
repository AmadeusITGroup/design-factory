import * as glob from 'glob';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parseOutApiDocs } from './api-doc';

/**
 * Extracts documentation from all ng-bootstrap sources to a single TS file
 * used by the demo application
 */

const file = join(__dirname, '../api-docs.ts');
const rootDirectory = join(__dirname, '../../../..');
process.chdir(rootDirectory);

const fileNames = glob.sync('projects/{design-factory,angular/components/src}/**/*.ts', {
  ignore: ['**/*.spec.ts', 'projects/angular/components/src/theme/**']
});

const json = JSON.stringify(parseOutApiDocs(fileNames), null, 2);

const docsType = `{
  [key: string]: {
    fileName: string;
    type: string;
    className: string;
    selector?: string;
    exportAs?: string;
    inputs?: unknown[];
    outputs?: unknown[];
    models?: unknown[];
    description: string;
    typeParameter?: string;
    methods: unknown[];
    properties: unknown[];
    since?: unknown;
    deprecated?: unknown;
  }
}`;

mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, `const API_DOCS: ${docsType} = ${json};\n\nexport default API_DOCS;\n`);
