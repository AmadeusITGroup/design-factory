import { computed } from '@amadeus-it-group/tansu';
import { createEscapeStackDirective } from '../../services/escapeStack';
import { createPositioning } from '../../services/positioning';
import type { Directive, PropsConfig, Widget, WidgetFactory } from '../../types';
import { browserDirective, mergeDirectives } from '../../utils/directive';
import { noop } from '../../utils/func';
import { addEvent } from '../../utils/internal/dom';
import { bindableProp, stateStores, writablesForProps } from '../../utils/stores';
import { createWidgetFactory } from '../../utils/widget';
import { typeBoolean, typeFunction, typeString } from '../../utils/writables';

/** Internal overlay state shared by standard select implementations. */
export interface SelectProps {
  opened: boolean;
  disabled: boolean;
  readonly: boolean;
  ariaClearButtonLabel: string;
  /** Collapse label; applies only to multiple select. */
  seeLessLabel: string;
  /** Accessible overflow label from the hidden selection count; applies only to multiple select. */
  overflowLabel: (count: number) => string;
  /** Accessible selection description; applies only to multiple select. */
  selectionLabel: (options: readonly { readonly label: string }[]) => string;
  /** Accessible label of a removable selected tag; applies only to multiple select. */
  tagLabel: (label: string) => string;
  onOpenedChange: (opened: boolean) => void;
}

export interface SelectState {
  opened: boolean;
  /** Whether the mounted popup has completed its initial positioning and sizing. */
  positioned: boolean;
  ariaClearButtonLabel: string;
  seeLessLabel: string;
  overflowLabel: (count: number) => string;
  selectionLabel: SelectProps['selectionLabel'];
  tagLabel: SelectProps['tagLabel'];
}

export interface SelectApi {
  open(): void;
  close(): void;
}

export interface SelectDirectives {
  anchorDirective: Directive;
  popupDirective: Directive;
}

export type SelectWidget = Widget<SelectProps, SelectState, SelectApi, SelectDirectives>;

/** A small overlay widget; option identity, selection and rendering belong to the framework control. */
export const createSelect: WidgetFactory<SelectWidget> = createWidgetFactory(
  'select',
  (config?: PropsConfig<SelectProps>) => {
    const [
      {
        opened$: rawOpened$,
        disabled$,
        readonly$,
        ariaClearButtonLabel$,
        seeLessLabel$,
        overflowLabel$,
        selectionLabel$,
        tagLabel$,
        onOpenedChange$
      },
      patch
    ] = writablesForProps(
      {
        opened: false,
        disabled: false,
        readonly: false,
        ariaClearButtonLabel: 'Clear selection',
        seeLessLabel: 'See less',
        overflowLabel: (count: number) => `+${count}. Show all selected values`,
        selectionLabel: (options: readonly { readonly label: string }[]) =>
          options.map((option) => option.label).join(', '),
        tagLabel: (label: string) => `${label}. Press Delete to remove`,
        onOpenedChange: noop
      },
      config,
      {
        opened: typeBoolean,
        disabled: typeBoolean,
        readonly: typeBoolean,
        ariaClearButtonLabel: typeString,
        seeLessLabel: typeString,
        overflowLabel: typeFunction,
        selectionLabel: typeFunction,
        tagLabel: typeFunction,
        onOpenedChange: typeFunction
      }
    );
    const requestedOpened$ = bindableProp(rawOpened$, onOpenedChange$);
    const opened$ = computed(() => requestedOpened$() && !disabled$() && !readonly$());
    const close = () => requestedOpened$.set(false);
    const positioning = createPositioning({
      props: {
        placement: ['bottom-start', 'top-start'],
        strategy: 'absolute',
        size: {
          padding: 8,
          apply({ rects, availableWidth, availableHeight, elements }) {
            elements.floating.style.width = `${Math.max(0, Math.min(rects.reference.width, availableWidth))}px`;
            elements.floating.style.maxHeight = `${Math.max(0, Math.min(275, availableHeight))}px`;
          }
        }
      }
    });
    const positioned$ = computed(() => positioning.stores.placement$() !== undefined);
    let anchor: HTMLElement | undefined;
    const escapeDirective = createEscapeStackDirective(opened$, () => {
      close();
      anchor?.focus();
    });

    return {
      ...stateStores({
        opened$,
        positioned$,
        ariaClearButtonLabel$,
        seeLessLabel$,
        overflowLabel$,
        selectionLabel$,
        tagLabel$
      }),
      patch,
      api: {
        open: () => {
          if (!disabled$() && !readonly$()) {
            requestedOpened$.set(true);
          }
        },
        close
      },
      directives: {
        anchorDirective: mergeDirectives(
          positioning.directives.referenceDirective,
          escapeDirective,
          browserDirective((element) => {
            anchor = element;
            return { destroy: () => (anchor = undefined) };
          })
        ),
        popupDirective: mergeDirectives(
          positioning.directives.floatingDirective,
          escapeDirective,
          browserDirective((popup) => {
            const document = popup.ownerDocument;
            if (anchor) {
              popup.dir = document.defaultView!.getComputedStyle(anchor).direction;
            }
            const removePointer = addEvent(
              document,
              'pointerdown',
              (event) => {
                const path = event.composedPath();
                if (!path.includes(popup) && (!anchor || !path.includes(anchor.parentElement!))) {
                  close();
                }
              },
              true
            );
            return {
              destroy() {
                removePointer();
              }
            };
          })
        )
      }
    };
  }
);
