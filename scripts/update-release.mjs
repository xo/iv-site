// Writes src/data/release.json, the latest release of xo/iv, for the table of downloads. The
// build reads the file and does not call GitHub (D3). Run it after each release of iv, then
// commit the file:
//
//   pnpm run release

import { writeFile } from "node:fs/promises";

const res = await fetch("https://api.github.com/repos/xo/iv/releases/latest", {
  headers: { Accept: "application/vnd.github+json" },
});
if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
const rel = await res.json();

// A file is named iv-<version>-<os>-<arch>.<tar.bz2|zip>.
const pattern = /^iv-[^-]+-(darwin|linux|windows)-([a-z0-9]+)\.(tar\.bz2|zip)$/;
const order = { linux: 0, darwin: 1, windows: 2 };
const assets = rel.assets
  .map((a) => {
    const m = pattern.exec(a.name);
    return m && { name: a.name, os: m[1], arch: m[2], size: a.size, url: a.browser_download_url };
  })
  .filter(Boolean)
  .sort((a, b) => order[a.os] - order[b.os] || a.arch.localeCompare(b.arch));
if (assets.length === 0) throw new Error("the release has no file that this script knows");

const data = {
  tag: rel.tag_name,
  date: rel.published_at.slice(0, 10),
  url: rel.html_url,
  assets,
};
await writeFile(
  new URL("../src/data/release.json", import.meta.url),
  JSON.stringify(data, null, 2) + "\n"
);
console.log(`${data.tag}: ${assets.length} files`);
