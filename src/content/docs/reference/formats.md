---
title: "Formats"
description: "Every format that iv draws, with its extensions and its decoder."
---

`iv --list` shows the decoders of the binary that you have. The tables below
are for a default build. The decoders that need `ffmpeg` work only when it is
installed.

## Images

| Format                                         | Extensions                                                                    | Decoder      |
| ---------------------------------------------- | ----------------------------------------------------------------------------- | ------------ |
| PNG, including APNG                            | `png` `apng`                                                                  | `png`        |
| JPEG, baseline and progressive                 | `jpg` `jpeg` `jpe` `jif` `jfif` `jfi`                                         | `jpeg`       |
| GIF                                            | `gif`                                                                         | `gif`        |
| WebP, lossy and lossless                       | `webp`                                                                        | `webp`       |
| TIFF                                           | `tif` `tiff`                                                                  | `tiff`       |
| Windows Bitmap                                 | `bmp` `dib`                                                                   | `bmp`        |
| Netpbm, raw and plain                          | `pbm` `pgm` `ppm` `pnm` `pam`                                                 | `netpbm`     |
| Windows icons and cursors                      | `ico` `cur`                                                                   | `ico`        |
| Apple Icon Image                               | `icns`                                                                        | `icns`       |
| Photoshop, the merged image                    | `psd` `psb`                                                                   | `ivy-psd`    |
| OpenRaster and Krita, the merged image         | `ora` `kra`                                                                   | `ivy-ora`    |
| Camera RAW, the preview that the camera embeds | `cr2` `cr3` `nef` `nrw` `arw` `srf` `sr2` `dng` `orf` `rw2` `pef` `srw` `raf` | `ivy-camera` |
| HEIC and HEIF                                  | `heic` `heif` `hif`                                                           | `heic`       |
| AVIF                                           | `avif` `avifs`                                                                | `avif`       |
| JPEG XL                                        | `jxl`                                                                         | `jxl`        |
| JPEG 2000, and its raw codestream              | `jp2` `jpf` `jpx` `j2k` `j2c` `jpc`                                           | `jpeg2000`   |
| OpenEXR                                        | `exr`                                                                         | `exr`        |
| Radiance HDR and Portable Float Map            | `hdr` `rad` `pfm`                                                             | `hdr`        |
| MATLAB arrays, version 5                       | `mat`                                                                         | `matlab`     |
| The file format of libvips                     | `v` `vips`                                                                    | `vipsfile`   |

A format with linear light, such as OpenEXR, is clipped to the range of the
display, as libvips did. A heic, avif, jxl or jp2 file, and a CMYK jpeg, is
converted to sRGB with the ICC profile or the color space that the file
names. An image in HDR, with the PQ or the HLG transfer, is not converted,
because `iv` does no tone mapping. A png and an RGB jpeg are shown as their
files hold them, and their profiles are not applied.

## Vector graphics and diagrams

| Format                                | Extensions                     | Decoder   |
| ------------------------------------- | ------------------------------ | --------- |
| SVG, plain and gzipped                | `svg` `svgz`                   | `okage`   |
| Lottie and dotLottie                  | `json` `lot` `lottie`          | `lottie`  |
| Graphviz DOT                          | `gv` `dot`                     | `zuzu`    |
| Mermaid                               | `mmd` `mermaid`                | `zuzu`    |
| Vega                                  | `vg.json`                      | `zuzu`    |
| Vega-Lite                             | `vl.json`                      | `zuzu`    |
| EMF and WMF, plain and compressed     | `emf` `emz` `wmf` `wmz`        | `ivy-emf` |
| EPS, the preview that the file embeds | `eps` `epsi` `epsf` `ept` `ps` | `ivy-ps`  |

`iv` takes a `.json` file as a lottie only when its content is a lottie. A
file whose name ends in `.vg.json` is a Vega spec, and one whose name ends in
`.vl.json` is a Vega-Lite spec.

