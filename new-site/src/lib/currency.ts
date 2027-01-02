export type CurrencyCode = 'USD' | 'PKR' | 'GBP' | 'EUR' | 'AED' | 'SAR' | 'CAD' | 'AUD'

export const currencies: Array<{ code: CurrencyCode; name: string }> = [
  { code: 'USD', name: 'US dollar' },
  { code: 'PKR', name: 'Pakistani rupee' },
  { code: 'GBP', name: 'British pound' },
  { code: 'EUR', name: 'Euro' },
  { code: 'AED', name: 'UAE dirham' },
  { code: 'SAR', name: 'Saudi riyal' },
  { code: 'CAD', name: 'Canadian dollar' },
  { code: 'AUD', name: 'Australian dollar' },
]

/** Rough rates per 1 USD, used only if the live rates cannot be loaded. */
const fallbackRates: Record<CurrencyCode, number> = { USD: 1, PKR: 280, GBP: 0.79, EUR: 0.92, AED: 3.67, SAR: 3.75, CAD: 1.36, AUD: 1.52 }

const regionCurrency: Record<string, CurrencyCode> = {
  PK: 'PKR', GB: 'GBP', AE: 'AED', SA: 'SAR', CA: 'CAD', AU: 'AUD',
  DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', NL: 'EUR', IE: 'EUR', BE: 'EUR', AT: 'EUR', PT: 'EUR', FI: 'EUR', GR: 'EUR',
}
const zoneCurrency: Array<[RegExp, CurrencyCode]> = [
  [/^Asia\/Karachi$/, 'PKR'], [/^Asia\/(Dubai|Muscat)$/, 'AED'], [/^Asia\/Riyadh$/, 'SAR'],
  [/^Europe\/London$/, 'GBP'], [/^Australia\//, 'AUD'], [/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns)$/, 'CAD'],
  [/^Europe\/(Berlin|Paris|Madrid|Rome|Amsterdam|Dublin|Brussels|Vienna|Lisbon|Helsinki|Athens)$/, 'EUR'],
]

/** Picks a starting currency from the browser's language and time zone. No location lookup is made. */
export function detectCurrency(): CurrencyCode {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    const byZone = zoneCurrency.find(([pattern]) => pattern.test(zone))
    if (byZone) return byZone[1]
    const region = (navigator.language || '').split('-')[1]?.toUpperCase()
    if (region && regionCurrency[region]) return regionCurrency[region]
  } catch { /* fall through to dollars */ }
  return 'USD'
}

const CACHE_KEY = 'ws-rates-v1'
const MAX_AGE = 12 * 60 * 60 * 1000

export type Rates = { rates: Record<CurrencyCode, number>; live: boolean }

/** Latest exchange rates, cached in the browser for 12 hours. Falls back to rough rates if the request fails. */
export async function loadRates(signal?: AbortSignal): Promise<Rates> {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null') as { at: number; rates: Record<CurrencyCode, number> } | null
    if (cached && Date.now() - cached.at < MAX_AGE) return { rates: cached.rates, live: true }
  } catch { /* ignore a broken cache */ }
  const sources: Array<() => Promise<Record<string, number> | undefined>> = [
    async () => {
      const response = await fetch('https://open.er-api.com/v6/latest/USD', { signal })
      const data = await response.json() as { result?: string; rates?: Record<string, number> }
      return data.result === 'success' ? data.rates : undefined
    },
    async () => {
      const response = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json', { signal })
      const data = await response.json() as { usd?: Record<string, number> }
      return data.usd ? Object.fromEntries(Object.entries(data.usd).map(([key, value]) => [key.toUpperCase(), value])) : undefined
    },
  ]
  for (const source of sources) {
    try {
      const table = await source()
      if (!table || !currencies.every(({ code }) => Number(table[code]) > 0)) continue
      const rates = Object.fromEntries(currencies.map(({ code }) => [code, Number(table[code])])) as Record<CurrencyCode, number>
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), rates })) } catch { /* storage may be blocked */ }
      return { rates, live: true }
    } catch { /* try the next source */ }
  }
  return { rates: fallbackRates, live: false }
}

/** Rounds to two significant figures so converted prices look like real prices (1,230 not 1,234.56). */
function tidy(value: number) {
  if (value < 20) return Math.round(value)
  const step = Math.pow(10, Math.floor(Math.log10(value)) - 1)
  return Math.round(value / step) * step
}

export function formatPrice(usd: number, code: CurrencyCode, rates: Record<CurrencyCode, number>) {
  const amount = code === 'USD' ? usd : tidy(usd * rates[code])
  return new Intl.NumberFormat('en', { style: 'currency', currency: code, maximumFractionDigits: 0 }).format(amount)
}
