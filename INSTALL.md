# Local development and deployment

## Setup

Use Node.js 22 and npm. Clone the portfolio repository using your authorized GitHub access.

```sh
git clone https://github.com/githubcruz/chris-cruz-portfolio.git
cd chris-cruz-portfolio
npm ci
npm run dev
```

Open http://localhost:3000. The public portfolio has static content fallbacks; private/admin features may require separate configuration.

## Configuration

Keep deployment secrets in Vercel or an ignored local environment file. Do not commit credentials, invent placeholder secrets for production, or copy private credentials into screenshots and audit reports.

Existing optional or private integrations include:
- Portfolio access: `PORTFOLIO_PASSWORD_REQUIRED`, `PORTFOLIO_PASSWORD`, `PORTFOLIO_SESSION_SECRET`.
- Admin authentication: `ADMIN_PASSWORD`, `JWT_SECRET`.
- Supabase and legacy contact delivery: `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`.
- Legacy features: `COMING_SOON_PASSWORD`, `MONGODB_URI`, `NEXT_PUBLIC_WHATSAPP_NUMBER`.

These are existing configuration names, not a list of requirements for the public pages. Preserve the current production configuration. The public contact form uses the existing Formspree integration; unit tests mock delivery and send no real email.

## Verification

```sh
npm test
npm run build
npm start
```

Review the site on desktop and mobile. Use the [design-system guide](docs/portfolio-design-system.md) for visual changes. The [quality-audit guide](docs/portfolio-quality-audit.md) describes the browser checks.

GitHub Actions builds and tests the proposed changes on pull requests and main. Vercel creates previews and deploys the connected production branch. Review the preview before merging, then verify the deployed production version. The separate Portfolio quality audit workflow can be run manually after deployment; it audits the live URL, not the branch preview.
