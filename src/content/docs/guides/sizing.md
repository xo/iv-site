---
title: "Sizing"
description: "How iv fits an image to the terminal, and the modes that change the rules."
---

`iv` fits each image to the terminal. All sizes are in pixels.

- The display size, `-W` and `-H`, is the largest size. At 0, the default,
  `iv` takes it from the terminal, less two rows for the file name and the
  prompt.
- The minimum size, `-w` and `-h`, is 64 by default.
- An image between the two sizes is drawn at its own size, with no
  resampling.
- An image that is larger than the display size is made smaller to fit it.
  An image that is smaller than the minimum size is made larger, up to the
  minimum.

When the two sizes do not agree, the display size wins. With the default
minimum, an image that is at the minimum in one direction is not made larger
in the other. So a banner of 1000x2 stays 1000x2. A minimum that you give on
the command line always applies: `--min-width=1000` makes an image of 367x344
into 1000x937.

A small image, such as an icon, is made larger by a whole number, so each of
its pixels becomes a square block. A vector image, such as an svg, a lottie
or a pdf, is drawn at the size that it is shown at, so it is sharp at any
size.

A file that `--out` writes is not fitted to the terminal. Only `-W` and `-H`
limit its size.

`-m` or `--mode` changes the rules:

| Mode       | What it does                                                   |
| ---------- | -------------------------------------------------------------- |
| `best-fit` | The default, as above                                          |
| `none`     | Draws each image at its own size                               |
| `width`    | Fits the width only, so a tall image stays tall                |
| `height`   | Fits the height only                                           |
| `shrink`   | Makes a large image smaller, and leaves a small image as it is |
| `stretch`  | Fills `-W` by `-H` exactly, and ignores the aspect ratio       |
