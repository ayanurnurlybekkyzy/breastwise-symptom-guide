import { useSearch } from "@tanstack/react-router";

import { en, type Dictionary } from "./en";
import { kk } from "./kk";
import { ru } from "./ru";

export const LANGS = ["en", "ru", "kk"] as const;
export type Lang = (typeof LANGS)[number];
export type LangSearch = { lang?: "ru" | "kk" };

export const LANG_LABELS: Record<Lang, { short: string; name: string }> = {
  en: { short: "EN", name: "English" },
  ru: { short: "RU", name: "Русский" },
  kk: { short: "KZ", name: "Қазақша" },
};

const dictionaries: Record<Lang, Dictionary> = { en, ru, kk };

export function parseLang(value: unknown): Lang {
  return value === "ru" || value === "kk" ? value : "en";
}

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

/** Search params that carry the language to another page (English is the default and stays out of the URL). */
export function langSearch(lang: Lang): LangSearch {
  return lang === "en" ? {} : { lang };
}

/** The language lives in the URL (?lang=), never in cookies or browser storage. */
export function useLang(): Lang {
  const search = useSearch({ strict: false });
  return parseLang(search.lang);
}

export function useT(): Dictionary {
  return dictionaries[useLang()];
}

type PageKey = keyof Dictionary["meta"];

export function pageHead(langValue: unknown, page: PageKey) {
  const meta = dictionaries[parseLang(langValue)].meta[page];
  return {
    meta: [
      { title: meta.title },
      { name: "description", content: meta.description },
      { property: "og:title", content: meta.title },
      { property: "og:description", content: meta.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
