# Website preview on Vercel

The production project remains the existing `simetry` project, connected to
`withsimetry/simetry` with production branch `main` and root directory unset.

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

## Checks before changing the production project

- Review a successful preview build from the migration branch.
- Confirm the three locale routes, campus interactions, shared-plan routes,
  redirects, sitemap, and robots output.
- Compare mobile and desktop layouts against `www.simetry.app`.
- Confirm all existing production environment variables are still present.
- Confirm the existing `simetry` project continues to use the repository root.

The production project is not changed by this setup.

## Migration review branch

The migration lives on `chore/monorepo-migration`. Non-main branch changes
should create protected Preview deployments in `simetry-website-preview`.
Review previews at their Vercel deployment URL. The existing `simetry` project
still serves production from the repository root until the cutover is reviewed.
