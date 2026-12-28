<template>
  <section aria-labelledby="packages">
    <h2 id="packages">Packages</h2>

    <ul class="package-grid grid gap-4 sm:grid-cols-2 list-none p-0 m-0">
      <li
        v-for="item in packages"
        :key="item.name"
        class="card card-bordered bg-base-100 h-full"
      >
        <div class="card-body gap-3 p-5">
          <h3 class="card-title text-base m-0">
            <a :href="item.docs" class="link link-hover">{{ item.name }}</a>
          </h3>
          <p class="text-sm opacity-80 m-0">{{ item.description }}</p>
          <div class="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <a :href="item.docs" class="link link-hover">Documentation</a>
            <a :href="`https://github.com/${item.repo}`" class="link link-hover"
              >Source</a
            >
            <a
              :href="`https://www.npmjs.com/package/${item.name}`"
              class="link link-hover"
              >npm</a
            >
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>

<script>
import { PACKAGES } from '../packages'

export default {
  data: () => ({ packages: PACKAGES }),
}
</script>

<style scoped>
/* The theme draws a list's bullet as ::before, which list-none leaves. */
.package-grid > li::marker,
.package-grid > li::before {
  content: none;
}

/* Its spacing for a list and a heading in running text doesn't fit a card. */
.prose .package-grid > li {
  margin: 0;
  padding: 0;
}
.prose .package-grid h3 {
  margin: 0;
}
</style>
