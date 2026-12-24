/**
 * The university waitlist needs the Simetry backend. Without `SIMETRY_API_URL`
 * the site shows no form, so a deploy never offers one that cannot send.
 */
export const waitlistOpen = Boolean(process.env.SIMETRY_API_URL);
