---
title: "Using iv"
description: "The commands of iv, from drawing a file to writing one, with the options you use most."
---

```sh
# draw a file, or each file in a directory
$ iv /path/to/image_or_directory

# draw a remote image or web page
$ iv https://example.com/image.png

# draw the QR code of a WIFI code, or the image of a data: URL
$ iv 'WIFI:S:mynetwork;T:WPA;P:secret;;'

# draw page 4 of a document, an ebook or a comic archive
$ iv -p 4 /path/to/document.pdf

# play an animated gif, a lottie or a video
$ iv --animate /path/to/clip.webm

# play it again and again, until control-c
$ iv --loop /path/to/animation.gif

# write a file instead, in the format of its extension
$ iv --out out.webp /path/to/image.heic

# show how a file was decoded, with all of its metadata
$ iv -v /path/to/photo.jpg

# list the decoders, the encoders and the file extensions
$ iv --list

# show every option
$ iv --help
```

`iv` finds the protocol of the terminal by asking the terminal, so it works
over SSH and in tmux. In tmux, the Kitty and iTerm protocols need the
`allow-passthrough` option of tmux. To choose the protocol yourself, set
`TERM_GRAPHICS` to `kitty`, `iterm` or `sixel`.

`-v` writes to stderr how `iv` found, decoded, scaled and encoded each file,
and all of the metadata of an image file: each Exif, IPTC and XMP tag, the
text chunks of a png, the comments of a jpeg or a gif, and the name of an
ICC profile. The tags include the GPS position of a photo, when it has one.
