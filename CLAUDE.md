@AGENTS.md

## Infrastructure

- **Hosting:** Vercel
- **Auth:** AWS Cognito (via Amplify)
- **Storage:** AWS S3 (via Amplify Storage)
- Item data is stored as a single `items.json` file in S3

## CMS

- Admin interface lives at `/admin`, protected by Cognito auth
- CMS writes to S3 (`items.json`); the frontend reads from S3
- No database — S3 JSON is the source of truth for item data
