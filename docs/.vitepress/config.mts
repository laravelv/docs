import { defineConfig } from 'vitepress'
import vLang from './v.tmLanguage.json'

const sidebar = [
  {
    text: 'Getting Started',
    collapsed: false,
    items: [
      { text: 'Installation', link: '/getting-started/installation' },
      { text: 'Directory Structure', link: '/getting-started/directory-structure' },
      { text: 'Configuration', link: '/getting-started/configuration' },
      { text: 'Starter Kits', link: '/getting-started/starter-kits' },
      { text: 'Request Lifecycle', link: '/getting-started/lifecycle' },
      { text: 'Services', link: '/getting-started/services' },
    ],
  },
  {
    text: 'The Basics',
    collapsed: false,
    items: [
      { text: 'Routing', link: '/the-basics/routing' },
      { text: 'Middleware', link: '/the-basics/middleware' },
      { text: 'Controllers', link: '/the-basics/controllers' },
      { text: 'Requests', link: '/the-basics/requests' },
      { text: 'Responses', link: '/the-basics/responses' },
      { text: 'Views', link: '/the-basics/views' },
      { text: 'Validation', link: '/the-basics/validation' },
      { text: 'Logging', link: '/the-basics/logging' },
      { text: 'Errors', link: '/the-basics/errors' },
      { text: 'CSRF Protection', link: '/the-basics/csrf' },
    ],
  },
  {
    text: 'Digging Deeper',
    collapsed: true,
    items: [
      { text: 'Console', link: '/digging-deeper/console' },
      { text: 'Database', link: '/digging-deeper/database' },
      { text: 'Models', link: '/digging-deeper/orm' },
      { text: 'Migrations', link: '/digging-deeper/migrations' },
      { text: 'Seeders', link: '/digging-deeper/seeders' },
      { text: 'Factories', link: '/digging-deeper/factories' },
      { text: 'Queues', link: '/digging-deeper/queues' },
      { text: 'Workflows', link: '/digging-deeper/workflows' },
      { text: 'Events', link: '/digging-deeper/events' },
      { text: 'Broadcasting', link: '/digging-deeper/broadcasting' },
      { text: 'Cache', link: '/digging-deeper/cache' },
      { text: 'Filesystem', link: '/digging-deeper/filesystem' },
      { text: 'Mail', link: '/digging-deeper/mail' },
      { text: 'Notifications', link: '/digging-deeper/notifications' },
      { text: 'Sessions', link: '/digging-deeper/sessions' },
      { text: 'Task Scheduling', link: '/digging-deeper/scheduling' },
      { text: 'Concurrency', link: '/digging-deeper/concurrency' },
      { text: 'Testing', link: '/digging-deeper/testing' },
    ],
  },
  {
    text: 'Security',
    collapsed: true,
    items: [
      { text: 'Authentication', link: '/security/authentication' },
      { text: 'Authorization', link: '/security/authorization' },
      { text: 'Encryption', link: '/security/encryption' },
      { text: 'Hashing', link: '/security/hashing' },
    ],
  },
  {
    text: 'Frontend',
    collapsed: true,
    items: [
      { text: 'Inertia', link: '/frontend/inertia' },
      { text: 'Vite', link: '/frontend/vite' },
      { text: 'Templates', link: '/frontend/templates' },
    ],
  },
  {
    text: 'Packages',
    collapsed: true,
    items: [
      { text: 'Service Providers', link: '/packages/service-providers' },
      { text: 'Facades', link: '/packages/facades' },
      { text: 'Service Container', link: '/packages/container' },
      { text: 'Package Development', link: '/packages/development' },
      { text: 'Fuse (Circuit Breaker)', link: '/packages/fuse' },
    ],
  },
  {
    text: 'Tutorials',
    collapsed: true,
    items: [
      { text: 'Build a Blog in 30 Minutes', link: '/tutorials/blog' },
      { text: 'Building an API with Authentication', link: '/tutorials/api-auth' },
      { text: 'Background Jobs and Queues', link: '/tutorials/queues' },
      { text: 'Testing Laravel V Applications', link: '/tutorials/testing' },
      { text: 'PHP to V Migration Guide', link: '/tutorials/migration-guide' },
    ],
  },
]

export default defineConfig({
  title: 'Laravel V',
  description: 'A full-stack web framework for the V programming language.',
  base: '/docs/',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/docs/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#FF2D20' }],
    ['meta', { property: 'og:title', content: 'Laravel V Documentation' }],
    [
      'meta',
      {
        property: 'og:description',
        content: 'A full-stack web framework for ambitious V applications.',
      },
    ],
  ],

  markdown: {
    lineNumbers: true,
    // @ts-expect-error - custom TextMate grammar for V
    languages: [vLang],
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Laravel V Docs',

    nav: [
      { text: 'Home', link: 'https://laravelv.github.io/' },
      { text: 'Guide', link: '/getting-started/installation', activeMatch: '^/(getting-started|the-basics|digging-deeper|security|frontend|packages|tutorials)/' },
      {
        text: 'v0.7.1',
        items: [{ text: 'v0.7.1 (current)', link: '/' }],
      },
      { text: 'Benchmarks', link: 'https://github.com/laravelv/benchmark' },
    ],

    sidebar,

    search: { provider: 'local' },

    outline: { level: [2, 3], label: 'On this page' },

    socialLinks: [{ icon: 'github', link: 'https://github.com/laravelv/skeleton' }],

    footer: {
      message: 'Laravel V is open-sourced software licensed under the MIT license.',
      copyright: 'Laravel V Contributors · <a href="#top">Back to top</a>',
    },

    editLink: {
      pattern: 'https://github.com/laravelv/docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    lastUpdated: { text: 'Updated', formatOptions: { dateStyle: 'medium' } },
  },

  titleTemplate: ':title | Laravel V Documentation',

  transformPageData(pageData) {
    pageData.frontmatter.head ??= []
  },
})
