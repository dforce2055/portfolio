<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="experience" class="relative scroll-mt-16 py-24 sm:py-32">
    <UContainer>
      <SectionHeading :tag="c.experience.tag" :title="c.experience.title" />

      <ol class="relative mx-auto max-w-3xl border-l border-slate-200 dark:border-white/10">
        <li v-for="(job, i) in c.experience.items" :key="job.org" v-reveal="{ delay: Math.min(i, 3) * 80 }" class="relative pb-10 pl-8 last:pb-0">
          <span class="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-brand-400 shadow-glow" aria-hidden="true" />
          <p class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{{ job.period }}</p>
          <h3 class="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
            {{ job.role }} <span class="text-brand-500 dark:text-brand-400">· {{ job.org }}</span>
          </h3>
          <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{{ job.text }}</p>
        </li>
      </ol>
    </UContainer>
  </section>
</template>
