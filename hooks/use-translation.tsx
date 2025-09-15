"use client"

import { useLanguage } from "@/contexts/language-context"
import en from "@/locales/en.json"
import es from "@/locales/es.json"

export function useTranslation() {
  const { language } = useLanguage()

  const translations = {
    en,
    es,
  }

  // Change key type to string to allow nested keys like 'footer.twitter'
  const t = (key: string): string => {
    const keys = key.split('.');
    let result: any = translations[language];

    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = result[k];
      } else {
        // Return the key itself or a placeholder if not found
        console.warn(`Translation key "${key}" not found for language "${language}"`);
        return key;
      }
    }

    // Ensure the final result is a string
    if (typeof result === 'string') {
      return result;
    } else {
      console.warn(`Translation key "${key}" did not resolve to a string for language "${language}"`);
      return key; // Fallback to the key itself
    }
  }

  return { t }
}

