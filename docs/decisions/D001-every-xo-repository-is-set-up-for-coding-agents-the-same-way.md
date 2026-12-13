# D1. Every xo repository is set up for coding agents the same way

Status: Decided.

On 2026-12-14 the maintainers asked for this site in the shape of
`chromedp/chromedp-site` and `xo/ivy-site`. That shape sets up a repository for coding agents in
the same way as the other repositories of `xo`, such as `xo/ivy-site`.

## The files

In the root:

- `README.md`, for a person who finds the project.
- `AGENTS.md`, which holds the rules for a coding agent.
- `CLAUDE.md`, which holds one line, `@AGENTS.md`, so that Claude Code reads the
  same rules. It is a file and not a symbolic link.
- `CONTRIBUTING.md`, for a person who changes the project, with the command that
  installs the agent skills.
- `skills-lock.json`, which names the source of the skill.
- `.gitignore`, which ignores `.claude/settings.local.json`.
- `.gitattributes`, which holds `* text=auto eol=lf`.

In `docs/`: `PLAN.md`, `BACKLOG.md`, `CONTENT.md`, `DEPLOY.md`, and `decisions/`
with one file for each decision and an index.

## The skill

This repository has no Go code, so it commits only `simple-english`, as an
ordinary folder in `.agents/skills/simple-english` and in
`.claude/skills/simple-english`. `scripts/check-repo.mjs` fails on a link, on a
missing copy and on two copies that differ.

## The standing rules

`AGENTS.md` opens with the two rules that are the same in every repository:
stage and do not commit until a maintainer says so, and load `simple-english`
before writing prose.
