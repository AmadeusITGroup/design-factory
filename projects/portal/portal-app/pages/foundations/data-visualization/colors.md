---
order: 1
---

# General principles

<df-md-img url="assets/img/foundation/data-visualization/colors/general_principles.webp" darkurl="assets/img/foundation/data-visualization/colors/general_principles_dark.webp" alt="creating a standard" widthpx="1690" heightpx="746"></df-md-img>

## Available colors

This guideline for data visualization colors is based on the color palette available within the design factory, containing 8 different colorways.

## Accessibility

Crucial in design, particularly regarding color usage. It is essential that colors maintain a sufficient contrast against their backgrounds to ensure readability. Additionally, colors used in charts should be easily distinguishable from one another, allowing for clear comparisons between different data points.

## Semantic colors

Colors such as Pumpkin, Crimson, Canary, and Forest, are designated solely for specific semantic purposes and should not be used interchangeably as each of them are tied to a specific meaning:

- Forest → Positive / Success
- Pumpkin → Warning
- Crimson → Negative, important decrease
- Canary → Attention

## Color scales separation

When visualizing categorical data, it is important to avoid color schemes that imply sequential or diverging relationships, as this can lead to confusion and misinterpretation of the data.

<df-md-alert type="warning" title="When to use colors outside the palette">

These principles provide complexity for the creation of a complete palette of 10 colors and more. To address this the use of external colors is considered acceptable as long as the accessibility, semantic rules and color scales separation principles are followed

</df-md-alert>

# Do/Don't

<df-md-col-2>
<df-md-dos>

- Use color to **support interpretation, not decoration**
- Choose color **usage based on the type of data represented**
- Apply the same color logic **consistently across dashboards**
- Keep the **number of simultaneous colors limited** to avoid visual clutter
- Combine color with labels, position, or icons when meaning is critical

</df-md-dos>
<df-md-donts>

- Don't **rely on color alone** to convey meaning, especially for critical information
- Don't **assign colors arbitrarily.** Every color should serve a functional purpose tied to the data
- Don't **use visually similar colors for different categories** as it creates confusion and often lacks accessibility
- Don't **mix incompatible colors scales** within the same chart

</df-md-donts>
</df-md-col-2>

# Color scale types

Different data structures require different color behaviors. Three scale types are supported.

## Categorical scales

<df-md-img url="assets/img/foundation/data-visualization/colors/categorical_scales.webp" darkurl="assets/img/foundation/data-visualization/colors/categorical_scales_dark.webp" alt="categorical scales" widthpx="1690" heightpx="424"></df-md-img>

See full and ordered categorical palette below

<div class="table-responsive">
<table class="table">
<thead>
<tr>
<th>Colors</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-categorical-default-primary);"></div>
<div><strong>df/color/dataVisualization/categorical/default/primary</strong><br><df-md-token-value name="df/color/dataVisualization/categorical/default/primary" /></div>
</div>
</td>
</tr>
<tr>
<td>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-categorical-default-secondary);"></div>
<div><strong>df/color/dataVisualization/categorical/default/secondary</strong><br><df-md-token-value name="df/color/dataVisualization/categorical/default/secondary" /></div>
</div>
</td>
</tr>
<tr>
<td>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-categorical-default-crimson);"></div>
<div><strong>df/color/dataVisualization/categorical/default/crimson</strong><br><df-md-token-value name="df/color/dataVisualization/categorical/default/crimson" /></div>
</div>
</td>
</tr>
<tr>
<td>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-categorical-default-sky);"></div>
<div><strong>df/color/dataVisualization/categorical/default/sky</strong><br><df-md-token-value name="df/color/dataVisualization/categorical/default/sky" /></div>
</div>
</td>
</tr>
<tr>
<td>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-categorical-default-fuchsia);"></div>
<div><strong>df/color/dataVisualization/categorical/default/fuchsia</strong><br><df-md-token-value name="df/color/dataVisualization/categorical/default/fuchsia" /></div>
</div>
</td>
</tr>
<tr>
<td>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-categorical-default-tip);"></div>
<div><strong>df/color/dataVisualization/categorical/default/tip</strong><br><df-md-token-value name="df/color/dataVisualization/categorical/default/tip" /></div>
</div>
</td>
</tr>
</tbody>
</table>
</div>

Categorical scales represent distinct, unordered categories.

Typical use cases examples:

- number of Jira tickets created per BU
- number of products sold per category
- sales figures per region (e.g., North America, Europe)

Colors must not suggest order, progression, or direction.

### Do/Don't

<df-md-col-2>
<df-md-dos>

