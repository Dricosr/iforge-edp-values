import { DOMAIN } from "../../constants/domain-catalog.mjs";
import { LOCALES, normalizeDecimalInput } from "../../constants/locale-catalog.mjs";

const STRICT_NUMBER_PATTERN = /^-?\d+(?:[.,]\d+)?(?:[eE][+-]?\d+)?$/u;

export class StrictNumberParser {
  parse(text, { locale = LOCALES.EN_US } = {}) {
    const rawText = String(text).trim();

    if (!STRICT_NUMBER_PATTERN.test(rawText)) {
      throw new Error(`${DOMAIN.ERROR_INVALID_NUMERIC_VALUE_PREFIX}: ${text}`);
    }

    const parsed = Number(normalizeDecimalInput(rawText, locale));
    if (!Number.isFinite(parsed)) {
      throw new Error(`${DOMAIN.ERROR_INVALID_NUMERIC_VALUE_PREFIX}: ${text}`);
    }

    return parsed;
  }
}

export const strictNumberParser = new StrictNumberParser();

export const parseNumber = (text) => strictNumberParser.parse(text);