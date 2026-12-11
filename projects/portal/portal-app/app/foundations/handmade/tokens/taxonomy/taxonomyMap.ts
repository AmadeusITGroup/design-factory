export type ClassToken = {
  description: string;
  tokensValue: string[];
};

export const TAXONOMY_MAP: { [key: string]: ClassToken } = {
  System: {
    description: 'A system is the base of your taxonomy, it represents the name of your used design system:',
    tokensValue: ['df']
  },
  Mode: { description: 'To indicate if this is light mode or dark mode:', tokensValue: ['light', 'dark'] },
  Component: {
    description: 'It refers to the component associated:',
    tokensValue: ['button', 'link', 'badge', 'rating', 'topnav', 'footer']
  },
  Variant: {
    description: 'It refers to the variant of the component associated:',
    tokensValue: ['solid', 'outline', 'text', 'soft']
  },
  Style: {
    description: 'It refers to the style of the component associated:',
    tokensValue: ['basic', 'mirror', 'interactive', 'dot', 'mix']
  },
  Category: {
    description:
      'A category groups tokens with a common purpose or function. These categories make it easier to manage and apply tokens consistently across different design systems:',
    tokensValue: ['color', 'borderRadius', 'spacing', 'shadow']
  },
  Concept: {
    description:
      'To indicate if the element is made to be “interactive” or, the opposite “inert”. As they are mainly “interactive”, we decided to only indicate when it’s “inert” to gain some place in the taxonomy:',
    tokensValue: ['inert']
  },
  Status: {
    description:
      'A status indicates the various conditions a UI component can experience. For instance, an information status is used to show supplementary, non-urgent details. Neutral status is typically applied to non-interactive elements like text. These statuses guide how a component should appear and function in different situations, ensuring a consistent design system:',
    tokensValue: [
      'primary',
      'danger',
      'success',
      'warning',
      'informative',
      'tip',
      'neutral',
      'chromatic1',
      'chromatic2'
    ]
  },
  Element: {
    description:
      'An element refers to a specific part of a UI component that can be styled or customised using tokens:',
    tokensValue: ['backdrop', 'logo', 'separator', 'icon', 'subtext', 'focus', 'input', 'toggle', 'addon']
  },
  Modifier: {
    description:
      'To provide additional details about the intensity of a token or the position of a border radius for a focus (external to the component or internal to it):',
    tokensValue: ['main', 'alt', 'soft', 'subtle', 'intense', 'internal', 'external']
  },
  State: {
    description: "The state helps communicate the component's status and guides user interaction effectively.",
    tokensValue: [
      'default',
      'hovered',
      'pressed',
      'active',
      'activeHover',
      'activePressed',
      'selected',
      'disabled',
      'readonly'
    ]
  },
  Scale: {
    description: 'It refers to different measures for a spacing, a border radius, etc.:',
    tokensValue: ['small', 'default', 'large', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11']
  },
  Property: {
    description: 'A property is here to indicate at which layer it is applied:',
    tokensValue: ['background', 'foreground', 'border']
  }
};
