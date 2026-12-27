# Website preview on Vercel

The production project remains the existing `simetry` project, connected to
`withsimetry/simetry` with production branch `main` and root directory
`apps/website`. The existing live deployment stays active until a new commit
reaches `main`.

The isolated preview project is `simetry-website-preview`. It connects to the
same repository with root directory `apps/website`, Next.js framework,
Node.js 26.x, and source files outside the root directory included. Its
production branch is `main`, so `chore/monorepo-migration` creates Preview
deployments. It has no production domain. Preview deployments use Vercel
Authentication.

The workspace uses pnpm 12.11.2. Vercel should install from the workspace
root using `pnpm-lock.yaml`, then build `apps/website`. Keep the Root
Directory setting as `apps/website` and leave install, build, and output
commands on automatic detection unless a Vercel preview build shows that a
specific override is needed.

## Cutover checks

- Review a successful preview build from the migration branch.
- Confirm the three locale routes, campus interactions, shared-plan routes,
  redirects, sitemap, and robots output.
- Compare mobile and desktop layouts against `www.simetry.app`.
- Confirm all existing production environment variables are still present.
- Confirm the `simetry` project uses `apps/website` and production remains on `main`.

The live project settings now point to the workspace app. The production deployment has not changed yet.

## Migration review branch

The migration lives on `chore/monorepo-migration`. Non-main branch changes
should create protected Preview deployments in `simetry-website-preview`.
Review previews at their Vercel deployment URL. The existing `simetry` project keeps its production branch on `main`.
