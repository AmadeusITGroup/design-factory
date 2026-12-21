import type { ThemeRegistration } from 'shiki/core';

const colorReplacements = {
  // Contrast ratios are measured against One Light's #FAFAFA background.
  '#a0a1a7': '#72737A', // 4.52:1
  '#4078f2': '#366BD9', // 4.72:1
  '#c18401': '#966600', // 4.79:1
  '#0184bc': '#0076A8', // 4.84:1
  '#e45649': '#C54A3F', // 4.55:1
  '#50a14f': '#408140' // 4.54:1
};

export function createAccessibleOneLightTheme(theme: ThemeRegistration): ThemeRegistration {
  return {
    ...theme,
    colorReplacements: {
      ...theme.colorReplacements,
      ...colorReplacements
    }
  };
}
