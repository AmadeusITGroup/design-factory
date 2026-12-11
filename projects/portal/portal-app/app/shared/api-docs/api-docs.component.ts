import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfIconButton } from '@design-factory/angular/button';
import { DfScrollSpyFragment } from '@design-factory/angular/scrollspy';
import docs from '../../../api-docs';
import { DfdApiDocsBadge } from './api-docs-badge.component';
import { ApiMemberBadges } from './api-docs-member-badges.component';
import { ApiMethods } from './api-docs-methods.component';
import { ApiProperties } from './api-docs-properties.component';
import { ClassDesc, DirectiveDesc, PropertyDesc } from './api-docs.model';

/**
 * Displays the API docs of a directive.
 *
 * The default values of its inputs are looked for in the directive api doc itself, or in the matching property
 * of associated Config service, if any.
 *
 * The config entry of a directive DfFoo is, by convention, named DfFooConfig.
 */
@Component({
  selector: 'df-demo-api-docs',
  templateUrl: './api-docs.component.html',
  styles: [
    `
      .label-cell {
        width: 25%;
      }

      .content-cell {
        width: 75%;
      }
    `
  ],
  imports: [RouterLink, DfdApiDocsBadge, DfScrollSpyFragment, ApiProperties, ApiMethods, ApiMemberBadges, DfIconButton]
})
export class DfdApiDocs {
  readonly directive = input.required<string>();
  readonly configServiceName = computed(() => `${this.directive()}Config`);
  readonly apiDocs = computed(() => docs[this.directive()] as DirectiveDesc);

  /** Map each directive input to the matching config property, when such a config entry exists. */
  private readonly configProperties = computed<Record<string, PropertyDesc>>(() => {
    const configApiDocs = docs[this.configServiceName()] as ClassDesc | undefined;
    const configProperties: Record<string, PropertyDesc> = {};

    if (configApiDocs) {
      for (const input of this.apiDocs().inputs) {
        const configProperty = configApiDocs.properties.find((prop) => prop.name === input.name);
        if (configProperty) {
          configProperties[input.name] = configProperty;
        }
      }
    }

    return configProperties;
  });

  /**
   * Returns the default value of the given directive input by first looking for it in the matching config service
   * property. If there is no matching config property, it reads it from the input.
   */
  defaultInputValue(input: PropertyDesc): string | undefined {
    const configProperty = this.configProperties()[input.name];
    return configProperty ? configProperty.defaultValue : input.defaultValue;
  }

  /**
   * Returns true if there is a config service property matching with the given directive input
   */
  hasConfigProperty(input: PropertyDesc): boolean {
    return !!this.configProperties()[input.name];
  }
}
