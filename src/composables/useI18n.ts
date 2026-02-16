import { computed } from 'vue';
import { useLanguage } from './useStorage';
import { messages } from '../locales';

export function useI18n() {
  const { language, toggleLanguage, setLanguage } = useLanguage();

  const t = computed(() => {
    return messages[language.value];
  });

  function translate(key: string): string {
    const keys = key.split('.');
    let value: any = t.value;

    for (const k of keys) {
      value = value?.[k];
    }

    return value || key;
  }

  return {
    t,
    language,
    toggleLanguage,
    setLanguage,
    translate,
  };
}
