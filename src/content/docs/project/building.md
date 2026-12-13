---
title: "Building"
description: "How to build iv from source on Linux, macOS and Windows, and how to leave out the parts that need a C compiler."
---

`iv` is cgo code, because the `blitz` decoder is. It draws Markdown, HTML
and web pages, and links fontconfig and freetype on Linux, and only the
libraries of the system on macOS and Windows. Every other decoder and
encoder is pure Go. `iv` needs Go 1.27 or later, a C compiler, and the
packages below.

With cgo off, `iv` builds with Go alone, with no C compiler and no package.
That build has no `blitz` decoder, so it draws no Markdown, HTML or web page,
and opens no `http` or `https` url. To leave blitz out with cgo on, build
with the tag `noblitz`:

```sh
$ CGO_ENABLED=0 go build .
$ go build -tags noblitz .
```

## Linux

```sh
$ sudo apt-get install -y build-essential libfontconfig-dev libfreetype-dev
```

## macOS

Install the command line tools of Xcode, which have the C compiler:

```sh
$ xcode-select --install
```

## Windows

Build in the UCRT64 environment of [MSYS2][msys2]. CI builds there, and
nothing tests MINGW64.

```sh
$ pacman -S mingw-w64-ucrt-x86_64-gcc
```


## Build commands

```sh
# build iv in the current directory
$ go build -o ./iv .

# draw each file in testdata/ with ./iv, as a smoke test
$ ./test.sh

# make a release build, which is versioned, stripped and packed
$ ./build.sh -v v0.1.0
```

`build.sh` writes to `build/<os>/<arch>/<version>/`. `-r` takes the version
from the latest tag, `-i` installs `iv`, `-b` builds and does not pack, and
`-a` builds for another architecture. A release is built for 64-bit
platforms only. To test a change, see [`CONTRIBUTING.md`](https://github.com/xo/iv/blob/main/CONTRIBUTING.md).

## Optional tools

The `ffmpeg` and `tag` decoders run `ffmpeg` and `ffprobe`, which come in
the same package. Without them, a video fails with `ffmpeg not in path`, and
an audio card has no waveform.

[msys2]: https://www.msys2.org/
