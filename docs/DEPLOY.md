# Deploy

The site is the folder `dist/` that `pnpm run build` makes. It is plain files, and any static host serves it.

## The build

```bash
pnpm install --frozen-lockfile
pnpm run build
```

| Variable   | What it sets                                                         | Default              |
| ---------- | -------------------------------------------------------------------- | -------------------- |
| `SITE_URL` | the address of the site, for the canonical link and the social cards | `https://iv.xoxo.sh` |

## GitHub Pages

`.github/workflows/site.yml` runs `scripts/precommit.sh` for every push and pull request. On `main`, it then publishes `dist/` to GitHub Pages, when the variable `PAGES_ENABLED`
of the repository is `true`. Pages uses the build type "GitHub Actions", as the other sites of `xo` do. The infrastructure repository of the maintainers makes the repository, turns on
Pages, sets the custom domain and the DNS record (D6).

- `public/CNAME` holds `iv.xoxo.sh`, the custom domain of GitHub Pages.
- The DNS record is a CNAME from `iv.xoxo.sh` to `xo.github.io`, not proxied by Cloudflare, because GitHub must see its own address to make the certificate.
- "Enforce HTTPS" in the settings of Pages sends `http` to `https`. GitHub makes it available when the certificate is ready.
