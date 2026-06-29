import { getRequestConfig } from 'next-intl/server';
import en from './messages/en.json';
import ar from './messages/ar.json';

const messages = { en, ar } as const;

export default getRequestConfig(async (params) => {
  const locale = ((await params.requestLocale) ?? 'en') as 'en' | 'ar';

  return {
    locale,
    messages: messages[locale]
  };
});
