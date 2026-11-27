<script setup lang="ts">
defineProps<{ tag: string, title: string, subtitle?: string }>()
</script>

<template>
  <div v-reveal class="mx-auto mb-16 max-w-2xl text-center">
    <h2 class="text-base font-semibold leading-7 text-brand-500 dark:text-brand-400">{{ tag }}</h2>
    <p class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{{ title }}</p>
    <p v-if="subtitle" class="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">{{ subtitle }}</p>
  </div>
</template>
