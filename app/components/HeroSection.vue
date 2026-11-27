<script setup lang="ts">
const c = useContent()
</script>

<template>
  <section id="hero" class="relative isolate overflow-hidden">
    <!-- Background accents -->
    <div class="grid-fade absolute inset-0 -z-10" aria-hidden="true" />
    <div class="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div class="animate-blob absolute -right-16 -top-24 h-[38rem] w-[38rem] rounded-full bg-brand-400/20 blur-3xl dark:bg-brand-400/25" />
      <div class="animate-blob absolute -left-24 top-40 h-[32rem] w-[32rem] rounded-full bg-sky-400/10 blur-3xl dark:bg-sky-500/20"
        style="animation-delay: -4s" />
      <div class="animate-blob absolute -bottom-32 left-1/3 h-[30rem] w-[30rem] rounded-full bg-cyan-300/10 blur-3xl dark:bg-cyan-500/10"
        style="animation-delay: -8s" />
    </div>

    <UContainer class="pb-20 pt-32 sm:pt-40 lg:flex lg:items-center lg:gap-x-12 lg:pb-28 lg:pt-44">
      <!-- Copy -->
      <div class="mx-auto max-w-2xl lg:mx-0 lg:flex-auto">
        <div class="animate-fade-in flex">
          <div class="glass flex items-center gap-x-3 rounded-full px-4 py-1.5 text-sm leading-6 text-slate-600 dark:text-slate-300">
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span class="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
            </span>
            <span class="font-medium">{{ c.hero.badge }}</span>
          </div>
        </div>

        <h1 class="animate-fade-up mt-8 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl"
          style="animation-delay: 80ms">
          {{ c.hero.lead }}
          <span class="text-gradient">{{ c.hero.highlight }}</span>
        </h1>

        <p class="animate-fade-up mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300"
          style="animation-delay: 160ms">
          {{ c.hero.p }}
        </p>

        <div class="animate-fade-up mt-10 flex flex-wrap items-center gap-4" style="animation-delay: 240ms">
          <UButton to="#projects" size="xl" trailing-icon="i-lucide-chevron-right"
            class="bg-gradient-to-r from-brand-500 to-brand-400 font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5">
            {{ c.hero.cta }}
          </UButton>
          <UButton to="#contact" size="xl" color="neutral" variant="outline" class="font-semibold transition-transform hover:-translate-y-0.5">
            {{ c.hero.ctaSecondary }}
          </UButton>
        </div>

        <dl class="animate-fade-up mt-14 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4"
          style="animation-delay: 320ms">
          <div v-for="s in c.stats" :key="s.label" class="flex flex-col">
            <dt class="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">{{ s.value }}</dt>
            <dd class="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{{ s.label }}</dd>
          </div>
        </dl>
      </div>

      <!-- Glass code window -->
      <div class="mt-16 sm:mt-20 lg:mt-0 lg:flex-shrink-0 lg:flex-grow">
        <div class="animate-float relative mx-auto max-w-md">
          <div class="animate-glow-pulse absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-500/40 to-sky-400/30 blur-2xl"
            aria-hidden="true" />

          <div class="glass overflow-hidden rounded-2xl shadow-2xl">
            <div class="flex items-center gap-2 border-b border-slate-200/40 px-4 py-3 dark:border-white/10">
              <span class="h-3 w-3 rounded-full bg-red-400/80" />
              <span class="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span class="h-3 w-3 rounded-full bg-green-400/80" />
              <span class="ml-3 text-xs font-medium text-slate-400 dark:text-slate-500">diego.perez.ts</span>
            </div>
            <div class="p-5 font-mono text-[13px] leading-6 text-slate-700 dark:text-slate-200">
              <p><span class="text-fuchsia-500 dark:text-fuchsia-400">const</span> <span class="text-sky-600 dark:text-sky-300">diego</span> = {</p>
              <p class="pl-4"><span class="text-brand-500 dark:text-brand-400">role</span>: <span class="text-emerald-600 dark:text-emerald-400">'Senior Full Stack Engineer'</span>,</p>
              <p class="pl-4"><span class="text-brand-500 dark:text-brand-400">backend</span>: [<span class="text-emerald-600 dark:text-emerald-400">'Node.js'</span>, <span class="text-emerald-600 dark:text-emerald-400">'Directus'</span>],</p>
              <p class="pl-4"><span class="text-brand-500 dark:text-brand-400">frontend</span>: [<span class="text-emerald-600 dark:text-emerald-400">'Vue'</span>, <span class="text-emerald-600 dark:text-emerald-400">'Nuxt'</span>],</p>
              <p class="pl-4"><span class="text-brand-500 dark:text-brand-400">data</span>: <span class="text-emerald-600 dark:text-emerald-400">'PostgreSQL'</span>,</p>
              <p class="pl-4"><span class="text-brand-500 dark:text-brand-400">ai</span>: <span class="text-purple-600 dark:text-purple-400">true</span>,</p>
              <p>}</p>
              <p class="mt-2 text-slate-400 dark:text-slate-500">{{ c.hero.codeComment }}</p>
            </div>
          </div>

          <div class="glass animate-float-slow absolute -left-8 -top-5 hidden rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 shadow-lg dark:text-slate-200 sm:block">
            SaaS
          </div>
          <div class="glass animate-float absolute -right-4 bottom-8 hidden rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 shadow-lg dark:text-slate-200 sm:block"
            style="animation-delay: -3s">
            AI · LLMs
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>
