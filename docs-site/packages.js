/** Where the organisation's Pages sites are served. */
export const ORIGIN = 'https://packages.druxtjs.org'

/*
 * Druxt's own packages that are documented outside druxtjs.org. One with a
 * Pages site has it under this domain, at the name of its repository.
 */
export const PACKAGES = [
  {
    name: '@druxt/example-tools',
    repo: 'druxt/example-tools',
    docs: `${ORIGIN}/example-tools/`,
    description:
      'The bar, guide, notes and component view that the Druxt example sites share.',
  },
  {
    name: '@druxt/dui',
    repo: 'druxt/dui',
    docs: 'https://github.com/druxt/dui#readme',
    description:
      'The Druxt interface for Nuxt 2: the theme, documentation layout and components of these sites.',
  },
  {
    name: 'druxt-auth',
    repo: 'druxt/druxt-auth',
    docs: 'https://github.com/druxt/druxt-auth#readme',
    description: 'Sign in to Drupal from a Druxt site, with OAuth.',
  },
]

/**
 * The sitemaps of the sites under this domain. A crawler reads robots.txt at
 * the root alone, so this site names them.
 */
export const SITEMAPS = PACKAGES.filter(({ docs }) =>
  docs.startsWith(`${ORIGIN}/`)
).map(({ docs }) => `${docs}sitemap.xml`)
