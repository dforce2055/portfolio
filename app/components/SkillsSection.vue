<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="skills" class="relative scroll-mt-16 bg-slate-50/70 py-24 dark:bg-white/[0.02] sm:py-32">
    <UContainer>
      <SectionHeading :tag="c.skills.tag" :title="c.skills.title" />

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="(group, i) in c.skills.groups" :key="group.name" v-reveal="{ delay: (i % 3) * 100 }" class="glass rounded-2xl p-6">
          <h3 class="text-sm font-semibold uppercase tracking-wide text-brand-500 dark:text-brand-400">{{ group.name }}</h3>
          <div class="mt-4 flex flex-wrap gap-2">
            <UBadge v-for="item in group.items" :key="item" color="neutral" variant="subtle">{{ item }}</UBadge>
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
