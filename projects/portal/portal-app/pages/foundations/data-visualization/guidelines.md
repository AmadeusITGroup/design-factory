---
tabTitle: 'Guidelines'
order: 1
---

# General principles

Choose a palette from the relationship the data expresses. Color should make comparisons easier to interpret, not add decoration or imply a meaning the data does not have. Data visualization uses a specific color palette based on what the chart represents.

# Encoding types

## Categorical (or Qualitative)

Uses distinct, unordered hues to represent separate, discrete groups or categories (e.g., number of Jira tickets created, number of products sold, or sales figures per region).

<df-demo-dataviz-encoding-example encoding="categorical" />

<df-md-col-2>
<df-md-dos>

- Keep category colors stable across charts, sorting, filtering and themes.
- Add labels, marker shapes or line styles when needed.

</df-md-dos>
<df-md-donts>

- Don't use palette order to imply rank.
- Don't assign colors arbitrarily.

</df-md-donts>
</df-md-col-2>

## Sequential

Uses a gradient of a single hue progressing from light to dark to show ordered numerical data running from low to high (e.g., volume of bookings or progression of trends in traveler destinations over time).

<df-demo-dataviz-encoding-example encoding="sequential" />

<df-md-col-2>
<df-md-dos>

- Choose one color family for the metric.
- Make the low-to-high direction clear and consistent.

</df-md-dos>
<df-md-donts>

- Don't switch color families within a scale.
- Don't use a sequential ramp for unordered categories.
- Don't use semantic colors unless the data carries that meaning.

</df-md-donts>
</df-md-col-2>

## Diverging

Uses two contrasting sequential gradients meeting at a neutral center point to highlight positive and negative deviations around a baseline or zero (e.g., flight on-time arrival performance compared with its target, or hotel booking prices compared with average rates).

<df-demo-dataviz-encoding-example encoding="diverging" />

<df-md-col-2>
<df-md-dos>

- Label the baseline and both directions.
- Keep a neutral midpoint and balance visual weight on each side.
- Use status colors only when the directions carry those meanings.

</df-md-dos>
<df-md-donts>

- Don't use diverging colors without a meaningful reference.
- Don't present focus/context as below-versus-above-baseline data.
- Don't imply success or failure from direction alone.

</df-md-donts>
</df-md-col-2>

## Semantic

Uses two contrasting sequential gradients meeting at a neutral center point to highlight positive and negative deviations around a baseline or zero (e.g., flight on-time arrival performance compared with its target, or hotel booking prices compared with average rates).
<df-demo-dataviz-encoding-example encoding="semantic" />

<df-md-col-2>
<df-md-dos>

- Use semantic colors for their **intended status meaning**.
- Make the **status and its context clear** with labels, icons, or a target.

</df-md-dos>
<df-md-donts>

- Don't use semantic colors as **arbitrary category colors**.
- Don't imply **success or failure from an increase or decrease alone**.
- Don't rely on **color alone** to communicate status.

</df-md-donts>
</df-md-col-2>

## Neutral

Uses two contrasting sequential gradients meeting at a neutral center point to highlight positive and negative deviations around a baseline or zero (e.g., flight on-time arrival performance compared with its target, or hotel booking prices compared with average rates).

<df-demo-dataviz-encoding-example encoding="neutral" />

<df-md-col-2>
<df-md-dos>

- Keep **supporting data visible and clearly labeled**.
- Use neutral colors consistently to **separate context from emphasis**.

</df-md-dos>
<df-md-donts>

- Don't use neutral colors to **compare previous and current periods**.
- Don't represent **missing values as zero or ordinary categories**.
- Don't use a **background token to encode primary data**.

</df-md-donts>
</df-md-col-2>

# When to use which?

| Question                                              | Encoding          | Recommendation                                                                                                       |
| ----------------------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------- |
| Which distinct categories should readers compare?     | Categorical       | Use distinguishable colors without implying rank. Keep each category mapped to the same color across related charts. |
| How does a quantity move from low to high?            | Sequential        | Use one color ramp, make its direction clear, and use ordered tones to show magnitude.                               |
| How do values vary around a target, average, or zero? | Diverging         | Put the meaningful reference at a neutral midpoint and show both directions clearly.                                 |
| Is a value a status or needs attention?               | Semantic emphasis | Use the approved status meaning with a label or icon; an increase is not automatically positive.                     |
| Is information less prominent?                        | Neutral context   | Distinguish data to emphases from the data less prominent.                                                           |

## Do and Don't

<df-md-col-2>
<df-md-dos>

- Match the **encoding to the data** and keep the same logic **across related dashboards**.
- Use color to **support interpretation, not decoration**.
- Combine color with **labels, position, icons, or patterns** when meaning is important.
- Keep the **number of simultaneous colors limited** to avoid visual clutter.

</df-md-dos>
<df-md-donts>

- Don't **mix categorical, sequential, and diverging encodings** in one scale.
- Don't **rely on color alone** to communicate required information.
- Don't add distinctions that readers **cannot reliably tell apart**.

</df-md-donts>
</df-md-col-2>