[zuzu][] draws DOT graphs, Mermaid diagrams, and Vega and Vega-Lite charts in
Go. It draws each kind of diagram of Mermaid 12.3, with the icon packs fa,
mdi, carbon and k8s, and draws emoji in color. The math of KaTeX in a label
of Mermaid, written as `$$...$$`, draws as math. `iv` finds a diagram by its
content, or by its extension when the diagram starts with front matter.

- `--mermaid-theme dark` draws a Mermaid diagram in dark colors, and any
  other theme draws it in light colors. `--mermaid-bg` sets its background.
- A Vega or Vega-Lite spec can read its data from a file, as in
  `"url": "data/sales.csv"`. `iv` reads such a file only from the directory
  of the spec and the directories under it. A path that leaves that
  directory, and a url with a scheme such as `https:`, are errors.
- `--zuzu-data DIR` reads the data from `DIR` instead, with the same rules.
  A spec that is not a file on disk, such as a file in an archive, reads data
  only from `DIR`.


## Documents

| Format                                                  | Extensions                                                        | Decoder     |
| ------------------------------------------------------- | ----------------------------------------------------------------- | ----------- |
| PDF and Adobe Illustrator, including password protected | `pdf` `ai`                                                        | `ivy-pdf`   |
| EPUB and kepub                                          | `epub` `kepub`                                                    | `ivy-epub`  |
| MOBI, PRC, AZW, AZW3 and AZW4                           | `mobi` `prc` `azw` `azw3` `azw4`                                  | `ivy-mobi`  |
| FictionBook, plain and zipped                           | `fb2` `fbz`                                                       | `ivy-fb2`   |
| Compiled HTML Help                                      | `chm`                                                             | `ivy-chm`   |
| DjVu                                                    | `djvu` `djv`                                                      | `ivy-djvu`  |
| XPS and OpenXPS                                         | `xps` `oxps`                                                      | `ivy-xps`   |
| Word                                                    | `docx` `dotx` `docm` `dotm`                                       | `ivy-docx`  |
| Word 97 to 2003                                         | `doc` `dot`                                                       | `ivy-msdoc` |
| Excel                                                   | `xlsx` `xltx` `xlsm` `xltm`                                       | `ivy-xlsx`  |
| Excel 97 to 2003                                        | `xls` `xlt`                                                       | `ivy-msxls` |
| PowerPoint                                              | `pptx` `potx` `ppsx` `pptm` `ppsm`                                | `ivy-pptx`  |
| PowerPoint 97 to 2003                                   | `ppt` `pps` `pot`                                                 | `ivy-msppt` |
| OpenDocument                                            | `odt` `ott` `odm` `ods` `ots` `odp` `otp` `odg` `otg` `odc` `odf` | `ivy-odf`   |
| RTF                                                     | `rtf`                                                             | `ivy-rtf`   |
| LaTeX and plain TeX                                     | `tex` `latex` `ltx`                                               | `ivy-latex` |
| CSV and TSV, as a table                                 | `csv` `tsv` `tab`                                                 | `ivy-csv`   |
| Pages, Keynote and Numbers, the preview                 | `pages` `key` `numbers`                                           | `ivy-iwork` |
| Visio, the preview                                      | `vsdx` `vsdm` `vstx` `vstm` `vssx` `vssm` `vsd` `vst` `vss`       | `ivy-vsdx`  |
| Publisher, the preview                                  | `pub`                                                             | `ivy-pub`   |
| Markdown, HTML and plain text                           | `md` `markdown` `mkd` `mdown` `html` `htm` `xhtml` `txt`          | `blitz`     |
| Comic book archives                                     | `cbz` `cbr` `cbt` `cb7`                                           | `archives`  |

[ivy][] draws documents, ebooks and page descriptions in Go.

- A page is drawn at `--dpi`, or at the size that it is shown at when that
  is smaller.
