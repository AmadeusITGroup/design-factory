---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/slider/guidelines/anatomy_1_light.webp" darkurl="/assets/img/components/slider/guidelines/anatomy_1_dark.webp" alt="Slider anatomy part 1" widthpx="1454" heightpx="512" widthpct="100"></df-md-img>

- **Label (1)**: Provides context for what the value represents.
- **Track (2)**: The horizontal or vertical bar along which the handle moves. The filled portion indicates the selected range.
- **Handle value (3)**: Provides meaningful context to users and reflect the scale represented by the Slider.
- **Handle (4)**: The draggable element users interact with to set a value. In the Range configuration, two handles define the lower and upper bounds.
- **Min/Max values (5)**: Numeric labels at each end of the track that define the selectable range.

<df-md-img containmode url="/assets/img/components/slider/guidelines/anatomy_2_light.webp" darkurl="/assets/img/components/slider/guidelines/anatomy_2_dark.webp" alt="Slider anatomy part 2" widthpx="1282" heightpx="684" widthpct="100"></df-md-img>

- **Tick (6)**: Optional. Small visual markers along the track that indicate specific values or intervals, helping users select precise increments.
- **Input field (7)**: Optional. Allows users to type a precise value instead of dragging the handle.
- **Button Icon-only (8)**: Optional. Allows users to increment or decrement the value by a defined step, providing an alternative to dragging the handle.

# Variants

## Basic

The Basic Slider is the default configuration for selecting a single value within a defined range. It is used when users need to set one precise point on a continuous scale.

<df-md-img containmode url="/assets/img/components/slider/guidelines/basic_light.webp" darkurl="/assets/img/components/slider/guidelines/basic_dark.webp" alt="Basic slider" widthpx="928" heightpx="256" widthpct="100"></df-md-img>

## Range

The Range Slider uses two handles to let users define a lower and upper bound within a scale. It is used when users need to narrow down results or set a value window, such as filtering by price range or selecting a time span.

<df-md-img containmode url="/assets/img/components/slider/guidelines/range_light.webp" darkurl="/assets/img/components/slider/guidelines/range_dark.webp" alt="Range slider" widthpx="928" heightpx="256" widthpct="100"></df-md-img>

## With ticks

This configuration displays spaced tick marks along the track, representing steps or intervals. Ticks help users understand the granularity of the scale and snap to predefined values.

<df-md-alert type="info" title="Best practice">

Ticks are most effective when the number of steps is limited. Too many ticks create visual noise and reduce readability.

When using ticks, ensure the step values are meaningful and evenly distributed. Irregular intervals can confuse users about the scale.

Consider adding labels to key tick positions for additional clarity.

</df-md-alert>

<df-md-img containmode url="/assets/img/components/slider/guidelines/with_ticks_light.webp" darkurl="/assets/img/components/slider/guidelines/with_ticks_dark.webp" alt="Slider with ticks" widthpx="928" heightpx="256" widthpct="100"></df-md-img>

# Specific use cases

## With buttons

This configuration pairs the slider with icon-only buttons at each end of the track, allowing users to make fine incremental adjustments by clicking without dragging the handle.

<df-md-img containmode url="/assets/img/components/slider/guidelines/with_icons_light.webp" darkurl="/assets/img/components/slider/guidelines/with_icons_dark.webp" alt="Slider with buttons" widthpx="928" heightpx="248" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use this configuration when precise, step-by-step value adjustments are important to the user's workflow.
- Use universally recognised icons for the button actions (e.g., "−" / "+" for decrease/increase).
- Provide visually hidden text or an aria-label so screen readers can announce each button's purpose.

</df-md-dos>
<df-md-donts>

- Don't use more than one button at each end of the track.

</df-md-donts>
</df-md-col-2>

## With input field

The input field option adds a numeric text field next to the slider, allowing users to type a precise value directly. The slider handle and input field stay synchronised.

<df-md-img containmode url="/assets/img/components/slider/guidelines/with_input_light.webp" darkurl="/assets/img/components/slider/guidelines/with_input_dark.webp" alt="Slider with input field" widthpx="1204" heightpx="448" widthpct="100"></df-md-img>

<df-md-col-2>
<df-md-dos>

- Use when precision matters and users may need to enter an exact value that is difficult to reach by dragging alone.

</df-md-dos>
<df-md-donts>

- Don't display an input field when the slider controls an approximate or subjective setting where exact numbers are not meaningful.

</df-md-donts>
</df-md-col-2>

# States

## Default

<df-md-img containmode url="/assets/img/components/slider/guidelines/default_light.webp" darkurl="/assets/img/components/slider/guidelines/default_dark.webp" alt="Default slider state" widthpx="928" heightpx="256" widthpct="100"></df-md-img>

## When to use Disabled?

<df-md-alert type="warning" title="Important">

The Disabled state is used when the slider value cannot be changed due to a dependency, permission, or contextual restriction. The handle becomes non-interactive and the track is visually muted.

Disable a slider only when a clear reason exists. Always provide context, explaining why the slider is disabled helps users understand what action is needed to re-enable it.

</df-md-alert>

<df-md-img containmode url="/assets/img/components/slider/guidelines/disabled_light.webp" darkurl="/assets/img/components/slider/guidelines/disabled_dark.webp" alt="Disabled slider state" widthpx="928" heightpx="256" widthpct="100"></df-md-img>

# Orientation

The Slider supports both **horizontal** and **vertical** orientations. Horizontal is the default and most commonly used layout. Vertical orientation is available for specialised use cases.

<df-md-img containmode url="/assets/img/components/slider/guidelines/orientation_light.webp" darkurl="/assets/img/components/slider/guidelines/orientation_dark.webp" alt="Slider orientation" widthpx="1086" heightpx="744" widthpct="100"></df-md-img>
