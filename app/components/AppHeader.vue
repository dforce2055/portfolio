<script setup lang="ts">
const c = useContent()
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()

const other = computed(() => (locale.value === 'en' ? 'es' : 'en'))
const sections = ['projects', 'experience', 'skills', 'contact'] as const
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <div class="glass border-x-0 border-t-0">
      <UContainer class="flex h-16 items-center justify-between gap-4">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-3 font-semibold text-slate-900 dark:text-white">
          <span
            class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-500 to-brand-400 text-sm font-bold text-white shadow-glow">
            DP
          </span>
          <span class="hidden sm:inline">Diego Pérez</span>
        </NuxtLink>

        <nav class="hidden items-center gap-8 md:flex" aria-label="Main">
          <a v-for="s in sections" :key="s" :href="`#${s}`"
            class="text-sm font-medium text-slate-600 transition-colors hover:text-brand-500 dark:text-slate-300 dark:hover:text-brand-400">
            {{ c.nav[s] }}
          </a>
        </nav>

        <div class="flex items-center gap-1">
          <UButton :to="switchLocalePath(other)" color="neutral" variant="ghost" size="sm"
            icon="i-lucide-languages" :label="other.toUpperCase()" :aria-label="`Switch to ${other.toUpperCase()}`" />
          <UColorModeButton />
        </div>
      </UContainer>
    </div>
  </header>
</template>
