# Images in Portal

## Context

- The portal is mostly used by developers and designers on a desktop application.
- The screens used support higher dpi.
- We support light and dark mode versions of images.
- We want to make sure images have correct `width` and `height` attributes to avoid layout shifts.
- We do not have yet a CDN to set up an image provider.
- We want images that are mostly readable on mobile.

## ADR

To support this and have the best output, a few steps are required.

- Designers should prefer producing images with low horizontal paddings, and avoid too wide images in general (328px is perfect for mobile, up to 600px is still kinda ok)
- Designers need to export images from Figma with a 2X resolution and the images should be converted to webp using lossless encryption.
- Images should be used in components documentation using the `df-md-img` component, with the `containmode` input enabled.
- The `width` and `height` attributes should be set based on the image file (2X export of a 328px image means the width of the )
  - This is validated by a script in builds, which can be run locally by the command `npm run -w projects/portal/portal-app validate-image-ratios`
- No need to set `class` or `style` on the `df-md-img` components in most cases
