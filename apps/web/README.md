# Simetry Web

Run from the workspace root with Node 24 and the pinned pnpm version.

```sh
pnpm install --frozen-lockfile
SIMETRY_API_URL=https://api-stg.simetry.app pnpm --filter @simetry/web dev
```

Open http://localhost:3001. Staging writes real data and may send real emails. Use test accounts. Local mock gateways are allowed on loopback only outside Vercel. Use pnpm lint, pnpm typecheck, pnpm check:i18n and pnpm build at the root.

Vercel deploys this package from the monorepo root `apps/web`. Push changes to
the `staging` branch to create a Preview deployment. The stable staging domain
is `https://web-stg.simetry.app` and is public so Apple's `form_post` callback
can reach the app. Vercel Authentication is disabled for the whole project,
which also makes generated Preview URLs public. The `web.simetry.app` domain
is reserved for production and currently has no project mapping. The `main`
branch is reserved for production after configuration and release review.
Vercel currently skips builds from `main`. Do not push web changes to `main` as
part of staging work.

The staging API URL and OAuth client IDs belong in Vercel's Preview environment.
Never copy Apple signing material or provider secrets to the browser app. Do
not use production data. Session cookies are host-specific and HTTP-only. The
member area includes Friends, Liked You, Date, Chats and profile settings.
Profile drafts persist on the server from the photo step. Finishing with dating
enabled sets profile visibility.

## Web provider setup

Set `SIMETRY_WEB_ORIGIN` to a single stable HTTPS preview origin without a
trailing slash. Use only the canonical host for the full flow. OAuth buttons
are hidden on other preview hosts. Configure runtime variables on the web
deployment only. Never copy a mobile signing key or provider secret to web.

- Google uses the official Identity Services popup. Register the origin as
  an Authorized JavaScript origin for the staging **Web application** client.
  Set `OAUTH_GOOGLE_CLIENT_ID` from the staging mobile config's
  `GOOGLE_SERVER_CLIENT_ID`. Check it is in Accounts' `GOOGLE_CLIENT_IDS`.
- Microsoft uses an Entra **Single-page application** redirect at
  `/oauth/microsoft` on this origin. Keep the native platform. Set
  `OAUTH_MICROSOFT_CLIENT_ID` to the staging registration ID and verify
  membership in `MICROSOFT_CLIENT_IDS`. Use code + PKCE without implicit grants.
- For LinkedIn and Apple first ship Accounts with `OAUTH_WEB_ORIGIN` matching
  the web origin. Keep the current LinkedIn mobile URL and gateway callback.
  Set `OAUTH_LINKEDIN_CLIENT_ID` to the gateway's public client ID and
  `OAUTH_LINKEDIN_GATEWAY_CALLBACK` to its exact registered HTTPS callback
  (`https://api-stg.simetry.app/v1/auth/linkedin/callback` for staging).
  Only web-prefixed state returns a sealed ticket to the browser.
- Apple needs a Services ID linked to the staging App ID, the preview domain
  and HTTPS return URL ending in `/oauth/apple`. Set
  `OAUTH_APPLE_CLIENT_ID` on the Preview deployment and include that same ID in
  Accounts' `APPLE_CLIENT_IDS` alongside the existing mobile IDs. The Accounts
  service uses that allowlist to verify the web ID token. Check grant exchange
  and revocation with the existing backend signing configuration.

## Production setup

Configure the Vercel Production environment with `SIMETRY_API_URL` set to
`https://api.simetry.app`, `SIMETRY_WEB_ORIGIN` set to
`https://web.simetry.app`, and production OAuth client IDs. Provider secrets
and Apple signing material stay on the backend; the browser app needs only
public client IDs.

Apple production sign-in requires a Services ID linked to the production App
ID, `web.simetry.app`, and the HTTPS return URL ending in `/oauth/apple`. Set
that Services ID as `OAUTH_APPLE_CLIENT_ID` in Vercel Production. The backend
must allow the same ID in `APPLE_CLIENT_IDS` and set `APPLE_WEB_CLIENT_ID` and
`OAUTH_WEB_ORIGIN=https://web.simetry.app` in its production configuration.
Do not enable the web Apple flow until the Services ID and domain ownership
are verified.

Run `pnpm build` and `pnpm test:social` here for synthetic flows. Separately
verify cancel, existing-account login, signup, linking and logout on staging
with real test identities. Do not share callback URLs, cookies or tokens.

## Social flow checks

Run `pnpm --filter @simetry/web build` then `pnpm --filter @simetry/web test:social` from the workspace root. The script starts the built app on loopback port 3219 and uses a mock gateway on an ephemeral port. It requires Chrome. Set CHROME_CHANNEL to another installed Playwright channel if needed. Set SCREENSHOTS to an existing local directory to retain screenshots with test data. Never point this script at a deployed gateway.

Active chats use a server-side WebSocket to the gateway. A time-limited HTTP stream signals changes to the browser. Messages are always fetched with an authenticated REST request after the last received sequence. While the stream is disconnected the foreground conversation polls every 3.5 seconds. Text, photo and video retries reuse their original idempotency key. The preview accepts MP4 and MOV files up to 4 MiB. The gateway retains its own file validation and permission checks. Validate read receipts, plan access after locking, profile visibility and limits with two real staging accounts before release.


## Membership and staging review

The server restricts Vercel Preview requests to https://api-stg.simetry.app. Do not set a production API URL or production OAuth credentials in Preview. Membership reads the signed-in account's backend entitlements. Checkout and purchase management remain in the mobile app. Incognito and photo insights require Prime. Verify current, expired and revoked access on staging before release.

For provider testing use a stable protected preview origin. Configure web-specific callbacks independently from the mobile scheme. The test suite uses dummy provider IDs, checks redirect parameters and rejected state for all four providers, then exercises simulated Apple and LinkedIn callbacks. It does not authenticate against real identity providers.

Review with two consenting staging test accounts. Verify chat delivery in both directions and after reconnecting. Confirm revocation after unmatch or blocking, then confirm media is no longer accessible. Check that the preview does not expose the session or gateway credentials to JavaScript. Do not use production accounts or purchases.
