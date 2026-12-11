import { TmplAstElement } from '@angular/compiler';
import { TemplateEdit } from '../../shared/template-edits';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import { BadgeTodoCode } from '../constants';

type BadgeTodo = Omit<MigrationTodo, 'code'>;

// Codes emitted by the template pass; `badge.style` comes from the style pass and imports from the source pass.
type BadgeTemplateTodoCode = Exclude<BadgeTodoCode, 'badge.style' | 'badge.indirect-component-imports'>;

/** Target of the migrated element; some messages differ between badges, closable tags and tag buttons. */
export type BadgeTodoTarget = 'badge' | 'tag' | 'tag-button';

/** A TODO code with an optional detail prepended to its message. */
export interface BadgeTodoRequest {
  code: BadgeTemplateTodoCode;
  detail?: string;
}

const BADGE_TODOS: Record<BadgeTemplateTodoCode, BadgeTodo> = {
  'badge.review': {
    message: 'This badge was migrated automatically. Verify its type, size, appearance and content.'
  },
  'badge.tag-review': {
    message:
      'This badge was migrated automatically to a tag. Verify its type, size, appearance, disabled state, aria-label and handlers.'
  },
  'badge.custom-styles': {
    marker: 'human',
    message: 'Custom classes were kept on the tag host. Check that they still apply to the new component.'
  },
  'badge.key-handler': {
    message:
      'df-tag-button handles Enter and Space and emits (click). Move any other key logic to (click) or remove it.'
  },
  'badge.missing-aria-label': {
    message:
      'aria-label is required. Add a localized label that names the value and describes the action, for example "Filter. Press Enter to select".'
  },
  'badge.aria-label-review': {
    message:
      'aria-label was generated from the badge text. Localize it and describe the action, for example "Filter. Press Enter to select".'
  },
  'badge.appearance-changed': {
    marker: 'human',
    message:
      'df-badge has no soft or outline appearance, so this badge is now solid. Review the visual change, or use df-tag for a soft or outline label.'
  },
  'badge.size-changed': {
    marker: 'human',
    message: 'The legacy badge size is not supported and was mapped to the closest size. Review the visual change.'
  },
  'badge.light-color': {
    marker: 'human',
    message:
      'The legacy light color is not supported and was mapped to type="neutral". Use type="white" on dark surfaces.'
  },
  'badge.rounded-pill': {
    marker: 'human',
    message: 'The rounded-pill shape is not supported and the class was removed. Review the visual change.'
  },
  'badge.icon-color': {
    marker: 'human',
    message: 'Color-mix icon colors are not supported. Review the text-* class kept on the icon.'
  },
  'badge.dynamic-classes': {
    message:
      'Legacy badge classes are set dynamically. Migrate to df-badge, df-tag or df-tag-button and bind the type, size and appearance inputs.'
  },
  'badge.unsupported-color': {
    message:
      'This badge color is not supported by df-badge, df-tag or df-tag-button. Choose a supported type and migrate manually.'
  },
  'badge.native-interactive-host': {
    message:
      'df-tag-button has no link, form or button variant semantics: keep the host without badge classes (with a df-badge inside if needed), or move the action to a df-tag-button (click) handler.'
  },
  'badge.interactive-closable': {
    message:
      'The badge has a primary action and a separate close action, which no new component supports. Choose df-tag (closable label) or df-tag-button (primary action) and move the other action elsewhere.'
  },
  'badge.interactive-review': {
    message:
      'role="group" or span[role="button"] does not prove that the badge has a primary action. Check its behavior, including external listeners and directives, then migrate to df-tag, df-tag-button or df-badge.'
  },
  'badge.unsupported-close': {
    message:
      'df-tag only supports a label with a direct child close button with a single (click) handler, and df-tag-button cannot be closable. The badge was left unchanged: migrate it manually to df-tag or df-tag-button.'
  },
  'badge.interactive-without-role': {
    message:
      'This badge handles clicks or keys without role="button". Migrate it to df-tag-button if it triggers an action, otherwise to df-badge without handlers.'
  },
  'badge.dot-tag': {
    message:
      'Dot badges cannot be interactive or closable. Choose between df-badge with appearance="dot" and df-tag or df-tag-button.'
  },
  'badge.close-handler': {
    message:
      'df-tag emits (closeRequested) without an event and does not bubble the close click. Update the handler or remove it.'
  }
};

/** Messages shared by `df-tag` and `df-tag-button`. */
const TAG_TODOS: Partial<Record<BadgeTemplateTodoCode, BadgeTodo>> = {
  'badge.appearance-changed': {
    marker: 'human',
    message:
      'Tags have no solid appearance, so this solid badge is now soft. Review the visual change, or use df-badge for a read-only solid label.'
  },
  'badge.size-changed': {
    marker: 'human',
    message:
      'Tags only support the md and lg sizes, so the legacy size was mapped to the closest one. Review the visual change.'
  }
};

/** Messages specific to closable `df-tag`. */
const CLOSABLE_TAG_TODOS: Partial<Record<BadgeTemplateTodoCode, BadgeTodo>> = {
  'badge.key-handler': {
    message: 'df-tag handles Delete and Backspace and emits (closeRequested). Move any other key logic or remove it.'
  },
  'badge.missing-aria-label': {
    message:
      'aria-label is required. Add a localized label that names the value and describes the action, for example "Paris. Press Delete to remove".'
  },
  'badge.aria-label-review': {
    message: 'Localize it and describe the action, for example "Paris. Press Delete to remove".'
  }
};

function getTodoDefinition(code: BadgeTemplateTodoCode, target: BadgeTodoTarget): BadgeTodo {
  return (target === 'tag' && CLOSABLE_TAG_TODOS[code]) || (target !== 'badge' && TAG_TODOS[code]) || BADGE_TODOS[code];
}

export const BADGE_INDIRECT_IMPORTS_TODO: MigrationTodo = {
  code: 'badge.indirect-component-imports',
  message:
    'Component imports use an indirect value. Add DfBadge, DfTag or DfTagButton as needed after verifying that imports value.'
};

export function editBadgeTodos(
  element: TmplAstElement,
  todos: Array<BadgeTemplateTodoCode | BadgeTodoRequest>,
  edits: TemplateEdit[],
  target: BadgeTodoTarget = 'badge'
) {
  editTemplateTodos(
    element,
    todos.map((todo) => {
      const { code, detail } = typeof todo === 'string' ? { code: todo, detail: undefined } : todo;
      const definition = getTodoDefinition(code, target);
      return { code, ...definition, message: detail ? `${detail} ${definition.message}` : definition.message };
    }),
    edits
  );
}
