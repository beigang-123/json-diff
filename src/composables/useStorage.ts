import { ref, watch, onMounted } from 'vue';

const STORAGE_KEYS = {
  JSON_A: 'json-diff-a',
  JSON_B: 'json-diff-b',
  THEME: 'json-diff-theme',
  LANGUAGE: 'json-diff-language',
};

export function useStorage(key: string, defaultValue: any = '') {
  const storedValue = localStorage.getItem(key);
  const value = ref(storedValue !== null ? storedValue : defaultValue);

  watch(value, (newValue) => {
    localStorage.setItem(key, newValue);
  });

  return value;
}

export function useJsonStorage() {
  const jsonA = useStorage(STORAGE_KEYS.JSON_A);
  const jsonB = useStorage(STORAGE_KEYS.JSON_B);

  function clearStorage() {
    localStorage.removeItem(STORAGE_KEYS.JSON_A);
    localStorage.removeItem(STORAGE_KEYS.JSON_B);
    jsonA.value = '';
    jsonB.value = '';
  }

  return {
    jsonA,
    jsonB,
    clearStorage,
  };
}

export function useTheme() {
  const storedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
  const theme = ref<'light' | 'dark'>(storedTheme === 'dark' ? 'dark' : 'light');

  onMounted(() => {
    if (theme.value === 'dark') {
      document.documentElement.classList.add('dark');
    }
  });

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light';
    if (theme.value === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.THEME, theme.value);
  }

  function setTheme(newTheme: 'light' | 'dark') {
    theme.value = newTheme;
    if (theme.value === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
  }

  return {
    theme,
    toggleTheme,
    setTheme,
  };
}

// Global language state (singleton pattern)
let globalLanguage: ReturnType<typeof createLanguageState> | null = null;

function createLanguageState() {
  const storedLanguage = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
  const language = ref<'zh' | 'en'>(storedLanguage === 'en' ? 'en' : 'zh');

  function setLanguage(newLanguage: 'zh' | 'en') {
    language.value = newLanguage;
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, newLanguage);
  }

  function toggleLanguage() {
    language.value = language.value === 'zh' ? 'en' : 'zh';
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, language.value);
  }

  return {
    language,
    setLanguage,
    toggleLanguage,
  };
}

export function useLanguage() {
  if (!globalLanguage) {
    globalLanguage = createLanguageState();
  }
  return globalLanguage;
}
