// Checks the files of the repository (D1). It checks that:
//   - CLAUDE.md is a file that imports AGENTS.md,
//   - the root holds only the four documents and LICENSE as Markdown and licence files,
//   - every document of docs/ is a row of the table of AGENTS.md,
//   - the skills in .agents/skills and .claude/skills are copies, not links, and are equal,
//   - every decision has a row in docs/decisions/README.md, and every row has a file.
//
//   node scripts/check-repo.mjs

import { lstat, readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const problems = [];
const read = (path) => readFile(join(root, path), "utf8");

// CLAUDE.md
const claude = await lstat(join(root, "CLAUDE.md"));
if (claude.isSymbolicLink()) problems.push("CLAUDE.md is a link, and must be a file");
if ((await read("CLAUDE.md")).trim() !== "@AGENTS.md")
  problems.push("CLAUDE.md must hold only @AGENTS.md");

// The root
const rootFiles = (await readdir(root)).filter(
  (name) => /\.(md|txt)$/i.test(name) || name === "LICENSE"
);
const allowed = new Set(["README.md", "AGENTS.md", "CLAUDE.md", "CONTRIBUTING.md", "LICENSE"]);
for (const name of rootFiles) {
  if (!allowed.has(name)) problems.push(`the root holds ${name}: put it under docs/`);
}

// The table of AGENTS.md
const agents = await read("AGENTS.md");
for (const name of await readdir(join(root, "docs"), { withFileTypes: true })) {
  if (name.isFile() && !agents.includes(`docs/${name.name}`)) {
    problems.push(`docs/${name.name} is not in the table of AGENTS.md`);
  }
}

// The skills
async function files(dir) {
  const out = new Map();
  async function walk(path, prefix) {
    for (const entry of await readdir(path, { withFileTypes: true })) {
      const full = join(path, entry.name);
      const rel = join(prefix, entry.name);
      if (entry.isSymbolicLink()) problems.push(`${full} is a link, and must be a copy`);
      else if (entry.isDirectory()) await walk(full, rel);
      else out.set(rel, await readFile(full, "utf8"));
    }
  }
  await walk(dir, "");
  return out;
}
const agentSkills = await readdir(join(root, ".agents/skills"));
const claudeSkills = await readdir(join(root, ".claude/skills"));
if (agentSkills.join() !== claudeSkills.join())
  problems.push("the two folders of skills hold different skills");
for (const skill of agentSkills) {
  const a = await files(join(root, ".agents/skills", skill));
  const c = await files(join(root, ".claude/skills", skill)).catch(() => new Map());
  if (a.size !== c.size || [...a].some(([name, text]) => c.get(name) !== text)) {
    problems.push(`the two copies of the skill ${skill} differ`);
  }
}

// The decisions
const dir = join(root, "docs/decisions");
const decisionFiles = (await readdir(dir)).filter((name) => /^D\d{3}-.+\.md$/.test(name));
const index = await readFile(join(dir, "README.md"), "utf8");
const rows = [...index.matchAll(/\]\((D\d{3}-[^)]+\.md)\)/g)].map((match) => match[1]);
for (const name of decisionFiles)
  if (!rows.includes(name)) problems.push(`${name} has no row in the index`);
for (const name of rows)
  if (!decisionFiles.includes(name)) problems.push(`the index names ${name}, which does not exist`);

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(
  `ok: ${decisionFiles.length} decisions, ${agentSkills.length} skill, root and docs in order`
);
