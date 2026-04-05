This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Supabase Registration Setup

Registration submissions are stored in Supabase via `app/api/register/route.ts`.

### 1. Create Supabase table

Run the SQL in `supabase/registrations.sql` inside:

- Supabase dashboard -> SQL Editor -> New query -> paste and run.

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SITE_URL` (optional but recommended for strict API origin checks)

Where to get them:

- Supabase dashboard -> Project Settings -> API -> `Project URL`
- Supabase dashboard -> Project Settings -> API -> `service_role` key

Never expose `SUPABASE_SERVICE_ROLE_KEY` in client-side code.

### Registration API security notes

- All registration writes happen server-side via `app/api/register/route.ts`.
- Sensitive IDs are redacted before persistence in `aadhaar`, `cin`, and `form_data`.
- Endpoint enforces JSON content type and rejects invalid payloads.
- Endpoint applies basic per-IP request throttling.
- Endpoint validates request origin against runtime host (and `NEXT_PUBLIC_SITE_URL` when set).
- RLS is enabled on `public.registrations`; writes are made via server service-role key only.
- If you inserted records before this hardening, run `supabase/redact_existing_sensitive_data.sql` once in Supabase SQL Editor.

### 3. Deploy configuration

For hosted environments (Vercel/Netlify), set the same env vars in project settings.

## Admin Dashboard

The admin dashboard is available at `/admin`.

- Access is protected by HTTP Basic Auth in `proxy.ts`.
- Configure the following environment variables:
	- `ADMIN_DASHBOARD_USERNAME`
	- `ADMIN_DASHBOARD_PASSWORD`
- Dashboard data is queried server-side from Supabase with filters and pagination.
- Contact fields in the table are masked by default.
- CSV export is available with current filters at `/api/admin/registrations/export`.
- Admin-sensitive field reveal is reason-based and audit logged.

### Admin audit table setup

Run `supabase/admin_audit_logs.sql` once in Supabase SQL Editor.

### 4. Moving to client's Supabase account later

This is straightforward:

1. Create a new project in client account.
2. Run `supabase/registrations.sql` in the new project.
3. Update only env vars (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SUPABASE_URL`).

No app code changes are required.