- A format with no pages, such as Visio, shows its preview.
- A document uses the fonts that it embeds, then the fonts of the system.
- If a document needs a password and `--password` does not give the right
  one, `iv` asks for it at the terminal, at most three times.
- A spreadsheet, such as a csv, xlsx, xls or ods file, is drawn in landscape
  on US Letter, unless the file gives its own orientation.
- The TeX engine of ivy sets a LaTeX or plain TeX document in the Go fonts,
  and its math in STIX Two Math. `iv` gives the engine no TeX distribution,
  so it reads no class, package, `\input` file or figure from the disk. The
  engine skips a command that it does not know, and draws the page without
  it.

[blitz][] lays out Markdown and HTML. It colors the code blocks of a Markdown
document with [transit][], in the colors of GitHub, for Bash, C, C++, Go,
HTML, Java, JavaScript, JSON, Python, Ruby, Rust, SQL and TypeScript. A block
in a dialect of SQL, such as `postgres` or `sqlite3`, is colored as SQL.
`--blitz-dark` draws a document in the dark colors of GitHub.


## Video and audio

| Format                                    | Extensions                                                                                                 | Decoder  |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------- | -------- |
| Video, one frame (needs `ffmpeg`)         | `mp4` `m4v` `mkv` `mov` `avi` `webm` `mpeg` `mpeg2` `mpg` `mpg2` `flv` `asf` `wmv` `3gp` `3g2` `mj2` `ogv` | `ffmpeg` |
| Audio, a card of its cover art and tags   | `mp3` `m4a` `m4b` `m4p` `flac` `ogg` `oga` `dsf` `aac`                                                     | `tag`    |

`-t` selects the time of the video frame, and `--animate` plays the video.
The audio card shows a waveform when `ffmpeg` is installed.

## Fonts, executables and contacts

| Format                                         | Extensions                                          | Decoder   |
| ---------------------------------------------- | --------------------------------------------------- | --------- |
| Fonts, as a preview                            | `ttf` `ttc` `otf` `otc` `woff` `woff2` `sfnt` `eot` | `fontimg` |
| The icons of a Windows executable              | `exe` `dll` `mui`                                   | `winres`  |
| vCard, as a business card with a QR code       | `vcf` `vcard`                                       | `vcard`   |

A font preview shows the name, the style and the version of the font, its
sample text, the alphabet, the digits, and pangrams at growing sizes. A font
of color emoji shows its emoji. [okage][] draws the preview, and reads every
format above, except an EOT that MicroType Express compresses. In a font
collection, `-p N` selects the face. `--font-weight N`, from 1 to 1000, and
`--font-italic` select another weight or italic, also on the axes of a
variable font.


## Arguments that are not files

| Argument                                    | Example                                                              | Decoder     |
| ------------------------------------------- | -------------------------------------------------------------------- | ----------- |
| `data:` URLs                                | `data:image/png;base64,iVBOR...`                                     | `data`      |
| `WIFI:` codes, as a QR code                 | `WIFI:S:mynetwork;T:WPA;P:secret;;`                                  | `qr`        |
| Other URIs that do something, as a QR code  | `mailto:`, `tel:`, `sms:`, `geo:`, `otpauth:`, `bitcoin:`, `magnet:` | `qr`        |
| `http://` and `https://` URLs               | A web page, or the image that the URL names                          | `blitz-url` |

`--fg`, `--bg` and `--border` set the colors and the border of a QR code.

## Any other file

`iv` searches any other file for an image in it, as the `binwalk` command
does, with the walker of [magic][]. It also searches the files of an archive
that it finds, and `-p N` selects one of the images. This draws the preview
of an Affinity file (`afdesign`, `afphoto`, `afpub`).

[zuzu]: https://github.com/xo/zuzu
[ivy]: https://github.com/xo/ivy
[blitz]: https://github.com/xo/blitz
[transit]: https://github.com/xo/transit
[okage]: https://github.com/xo/okage
[magic]: https://github.com/xo/magic
