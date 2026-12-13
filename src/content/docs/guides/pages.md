---
title: "Pages"
description: "How to choose one image from a file that holds several, such as a page, a frame or an icon."
---

A file with more than one image shows one of them, and `-p N` selects it.
That is a page of a document, an ebook or a comic archive, an icon in an icon
file, a face in a font collection, a frame of an animation, or an image of a
heic or avif file that holds several, such as a burst of photos. Without `-p`, a
heic or avif file shows its primary image. A dynamic wallpaper of macOS is a
heic file with an image for each time of the day, or for the light and the
dark appearance, and `-v` says which one the page is. A Markdown or HTML
document that is taller than the terminal is cut into pages of the size of
the terminal. Without `-p`, an animation shows its first frame.
