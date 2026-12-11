/**
 * Non-null, non-undefined option values accepted by standard selects.
 * Single select uses null for no selection; multiple select uses an empty array.
 *
 * @since 23.0
 */
export type DfSelectValue = NonNullable<unknown>;

type Primitive = string | number | boolean | bigint | symbol;

/**
 * A choice with a plain label for identification and type-to-select.
 *
 * @since 23.0
 */
export interface DfSelectOption<TValue extends DfSelectValue = string> {
  /** Application value, unique among the control's options under `compareWith`. */
  readonly value: TValue;
  /** Plain label used for the default display, accessible name and type-to-select matching. */
  readonly label: string;
  /** Prevents user interaction with this option without discarding an externally supplied selection. */
  readonly disabled?: boolean;
}

/**
 * One level of grouped choices.
 * The heading is non-selectable unless multiple select enables `selectableGroups`.
 *
 * @since 23.0
 */
export interface DfSelectOptionGroup<TValue extends DfSelectValue = string> {
  /** Plain group heading. */
  readonly label: string;
  /** Choices belonging to this group; primitives use their string representation as the label. Nested groups are not supported. */
  readonly options: readonly (DfSelectOption<TValue> | (TValue & Primitive))[];
  /** Prevents user interaction with every option in the group. */
  readonly disabled?: boolean;
}

/**
 * An options-array entry: a primitive, an option descriptor or a single-level group.
 * Primitives retain their original value and use `String(value)` as the label.
 * Object values must be wrapped in an option descriptor.
 *
 * @since 23.0
 */
export type DfSelectEntry<TValue extends DfSelectValue = string> =
  (TValue & Primitive) | DfSelectOption<TValue> | DfSelectOptionGroup<TValue>;

/**
 * Context shared by the option and selected-value display templates.
 *
 * @since 23.0
 */
export interface DfSelectTemplateContext<TValue extends DfSelectValue> {
  /** Normalized option exposed by the template's default `let` binding. */
  readonly $implicit: DfSelectOption<TValue>;
  /** Whether the option is selected; always true in a selected-value template. */
  readonly selected: boolean;
  /** Whether the option is the current popup navigation candidate; false in a selected-value template. */
  readonly active: boolean;
  /** Whether the option or owning control prevents user interaction, including readonly controls. */
  readonly disabled: boolean;
}
