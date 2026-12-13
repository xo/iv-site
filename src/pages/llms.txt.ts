// llms.txt: the index of the site for agents. See https://llmstxt.org.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

const groups: [string, string][] = [
  ["Get started", "start"],
  ["Guides", "guides"],
  ["Reference", "reference"],
  ["Project", "project"],
];

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("https://iv.xoxo.sh");
  const all = await getCollection("docs");
  const lines = [
    "# iv",
    "",
    "> iv is a command-line image viewer. It draws images, vector graphics, diagrams, documents, ebooks, fonts, video frames and the cover art of audio files in the terminal, with the Kitty, iTerm or Sixel graphics protocol, and it can write the result to a file.",
    "",
    "Facts for an agent: the source is https://github.com/xo/iv (MIT). Install with a release, `brew install xo/xo/iv`, the AUR package `iv-cli`, or `go install github.com/xo/iv@latest`. The command is `iv`.",
  ];
  for (const [label, dir] of groups) {
    const inGroup = all
      .filter((p) => p.id.startsWith(dir + "/"))
      .sort((a, b) => a.id.localeCompare(b.id));
    if (inGroup.length === 0) continue;
    lines.push("", `## ${label}`, "");
    for (const p of inGroup) {
      const desc = p.data.description ? `: ${p.data.description}` : "";
      lines.push(`- [${p.data.title}](${new URL("/" + p.id + "/", base)})${desc}`);
    }
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
