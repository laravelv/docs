# Laravel V Docs

[![Docs](https://github.com/laravelv/docs/actions/workflows/deploy.yml/badge.svg)](https://github.com/laravelv/docs/actions/workflows/deploy.yml) [![Version](https://img.shields.io/github/v/tag/laravelv/docs)](https://github.com/laravelv/docs/releases)

The documentation site for [Laravel V](https://github.com/laravelv/laravel) —
same structure as the [Laravel Go docs](https://laravel.com/go/docs), written
for V: explicit routing, typed services, no globals.

- **Site:** <https://laravelv.github.io/docs> (GitHub Pages, auto-deployed on push to `main`)
- **Stack:** VitePress + custom Laravel-red theme, local search, dark mode, V grammar highlighting
- **Source:** [`docs/`](docs/) — one Markdown file per page, sidebar in [`docs/.vitepress/config.mts`](docs/.vitepress/config.mts)

```sh
npm install
npm run docs:dev      # local preview
npm run docs:build    # static build
```

See [AGENTS.md](AGENTS.md) for contribution rules. Framework-bundled copies
live in [`laravelv/framework/docs`](https://github.com/laravelv/framework/tree/main/docs).

## License

MIT — see [LICENSE](LICENSE).
