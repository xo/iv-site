---
title: "Animating"
description: "How to play an animation or a video in the terminal, and the modes that send frames to it."
---

`-a` or `--animate` plays an animation or a video, and `-l` or
`--loop` plays it again and again until you press control-c. Each one takes
exactly one file, and draws to the terminal only, so neither goes with
`--out`. `iv` clears the screen, writes the file name at the top, and plays
the frames under it.

| Format                      | What it plays                                                       |
| --------------------------- | ------------------------------------------------------------------- |
| Animated GIF, PNG and WebP  | Each frame, at the delays of the file, for at most a minute         |
| Animated JPEG XL            | Each frame, at the delays of the file, for at most a minute         |
| HEIC and AVIF sequences     | Each frame, at the delays of the file, for at most a minute         |
| Lottie, including dotLottie | The timeline, at the frame rate of the file, for at most a minute   |
| Video (needs `ffmpeg`)      | The whole video, at its own speed, at most 30 frames a second       |

`--fps N` shows each frame for `1/N` of a second, and implies `--animate`.

Each frame has a time at which it is due. A video frame that is not ready
when the next frame is due is dropped, so the video keeps its own length on
a slow terminal. A frame of any other animation that is late is drawn late,
so such an animation can play more slowly, but it shows each frame. A frame
with no delay in its file is shown for a tenth of a second.

`--animate-mode` selects how the frames go to the terminal:

| Mode     | What it does                                                                  |
| -------- | ----------------------------------------------------------------------------- |
| `auto`   | The default. `stream` on kitty and Ghostty 1.4.0 or later, and else `frames`  |
| `stream` | Draws the frames into one image, which keeps two frames in the terminal       |
| `kitty`  | Sends all the frames once, and the terminal plays them and keeps them all     |
| `frames` | Draws a new image for each frame                                              |

`stream` and `kitty` need the Kitty protocol. A mode other than `auto`
implies `--animate`. `kitty` sends nothing again for `--loop`, but a large
animation does not fit in the memory of the terminal.

A file with only one frame, such as a jpeg, is not animated, and
`--animate` says so.
