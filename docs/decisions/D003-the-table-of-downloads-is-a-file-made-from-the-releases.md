# D3. The table of downloads is a file made from the releases

Status: Decided.

On 2026-12-14 the maintainers asked that the site list the downloads of `iv`. A build that calls the GitHub API fails when GitHub is slow or limits the calls, and the page would change without a commit.

`pnpm run release` writes `src/data/release.json` from the latest release of `xo/iv`, and the table reads the file. The file is committed, so a build needs no network and a page changes
only with a commit. The cost is that someone must run the command after each release (W3).
