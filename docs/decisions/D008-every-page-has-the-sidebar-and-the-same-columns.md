# D8. Every page has the sidebar and the same columns

Status: Decided.

On 2026-12-19 the maintainers decided that every `xo` site has one layout, the layout of `usql.app` and `hail.xoxo.sh`. On iv-site this means:

1. Every page has the sidebar, and on a phone every page has the menu button. The home page does not use the `splash` template of Starlight.
2. The content of every page starts at the same left edge and is 50rem wide. A page with no table of contents, such as the home page, keeps the place of the table empty.
3. The table of contents at the right is 14rem wide (`--iv-toc-width`). Starlight gives it half of the free width.
4. On the home page, the logo is above the tagline, at the left edge of the content. iv has no logo yet (W4), so the hero holds only the title, the tagline and the buttons.
5. No page scrolls sideways on a phone.
6. No page has an "Edit page" link.

The rules are in `src/styles/site.css`. They come from `usql-site`, without its colors. When iv gets a full logo, it takes the place of the title at the top left, with `logo: { src, replacesTitle: true }` in `astro.config.mjs`.
