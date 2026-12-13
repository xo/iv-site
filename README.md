# iv-site

The site at [iv.xoxo.sh](https://iv.xoxo.sh). It is the documentation of [iv](https://github.com/xo/iv), a command-line image viewer that draws images, vector graphics,
diagrams, documents, ebooks, fonts and video frames in the terminal. It has the install page with the downloads of the latest release, the guides, the list of formats,
and the pages about the build and the speed.

It is built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), in the shape of
[ivy-site](https://github.com/xo/ivy-site) and [chromedp-site](https://github.com/chromedp/chromedp-site), and published to GitHub Pages. The pages load nothing from another host.

## Run it

You need Node.js 22.23.4 or later and pnpm 12.23.0.

```bash
pnpm install
pnpm run dev
```

## After a release of iv

```bash
pnpm run release
```

This writes `src/data/release.json`, the file that the table of downloads reads. Commit the file. [docs/DEPLOY.md](docs/DEPLOY.md) has the rest.

## More

- [CONTRIBUTING.md](CONTRIBUTING.md) says how to set up and check a change.
- [docs/](docs/) holds the plan, the deploy notes and the decisions.
- [AGENTS.md](AGENTS.md) holds the rules for coding agents.

The code is under the [MIT license](LICENSE).
