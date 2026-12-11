---
order: 0
---

# General usage

<df-md-img containmode url="/assets/img/components/progressindicator/overview/general_usage_light.webp" darkurl="/assets/img/components/progressindicator/overview/general_usage_dark.webp" alt="General usage" widthpx="882" heightpx="458" widthpct="100"></df-md-img>

Use a Progress indicator when **an action takes time to complete** and the user needs feedback that **the system is still working.**

Choose the type of indicator according to what the system knows about the operation:

- **Use a progress bar** when progress toward completion can be represented.
- **Use a circular progress indicator** when the duration or remaining progress cannot be determined.
- **Use a progress indicator in a button** when processing is the direct result of an action triggered from that button.

Whenever useful, match the indicator with a short description such as “Uploading...”, “Loading...” or “Processing...” to explain what is happening.

# Related components and patterns: when to use which?

Progress indicators are one part of a broader feedback system.
Use them when the system is actively processing an operation and the user needs to understand that work is still happening. On the other hand, skeletons need to be used when the content is being fetched or rendered, and a preview of the expected content structure helps people orient themselves.

<div class="row row-cols-1 row-cols-sm-2 row-cols-xxl-3 g-6 mb-6">
<df-md-card link="/components/skeleton"></df-md-card>
</div>