- Maintain a **consistent color sequence** across all visualizations.
- **Apply the accessibility principles** listed above and **tailor them to the specific requirements** of each chart type.

</df-md-dos>
<df-md-donts>

- Encode order or progression
- Reassign colors for the same category

</df-md-donts>
</df-md-col-2>

<df-md-alert type="info" title="APCA contrast evaluation">

The contrast ratios for the color palette shown in this scale are **evaluated using the APCA algorithm**. APCA was chosen over WCAG to allow **greater flexibility** in color selection while still maintaining an appropriate level of accessibility. The proposed palette is **designed to provide maximum accessibility**

</df-md-alert>

## Sequential scales

<df-md-img url="assets/img/foundation/data-visualization/colors/sequential_scales.webp" darkurl="assets/img/foundation/data-visualization/colors/sequential_scales_dark.webp" alt="sequential scales" widthpx="1690" heightpx="424"></df-md-img>

Sequential scales illustrate a range of continuous or ordered values.

Typical use cases examples:

- volume of bookings
- number of travelers per destination
- Progression of trends in travel preferences over time

Colors transition smoothly, usually shifting from lighter to darker shades within the same color family, enhancing visual appeal in travel marketing.

<div class="table-responsive">
<table class="table">
<thead>
<tr>
<th style="width: 50%">Order</th>
<th>Color</th>
</tr>
</thead>
<tbody>
<tr>
<td>Lower values</td>
<td>use sky or violet colorways to represent main or cold / use sky, violet or fuchsia colorways to represent accent</td>
</tr>
<tr>
<td>Higher values</td>
<td>use forest, crimson, pumpkin and canary colorways for semantic meaning. Crimson colorway can also be used to represent heat</td>
</tr>
</tbody>
</table>
</div>

### Do/Don't

<df-md-col-2>
<df-md-dos>

- Stay within one colorway per metric
- Use lighter tones for lower values and darker tones for higher values
- Reverse only when required by metric semantics

</df-md-dos>
<df-md-donts>

- Using sequential palettes for categories
- Mixing steps from different ramps
- Using midtones as category substitutes

</df-md-donts>
</df-md-col-2>

## Diverging scales

<df-md-img url="assets/img/foundation/data-visualization/colors/diverging_scales.webp" darkurl="assets/img/foundation/data-visualization/colors/diverging_scales_dark.webp" alt="diverging scales" widthpx="1690" heightpx="424"></df-md-img>

Diverging scales illustrate values that vary from a significant baseline.

Typical use cases:

- Flight performance compared to target on-time arrivals.
- Passenger satisfaction ratings showing deviations without labeling them as "good" or "bad."
- Price fluctuations for hotel bookings compared to average rates.

Colors diverge evenly from a neutral midpoint.

<div class="table-responsive">
<table class="table">
<thead>
<tr>
<th style="width: 50%">Order</th>
<th>Color</th>
</tr>
</thead>
<tbody>
<tr>
<td>Lower values</td>
<td>use sky or violet colorways to represent main or cold / use sky, violet or fuchsia colorways to represent accent / use semantic colors if semantic meaning applies</td>
</tr>
<tr>
<td>Neutral/baseline value (at the center)</td>
<td>Cloud or very light Sky</td>
</tr>
<tr>
<td>Higher values</td>
<td>use forest, crimson, pumpkin and canary colorways for semantic meaning. Crimson colorway can also be used to represent heat</td>
</tr>
</tbody>
</table>
</div>

In this color scale

- The center is always neutral (Cloud or very light Sky)
- Only existing Design Factory color ramps are used
- Semantic colors retain their meaning

### Do/Don't

<df-md-col-2>
<df-md-dos>

- Use diverging scales only when data is centered around a meaningful baseline (e.g. zero, target, average).
- Place a neutral color at the center to clearly represent the reference point.
- Use symmetrical color steps on both sides of the baseline.
- Ensure both sides of the scale are visually balanced in weight and contrast.
- Use semantic colorways only when the deviation explicitly carries semantic meaning (e.g. positive vs negative).

</df-md-dos>
<df-md-donts>

- Don't use diverging scales when there is no clear baseline or reference value.
- Don't use diverging scales for purely categorical or sequential data.
- Don't remove or shift the neutral midpoint to emphasize one side artificially.
- Don't use strong semantic colors unless the visualization is meant to communicate explicit judgement.
- Don't mix diverging scales with categorical or sequential palettes in the same chart.

</df-md-donts>
</df-md-col-2>

## Semantic colors

