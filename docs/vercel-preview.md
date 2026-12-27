# Simetry Vercel projects

## Project layout

- `simetry` serves the existing marketing website from `apps/website` on
  `www.simetry.app`. Keep its production branch on `main`.
- `simetry-web` serves the web app from `apps/web` in this repository. Keep its
  production branch on `main`. Vercel includes files outside the app root so
  the workspace package `@simetry/design-tokens` is available during builds.

The web app has one Vercel project for both environments. Pushes to `staging`
create Preview deployments. `web-stg.simetry.app` is attached to the `staging`
branch. The team is on Hobby, which has no custom-environment slots. Vercel
Authentication currently protects all deployments, including both custom
domains, while public staging is blocked. Apple's public `form_post` callback
cannot complete until a public staging environment is available.

Vercel classified the first deployment, from the `staging` branch, as a
Production deployment. Its `web.simetry.app` alias is protected by SSO. The
project's production branch remains `main`, and an Ignore Build Step currently
skips builds from `main` until the app's production setup is reviewed. Do not
describe the production domain as a ready production release.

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

`web.simetry.app` is verified and assigned to the first deployment, which came
from `staging`. That deployment is protected by SSO. Production OAuth values
and a production API configuration are not in place. Keep production builds
skipped until the app's production setup is reviewed and configured.

## Staging access decision

The current two-project setup keeps every web deployment behind SSO, including
`web-stg.simetry.app`. Vercel refused a custom environment because the team is
on Hobby. The official Vercel environments documentation lists custom
environments for Pro and Enterprise. The selected path is to keep these two
projects and create a `staging` custom environment after the team has access to
that feature. Vercel Authentication can then remain enabled for Preview URLs
while the custom staging domain serves the staging environment publicly.

Before opening production, confirm the web app has been reviewed and merged to
`main`, configure production-only API and OAuth values in Vercel, then remove
the temporary `main` Ignore Build Step.
