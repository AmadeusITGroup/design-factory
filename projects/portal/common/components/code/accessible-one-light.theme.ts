import type { ThemeRegistration } from 'shiki/core';

const colorReplacements = {
  // Contrast ratios are measured against One Light's #FAFAFA background.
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
