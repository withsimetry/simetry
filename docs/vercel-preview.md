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

Pushes to `main` create Production deployments. `web.simetry.app` serves the
latest one and is public. A push to `main` that touches the web app therefore
goes live, so check the change on `web-stg.simetry.app` first. The default
`simetry-web.vercel.app` alias is public too, but it shows no provider buttons
because it is not the canonical origin.

## Release flow

Land work on `staging`, check it on `web-stg.simetry.app`, then bring the same
commits to `main` with a fast-forward or a normal merge. Do not squash
`staging` into `main`: Git then loses the shared history and the next merge
conflicts on every web app file.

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

## Production configuration

Set these values on the `simetry-web` Production environment only:

- `SIMETRY_API_URL` points to `https://api.simetry.app`.
- `SIMETRY_WEB_ORIGIN` is `https://web.simetry.app`.
- Microsoft uses the production registration. Google and LinkedIn currently
  use the same client IDs as staging.
- LinkedIn's gateway callback is
  `https://api.simetry.app/v1/auth/linkedin/callback`.
- Apple's Services ID is `app.simetry.web`, with the production web origin and
  `/oauth/apple` callback.

The production site offers all four providers. A complete sign-in with each
one on `web.simetry.app` has not been recorded yet. Verify them with real test
identities, along with Apple grant exchange and revocation.

## Staging access decision

The team is on Hobby, so Vercel refused a custom environment. The selected
two-project setup currently has Vercel Authentication disabled to make the
staging domain public. Generated Preview URLs are public while that setting is
off. Vercel lists custom environments for Pro and Enterprise. If the team gets
access to that feature, a `staging` custom environment can allow the staging
domain to be public while restoring authentication to Preview URLs.
