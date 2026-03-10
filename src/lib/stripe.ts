import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-02-24.acacia',
})

export const STRIPE_PRICES = {
  starter: process.env.STRIPE_PRICE_STARTER!,
  growth:  process.env.STRIPE_PRICE_GROWTH!,
  agency:  process.env.STRIPE_PRICE_AGENCY!,
} as const
