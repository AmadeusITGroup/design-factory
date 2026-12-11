import { TmplAstBoundAttribute, TmplAstElement, TmplAstReference, TmplAstTextAttribute } from '@angular/compiler';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import { findBoundAttribute, findTextAttribute, TemplateEdit } from '../../shared/template-edits';

export interface TooltipTemplateTodoContext {
  migrated?: boolean;
  overflow?: boolean;
  overflowContentReused?: boolean;
  dynamicContent?: boolean;
  templateContent?: boolean;
  customClass?: boolean;
  customTriggers?: boolean;
  manualTrigger?: boolean;
  autoClose?: boolean;
  openCloseDelay?: boolean;
  truncate?: boolean;
  overflowDisabled?: boolean;
  templateReference?: boolean;
  dynamicPlacement?: boolean;
  orphanI18n?: boolean;
}

export type TooltipAttribute = TmplAstTextAttribute | TmplAstBoundAttribute;

export const TOOLTIP_REVIEW_TODO: MigrationTodo = {
  code: 'tooltip.review',
  message: 'This tooltip was migrated automatically. Verify behavior and visual appearance.'
};

const TOOLTIP_OVERFLOW_TODO: MigrationTodo = {
  code: 'tooltip.overflow',
  message:
    'dfTooltipTruncate was migrated to the dfOverflowTooltip directive. Verify overflow detection and rendered content.'
};

const TOOLTIP_OVERFLOW_CONTENT_REUSED_TODO: MigrationTodo = {
  code: 'tooltip.overflow-content-reused',
  message:
    'The duplicated dfOverflowTooltip value was removed because it matched the element content, which dfOverflowTooltip reuses automatically. Verify the tooltip still shows the intended text.'
};

const TOOLTIP_OVERFLOW_DISABLED_TODO: MigrationTodo = {
  code: 'tooltip.overflow-disabled',
  marker: 'human',
  message:
    'Legacy disableTooltip is not supported by dfOverflowTooltip and was removed. It was likely already a no-op with dfTooltipTruncate, so removal should be safe; verify only if it was intended to control more than overflow-only visibility.'
};

const TOOLTIP_DYNAMIC_CONTENT_TODO: MigrationTodo = {
  code: 'tooltip.dynamic-content',
  message: 'Dynamic tooltip content was migrated without rewriting the expression. Verify it returns plain text.'
};

const TOOLTIP_TEMPLATE_CONTENT_TODO: MigrationTodo = {
  code: 'tooltip.template-content',
  marker: 'human',
  message: 'Template-based tooltip content was not migrated. Convert it to plain tooltip text or a popover manually.'
};

const TOOLTIP_CUSTOM_CLASS_TODO: MigrationTodo = {
  code: 'tooltip.custom-class',
  marker: 'human',
  message:
    'The legacy tooltipClass attribute is not supported by the new tooltip API. Verify the visual intent manually.'
};

const TOOLTIP_CUSTOM_TRIGGERS_TODO: MigrationTodo = {
  code: 'tooltip.custom-triggers',
  marker: 'human',
  message: 'Custom tooltip triggers are not supported by the new tooltip API. Verify the interaction manually.'
};

const TOOLTIP_MANUAL_TRIGGER_TODO: MigrationTodo = {
  code: 'tooltip.manual-trigger',
  marker: 'human',
  message: 'Manual tooltip trigger control was not migrated. Replace the interaction manually if still needed.'
};

const TOOLTIP_AUTO_CLOSE_TODO: MigrationTodo = {
  code: 'tooltip.auto-close',
  marker: 'human',
  message: 'Tooltip autoClose behavior was not migrated. Verify the old click behavior manually.'
};

const TOOLTIP_OPEN_CLOSE_DELAY_TODO: MigrationTodo = {
  code: 'tooltip.open-close-delay',
  marker: 'human',
  message: 'openDelay / closeDelay are not supported by the new tooltip API. Verify the delay behavior manually.'
};

const TOOLTIP_TRUNCATE_TODO: MigrationTodo = {
  code: 'tooltip.truncate',
  marker: 'human',
  message: 'dfTooltipTruncate depends on the legacy tooltip and was not migrated automatically.'
};

const TOOLTIP_TEMPLATE_REFERENCE_TODO: MigrationTodo = {
  code: 'tooltip.template-reference',
  marker: 'human',
  message: 'Template references to ngbTooltip were not migrated because the new tooltip has no equivalent export.'
};

