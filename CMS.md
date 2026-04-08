# CMS — John Fowler Restoration

The admin CMS lives at `/admin`. It is protected by AWS Cognito and stores all
data in an S3 bucket. No database is used — `items.json` in S3 is the source of
truth.

## Architecture

```
Browser (/admin)
  └── Amplify Authenticator (Cognito User Pool)
        └── Amplify Storage (Cognito Identity Pool → IAM → S3)
              ├── items.json       ← all item data
              └── images/{id}/...  ← item photos

Public site (server components)
  └── fetch(S3_BUCKET_URL/items.json)  ← direct HTTP, no auth needed
```

## AWS Setup

### 1 — S3 Bucket

1. Create a bucket (e.g. `john-fowler-cms`), region `ap-southeast-2`.
2. **Block Public Access** — uncheck "Block all public access".
3. Add a **Bucket Policy** to allow public reads for `items.json` and images:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicRead",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": [
        "arn:aws:s3:::john-fowler-cms/items.json",
        "arn:aws:s3:::john-fowler-cms/images/*"
      ]
    }
  ]
}
```

4. **CORS** — add the following CORS config so the browser CMS can upload directly:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE", "HEAD"],
    "AllowedOrigins": [
      "http://localhost:3000",
      "https://your-vercel-domain.vercel.app"
    ],
    "ExposeHeaders": ["ETag"]
  }
]
```

---

### 2 — Cognito User Pool

1. Go to **Cognito → User pools → Create user pool**.
2. Sign-in option: **Email**.
3. No MFA required (optional).
4. App client: **Public client**, no secret.
5. Note the **User Pool ID** and **App Client ID** — these go in `.env.local`.
6. Create an admin user manually:
   - Go to the user pool → **Users → Create user**
   - Enter the admin email and a temporary password
   - The admin will be prompted to change it on first login

---

### 3 — Cognito Identity Pool

The Identity Pool exchanges Cognito User Pool tokens for temporary AWS credentials
(used by Amplify Storage to write to S3).

1. Go to **Cognito → Identity pools → Create identity pool**.
2. **Authenticated access** — choose "Cognito user pool", enter the User Pool ID
   and App Client ID from step 2.
3. Create new IAM roles (or use existing). Note the **authenticated role name**.
4. Note the **Identity Pool ID** — it goes in `.env.local`.

---

### 4 — IAM Role for authenticated users

The authenticated IAM role needs permission to read and write to the S3 bucket.
Add the following inline policy to the role:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject",
        "s3:DeleteObject"
      ],
      "Resource": [
        "arn:aws:s3:::john-fowler-cms/items.json",
        "arn:aws:s3:::john-fowler-cms/images/*"
      ]
    },
    {
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::john-fowler-cms"
    }
  ]
}
```

---

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in the values:

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_AWS_REGION` | The region you chose (e.g. `ap-southeast-2`) |
| `NEXT_PUBLIC_COGNITO_USER_POOL_ID` | Cognito → User pools → your pool → Overview |
| `NEXT_PUBLIC_COGNITO_CLIENT_ID` | Cognito → User pools → App clients |
| `NEXT_PUBLIC_COGNITO_IDENTITY_POOL_ID` | Cognito → Identity pools → your pool |
| `NEXT_PUBLIC_S3_BUCKET` | The bucket name (e.g. `john-fowler-cms`) |
| `S3_BUCKET_URL` | `https://<bucket>.s3.<region>.amazonaws.com` |

On **Vercel**, add all variables under *Settings → Environment Variables*.  
`NEXT_PUBLIC_*` variables are needed at build time; make sure they are set before
deploying.

---

## Data format

`items.json` is a JSON array of `Item` objects. The shape is defined in
[`lib/items.ts`](lib/items.ts):

```ts
type Item = {
  id: string;          // UUID
  slug: string;        // URL slug, e.g. "rimu-hall-table"
  name: string;
  price: number | null; // null = POA or sold
  sold: boolean;
  description: string;
  dimensions: { label: string; value: string }[];
  images: string[];    // public S3 HTTPS URLs
  category: string;
  tags: string[];      // for future category filtering
}
```

---

## Files

| File | Purpose |
|---|---|
| `app/admin/page.tsx` | Entry point (server component) |
| `app/admin/layout.tsx` | Minimal layout — no site header/footer |
| `app/admin/components/AdminShell.tsx` | Auth wrapper + item list UI |
| `app/admin/components/ItemForm.tsx` | Add/edit dialog |
| `lib/amplify.ts` | Amplify configuration (called once client-side) |
| `lib/admin-storage.ts` | S3 read/write helpers (Amplify Storage) |
| `lib/items.ts` | `Item` type + `fetchItems()` for the public site |
