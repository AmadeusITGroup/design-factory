<df-demo-progressindicator-deprecated-spinner-basic-wrapped></df-demo-progressindicator-deprecated-spinner-basic-wrapped>

<df-md-col-2>
<df-md-dos>

- You can use the progress indicator to **load a page**. It always needs a **white offset** with less opacity, just behind the indicator and on full screen
- Use spinner if process takes between **1-4 seconds** (a research study found that most users' tolerable wait time is **4 seconds**)
- Choose a **consistent location** for a spinner, so users can easily check a familiar place for the status of an operation
- **Keep activity indicators moving**, so users know something is happening
- Use progress bar for processes longer than **4 seconds**
- If the process takes **more than 1 minute**, show estimated remaining time
- Favor **determinate progress bar**
- Place the spinner in a **position that indicates clearly the scope it refers to**
- **The label is mandatory**. Provide a feedback for screen readers if the loader runs **more than 2 seconds**, in order to inform users on what the progress is

</df-md-dos>
<df-md-donts>

- Don't **use any spinner** when the duration is **less than 1 second**
- Don't use spinners for processes **longer than 4 seconds**: use progress bar instead
- Don't **block the whole application** when only a part is loading

</df-md-donts>
</df-md-col-2>

<df-demo-progressindicator-deprecated-spinner-in-button-wrapped></df-demo-progressindicator-deprecated-spinner-in-button-wrapped>

<df-md-col-2>
<df-md-dos>

- Animate the state between **non-executed event and performed**
- Make sure to **block the action** [button](/components/button) while **user awaits for the event** to be finished
- Think about [button](/components/button) **alignment** while executing (spinning): left or right alignment depends on the context
- **Apply iconography rules** for the spinner [icon](/components/icon)

</df-md-dos>
<df-md-donts>

- Don't use spinner button (label+spinner) when you know that it will cause some **layout issues**, like moving content. Use a spinner-only button instead

</df-md-donts>
</df-md-col-2>

<df-demo-progressindicator-deprecated-determinate-wrapped></df-demo-progressindicator-deprecated-determinate-wrapped>

<df-md-col-2>
<df-md-dos>

- Use the determinate progress bar when you know **how long the process will take** and you can reflect it directly on the progress bar
- Place the progress bar in a **position that indicates clearly the scope it refers to**

</df-md-dos>
<df-md-donts>

- Don't **mix spinners and determinate progress bar** for the same type of actions

</df-md-donts>
</df-md-col-2>

<df-demo-progressindicator-deprecated-indeterminate-wrapped></df-demo-progressindicator-deprecated-indeterminate-wrapped>

<df-md-col-2>
<df-md-dos>

- Place the progress bar in a **position that indicates clearly the scope it refers to**

</df-md-dos>
<df-md-donts>

- Don't **mix spinners and indeterminate progress bar** for the same type of actions

</df-md-donts>
</df-md-col-2>

<df-demo-progressindicator-deprecated-advanced-wrapped></df-demo-progressindicator-deprecated-advanced-wrapped>
