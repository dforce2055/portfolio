<script setup lang="ts">
const c = useContent()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-slate-200/70 py-8 dark:border-white/10">
    <UContainer class="flex flex-col items-center justify-between gap-2 text-sm text-slate-500 dark:text-slate-400 sm:flex-row">
      <p>© {{ year }} Diego Pérez · Pinamar, Buenos Aires, Argentina</p>
      <p>{{ c.footer }}</p>
    </UContainer>
  </footer>
</template>
