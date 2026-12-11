# Images guidelines

## Figma recommendations

- Use the WebP format for images to optimize both file size and quality.
- When exporting "do" and "don't" images from Figma, ensure they have matching heights within the Figma frame to avoid alignment issues and minimize CSS adjustments.
- Clearly indicate in Figma which images should be split before export.
- Currently, only a single image version is supported; there is no method to provide separate images for desktop and mobile.
- Export images from Figma at a 1:1 scale. This is the maximum display size; images will only scale down, not up.

# How to include images in MDs

- For a single image, wrap it in a `<df-md-col-item>` to ensure it is centered and scales appropriately down with the viewport size.

  ```markdown
    <df-md-col-item>

  ![](image.webp)

    </df-md-col-item>
  ```

  - To display up to 3 images in a single row, use `<df-md-col-2>` for two images or `<df-md-col-3>` for three images. Always wrap each image inside a `<df-md-col-item>` to ensure proper alignment and responsive scaling.

  ```markdown
    <df-md-col-2>
    <df-md-col-item align="end">

  ![](/image1.png)

    </df-md-col-item>
    <df-md-col-item align="start">

  ![](/image2.png)

    </df-md-col-item>
    </df-md-col-2>
  ```

  - To position multiple images within the same row, use the `align` attribute on each `<df-md-col-item>`. Supported values are `start`, `center`, and `end`, corresponding to flex alignment options. The default alignment is `center`.
  - For example, to display two images side by side and both centered on the page, use the following structure:

  ```markdown
  <df-md-col-2>
  <df-md-col-item align="end">

  ![](/image1.png)

  </df-md-col-item>
  <df-md-col-item align="start">

  ![](/image1.png)

  </df-md-col-item>
  </df-md-col-2>
  ```
