# Simetry Vercel projects

## Project layout

- `simetry` serves the existing marketing website from `apps/website` on
  `www.simetry.app`. Keep its production branch on `main`.
- `simetry-web` serves the web app from `apps/web` in this repository. Keep its
  production branch on `main`. Vercel includes files outside the app root so
  the workspace package `@simetry/design-tokens` is available during builds.

The web app has one Vercel project for both environments. Pushes to `staging`
create Preview deployments. `web-stg.simetry.app` is attached to the `staging`
branch and is public. Vercel Authentication is disabled for the whole project,
so generated Preview URLs are public too. Apple's public `form_post` callback
can now reach the web app.

Vercel classified the first deployment, from the `staging` branch, as a
Production deployment. The `web.simetry.app` project domain has since been
removed. Its DNS record still points to Vercel, so requests currently return
Vercel's unassigned-domain 404. The default `simetry-web.vercel.app` alias
still points to that first deployment from `staging` and is public while
protection is disabled. The project's production branch remains `main`, and an
Ignore Build Step currently skips builds from `main` until production setup is
reviewed. Do not describe the production domain as a ready release.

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

`web.simetry.app` is not assigned to a Vercel project. Production OAuth values
and a production API configuration are not in place. Keep production builds
skipped until the app's production setup is reviewed and configured.

## Staging access decision

The team is on Hobby, so Vercel refused a custom environment. The selected
two-project setup currently has Vercel Authentication disabled to make the
staging domain public. Generated Preview URLs are public while that setting is
off. Vercel lists custom environments for Pro and Enterprise. If the team gets
access to that feature, a `staging` custom environment can allow the staging
domain to be public while restoring authentication to Preview URLs.

Before opening production, confirm the web app has been reviewed and merged to
`main`, configure production-only API and OAuth values in Vercel, then remove
the temporary `main` Ignore Build Step.
