import { ORIGIN, PACKAGES, SITEMAPS } from './packages'

/*
 * The landing page for the documentation sites of Druxt's own packages. How it
 * looks comes from @druxt/dui, as it does for the sites it links to.
 */

// The repository's social card, which the Docs workflow asks GitHub for. A
// build with none has no picture for a link to the site.
const card = process.env.DOCS_OG_IMAGE

export default {
  target: 'static',
  ssr: true,

  publicRuntimeConfig: {
    docsTitle: 'Druxt packages',
    docsTagline: 'Documentation for the packages around Druxt.',
    docsRepoUrl: 'https://github.com/druxt',
    docsBadges: [],
    docsLinks: [
      { text: 'GitHub', icon: 'github', href: 'https://github.com/druxt' },
      { text: 'Discord', icon: 'discord', href: 'https://discord.druxtjs.org' },
    ],
  },

  head: {
    titleTemplate: '%s - Druxt packages',
    htmlAttrs: { lang: 'en' },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content: 'Documentation for the packages around Druxt.',
      },
      ...(card
        ? [
            { property: 'og:image', content: card },
            { name: 'twitter:card', content: 'summary_large_image' },
          ]
        : []),
    ],
    script: [
      {
        // The theme is set before the first paint, so a reader who prefers
        // dark does not see a white page first.
        hid: 'druxt-theme-init',
        innerHTML:
          "(function(){try{var k='druxt-color-mode';var p=localStorage.getItem(k)||'system';var v=p==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):p;document.documentElement.setAttribute('data-theme',v)}catch(e){}})()",
      },
    ],
    __dangerouslyDisableSanitizersByTagID: {
      'druxt-theme-init': ['innerHTML'],
    },
  },

  // No @nuxt/postcss8: its css-loader brings in webpack 5, and Nuxt 2 builds
  // with webpack 4.
  buildModules: ['@nuxtjs/tailwindcss', '@nuxtjs/color-mode'],

  components: true,

  colorMode: {
    classSuffix: '',
    dataValue: 'theme',
    storageKey: 'druxt-color-mode',
  },

  // @druxt/dui before @nuxt/content, which parses every file while it starts.
  // A hook from a module after it would never run.
  modules: [
    [
      '@druxt/dui',
      {
        repoUrl: 'https://github.com/druxt/druxt.github.io',
        gitRef: 'main',
        siteUrl: ORIGIN,
        sitemaps: SITEMAPS,
        llmsSections: [
          {
            title: 'Packages',
            links: PACKAGES.map(({ name, docs, description }) => ({
              text: name,
              href: docs,
              notes: description,
            })),
          },
        ],
      },
    ],
    '@nuxt/content',
  ],

  generate: { fallback: '404.html' },
}
