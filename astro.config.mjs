// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from "starlight-links-validator";

// SITE_URL is the address that the build is published at, https://iv.xoxo.sh by default (D6).
const site = process.env.SITE_URL ?? "https://iv.xoxo.sh";

export default defineConfig({
  site,
  trailingSlash: "ignore",
  output: "static",
  build: { format: "directory" },
  integrations: [
    starlight({
      title: "iv",
      description:
        "A command-line image viewer that draws images, vector graphics, diagrams, documents, ebooks, fonts and video frames in the terminal.",
      favicon: "/favicon.svg",
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/xo/iv" }],
      editLink: { baseUrl: "https://github.com/xo/iv-site/edit/main/" },
      customCss: ["./src/styles/site.css"],
      components: { Head: "./src/components/Head.astro" },
      head: [
        { tag: "meta", attrs: { property: "og:image", content: new URL("/og.png", site).href } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        {
          tag: "meta",
          attrs: {
            property: "og:image:alt",
            content: "A photograph, a flowchart and a Word document, drawn in a terminal by iv",
          },
        },
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
      ],
      // A link to a page that does not exist stops the build. llms.txt is an endpoint of src/pages/.
      plugins: [starlightLinksValidator({ exclude: ({ link }) => link === "/llms.txt" })],
      sidebar: [
        { label: "Get started", items: [{ autogenerate: { directory: "start" } }] },
        { label: "Guides", items: [{ autogenerate: { directory: "guides" } }] },
        { label: "Reference", items: [{ autogenerate: { directory: "reference" } }] },
        { label: "Project", items: [{ autogenerate: { directory: "project" } }] },
      ],
    }),
  ],
});
