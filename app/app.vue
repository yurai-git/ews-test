<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtLoadingIndicator />
    <UHeader :title="t('header.title')" :toggle="false"/>
    <UMain>
      <NuxtPage />
    </UMain>
    <UFooter>
      <UNavigationMenu class="overflow-x-auto" :items="footerItems" />
    </UFooter>
  </UApp>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { t } = useI18n()
const footerItems = ref<NavigationMenuItem[]>([
  {
    label: t('footer.navigation.structure'),
    to: 'https://www.tele.soumu.go.jp/horei/law_honbun/72103000.html',
    target: '_blank',
  },
  {
    label: t('footer.navigation.baer'),
    to: 'https://laws.e-gov.go.jp/law/325M50080000010',
    target: '_blank',
  },
  {
    label: t('footer.navigation.rsor'),
    to: 'https://laws.e-gov.go.jp/law/325M50080000017',
    target: '_blank',
  },
])

useHead({
  title: t('app.title'),
  meta: [
    { name: 'description', content: t('app.description') },
  ],
  link: [
    { rel: 'alternate', hreflang: 'x-default', href: '/' },
    { rel: 'alternate', hreflang: 'en', href: '/en' },
    { rel: 'alternate', hreflang: 'ja', href: '/ja' },
  ],
})
</script>
