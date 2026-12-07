import { ReadOnlyCatalog } from "../core/base/read-only-catalog.mjs";

const LOCALE_ENTRIES = Object.freeze({
  EN_US: "en-US",
  PT_BR: "pt-BR"
});

export class LocaleCatalog extends ReadOnlyCatalog {
  constructor() {
    super(LOCALE_ENTRIES);
  }
}

export const localeCatalog = new LocaleCatalog();
export const LOCALES = localeCatalog.all();

export const getDecimalSeparator = (locale) => locale === LOCALES.PT_BR ? "," : ".";

export const applyDecimalSeparator = (text, locale) => {
  const separator = getDecimalSeparator(locale);
  if (separator === ".") return String(text);
  return String(text).replace(".", separator);
};

export const normalizeDecimalInput = (text, locale) => {
  if (getDecimalSeparator(locale) === ".") return String(text);
  return String(text).replace(",", ".");
};
