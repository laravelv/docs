# Laravel V Documentation

Source for the Laravel V docs site — VitePress, Laravel Go structure,
deployed to GitHub Pages at <https://laravelv.github.io/docs>.

## Develop

```sh
npm install
npm run docs:dev     # hot-reload at localhost:5173/docs/
npm run docs:build   # static output in docs/.vitepress/dist
```

## Add or Edit a Page

1. Put the file in the right section (`docs/getting-started/`,
   `the-basics/`, `digging-deeper/`, `security/`, `frontend/`,
   `packages/`, `tutorials/`).
2. Start with frontmatter: `title` + `description`.
3. Structure: `# Title`, intro, code examples (` ```v ` fences), config
   details, `Next:` cross-links at the bottom.
4. Register it in `docs/.vitepress/config.mts` sidebar (same section order).
5. Code examples must compile against the pinned framework where they show
   framework APIs — keep the V idioms (accessors, `or` blocks,
   `Validatable`).

## Conventions

- One concept per page; link, don't duplicate. Cross-group links use
  relative paths (`../digging-deeper/testing.md`).
- The `PageFeedback` widget, search, TOC, dark mode, copy buttons, and
  version selector are theme-global — do not add them per page.
- V syntax highlighting comes from `docs/.vitepress/v.tmLanguage.json`;
  extend the grammar there, not inline.
- Versions: `docs/public/versions.json` lists shipped versions (v0.7.1 now).
  To cut a new major version: snapshot `docs/` per the VitePress
  [multi-version pattern](https://vitepress.dev/guide/multi-version),
  add the entry + a nav item in `config.mts`, and deploy.
- Never document APIs that don't exist. Mark gaps explicitly with a
  `> **Status:**` note — see `the-basics/csrf.md` for the pattern.