<df-md-img url="assets/img/foundation/data-visualization/colors/semantic_colors.webp" darkurl="assets/img/foundation/data-visualization/colors/semantic_colors_dark.webp" alt="semantic colors" widthpx="1690" heightpx="424"></df-md-img>

Semantic colors carry explicit meaning and are reserved for emphasis, status, or alerts.

<div class="table-responsive">
<table class="table">
<thead>
<tr>
<th style="width: 50%">Meaning</th>
<th>Color</th>
</tr>
</thead>
<tbody>
<tr>
<td>Negative / Critical</td>
<td>
<div style="display: flex; flex-direction: column; gap: 8px;">
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-negative-30);"></div>
<div><strong>df/color/dataVisualization/semantic/negative/30</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/negative/30" /></div>
</div>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-negative-60);"></div>
<div><strong>df/color/dataVisualization/semantic/negative/60</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/negative/60" /></div>
</div>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-negative-80);"></div>
<div><strong>df/color/dataVisualization/semantic/negative/80</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/negative/80" /></div>
</div>
</div>
</td>
</tr>
<tr>
<td>Positive / Success</td>
<td>
<div style="display: flex; flex-direction: column; gap: 8px;">
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-positive-30);"></div>
<div><strong>df/color/dataVisualization/semantic/positive/30</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/positive/30" /></div>
</div>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-positive-60);"></div>
<div><strong>df/color/dataVisualization/semantic/positive/60</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/positive/60" /></div>
</div>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-positive-80);"></div>
<div><strong>df/color/dataVisualization/semantic/positive/80</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/positive/80" /></div>
</div>
</div>
</td>
</tr>
<tr>
<td>Warning</td>
<td>
<div style="display: flex; flex-direction: column; gap: 8px;">
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-warning-30);"></div>
<div><strong>df/color/dataVisualization/semantic/warning/30</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/warning/30" /></div>
</div>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-warning-60);"></div>
<div><strong>df/color/dataVisualization/semantic/warning/60</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/warning/60" /></div>
</div>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-warning-80);"></div>
<div><strong>df/color/dataVisualization/semantic/warning/80</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/warning/80" /></div>
</div>
</div>
</td>
</tr>
<tr>
<td>Attention</td>
<td>
<div style="display: flex; flex-direction: column; gap: 8px;">
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-attention-30);"></div>
<div><strong>df/color/dataVisualization/semantic/attention/30</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/attention/30" /></div>
</div>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-attention-60);"></div>
<div><strong>df/color/dataVisualization/semantic/attention/60</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/attention/60" /></div>
</div>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-semantic-attention-80);"></div>
<div><strong>df/color/dataVisualization/semantic/attention/80</strong><br><df-md-token-value name="df/color/dataVisualization/semantic/attention/80" /></div>
</div>
</div>
</td>
</tr>
</tbody>
</table>
</div>

Use only when meaning is intentional and explicit and combine with labels or icons for clarity.

## Neutral colors

<df-md-img url="assets/img/foundation/data-visualization/colors/neutral_colors.webp" darkurl="assets/img/foundation/data-visualization/colors/neutral_colors_dark.webp" alt="neutral colors" widthpx="1690" heightpx="424"></df-md-img>

Neutral colors are used to structure information and reduce visual noise.

Typical use cases:

- Supporting information
- "Other", "Unknown", "N/A"
- Large datasets where only a few elements need emphasis

Neutral colors must not encode primary information.

<div class="table-responsive">
<table class="table">
<thead>
<tr>
<th style="width: 50%">Meaning</th>
<th>Color</th>
</tr>
</thead>
<tbody>
<tr>
<td>Less important data</td>
<td>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-categorical-neutral-60);"></div>
<div><strong>df/color/dataVisualization/categorical/neutral/60</strong><br><df-md-token-value name="df/color/dataVisualization/categorical/neutral/60" /></div>
</div>
</td>
</tr>
<tr>
<td>Variations or comparisons</td>
<td>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-categorical-neutral-30);"></div>
<div><strong>df/color/dataVisualization/categorical/neutral/30</strong><br><df-md-token-value name="df/color/dataVisualization/categorical/neutral/30" /></div>
</div>
</td>
</tr>
<tr>
<td>Backgrounds</td>
<td>
<div class="d-flex gap-3">
<div style="border-radius: 8px; width: 48px; height: 48px; background-color: var(--df-color-dataVisualization-categorical-neutral-10);"></div>
<div><strong>df/color/dataVisualization/categorical/neutral/10</strong><br><df-md-token-value name="df/color/dataVisualization/categorical/neutral/10" /></div>
</div>
</td>
</tr>
</tbody>
</table>
</div>
