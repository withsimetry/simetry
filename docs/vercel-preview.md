# Simetry Vercel projects

## Project layout

- `simetry` serves the existing marketing website from `apps/website` on
  `www.simetry.app`. Keep its production branch on `main`.
- `simetry-web` serves the web app from `apps/web` in this repository. Keep its
  production branch on `main`. Vercel includes files outside the app root so
  the workspace package `@simetry/design-tokens` is available during builds.

The web app has one Vercel project for both environments. Pushes to `staging`
create Preview deployments. `web-stg.simetry.app` is attached to the `staging`
branch. Vercel Authentication currently protects both the Preview URL and this
branch-specific custom domain. Apple's public `form_post` callback therefore
cannot complete yet. The team API reports a limit of zero custom environments,
so a dedicated public `staging` environment could not be created. `main` is
reserved for production at `web.simetry.app`. Vercel skips builds from `main`
until production is approved and the web app is ready there.

## Staging configuration

Set these values on the `simetry-web` Preview environment only:

- `SIMETRY_API_URL` points to `https://api-stg.simetry.app`.
- `SIMETRY_WEB_ORIGIN` is `https://web-stg.simetry.app`.
- OAuth client IDs are the staging registrations. LinkedIn's gateway callback
  is `https://api-stg.simetry.app/v1/auth/linkedin/callback`.
- Apple's Services ID is `app.simetry.stg.web`, linked to the staging App ID
  and configured with the staging web origin and `/oauth/apple` callback.

Do not place provider secrets or Apple signing material in the browser app.
The staging backend must also allowlist `app.simetry.stg.web` in
`APPLE_CLIENT_IDS` while retaining its existing mobile IDs. Verify Apple grant
exchange and revocation using the staging backend before release.

## Production gate

The production web domain has been added to `simetry-web`, but Vercel is waiting
for its domain verification DNS record. No production deployment or production
OAuth configuration is in place. Add the TXT verification record shown in
Vercel and the required CNAME for `web.simetry.app` in Cloudflare when
production DNS is authorized. Keep production builds skipped until the
production OAuth registrations, API settings, and release review are complete.

## Staging access decision

The current two-project setup keeps generated web Preview URLs behind SSO, but
the `web-stg` branch domain also gets SSO and cannot receive Apple's callback.
Vercel refused a custom environment because the team has no custom-environment
slots. Making every Preview public would remove SSO from generated Preview
URLs. If public staging is still required before the team can create a custom
environment, the alternative is a separate staging-only Vercel project.

Before opening production, confirm the web app has been reviewed and merged to
`main`, configure production-only API and OAuth values in Vercel, then remove
the temporary `main` Ignore Build Step.
