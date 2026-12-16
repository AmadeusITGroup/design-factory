---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/skeleton/overview/general_usage_light.webp" darkurl="/assets/img/components/skeleton/overview/general_usage_dark.webp" alt="Overview of the Skeleton" widthpx="1042" heightpx="932" widthpct="100"></df-md-img>
&nbsp;

**Preview the structure of incoming content** with text bars and simple shapes. Use Skeleton during initial loading when the content layout is predictable. It shows what is coming without suggesting how much work is complete. Keep the preview close to the expected content, not a generic screen of bars.

&nbsp;

<df-md-col-2>
<df-md-dos>

- Compose shapes **around the content users will receive**.
- Match media **proportions** and repeated row **structure**.

</df-md-dos>
<df-md-donts>

- Don't invent a layout when the incoming structure is **unknown**.
- Don't add details that the loaded content will not contain.
- Don't leave Skeleton visible after loading ends.
- Don't use loading bars **to hide an empty result or failed request**.
- Don't cover the whole page **when only one region is loading**.

</df-md-donts>
</df-md-col-2>

# Related components and patterns: when to use which?

**Skeletons** and **Progress indicators** both provide feedback while users wait, but they communicate different types of loading. Use a **Skeleton** when content is being fetched or rendered and its expected structure is known. By roughly reflecting the layout of the content to come, Skeletons help users understand what is loading and maintain their orientation on the page. Use a **Progress indicator** when the system is actively processing an operation, such as uploading, downloading, submitting, or completing a task, and users primarily need reassurance that the operation is still in progress.

&nbsp;

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/progressindicator"></df-md-card>
</div>
