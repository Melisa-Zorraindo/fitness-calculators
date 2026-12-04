import { defineI18n } from 'sveltekit-i18n/kit';

export const config = {
  initLocale: 'en',
  loaders: [
    {
      locale: ['en', 'es'],
      namespace: ['common', 'nutrition', 'lift'],
      loader: async (
        { locale, namespace }: { locale: string, namespace: string }
      ) => (await import(`./translations/${locale}/${namespace}.json`)).default,
    },
  ],
};

export const { handle, load, use, get } = defineI18n(config, {
  preferredLocale: (event) => event.cookies?.get('lang'),
});
