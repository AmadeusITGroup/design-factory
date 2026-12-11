import { TmplAstElement } from '@angular/compiler';
import { editTemplateTodos, MigrationTodo } from '../../shared/todo-comments';
import { TemplateEdit } from '../../shared/template-edits';
import { ToastActionFindings } from './action-button';
import { ToastAttributeFindings } from './attributes';
import { ToastClassFindings } from './classes';
import { ToastCloseButtonFindings } from './close-button';

export interface ToastTemplateFindings {
  classes: ToastClassFindings;
  attributes: ToastAttributeFindings;
  closeButton: ToastCloseButtonFindings;
  action: ToastActionFindings;
}

export function editToastTemplateTodos(
  element: TmplAstElement,
  findings: ToastTemplateFindings,
  edits: TemplateEdit[]
) {
  const { classes, attributes, closeButton, action } = findings;
  const todos: MigrationTodo[] = [];

  const reviewReasons: string[] = [];
  if (classes.typeAssumed) {
    reviewReasons.push('The legacy toast had no type class, so type="info" was set explicitly. Check that info fits.');
  }
  if (closeButton.handlerMoved && attributes.autoHides) {
    reviewReasons.push(
      'The removed close button click handler now runs on (closed), which also fires when the toast auto-hides.'
    );
  }
  if (action.present && attributes.autoHides) {
    reviewReasons.push(
      'The toast has an action and auto-hides, so users may lose access to the action. DF guidelines recommend keeping such a toast open and closable.'
    );
  }
  if (reviewReasons.length > 0) {
    todos.push({ code: 'toast.review', message: reviewReasons.join(' ') });
  }

  if (classes.dynamicType) {
    todos.push({
      code: 'toast.dynamic-type',
      message:
        'Legacy toast type classes became a [type] binding. Verify it only produces success, info, warning, or danger.'
    });
  }

  if (classes.unsupportedType) {
    todos.push({
      code: 'toast.unsupported-type',
      message: `Legacy toast-${classes.unsupportedType} is not a supported toast type and was replaced. Verify the chosen type.`
    });
  }

  if (classes.conflictingTypes) {
    todos.push({
      code: 'toast.dynamic-class',
      message: 'Several legacy toast type classes were found. Keep one and convert it to the type input.'
    });
  } else if (classes.dynamicClass) {
    todos.push({
      code: 'toast.dynamic-class',
      message: 'Dynamic toast classes were not migrated. Convert legacy toast-* type logic to the type input.'
    });
  }

  if (classes.hostClasses.length > 0) {
    todos.push({
      code: 'toast.host-classes',
      message: `df-toast has a display: contents host, so ${classes.hostClasses.join(', ')} no longer affect layout. Move layout classes to a wrapper or container.`
    });
  }

  if (attributes.hasNonNumericDelay) {
    todos.push({
      code: 'toast.delay',
      message: 'The static delay value is not a number. Bind a numeric [delay] in milliseconds.'
    });
  }

  if (attributes.hasUnmigratedAriaLive) {
    todos.push({
      code: 'toast.aria-live',
      message:
        'The legacy aria-live value cannot be copied as is. ariaLive accepts only polite or assertive; bind [ariaLive] with one of them or remove the attribute.'
    });
  }

  if (action.unconverted) {
    todos.push({
      code: 'toast.action',
      message:
        'A projected element uses the legacy df-toast-action class and was not converted. Use <button dfToastAction> for a text button.'
    });
  }

  if (closeButton.conflictingHandler) {
    todos.push({
      code: 'toast.close-handler',
      message: `The custom close button was replaced by closable. Its click handler "${closeButton.conflictingHandler}" differs from (closed); merge them.`
    });
  }

  if (closeButton.customClasses) {
    todos.push({
      code: 'toast.close-button-class',
      marker: 'human',
      message: `The removed close button had the class ${closeButton.customClasses.join(', ')}. Remove stylesheet rules and tests that still reference it.`
    });
  }

  if (classes.solidAppearance) {
    todos.push({
      code: 'toast.appearance',
      marker: 'human',
      message: classes.solidAppearanceExpression
        ? `The legacy toast was solid unless "${classes.solidAppearanceExpression}" was true. df-toast always uses the subtle appearance; check where that value comes from.`
        : 'The legacy solid toast appearance is not available anymore. df-toast always uses the subtle appearance.'
    });
  }

  if (attributes.hasHeader) {
    todos.push({
      code: 'toast.header',
      marker: 'human',
      message: 'df-toast has no header. Move the header content into the toast message or redesign the toast.'
    });
  }

  editTemplateTodos(element, todos, edits);
}
