import { TmplAstElement } from '@angular/compiler';
import { getDescendantElements, getStaticClassTokens } from '../../shared/template-edits';
import { MigrationTodo } from '../../shared/todo-comments';

export const SKIP_LINKS_TODO: MigrationTodo = {
  code: 'list-group.skip-links',
  marker: 'human',
  message:
    'This list group is part of the skip links feature. It was migrated like any other group, but the legacy skip links focus/visibility styling no longer applies. Verify that the links are hidden until focused and remain keyboard accessible.'
};

function isSkipLinksElement(element: TmplAstElement): boolean {
  return (
    element.name === 'df-skip-links-container' ||
    getStaticClassTokens(element).some((token) => token.startsWith('df-skip-links'))
  );
}

function hasSkipLinkDirective(element: TmplAstElement): boolean {
  return [...element.attributes, ...element.inputs].some((attribute) => attribute.name === 'dfSkipLink');
}

export function isSkipLinksGroup(group: TmplAstElement, ancestors: TmplAstElement[]): boolean {
  return (
    isSkipLinksElement(group) ||
    ancestors.some(isSkipLinksElement) ||
    getDescendantElements(group).some(hasSkipLinkDirective)
  );
}
