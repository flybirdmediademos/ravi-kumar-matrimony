# Mangalya — Supabase Backend Architecture

This repository ships with a **frontend preview powered by realistic fictional demo data** (`src/services/matrimonyService.ts` + `localStorage` persistence). Every service call is structured to swap cleanly onto Supabase.

## Category Separation Guarantees

1. **Composite Foreign Keys**: `profiles` defines `unique (id, category_id)`. Tables `partner_preferences`, `profile_photos`, `interests`, `shortlists`, `messages`, `contact_requests`, and `user_subscriptions` reference `(id, category_id)` so PostgreSQL **physically rejects** cross-section records.
2. **Marital Status Invariant**: A `CHECK` constraint enforces that `never-married` profiles hold `marital_status = 'Never Married'`, while `second-marriage` profiles hold `Divorced`, `Widow`, `Widower`, or `Separated`.
3. **Legal Marriage Age**: Enforced server-side via `CHECK` constraint (21+ Male, 18+ Female).
4. **Row Level Security**: Users can only read approved profiles inside their own `category_id`, respecting blocks and visibility settings.
5. **Private Photo Storage**: Profile images belong in a **private** bucket (`profile-photos`) served via short-lived signed URLs checked against `photo_visibility` and accepted interests.
6. **Future Payment Gate**: `membership_plans.price_inr` defaults to `NULL` and `payments_enabled` defaults to `false`. Do not enable checkout until pricing is configured in the Admin Dashboard.

## Demo vs Live Services

| Feature | Preview Mode (Current) | Live Production Mode |
| --- | --- | --- |
| Auth & OTP | Simulated OTP + Demo Login | Supabase Auth Phone OTP / Email |
| Verification Badges | Pre-seeded demo states (`isDemo: true`) | KYC + Manual Admin Verification |
| Messaging & Interests | Local persisted demo state | Supabase Postgres + Realtime |
| Memberships | "Pricing Coming Soon" + Enquiry form | Configured pricing + Razorpay/Stripe webhook |
| Photo Upload | Local object preview | Private Supabase Storage + Moderation queue |
