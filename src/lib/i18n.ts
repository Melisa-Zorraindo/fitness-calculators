import { browser } from '$app/env';
import type { Config } from 'sveltekit-i18n';
import { defineI18n } from 'sveltekit-i18n/kit';

export const config = {
  initLocale: 'en',
  translations: {
    en: { 'lang.en': 'English', 'lang.es': 'Español' },
    es: { 'lang.en': 'Inglés', 'lang.es': 'Español' },
  },
  loaders: [
    {
      locale: ['en', 'es'],
      namespace: ['common', 'nutrition', 'lift'],
      loader: async (
        { locale, namespace }: { locale: string, namespace: string }
      ) => (await import(`./translations/${locale}/${namespace}.json`)).default,
    },
  ],
} satisfies Config;

export const { handle, load, use, get } = defineI18n(config, {
  preferredLocale: () => (browser ? localStorage.getItem('lang') : undefined)
});
