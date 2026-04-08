# John Fowler Restoration

Website for John Fowler Restoration — antique and vintage furniture restoration in Auckland, New Zealand.

Built with Next.js 16 (App Router), deployed on Vercel. Item data is stored in S3 and managed through a built-in CMS.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** CSS + MUI (admin only)
- **Auth:** AWS Cognito via Amplify (admin)
- **Storage:** AWS S3 via Amplify Storage (items + images)
- **Deployment:** Vercel

## Structure

```
app/
  (main)/       ← public site (home, items, about, contact)
  admin/        ← CMS, protected by Cognito
lib/
  items.ts      ← Item type + fetchItems() for the public site
  admin-storage.ts  ← S3 read/write helpers
  amplify.ts    ← Amplify configuration
  slugify.ts    ← shared slug utility
```

## Getting started

```bash
pnpm install
cp .env.local.example .env.local
# Fill in AWS credentials — see CMS.md for setup instructions
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) for the public site.  
Open [http://localhost:3000/admin](http://localhost:3000/admin) for the CMS.

## CMS

The admin CMS at `/admin` lets you add, edit, and delete items. It is protected by Cognito — admin users must be created manually in the AWS Console.

See [CMS.md](CMS.md) for full AWS setup instructions (S3, Cognito User Pool, Identity Pool, IAM).

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in the values. On Vercel, add them under **Settings → Environment Variables**.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_AWS_REGION` | AWS region (e.g. `ap-southeast-2`) |
| `NEXT_PUBLIC_COGNITO_USER_POOL_ID` | Cognito User Pool ID |
| `NEXT_PUBLIC_COGNITO_CLIENT_ID` | Cognito App Client ID |
| `NEXT_PUBLIC_COGNITO_IDENTITY_POOL_ID` | Cognito Identity Pool ID |
| `NEXT_PUBLIC_S3_BUCKET` | S3 bucket name |
| `S3_BUCKET_URL` | Public base URL of the S3 bucket |

## Testing

```bash
pnpm test           # unit + component tests (Vitest)
pnpm test:watch     # watch mode
pnpm test:e2e       # E2E tests (Playwright, requires built app)
pnpm test:e2e:ui    # Playwright UI mode
```

E2E tests against authenticated admin flows require `TEST_ADMIN_EMAIL` and `TEST_ADMIN_PASSWORD` set in `.env.test.local`.

| Layer | Tool | What's tested |
|---|---|---|
| Unit | Vitest | `slugify`, `fetchItems` fallback behaviour |
| Component | Vitest + RTL | `ItemForm` — fields, tags, dimensions, validation |
| E2E | Playwright | Full admin login → add → edit → delete flow |

## Deployment

Push to the `main` branch — Vercel deploys automatically.

Make sure all `NEXT_PUBLIC_*` environment variables are set in Vercel before deploying, as they are baked in at build time.
