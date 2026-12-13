---
title: "Performance"
description: "How an image reaches the terminal, the measures of the releases, and how to run the benchmarks."
---

## How an image reaches the terminal

`iv` sends an image in the form that it already has, when the protocol can
take that form:

| Image                                                                                     | Kitty                      | iTerm                       | Sixel   |
| ----------------------------------------------------------------------------------------- | -------------------------- | --------------------------- | ------- |
| A png that is not scaled, from a file, a `data:` URL, ffmpeg, a web page or an archive   | The bytes of the file      | The bytes of the file       | Encoded |
| A jpeg that is not scaled                                                                 | Raw RGB                    | The bytes of the file       | Encoded |
| An image that a codec decodes, such as heic, avif or jxl, at 8 bits                       | Raw RGBA                   | Encoded                     | Encoded |
| The same at more than 8 bits, or an image from an HDR format                              | A PNG that rasterm encodes | Encoded                     | Encoded |
| An image that a renderer draws, such as svg, lottie, a document, a font or a psd          | Raw RGBA                   | Encoded                     | Encoded |
| Any other image, such as a gif or a QR code                                               | A PNG that rasterm encodes | Encoded                     | Encoded |

A png or a jpeg decodes its pixels only when something asks for them, so a
file that goes out as its own bytes is never decoded. A jpeg that is larger
than the display is decoded at 1/2, 1/4 or 1/8 of its size, which takes a
fifth of the time for a photo of 36 megapixels. An image that is
scaled, or drawn over `--bg`, is encoded again, because its pixels changed.
An animated png and a CMYK jpeg are encoded again too, because a terminal
can show them differently. A jpeg with an EXIF orientation is turned the
right way up.

Raw pixels take the least time to encode, but the terminal must read more
bytes. For Kitty, rasterm compresses raw pixels with zlib when they compress
to less than a quarter of their size. So a page of Markdown goes as 184 KiB
in place of 8 MiB, and a photo goes raw.

## Measures

On 2026-10-15, the benchmarks rendered 28 files with five versions of `iv`,
on an AMD Ryzen 9 9950X with Go 1.27.2 and libvips 8.18.7. Each value is the
geometric mean of the time to decode, scale and encode a file, against
v0.17.3:

| Protocol | v0.17.3 | v0.18.1 | v0.18.1, rasterm v0.1.18 | Later, rasterm v0.1.18 | Later, rasterm v0.1.20 |
| -------- | ------- | ------- | ------------------------ | ---------------------- | ---------------------- |
| Kitty    | 14.7 ms | 14.6 ms | 11.8 ms, 0.81x           | 4.81 ms, 0.33x         | 5.14 ms, 0.35x         |
| iTerm    | 11.6 ms | 11.5 ms | 11.1 ms, 0.96x           | 5.20 ms, 0.45x         | 5.20 ms, 0.45x         |
| Sixel    | 21.3 ms | 21.3 ms | 21.1 ms, 0.99x           | 20.8 ms, 0.98x         | 20.8 ms, 0.98x         |

Sixel encodes each image from its pixels, so its row shows the cost of
decoding and scaling, which did not change.
[D26](https://github.com/xo/iv/blob/main/docs/decisions/D026-benchmarks-compare-the-releases-and-the-readme-holds-the.md)
has the method.

On 2026-11-20, the benchmarks compared libvips 8.18.7 with the pure Go
codecs that replaced it (D56), on the 10 files of `testdata/` that both read:
2 heic, 2 avif, a jxl, a jp2, an exr, a Radiance HDR, a PFM and a `.v` file.
`BenchmarkEncode` wrote one photo in the 9 formats of `--out`:

| Benchmark       | libvips  | Pure Go  | Ratio |
| --------------- | -------- | -------- | ----- |
| Render, Kitty   | 9.86 ms  | 8.68 ms  | 0.88x |
| Render, iTerm   | 7.79 ms  | 10.01 ms | 1.29x |
| Render, Sixel   | 37.39 ms | 37.59 ms | 1.01x |
| Encode, 9 files | 71.98 ms | 95.61 ms | 1.33x |

libvips decoded the pixels only when an encoder asked for them, so a
benchmark of the decode alone does not compare the two. For Kitty, the Go
codecs are faster on most files, and send raw pixels where libvips sent a
PNG. For iTerm, libvips encoded a JPEG itself, and rasterm encodes it now.
A JPEG 2000 file decodes 3.6 times slower. The `avif` and `jxl` encoders
are 5 and 2.7 times faster, and the `gif` encoder is 4.4 times slower. The
`jpeg2000` encoder at its default quality writes a file 16 times larger than
libvips did. The `tiff` encoder compresses with deflate, where libvips did
not, so it takes 32 ms in place of 1 ms, and writes 1.5 MiB in place of
3.7 MiB.

## Running the benchmarks

`ivcmd/bench_test.go` holds two benchmarks. `BenchmarkDecode` decodes one or
two files for each decoder. `BenchmarkRender` also scales each image to
1920x1200 and encodes it with the protocol of `TERM_GRAPHICS`. The output is
discarded, and the `out-B/op` metric is its size.

Run the decode benchmark once, and the render benchmark once for each
protocol. Then compare two runs with `benchstat`:

```sh
cd ivcmd
go test -run '^$' -bench '^BenchmarkDecode$' -benchtime 5x -count 6 -benchmem > decode.txt
TERM_GRAPHICS=kitty go test -run '^$' -bench '^BenchmarkRender$' -benchtime 5x -count 6 -benchmem > kitty.txt
TERM_GRAPHICS=iterm go test -run '^$' -bench '^BenchmarkRender$' -benchtime 5x -count 6 -benchmem > iterm.txt
TERM_GRAPHICS=sixel go test -run '^$' -bench '^BenchmarkRender$' -benchtime 5x -count 6 -benchmem > sixel.txt
go run golang.org/x/perf/cmd/benchstat@latest old/kitty.txt kitty.txt
```

The benchmarks need `ffmpeg`. To measure an earlier release, copy
`ivcmd/bench_test.go` into a checkout of it. The benchmark works with
v0.17.0 and later.
