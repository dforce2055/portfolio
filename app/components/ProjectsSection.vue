<script setup lang="ts">
const c = useContent()
const blocks = ['challenge', 'solution', 'result'] as const
</script>

<template>
  <section id="projects" class="relative scroll-mt-16 bg-slate-50/70 py-24 dark:bg-white/[0.02] sm:py-32">
    <UContainer>
      <SectionHeading :tag="c.projects.tag" :title="c.projects.title" :subtitle="c.projects.subtitle" />

      <!-- Featured case study -->
      <div v-reveal class="mb-20">
        <div class="glass relative overflow-hidden rounded-3xl p-6 shadow-xl sm:p-8 lg:p-10">
          <div class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl" aria-hidden="true" />

          <div class="relative flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div class="max-w-2xl">
              <span class="inline-flex items-center rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-500 dark:text-brand-400">
                {{ c.projects.caseLabel }}
              </span>
              <h3 class="mt-4 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">{{ c.projects.featured.title }}</h3>
              <p class="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">{{ c.projects.featured.description }}</p>
            </div>
            <div class="flex flex-wrap gap-2 md:max-w-[38%] md:justify-end">
              <UBadge v-for="tech in c.projects.featured.stack" :key="tech" color="neutral" variant="subtle">{{ tech }}</UBadge>
            </div>
          </div>

          <div class="relative mt-8 grid gap-4 sm:grid-cols-2">
            <a v-for="img in c.projects.featured.images" :key="img.name" :href="img.link" target="_blank" rel="noopener"
              class="group/img relative block overflow-hidden rounded-2xl ring-1 ring-slate-200/60 dark:ring-white/10">
              <img :src="img.img" :alt="img.name" loading="lazy"
                class="h-56 w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105 sm:h-64">
              <span class="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {{ img.name }}
                <UIcon name="i-lucide-arrow-up-right" class="h-3.5 w-3.5" />
              </span>
            </a>
          </div>

          <dl class="relative mt-10 grid gap-8 border-t border-slate-200/60 pt-8 dark:border-white/10 sm:grid-cols-3">
            <div v-for="key in blocks" :key="key">
              <dt class="text-xs font-semibold uppercase tracking-wide text-brand-500 dark:text-brand-400">{{ c.projects.blocks[key] }}</dt>
              <dd class="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{{ c.projects.featured[key] }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- Other projects -->
      <h3 v-reveal class="mb-8 text-2xl font-bold text-slate-900 dark:text-white">{{ c.projects.more }}</h3>
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <component :is="project.link ? 'a' : 'div'" v-for="(project, i) in c.projects.items" :key="project.key"
          v-reveal="{ delay: (i % 3) * 100 }" :href="project.link" :target="project.link ? '_blank' : undefined"
          :rel="project.link ? 'noopener' : undefined"
          class="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-glow dark:border-white/10 dark:bg-white/[0.03]">
          <div class="relative h-44 overflow-hidden">
            <img v-if="project.image" :src="project.image" :alt="project.title" loading="lazy"
              class="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105">
            <div v-else-if="project.logo"
              class="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-8 dark:from-slate-100 dark:to-slate-300">
              <img :src="project.logo" :alt="project.title" loading="lazy"
                class="max-h-full max-w-[60%] object-contain transition-transform duration-500 group-hover:scale-110">
            </div>
            <div v-else
              class="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-brand-500 via-brand-600 to-sky-500">
              <div class="absolute inset-0 opacity-[0.15]"
                style="background-image: radial-gradient(circle at center, #fff 1.5px, transparent 1.5px); background-size: 18px 18px;"
                aria-hidden="true" />
              <UIcon :name="project.icon || 'i-lucide-code-xml'"
                class="relative h-16 w-16 text-white/90 transition-transform duration-500 group-hover:scale-110" />
            </div>
            <span v-if="project.link"
              class="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-brand-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-night-800/90 dark:text-brand-400">
              <UIcon name="i-lucide-arrow-up-right" class="h-4 w-4" />
            </span>
          </div>
          <div class="flex flex-1 flex-col p-6">
            <p class="text-xs font-semibold uppercase tracking-wide text-brand-500 dark:text-brand-400">{{ project.tag }}</p>
            <h4 class="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{{ project.title }}</h4>
            <p class="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{{ project.description }}</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <UBadge v-for="tech in project.stack" :key="tech" color="neutral" variant="subtle" size="sm">{{ tech }}</UBadge>
            </div>
          </div>
        </component>
      </div>
    </UContainer>
  </section>
</template>
