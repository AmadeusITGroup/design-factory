export type ButtonVisualVariant = 'primary' | 'neutral' | 'danger';
export type ButtonVisualAppearance = 'solid' | 'outline' | 'text';
export type ButtonVisualSize = 'sm' | 'lg';
export type ButtonVisualDirective = 'dfButton' | 'dfIconButton';

export interface StaticButtonVisual {
  variant: ButtonVisualVariant;
  appearance: ButtonVisualAppearance;
  size: ButtonVisualSize | null;
  mirror: boolean;
  transparent: boolean;
  iconOnly: boolean;
  matchedClass: string;
}

export interface ButtonVisualAttributesOptions {
  directive?: ButtonVisualDirective;
  includeIconOnly?: boolean;
}

export const BUTTON_VISUAL_DIRECTIVE_IMPORTS: Record<ButtonVisualDirective, string> = {
  dfButton: 'DfButton',
  dfIconButton: 'DfIconButton'
};

const BUTTON_VARIANTS: ButtonVisualVariant[] = ['primary', 'neutral', 'danger'];

export const BUTTON_DYNAMIC_VISUAL_CLASSES = new Set([
  'btn-primary',
  'btn-outline-primary',
  'btn-neutral',
  'btn-outline-neutral',
  'btn-danger',
  'btn-outline-danger',
  'btn-sm',
  'btn-lg',
  'df-btn-tertiary',
  'df-btn-transparent',
  'df-btn-icononly',
  'df-btn-primary-mirror',
  'df-btn-outline-primary-mirror',
  'df-btn-neutral-mirror',
  'df-btn-outline-neutral-mirror',
  'df-btn-danger-mirror',
  'df-btn-outline-danger-mirror'
]);

export function hasIconOnlyButtonClasses(classes: string[]): boolean {
  return classes.includes('df-btn-icononly') || classes.includes('df-link-icononly');
}

export function getStaticButtonVisual(classes: string[]): StaticButtonVisual | null {
  for (const variant of BUTTON_VARIANTS) {
    const solidClass = `btn-${variant}`;
    if (classes.includes(solidClass)) {
      return getStaticButtonVisualFromClass(classes, variant, 'solid', false, solidClass);
    }

    const outlineClass = `btn-outline-${variant}`;
    if (classes.includes(outlineClass)) {
      return getStaticButtonVisualFromClass(classes, variant, 'outline', false, outlineClass);
    }

    const mirrorSolidClass = `df-btn-${variant}-mirror`;
    if (classes.includes(mirrorSolidClass)) {
      return getStaticButtonVisualFromClass(classes, variant, 'solid', true, mirrorSolidClass);
    }

    const mirrorOutlineClass = `df-btn-outline-${variant}-mirror`;
    if (classes.includes(mirrorOutlineClass)) {
      return getStaticButtonVisualFromClass(classes, variant, 'outline', true, mirrorOutlineClass);
    }
  }

  if (classes.includes('df-link-icononly')) {
    return {
      variant: 'neutral',
      appearance: 'text',
      size: getLinkVisualSize(classes),
      mirror: false,
      transparent: false,
      iconOnly: true,
      matchedClass: 'df-link-icononly'
    };
  }

  return null;
}

function getStaticButtonVisualFromClass(
  classes: string[],
  variant: ButtonVisualVariant,
  appearance: ButtonVisualAppearance,
  mirror: boolean,
  matchedClass: string
): StaticButtonVisual {
  return {
    variant,
    appearance: classes.includes('df-btn-tertiary') ? 'text' : appearance,
    size: getButtonVisualSize(classes),
    mirror,
    transparent: classes.includes('df-btn-transparent'),
    iconOnly: hasIconOnlyButtonClasses(classes),
    matchedClass
  };
}

export function getButtonVisualSize(classes: string[]): ButtonVisualSize | null {
  if (classes.includes('btn-sm') === classes.includes('btn-lg')) {
    return null;
  }

  return classes.includes('btn-sm') ? 'sm' : 'lg';
}

function getLinkVisualSize(classes: string[]): ButtonVisualSize | null {
  if (classes.includes('df-link-sm') === classes.includes('df-link-lg')) {
    return null;
  }

  return classes.includes('df-link-sm') ? 'sm' : 'lg';
}

export function getButtonVisualAttributes(
  visual: StaticButtonVisual,
  options: ButtonVisualAttributesOptions = {}
): string[] {
  const attributes: string[] = [];

  if (options.directive) {
    attributes.push(options.directive);
  }
  if (visual.variant !== 'primary') {
    attributes.push(`variant="${visual.variant}"`);
  }
  if (visual.appearance !== 'solid') {
    attributes.push(`appearance="${visual.appearance}"`);
  }
  if (visual.size) {
    attributes.push(`size="${visual.size}"`);
  }
  if (visual.mirror) {
    attributes.push('mirror');
  }
  if (visual.transparent) {
    attributes.push('transparent');
  }
  if (options.includeIconOnly && visual.iconOnly) {
    attributes.push('iconOnly');
  }

  return attributes;
}

export function getRemovableButtonVisualClasses(visual: StaticButtonVisual): Set<string> {
  const removableClasses = new Set([
    'btn',
    visual.matchedClass,
    'df-btn-tertiary',
    'df-btn-transparent',
    'df-btn-icononly',
    'df-link-sm',
    'df-link-lg'
  ]);

  if (visual.size) {
    removableClasses.add(`btn-${visual.size}`);
  }

  return removableClasses;
}
