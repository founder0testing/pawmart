# Monetization Strategy

## Goal
Generate $10,000 MRR within 6 months through transaction fees, premium seller subscriptions, and featured listings.

## Context
PawMart operates as a two-sided marketplace connecting pet product sellers with buyers. Revenue must balance seller affordability (to ensure supply) with sustainable unit economics. Competitors like Craigslist charge nothing, while Etsy charges 6.5% + payment processing. We need competitive pricing that funds growth while providing value through trust, safety, and pet-specific features.

## Steps

1. **Implement tiered transaction fee structure**
   - **Basic sellers (free)**: 8% transaction fee on successful sales
   - **Pro sellers ($29/month)**: 5% transaction fee + priority support + analytics dashboard
   - **Business sellers ($99/month)**: 3% transaction fee + featured badge + unlimited listings + API access
   - Use Stripe Connect for payment processing (2.9% + $0.30 per transaction)
   - Sellers receive payouts 2 days after buyer confirms receipt

2. **Set up Stripe account and integration**
   - Create Stripe account at stripe.com/connect
   - Generate API keys (test and production)
   - Install Stripe SDK: `npm install @stripe/stripe-js @stripe/react-stripe-js`
   - Build payment flow:
     - Buyer clicks "Buy Now" → creates Stripe Checkout session
     - Payment held in escrow until buyer confirms receipt or 7 days pass
     - Automatic payout to seller's connected Stripe account
   - Enable Stripe Connect Express accounts for sellers (onboard in <2 minutes)

3. **Create subscription tiers in Stripe**
   - Navigate to Stripe Dashboard → Products → Create Product
   - **Product 1**: "PawMart Pro" - $29/month recurring
     - Add price: $29 USD, monthly billing
     - Metadata: `tier: pro, fee_rate: 0.05`
   - **Product 2**: "PawMart Business" - $99/month recurring
     - Add price: $99 USD, monthly billing
     - Metadata: `tier: business, fee_rate: 0.03`
   - Set up webhook endpoint at /api/stripe/webhook to handle subscription events

4. **Build subscription management in app**
   - Create `/app/dashboard/billing` page for sellers
   - Display current plan, transaction fee rate, and upgrade options
   - Add "Upgrade to Pro" CTA on seller dashboard showing savings calculator
   - Implement Stripe Customer Portal for self-service subscription management
   - Show monthly transaction volume to demonstrate value of upgrading

5. **Add featured listing marketplace**
   - Create "Featured Listings" section on homepage (top 6 slots)
   - Pricing: $10 for 7 days of featured placement (any tier)
   - Create API endpoint POST /api/listings/:id/feature with Stripe payment
   - Build analytics: track click-through rate on featured vs. standard listings
   - Auto-expire featured status after 7 days
   - Email seller 1 day before expiration with re-feature offer

6. **Implement dynamic pricing calculator**
   - Add "Pricing Calculator" on /sell page
   - Input: Item price (e.g., $100)
   - Output breakdown:
     - Transaction fee (8%/5%/3%): $8/$5/$3
     - Stripe fee (2.9% + $0.30): $3.20
     - Your payout: $88.50/$91.50/$93.50
   - Show annual savings for Pro/Business tiers based on estimated monthly sales
   - CTA: "Upgrade now and save $XXX/year"

7. **Set up subscription analytics dashboard**
   - Track in database:
     - Total active subscriptions (Pro vs Business)
     - Churn rate (monthly cancellations / total subscribers)
     - Average transaction volume per tier
     - Upgrade conversion rate (free → Pro, Pro → Business)
   - Set up Stripe webhooks for:
     - `customer.subscription.created`
     - `customer.subscription.deleted`
     - `customer.subscription.updated`
   - Build admin dashboard at /admin showing MRR, churn, and cohort analysis

8. **Launch with promotional pricing (Month 1-2)**
   - Offer first month Pro for $19 (33% off) with code LAUNCH2024
   - Offer first 100 Business subscribers $79/month forever (grandfathered)
   - Waive transaction fees on first 3 sales for new sellers
   - Send email to sellers after 5th sale: "You've sold 5 items! Upgrade to Pro and save $XX on fees"

## Success Criteria

- $10,000 MRR by Month 6
- 100 paid subscribers (90 Pro, 10 Business) by Month 3
- <5% monthly subscription churn rate
- 15% conversion rate from free to paid tier
- Featured listings purchased 50+ times per month by Month 4
- Net revenue margin >30% after payment processing and platform costs

## Tools Needed

- Stripe account (stripe.com)
- Stripe Connect for seller payouts
- Stripe Billing for subscription management
- Stripe Customer Portal for self-service
- Recharts or Chart.js for analytics visualization
- PostgreSQL for transaction and subscription tracking
- Resend or SendGrid for transactional emails
- Retool or internal admin dashboard for MRR monitoring
