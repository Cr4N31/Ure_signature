# Product images

Each product has its own folder under an audience folder.

```text
public/shoes/
  men/
    heritage_series/
      1.jpg
      2.jpg
  women/
    1/
      1.jpg
    2/
      1.jpg
  neutral/
    1/
      1.jpg
```

Use descriptive folder names such as `heritage_series`. The folder becomes the
product name “Heritage Series” and the URL `/products/men-heritage-series`.
The first image in numeric filename order is the listing image. All images
in the folder appear in the product gallery. JPG, JPEG, PNG, WebP and AVIF
are supported.

Add optional name, description, amount in naira, and collection to
`src/data/products.js` under the audience and exact folder name. The current
amount is a sample default until you supply real prices. The numbered
folders contain the existing images whose product names have not been supplied.
Rename them when you have the names. Renaming a folder changes its product URL
and cart ID.

Adding or removing folders and images updates the development server.
Production builds include the folders present at build time.
