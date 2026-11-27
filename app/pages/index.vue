<script setup lang="ts">
const c = useContent()
const { locale } = useI18n()

useHead({ htmlAttrs: { lang: locale } })
useSeoMeta({
  title: () => c.value.seo.title,
  description: () => c.value.seo.description,
  ogTitle: () => c.value.seo.title,
  ogDescription: () => c.value.seo.description,
})
</script>

<template>
  <div>
    <AppHeader />
    <main>
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>
    <AppFooter />
  </div>
</template>
