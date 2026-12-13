# Content

## The pages

A page is a Markdown file of `src/content/docs`. Its frontmatter has a `title` and a `description`, and the sidebar lists the files of each folder in the order of their names
(`autogenerate` in `astro.config.mjs`). The folders are `start`, `guides`, `reference` and `project`.

The first pages were taken from the README of `xo/iv` on 2026-12-14 (D2). From then on they are edited here, and a change of the README does not reach them by itself (W6).

Before you write a command or an option, check it against `iv --help` and the README of `xo/iv`. A page must not promise what `iv` does not do.

## The table of downloads

The install page shows the files of the latest release of `xo/iv`. `src/components/Downloads.astro` reads `src/data/release.json`, and `pnpm run release` writes that file from the
GitHub API (D3). The build never calls GitHub. After a release, run the command and commit the file. If the name of the files changes, change the pattern in
`scripts/update-release.mjs`.

## Links

- A link to another page of the site starts with `/` and ends with `/`. The build fails on a link to a page that does not exist.
- A link to another host opens in the same tab, as in any documentation site. Link to the site of a project when it has one, and to its repository when it has not.

## The picture for social networks

`public/og.png` is made by `pnpm run og` from three screenshots of `public/screenshots/`. Make it again after a change to them.