const TOOLTIP_DYNAMIC_PLACEMENT_TODO: MigrationTodo = {
  code: 'tooltip.dynamic-placement',
  message: 'Dynamic tooltip placement was migrated. Verify it only returns supported dfTooltipPlacement values.'
};

const TOOLTIP_ORPHAN_I18N_TODO: MigrationTodo = {
  code: 'tooltip.orphan-i18n',
  marker: 'human',
  message: 'Legacy tooltip i18n marker had no tooltip binding on this element. Verify whether a tooltip was intended.'
};

export function getTooltipReference(element: TmplAstElement): TmplAstReference | undefined {
  return element.references.find((reference) => reference.value === 'ngbTooltip');
}

export function getTooltipTruncateAttribute(element: TmplAstElement): TooltipAttribute | undefined {
  return findTextAttribute(element, 'dfTooltipTruncate') ?? findBoundAttribute(element, 'dfTooltipTruncate');
}

export function getTooltipClassAttribute(element: TmplAstElement): TooltipAttribute | undefined {
  return findTextAttribute(element, 'tooltipClass') ?? findBoundAttribute(element, 'tooltipClass');
}

export function getTriggersAttribute(element: TmplAstElement): TooltipAttribute | undefined {
  return findTextAttribute(element, 'triggers') ?? findBoundAttribute(element, 'triggers');
}

export function getAutoCloseAttribute(element: TmplAstElement): TooltipAttribute | undefined {
  return findTextAttribute(element, 'autoClose') ?? findBoundAttribute(element, 'autoClose');
}

export function getOpenDelayAttribute(element: TmplAstElement): TooltipAttribute | undefined {
  return findTextAttribute(element, 'openDelay') ?? findBoundAttribute(element, 'openDelay');
}

export function getCloseDelayAttribute(element: TmplAstElement): TooltipAttribute | undefined {
  return findTextAttribute(element, 'closeDelay') ?? findBoundAttribute(element, 'closeDelay');
}

export function getContainerAttribute(element: TmplAstElement): TooltipAttribute | undefined {
  return findTextAttribute(element, 'container') ?? findBoundAttribute(element, 'container');
}

export function editTooltipTemplateTodos(
  element: TmplAstElement,
  edits: TemplateEdit[],
  context: TooltipTemplateTodoContext
) {
  const todos: MigrationTodo[] = [];

  if (context.migrated && !context.dynamicContent && !context.overflow) {
    todos.push(TOOLTIP_REVIEW_TODO);
  }
  if (context.overflow) {
    todos.push(TOOLTIP_OVERFLOW_TODO);
  }
  if (context.overflowContentReused) {
    todos.push(TOOLTIP_OVERFLOW_CONTENT_REUSED_TODO);
  }
  if (context.dynamicContent) {
    todos.push(TOOLTIP_DYNAMIC_CONTENT_TODO);
  }
  if (context.templateContent) {
    todos.push(TOOLTIP_TEMPLATE_CONTENT_TODO);
  }
  if (context.customClass) {
    todos.push(TOOLTIP_CUSTOM_CLASS_TODO);
  }
  if (context.customTriggers) {
    todos.push(TOOLTIP_CUSTOM_TRIGGERS_TODO);
  }
  if (context.manualTrigger) {
    todos.push(TOOLTIP_MANUAL_TRIGGER_TODO);
  }
  if (context.autoClose) {
    todos.push(TOOLTIP_AUTO_CLOSE_TODO);
  }
  if (context.openCloseDelay) {
    todos.push(TOOLTIP_OPEN_CLOSE_DELAY_TODO);
  }
  if (context.truncate) {
    todos.push(TOOLTIP_TRUNCATE_TODO);
  }
  if (context.overflowDisabled) {
    todos.push(TOOLTIP_OVERFLOW_DISABLED_TODO);
  }
  if (context.templateReference) {
    todos.push(TOOLTIP_TEMPLATE_REFERENCE_TODO);
  }
  if (context.dynamicPlacement) {
    todos.push(TOOLTIP_DYNAMIC_PLACEMENT_TODO);
  }
  if (context.orphanI18n) {
    todos.push(TOOLTIP_ORPHAN_I18N_TODO);
  }

  editTemplateTodos(element, todos, edits);
}
