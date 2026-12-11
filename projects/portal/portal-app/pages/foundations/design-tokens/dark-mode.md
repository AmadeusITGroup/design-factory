---
order: -3
---

# The Inner Workings of Dark Mode

Design Factory provides a color architecture that makes it easy to build consistent experiences across Light Mode and Dark Mode. When using our design tokens, most of the color conversion logic happens automatically, no manual remapping needed in most cases.

## The mapping

We used the same color palette as light mode to remain Brand compliant and worked on it to ensure the right contrast between the elements.

Our extended color palette was intentionally made **symmetric**, meaning each color can be **“mirrored”** for Dark Mode.

When using for example **df/color/primary/main/default/background** in light mode, the color was set as **primary-60** (`#0C66E1`). But for the Dark Mode we need to use a lighter primary, so using the mirror method we need to use **primary-50** (`#3A8BFF`) for the variable **df/color/primary/main/default/background** (see red line in the following image).

![Dark mode mirror](/assets/img/foundation/design-tokens/dark-mode-mirror.webp)
<df-md-caption>Here we can see the colors switch</df-md-caption>

## How to use it in Figma

### For a component

Click the DF component instance you want to inspect (example: Button, Alert, SideNav, etc.).  
Components built for v21 include a **“Mode”** property in the right sidebar.

<img src="assets/img/foundation/design-tokens/dark-mode-component-appearance.webp" alt="Figma component appearance" class="mb-5" style="width: 100%; max-width: 700px; aspect-ratio: 892/198"/>

Simply set: Mode → Dark  
The component updates automatically using DF v21 alias tokens, not hardcoded values. This ensures:

- correct background contrasts
- proper text inversion
- consistent borders and elevation
- accurate state representations

<img src="assets/img/foundation/design-tokens/dark-mode-component-mode.webp" alt="Figma component mode" class="mb-5" style="width: 100%; max-width: 700px; aspect-ratio: 890/370"/>

### For the whole page

Unselect everything, then you should see on the right panel “Page”, then click on apply variable mode and “Dark mode”.  
This will apply Dark mode to the whole design page instead of component by component.

<img src="assets/img/foundation/design-tokens/dark-mode-page-mode.webp" alt="Figma page mode" class="mb-5" style="width: 100%; max-width: 700px; aspect-ratio: 896/348"/>

# Enabling Dark Mode in an application

Design Factory styles allow to enable dark mode by simply adding the attribute `data-df-theme="dark"` on the html node.  
This has the effect of updating the Tier 2 tokens to their dark mode values.

Please note that this attribute only supports `dark` as a value. If you want to detect the system preference, you can add some javascript to query `prefers-color-scheme: dark` and add the attribute accordingly. Here is a simple example:

```ts
@Service()
export class ThemeService {
  readonly darkMode = signal(window.matchMedia('(prefers-color-scheme: dark)').matches);

  constructor() {
    effect(() => document.documentElement.setAttribute('data-df-theme', this.darkMode() ? 'dark' : 'light'));
  }
}
```

# Supporting Dark Mode in an application

Introduced in Design Factory 20, Design tokens allow to provide consistency across Amadeus applications through meaningful taxonomy and cohesive token values.  
Applications creating custom components should use Tier 2 or Tier 3 tokens to style them.

If you cannot find the right variable, ask in the <a target="_blank" href="https://teams.microsoft.com/l/channel/19%3A4df92c241eac4d6eabd884830eabdb46%40thread.skype/Design%20Tokens?groupId=1ff908fc-ef5f-4666-8c63-b564173731d0&tenantId=b3f4f7c2-72ce-4192-aba4-d6c7719b5766">Design Tokens Teams channel (Amadeus only)</a> or [email the Design Factory team](mailto:DesignFactory@amadeus.com).

<df-demo-dark-mode-showcase-wrapped url="/demos/dark-mode-showcase" height="550"></df-demo-dark-mode-showcase-wrapped>
