<template>
  <div>
    <!--
      The page opens with the repository's README, which is what a reader
      arriving on GitHub sees first, so the two cannot drift apart.
    -->
    <NuxtContent :document="document" />

    <PackageList />
  </div>
</template>

<script>
import { PACKAGES } from '../packages'

const SECTIONS = [
  {
    title: null,
    links: [{ text: 'Overview', to: '/' }],
  },
  {
    title: 'Packages',
    links: PACKAGES.map(({ name, docs }) => ({ text: name, href: docs })),
  },
]

export default {
  layout: 'docs',

  async asyncData({ $content, store, error }) {
    const documents = await $content().fetch()
    const document = documents.find((candidate) => candidate.slug === 'index')
    if (!document)
      return error({ statusCode: 404, message: 'No README to show' })

    store.commit('setDocsNav', {
      sections: SECTIONS,
      toc: document.toc || [],
    })

    return { document }
  },

  computed: {
    title: ({ $config }) => $config.docsTitle,
  },

  head() {
    return {
      title: this.title,
      // The landing page is the site, so it carries the site's name alone.
      // The template appends that name to every other page's title, and
      // without this the landing page is named twice over.
      titleTemplate: '%s',
    }
  },
}
</script>
