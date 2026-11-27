/**
 * v-reveal — scroll-triggered reveal animation.
 *   <div v-reveal>...</div>
 *   <div v-reveal="{ delay: 150 }">...</div>
 *
 * Registered on server and client so SSR does not break on the directive.
 */
export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.server) {
    nuxtApp.vueApp.directive('reveal', { getSSRProps: () => ({ class: 'reveal' }) })
    return
  }

  const delays = new WeakMap<Element, number>()
  let observer: IntersectionObserver | null = null

  const getObserver = () => {
    if (observer) return observer
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          window.setTimeout(() => el.classList.add('is-visible'), delays.get(el) ?? 0)
          observer?.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    return observer
  }

  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement, binding) {
      el.classList.add('reveal')
      delays.set(el, Number(binding.value?.delay ?? 0))
      getObserver().observe(el)
    },
    unmounted(el: HTMLElement) {
      observer?.unobserve(el)
    },
  })
})
