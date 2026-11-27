import { content } from '~/data/content'

/** Page copy for the active locale. */
export const useContent = () => {
  const { locale } = useI18n()
  return computed(() => content[locale.value as keyof typeof content] ?? content.en)
}
