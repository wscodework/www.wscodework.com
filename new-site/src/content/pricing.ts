// Pricing is written once, in US dollars. Visitors see it converted into their own currency.
// The section stays hidden until at least one plan has a real price. Set `priceUsd` to a number to publish it.
export type Plan = {
  name: string
  audience: string
  priceUsd: number | null // [TODO: real price in USD]
  unit: string
  includes: string[]
}

export const pricing = {
  eyebrow: 'Pricing',
  title: 'Clear prices, in your currency.',
  lead: 'Every project is scoped first, so the final price depends on what you need. The two packages below are starting prices, shown in the currency you choose.',
  fromLabel: 'From',
  currencyLabel: 'Currency',
  note: 'Converted from US dollars at the latest exchange rate, rounded to a tidy number. Your written quote is confirmed in the currency you prefer.',
  cta: 'Ask for a quote',
  ctaCustom: 'Request a custom quote',
  whatsapp: 'Or message us on WhatsApp',
  plans: [
    {
      name: 'Starter',
      audience: 'A small, focused tool or website with a clear scope.',
      priceUsd: 499,
      unit: 'per project',
      includes: ['Scope agreed in writing before work starts', 'Source code repository handed over', 'Deployment information and documentation', 'A handover period for launch issues'],
    },
    {
      name: 'Standard',
      audience: 'A larger project with more screens, user roles or integrations.',
      priceUsd: 999,
      unit: 'per project',
      includes: ['Everything in Starter', 'Design reviewed with you before the build begins', 'Working software delivered in reviewable increments', 'Testing throughout the build', '2 months of free maintenance after deployment', 'Some updates included after deployment'],
    },
    {
      name: 'Custom',
      audience: 'Complex systems, ongoing work, or improving software you already run.',
      priceUsd: null,
      unit: 'quote after scoping',
      includes: ['Scoped together after a discovery conversation', 'Fixed scopes or a monthly retainer, to suit the work', 'A technical review first if you already have a system', 'Direct contact with the people doing the work'],
    },
  ] as Plan[],
}

export const pricingLive = pricing.plans.some((plan) => plan.priceUsd !== null)
