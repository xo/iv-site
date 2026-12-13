---
title: "Writing files"
description: "How to write the result to a file with --out, in the format of its extension, and how to make a PDF."
---

With `--out`, `iv` writes a file in the format of its extension.
`--encoder` selects another encoder.

| Extension | Encoder      |
| --------- | ------------ |
| `png`     | `png`        |
| `jpg`     | `jpeg`       |
| `webp`    | `webp`       |
| `avif`    | `avif`       |
| `gif`     | `gif`        |
| `heic`    | `heic`       |
| `jp2`     | `jpeg2000`   |
| `jxl`     | `jxl`        |
| `tiff`    | `tiff`       |
| `pdf`     | `pdf`        |

The `webp` encoder writes a webp with no loss, and `--encoder webp-lossy`
writes a lossy webp. The `avif` encoder writes 8 bits for each channel. The
`jxl` encoder writes no alpha. The `gif` encoder reduces an image to 256
fixed colors, with dithering. A png or a jpeg that is not changed is written
as the bytes of its file.

The `pdf` encoder writes a document that ivy opens, such as a docx, an epub
or a pdf, with its pages as vectors. It writes every page, or only the page
that `--page` selects. The text is text in the fonts of the document, so a
reader can search and copy it. The text of a pdf or a PostScript file is
drawn as paths:

```sh
$ iv -o report.pdf /path/to/report.docx
$ iv -p 2 -o page2.pdf /path/to/report.docx
```

The `pdf` encoder puts any other image on one page of its own size.
`--pdf-page a4` or `--pdf-page letter` puts it on pages of that size, with a
margin of `--pdf-margin` points.
