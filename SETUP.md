# Natural Dental — Setup Guide

Production-ready e-commerce & lead-generation platform for dental equipment distribution.

**Stack:** Next.js 16 (App Router) · Tailwind CSS v4 · Framer Motion · Prisma 7 · Neon PostgreSQL · Clerk · Stripe

---

## 1. Prerequisites

- Node.js >= 18
- npm >= 9
- A [Neon](https://console.neon.tech) PostgreSQL database
- A [Clerk](https://dashboard.clerk.com) application
- A [Stripe](https://dashboard.stripe.com) account

---

## 2. Environment Variables

Create a `.env` file in the project root:

```env
# --- DATABASE (Neon PostgreSQL) ---
# Get from https://console.neon.tech
DATABASE_URL="postgresql://user:password@ep-xxxx.us-east-2.aws.neon.tech/neondb?sslmode=require"

# --- CLERK AUTHENTICATION ---
# Get from https://dashboard.clerk.com
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_xxxxxxxxxxxx"
CLERK_SECRET_KEY="sk_test_xxxxxxxxxxxx"

# --- STRIPE PAYMENT ---
# Get from https://dashboard.stripe.com/apikeys
STRIPE_SECRET_KEY="sk_test_xxxxxxxxxxxx"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_xxxxxxxxxxxx"
# From Stripe Dashboard -> Webhooks -> Add endpoint
STRIPE_WEBHOOK_SECRET="whsec_xxxxxxxxxxxx"
```

---

## 3. Install & Configure

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Run database migration (creates all tables)
npx prisma migrate dev --name init

# (Optional) Seed product catalog
npx tsx src/lib/seed.ts
```

### Clerk Setup

1. Go to [Clerk Dashboard](https://dashboard.clerk.com) → **Email/Phone/Social** and enable **Email + Google** (or your preferred providers).
2. Under **Users** → **Webhooks**, add an endpoint:
   - **URL:** `https://your-domain.com/api/webhook/clerk`
   - **Events:** `user.created`, `user.updated`
   - Copy the signing secret and verify in your webhook handler.

### Stripe Setup

1. In [Stripe Dashboard](https://dashboard.stripe.com) → **API keys**, copy your **Publishable key** and **Secret key**.
2. In **Webhooks**, add an endpoint:
   - **URL:** `https://your-domain.com/api/webhook/stripe`
   - **Events:** `checkout.session.completed`, `checkout.session.expired`
   - Copy the **Signing secret** (`whsec_...`) to `STRIPE_WEBHOOK_SECRET`.
3. For local development, use the Stripe CLI to forward events:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhook/stripe
   ```

---

## 4. Run

```bash
# Development server
npm run dev

# Production build
npm run build && npm start
```

The app will be available at `http://localhost:3000`.

---

## 5. Project Structure

```
src/
├── app/
│   ├── page.tsx               # Landing: Hero + Product Catalog
│   ├── layout.tsx             # Root layout with ClerkProvider
│   ├── middleware.ts          # Clerk auth guard for /checkout & /dashboard
│   ├── products/[id]/page.tsx # Product detail page
│   ├── checkout/page.tsx      # Stripe Checkout redirect (protected)
│   ├── dashboard/page.tsx     # Orders & demo bookings (protected)
│   └── api/
│       ├── checkout/route.ts  # POST — creates Stripe Checkout Session
│       ├── checkout/orders/route.ts # GET — user orders
│       ├── demo-booking/route.ts # POST/GET — demo bookings
│       ├── products/route.ts  # GET — catalog or single product
│       ├── webhook/clerk/route.ts # Sync Clerk users → DB
│       └── webhook/stripe/route.ts # Handle Stripe payment events
├── components/
│   ├── hero.tsx               # Animated hero section
│   ├── product-catalog.tsx    # Filterable bento-grid catalog
│   ├── product-card.tsx       # Product card with animations
│   ├── demo-booking-modal.tsx # Date-picker modal (Shadcn Calendar)
│   ├── whatsapp-button.tsx    # Floating WhatsApp CTA
│   └── navbar.tsx             # Clerk-aware navigation
└── lib/
    ├── prisma.ts              # Prisma client (Neon adapter)
    ├── stripe.ts              # Stripe SDK instance
    └── seed.ts                # Seed script (6 products)
```

---

## 6. Database Models

| Model | Fields |
|---|---|
| **User** | `id`, `clerkId` (unique), `name`, `email`, `phone?`, `clinicName?`, `createdAt` |
| **Product** | `id`, `name`, `originalPrice`, `promoPrice`, `description`, `specs` (JSON), `category`, `imageUrl`, `createdAt` |
| **Order** | `id`, `userId`, `productId`, `amount`, `paymentStatus`, `midtransOrderId?`, `createdAt` |
| **DemoBooking** | `id`, `userId`, `productId`, `scheduledDate`, `status`, `createdAt` |

---

## 7. Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx prisma migrate dev` | Apply DB migrations |
| `npx prisma studio` | Open Prisma Studio (DB GUI) |
| `npx tsx src/lib/seed.ts` | Seed product data |

---

## 8. Deployment

**Vercel (recommended):**

### One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/natural-dental)

### Manual deploy

```bash
npm i -g vercel
vercel --prod
```

### Vercel Dashboard Setup

1. Push your repo to GitHub/GitLab.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Set the following **Environment Variables** in the Vercel dashboard:

| Variable | Source |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk Dashboard → API Keys |
| `CLERK_SECRET_KEY` | Clerk Dashboard → API Keys |
| `STRIPE_SECRET_KEY` | Stripe Dashboard → API Keys |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe Dashboard → API Keys |
| `STRIPE_WEBHOOK_SECRET` | Stripe Dashboard → Webhooks |
| `ADMIN_EMAIL` | Your email (gets admin role) |

4. **Build Settings** (Vercel auto-detects Next.js — no changes needed):
   - **Framework:** Next.js
   - **Build Command:** `next build` (auto)
   - **Output Directory:** `.next` (auto)
   - **Install Command:** `npm install`

5. Deploy — the `postinstall` script automatically runs `prisma generate` to create the Prisma client.

### Post-deploy

- Configure **Clerk Webhook** → `https://your-domain.vercel.app/api/webhook/clerk`
- Configure **Stripe Webhook** → `https://your-domain.vercel.app/api/webhook/stripe`
- The middleware automatically protects `/checkout` and `/dashboard`.

---

## 9. WhatsApp Configuration

The floating WhatsApp button uses a default number (`6281234567890`). Update it in:

- `src/components/whatsapp-button.tsx:6` — default `phone` prop
- `src/components/hero.tsx:56` — consultation link

Format: `628xxxxxxxxxx` (country code `62` for Indonesia, no `+` or `0`).
