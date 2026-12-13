# D4. The pages load nothing from another host

Status: Decided.

On 2026-12-14 the maintainers decided that the site follows `xo/ivy-site`: no font, script, style, image or analytics comes from another host. The screenshots are files of `public/screenshots/`.
A link that a reader follows is not a load. `scripts/check-dist.mjs` fails the build of the site on a load from another host.
