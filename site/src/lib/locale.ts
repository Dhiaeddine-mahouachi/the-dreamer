import messages from '../data/ui-locales.json';

export type Locale = 'en' | 'fr' | 'ar';
const dictionary: Record<string, string[]> = messages;

export function locale(): Locale {
  const language = document.documentElement.lang;
  return language === 'fr' || language === 'ar' ? language : 'en';
}

export function ui(message: string, values: Record<string, string | number> = {}): string {
  const language = locale();
  const translated = language === 'en' ? message : dictionary[message]?.[language === 'fr' ? 0 : 1] ?? message;
  return translated.replace(/\{(\w+)\}/g, (name, key) => String(values[key] ?? name));
}

export function localPath(path: string): string {
  const language = locale();
  return language === 'en' || !path.startsWith('/') || /^(?:\/\/|\/(?:fr|ar)(?:\/|$))/.test(path)
    ? path : `/${language}${path}`;
}
