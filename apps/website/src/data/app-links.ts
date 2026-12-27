/**
 * Opens an installed app at one of its own addresses (`/plan/<id>`). The app
 * registers the scheme; see its docs/adr on share links.
 */
export const appLink = (path: string) => `simetry://app${path}`;
