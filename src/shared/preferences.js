const LANGUAGE_KEY = 'portfolio-language';
const THEME_KEY = 'portfolio-theme';

export function getStoredLanguage(fallback = 'ru') {
  try {
    const value = window.localStorage.getItem(LANGUAGE_KEY);
    return value === 'en' || value === 'ru' ? value : fallback;
  } catch {
    return fallback;
  }
}

export function saveLanguage(language) {
  const value = language === 'en' ? 'en' : 'ru';
  try {
    window.localStorage.setItem(LANGUAGE_KEY, value);
  } catch {
    // The current page still updates when storage is unavailable.
  }
  window.dispatchEvent(new Event('portfolio-preferences-change'));
  return value;
}

export function getStoredTheme(fallback = 'light') {
  try {
    const value = window.localStorage.getItem(THEME_KEY);
    return value === 'dark' || value === 'light' ? value : fallback;
  } catch {
    return fallback;
  }
}

export function applyTheme(theme) {
  const value = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = value;
  try {
    window.localStorage.setItem(THEME_KEY, value);
  } catch {
    // The current page still updates when storage is unavailable.
  }
  window.dispatchEvent(new Event('portfolio-preferences-change'));
  return value;
}
