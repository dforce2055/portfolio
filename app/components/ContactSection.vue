<script setup lang="ts">
import { links } from '~/data/content'

const c = useContent()
</script>

<template>
  <section id="contact" class="relative isolate scroll-mt-16 overflow-hidden py-24 sm:py-32">
    <div class="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div class="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-400/15 blur-3xl" />
    </div>

    <UContainer>
      <div v-reveal class="glass mx-auto max-w-3xl rounded-3xl p-8 text-center shadow-xl sm:p-12">
        <h2 class="text-base font-semibold leading-7 text-brand-500 dark:text-brand-400">{{ c.contact.tag }}</h2>
        <p class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{{ c.contact.title }}</p>
        <p class="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">{{ c.contact.p }}</p>

        <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
          <UButton :to="`mailto:${links.email}`" size="xl" icon="i-lucide-mail"
            class="bg-gradient-to-r from-brand-500 to-brand-400 font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5">
            {{ c.contact.email }}
          </UButton>
          <UButton :to="links.linkedin" target="_blank" size="xl" color="neutral" variant="outline" icon="i-lucide-linkedin">
            LinkedIn
          </UButton>
          <UButton :to="links.github" target="_blank" size="xl" color="neutral" variant="outline" icon="i-lucide-github">
            GitHub
          </UButton>
        </div>

        <p class="mt-8 text-sm text-slate-500 dark:text-slate-400">
          <a :href="links.agency" target="_blank" rel="noopener" class="underline decoration-brand-400/50 underline-offset-4 hover:text-brand-500 dark:hover:text-brand-400">
            {{ c.contact.agency }}
          </a>
        </p>
      </div>
    </UContainer>
  </section>
</template>
