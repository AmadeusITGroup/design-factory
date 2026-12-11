---
order: 1
---

# Anatomy

<df-md-img containmode url="/assets/img/components/icon/guidelines/anatomy_light.webp" darkurl="/assets/img/components/icon/guidelines/anatomy_dark.webp" alt="Icon anatomy across the available sizes" widthpx="657" heightpx="314" widthpct="100"></df-md-img>

**Icon glyph (1)**: The visual symbol itself, rendered either from an icon font character or a vector shape depending on the configuration.

# Styles

## Light

The Light variant is the **default icon style and should be used in most situations**. It aligns with the Brand visual language and provides a clean, lightweight appearance that integrates naturally within interfaces.

<df-md-img containmode url="/assets/img/components/icon/guidelines/light_light.webp" darkurl="/assets/img/components/icon/guidelines/light_dark.webp" alt="Icon Light style" widthpx="504" heightpx="168" widthpct="100"></df-md-img>

## Solid

The Solid variant is used to **strengthen the visual distinction of an active or selected item**. By increasing the icon's visual weight, it helps users quickly identify their current location.

In specific contexts, the Solid variant may be used outside of active or selected states **when a stronger visual emphasis is required**. However, these exceptions should remain limited and intentional.

<df-md-img containmode url="/assets/img/components/icon/guidelines/solid_light.webp" darkurl="/assets/img/components/icon/guidelines/solid_dark.webp" alt="Icon Solid style" widthpx="504" heightpx="166" widthpct="100"></df-md-img>

# Configurations

## Font configuration

The Font configuration renders the icon glyph using an icon font character (Font Awesome). This approach relies on a text node with a special font, making it lightweight and easy to swap icons by changing the text content. It is the default configuration for most use cases.

## Vector configuration

The Vector configuration renders the icon as an SVG-based vector shape instead of a font character. This allows precise control over the glyph's geometry, supports multi-path and multi-colour icons, and is resolution-independent. Use the Vector configuration when you need custom icons that are not available in the icon font library.

<df-md-alert type="info">

When using the Vector configuration, ensure the SVG asset is optimised to maintain visual consistency with font-based icons at the same size.

</df-md-alert>

# Sizes

By default, an icon inherits the size of its container or surrounding text, as it is an inline component.

<df-md-img containmode url="/assets/img/components/icon/guidelines/sizes_light.webp" darkurl="/assets/img/components/icon/guidelines/sizes_dark.webp" alt="Available Icon sizes" widthpx="504" heightpx="254" widthpct="100"></df-md-img>
