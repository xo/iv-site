# Rules for agents working on iv-site

This repository is the site of [iv](https://github.com/xo/iv), a command-line image viewer. It is a static site built with Astro and Starlight, in the shape of
`xo/ivy-site` and `chromedp/chromedp-site`. Its pages are Markdown files in this repository. This file holds the rules that an agent can break without noticing.
The reasons are in the documents listed below.

## Standing rules

These hold in every `xo` repository, for every coding agent (D1).

1. Stage changes for review. Commit and push only when a maintainer says so.
2. Load the `simple-english` skill before you write any text that a person reads: a page of the site, a document, a code comment, an error message or a commit message.
   Follow it for that text.

`CLAUDE.md` holds one line that imports this file, so that Claude Code and every other agent read the same rules. Edit this file, not that one.

## Which document to read

| Task                                                   | Document                                             |
| ------------------------------------------------------ | ---------------------------------------------------- |
| Writing or changing a page, and the table of downloads | [docs/CONTENT.md](docs/CONTENT.md)                   |
| Building and publishing the site, and the DNS          | [docs/DEPLOY.md](docs/DEPLOY.md)                     |
| What the site holds, and the questions still open      | [docs/PLAN.md](docs/PLAN.md)                         |
| Planned work, and how to cite it                       | [docs/BACKLOG.md](docs/BACKLOG.md)                   |
| Why something is the way it is                         | [docs/decisions/README.md](docs/decisions/README.md) |
| Setting up, checking a change, and the agent skills    | [CONTRIBUTING.md](CONTRIBUTING.md)                   |
| What the repository is, for a person                   | [README.md](README.md)                               |

A document that is not in this table does not exist. If you find one, either add a row for it or delete it.

## Hard rules

1. Do not edit generated files. `public/og.png` is made by `scripts/make-og.mjs`, and `src/data/release.json` by `scripts/update-release.mjs`. Change the source, then run
   `pnpm run og` or `pnpm run release`.

2. A page is a `.md` file of `src/content/docs`. The home page and the install page are `.mdx`, because they use HTML and a component. A page holds no command
   or option that `iv` does not have. Check each one against the README of `xo/iv` and the output of `iv --help` (D2).

3. The table of downloads is made from `src/data/release.json` and nothing else. Never write a file name or a version into a page by hand (D3).

4. The pages load nothing from another host: no font, script, style, image or analytics. A link that a reader follows is fine. `scripts/check-dist.mjs` checks the
   built site (D4).

5. A page says only what is true now. Do not write the commands of the apt or RPM repositories until a package is published there (D7).

6. The repository root holds the documents `README.md`, `AGENTS.md`, `CLAUDE.md` and `CONTRIBUTING.md`, and the file `LICENSE`. Every other document goes under `docs/` (D1).

7. Backlog identifiers are append only. Never reuse a `W` number and never renumber one. See the rules at the top of `docs/BACKLOG.md`.

8. The site uses pnpm only. Never run npm or npx in it, and never commit `package-lock.json`. Versions are exact (`saveExact` in `pnpm-workspace.yaml`),
   and `pnpm-lock.yaml` is committed.

## Writing

The pages and the documents are written in plain English. Short sentences, active voice, no semicolons, and no em dashes. State the fact rather than its importance.

Do not name a maintainer in a page, a document or a comment. Write "the maintainers" for a decision that was made, with its date, and "a maintainer" for a rule or for something still to decide.

## The local check

```bash
bash scripts/precommit.sh
```

It runs the check of the repository files, prettier, `astro check`, the build, and the check of the built site, and prints one verdict on its last line.
