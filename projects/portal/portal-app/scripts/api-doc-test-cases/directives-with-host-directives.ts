import { booleanAttribute, Component, Directive, input, output } from '@angular/core';

/**
 * Visual host directive.
 *
 * @internal
 */
@Directive()
export class VisualHost {
  /**
   * Visual variant.
   * @defaultValue `primary`
   */
  readonly variant = input<'primary' | 'neutral'>('primary');

  /**
   * Transparent flag.
   * @defaultValue `false`
   */
  readonly transparent = input(false, { transform: booleanAttribute });

  /**
   * Not allow-listed, must not be folded.
   */
  readonly hidden = input<string>('');

  /**
   * Allow-listed output.
   */
  readonly variantChange = output<string>();
}

/**
 * Native host directive.
 *
 * @internal
 */
@Directive()
export class NativeHost {
  /**
   * Disabled flag.
   * @defaultValue `false`
   */
  readonly disabled = input(false, { transform: booleanAttribute });
}

/**
 * Plain host directive (no transform).
 *
 * @internal
 */
@Directive()
export class PlainHost {
  /**
   * Disabled flag without boolean transform.
   * @defaultValue `false`
   */
  readonly disabled = input(false);
}

/**
 * Host directive base with inherited API.
 *
 * @internal
 */
@Directive()
export class InheritedHostBase {
  /**
   * Inherited host input.
   */
  readonly inherited = input(false, { transform: booleanAttribute });

  /**
   * Inherited host output.
   */
  readonly inheritedChange = output<boolean>();
}

/**
 * Host directive with inherited API.
 *
 * @internal
 */
@Directive()
export class InheritedHost extends InheritedHostBase {}

/**
 * Composed button.
 */
@Component({
  selector: 'button[composed]',
  hostDirectives: [
    {
      directive: VisualHost,
      // `transparent: dfTransparent` exercises the `source: publicAlias` form;
      // output aliasing uses the same `source: publicAlias` form.
      inputs: ['variant', 'transparent: dfTransparent'],
      outputs: ['variantChange: dfVariantChange']
    },
    {
      directive: NativeHost,
      inputs: ['disabled']
    }
  ],
  template: ''
})
export class ComposedButton {}

/**
 * Disabled link directive.
 */
@Directive({
  selector: 'a[dfDisabledLink]',
  hostDirectives: [
    {
      directive: NativeHost,
      inputs: ['disabled: dfDisabledLink']
    }
  ]
})
export class DisabledLink {}

/**
 * Plain disabled link directive.
 */
@Directive({
  selector: 'a[dfPlainDisabledLink]',
  hostDirectives: [
    {
      directive: PlainHost,
      inputs: ['disabled: dfPlainDisabledLink']
    }
  ]
})
export class PlainDisabledLink {}

/**
 * Directive composed from a host directive that extends another directive.
 */
@Directive({
  selector: 'a[dfInheritedDisabledLink]',
  hostDirectives: [
    {
      directive: InheritedHost,
      inputs: ['inherited: dfInheritedDisabledLink'],
      outputs: ['inheritedChange: dfInheritedDisabledLinkChange']
    }
  ]
})
export class InheritedDisabledLink {}
