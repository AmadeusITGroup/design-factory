import { Component, computed, input } from '@angular/core';

import apiDocs from '../../../api-docs';

import { DfdApiDocs, DfdApiDocsClass, DfdApiDocsConfig } from '../api-docs';
import { DfAlert, DfAlertTitle } from '@design-factory/angular/alert';

export function getApis(component: string, oldPackage: boolean) {
  const components: string[] = [];
  const classes: string[] = [];
  const configs: string[] = [];
  Object.values(apiDocs)
    .filter((entity) =>
      oldPackage
        ? entity.fileName.startsWith(`projects/design-factory/${component}/`) ||
          entity.fileName.startsWith(`projects\\design-factory\\src\\lib\\angular\\${component}\\`)
        : entity.fileName.startsWith(`projects/angular/components/src/${component}/`) ||
          entity.fileName.startsWith(`projects\\angular\\components\\src\\${component}\\`)
    )
    .forEach((entity) => {
      switch (entity.type) {
        case 'Directive':
        case 'Component':
          components.push(entity.className);
          break;

        case 'Configuration':
          configs.push(entity.className);
          break;

        case 'Service':
          if (entity.className.endsWith('Config')) {
            configs.push(entity.className);
          } else {
            classes.push(entity.className);
          }
          break;
        default:
          classes.push(entity.className);
          break;
      }
    });
  return { components, classes, configs };
}

@Component({
  selector: 'df-demo-api',
  template: `
    @if (oldpackage() !== 'true') {
      <df-alert class="mb-5" type="tip">
        <df-alert-title>
          Please note that all following apis can be imported from
          <code>@design-factory/angular/{{ exportPath() || component() }}</code>
        </df-alert-title>
      </df-alert>
    }
    @for (component of components(); track component; let last = $last) {
      <df-demo-api-docs [directive]="component" />
      @if (!last || classes().length > 0 || configs().length > 0) {
        <div class="mt-9"></div>
      }
    }
    @for (klass of classes(); track klass; let last = $last) {
      <df-demo-api-docs-class [type]="klass" />
      @if (!last || configs().length > 0) {
        <div class="mt-9"></div>
      }
    }
    @for (config of configs(); track config; let last = $last) {
      <df-demo-api-docs-config [type]="config" />
      @if (!last) {
        <div class="mt-9"></div>
      }
    }
  `,
  imports: [DfdApiDocs, DfdApiDocsClass, DfdApiDocsConfig, DfAlert, DfAlertTitle]
})
export class DfdApiPage {
  readonly component = input.required<string>();
  readonly oldpackage = input<'false' | 'true'>();
  readonly apis = computed(() => getApis(this.component(), this.oldpackage() === 'true'));
  readonly classes = computed(() => this.apis().classes.sort());
  readonly components = computed(() => this.apis().components.sort());
  readonly configs = computed(() => this.apis().configs.sort());
  readonly exportPath = input<string>();
}
