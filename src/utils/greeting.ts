export interface GuestGreeting {
  name: string
  isPersonalized: boolean
}

/**
 * Parses personalized guest greeting from ?to=, ?guest=, or ?for= query parameters.
 * Preserves Gujarati script names as-is while formatting Latin names to Title Case.
 */
export function getGuestGreeting(fallbackName: string): GuestGreeting {
  if (typeof window === 'undefined') {
    return { name: fallbackName, isPersonalized: false }
  }

  try {
    const params = new URLSearchParams(window.location.search)
    const raw = params.get('to') || params.get('guest') || params.get('for')
    if (!raw || !raw.trim()) {
      return { name: fallbackName, isPersonalized: false }
    }

    const decoded = decodeURIComponent(raw)
      .replace(/[-_+]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()

    if (!decoded) {
      return { name: fallbackName, isPersonalized: false }
    }

    // If Gujarati Unicode characters exist, return decoded directly without altering case
    if (/[\u0A80-\u0AFF]/.test(decoded)) {
      return { name: decoded, isPersonalized: true }
    }

    const lowerWords = new Set(['and', 'with', 'of', 'ane', 'parivar'])
    const formatted = decoded
      .split(' ')
      .map((word, idx) => {
        const clean = word.trim()
        if (!clean) return ''
        if (clean === '&') return '&'
        if (idx > 0 && lowerWords.has(clean.toLowerCase())) {
          return clean.toLowerCase()
        }
        return clean.charAt(0).toUpperCase() + clean.slice(1)
      })
      .filter(Boolean)
      .join(' ')

    return { name: formatted, isPersonalized: true }
  } catch {
    return { name: fallbackName, isPersonalized: false }
  }
}
