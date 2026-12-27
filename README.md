# Simetry web

A pnpm and Turborepo workspace for Simetry web projects.

## Apps

- apps/website is the existing marketing website.
- apps/web is the Simetry web application: Friends, Liked You, Date, Chats and Profile in the browser.

## Requirements

- Node.js 24
- pnpm 12.11.2

## Setup

Run pnpm install --frozen-lockfile, then pnpm dev.

## Checks

Run pnpm lint, pnpm typegen, pnpm typecheck, pnpm check:i18n, and pnpm build.

Vercel projects use apps/website or apps/web as their root directory. Each app deploys independently from the shared workspace.
