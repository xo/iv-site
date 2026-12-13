# Contributing

## Setup

You need Node.js 22.23.4 or later and pnpm 12.23.0.

```bash
pnpm install
pnpm run dev
```

The site uses pnpm only. `package.json` names pnpm in `devEngines`, so npm
refuses to install the packages or to run a script. `pnpm-lock.yaml` is the
only lock file, and `pnpm-workspace.yaml` holds the settings of pnpm.

## Change a page

The pages are the Markdown files of `src/content/docs`. [docs/CONTENT.md](docs/CONTENT.md) says how to write one and how the table of downloads is made.
The look is `src/styles/site.css`.

## Before you open a pull request

```bash
bash scripts/precommit.sh
```

The last line says whether the change passes. The check runs the check of the
repository files, prettier, `astro check`, the build, and a check of the built
site.

## Rules

- One pull request does one thing.
- A durable choice gets a decision in `docs/decisions/`.
- Known work goes in `docs/BACKLOG.md`, with the next `W` number.
- Never commit a password, a token, or the address of a private server.

## Agent skills

The repository carries one agent skill. A skill is a set of instructions that a
coding agent loads for a task. `simple-english` sets how prose is written. The
standing rules in [AGENTS.md](AGENTS.md) say when to load it.

`skills-lock.json` names the source of the skill. The `skills` command, a
package of the npm registry, writes that file, and version 1.7.0 is the one used
here. It writes the skill into two folders. Codex and the other agents read
`.agents/skills/<name>`, and Claude Code reads `.claude/skills/<name>`.

To add the skill or to update it, run this in the repository root:

```bash
pnpm dlx skills@1.7.0 add AminBlg/SimpleEnglish --skill simple-english --agent codex claude-code --copy -y
```

Keep `--copy`. Without it, the command writes `.claude/skills/<name>` as a
symbolic link. A Windows checkout writes a symbolic link as a text file, and
Claude Code then loads no skill and says nothing. `scripts/check-repo.mjs`
fails on a link, on a missing copy, and when the two folders differ. See D1.

`.claude/settings.local.json` holds the Claude Code permissions of one person.
The root `.gitignore` ignores it.
