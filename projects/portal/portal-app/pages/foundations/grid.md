---
title: 'Grid'
order: 2
description: 'Uses a series of containers, rows and columns to lay out and align content'
---

<df-demo-grids-equalcolumn-wrapped />

<df-md-col-2>
<df-md-dos>

- Follow [grid](https://amadeus.atlassian.net/wiki/spaces/UFSCD/pages/1690994393/Responsive+grid+system) guidelines
- Build with [flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout/Basic_Concepts_of_Flexbox), so it's fully responsive
- Breakpoints:
  - **XS**: &#60; 576px
  - **S**: &#8805; 576px
  - **M**: &#8805; 768px
  - **L**: &#8805; 992px
  - **XL**: &#8805; 1200px
  - **XXL**: &#8805; 1440px
  - **XXXL**: &#8805; 1600px

</df-md-dos>
<df-md-donts>

- Don’t **make margins so large** that there isn’t sufficient room for content
- Don’t **make gutters too large**, such as the same width as the columns. Too much space doesn’t leave enough room for content, and prevents it from appearing unified

</df-md-donts>
</df-md-col-2>

<df-demo-grids-column-wrapped />

<df-md-col-2>
<df-md-dos>

- Generally, we recommend to use:
  - **1.5rem** for spacious UIs, with large font styles and a limited number of actions
  - **1rem** for intricate data tables and multiple actions for a technical user
  - **0.75rem** for form elements

</df-md-dos>
<df-md-donts>

- Don’t **make margins so large** that there isn’t sufficient room for content
- Don’t **make gutters too large**, such as the same width as the columns. Too much space doesn’t leave enough room for content, and prevents it from appearing unified

</df-md-donts>
</df-md-col-2>

<df-demo-grids-sizes-wrapped />
