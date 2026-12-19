const GUJARATI_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'] as const

/**
 * Converts Western digits (0-9) into Gujarati script numerals (૦-૯).
 */
export function toGujaratiDigits(input: number | string, padToTwo = false): string {
  const raw = typeof input === 'number' && padToTwo
    ? String(input).padStart(2, '0')
    : String(input)

  return raw.replace(/\d/g, (d) => GUJARATI_DIGITS[Number(d)] ?? d)
}

/**
 * Formats a Date into localized Gujarati or English display using Intl.DateTimeFormat.
 */
export function formatWeddingDate(date: Date, lang: 'gu' | 'en'): string {
  const locale = lang === 'gu' ? 'gu-IN' : 'en-IN'
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}
