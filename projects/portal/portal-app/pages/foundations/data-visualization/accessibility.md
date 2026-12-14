---
tabTitle: 'Accessibility'
order: 3
---

# Accessible chart design

APCA measurements help evaluate contrast between chart elements and their backgrounds, but accessibility also depends on distinguishability, sizing, labeling, theme support, and providing alternatives to visual information.

<df-demo-accessible-chart-design />

## Touch target size for chart interactions

Interactive chart elements should provide sufficiently large interaction areas so users can easily select data points, legend items, filters, or controls on touch devices.

## Zoom and scaling resilience

Charts must remain understandable and usable when browser zoom is increased up to 200%.

## Screen reader chart naming and context

Give each chart a meaningful accessible name and provide context about its purpose, key findings, and data. Make the underlying values available through an accessible text or table alternative.

<df-md-col-2>
<df-md-dos>

- Keep the **same color associated with the same category** across related visualizations.
- **Limit the number of categories displayed** when comparisons become difficult.

</df-md-dos>
<df-md-donts>

- Don't **present more categories than users can comfortably compare** at a glance.
- Don't **rely on color alone** when category identification is critical.
- Don't treat category colors as indicators of performance, priority, or progression.

</df-md-donts>
</df-md-col-2>

<!-- # Accessibility and readability

Check chart marks and text against their actual backgrounds in both light and dark themes. Make categories distinguishable, use adequate line and marker weight, and provide labels or another non-color cue. Ensure the chart's meaning is available beyond color alone.

The workbench reports APCA measurements for selected colors and surfaces. These measurements are references for evaluating contrast; an APCA or pairwise Lc result alone does not establish WCAG conformance, color-vision-deficiency safety, or overall accessibility. Review the chart in context and provide an appropriate text or data alternative.

<df-md-col-2>
<df-md-dos>

- Check the **smallest marks, touching boundaries, labels, and supported themes**.
- Provide a **readable data alternative** for the chart.

</df-md-dos>
<df-md-donts>

- Don't treat surface contrast as proof that **categories are distinguishable**.
- Don't use APCA measurements alone to claim **WCAG conformance or color-vision accessibility**. Contrast is only one part of chart accessibility; distinguishability also depends on the **chart type, marks, backgrounds, and non-color cues**.

</df-md-donts>
</df-md-col-2>

<df-demo-palette-workbench section="accessibility" /> -->
