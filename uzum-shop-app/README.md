# Uzum Shop

Minimal Next.js shop inspired by Uzum Market. Tailwind CSS, Prisma (SQLite), Click payment integration.

## Setup

1. Install deps

```bash
npm install
```

2. Configure environment

Copy `.env.example` to `.env` and set values:
- `ADMIN_KEY`: simple admin header key
- `DATABASE_URL`: sqlite path
- `APP_URL`: your app URL
- Click: `CLICK_MERCHANT_ID`, `CLICK_SERVICE_ID`, `CLICK_MERCHANT_USER_ID`, `CLICK_SECRET_KEY`

3. Prisma

```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Run

```bash
npm run dev
```

## Admin

- Open `/admin`
- Enter your `ADMIN_KEY` once; it will be stored in localStorage
- CRUD via API with `x-admin-key` header

## Click integration

- Checkout: `POST /api/checkout` with `{ productId, quantity }` returns fields to submit to Click
- Callbacks: `POST /api/click/prepare` and `POST /api/click/complete`
- Signature is validated with MD5 per Click docs using `CLICK_SECRET_KEY`

Adjust fields to match your Click account configuration.