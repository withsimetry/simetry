const endpoints = {
  google: "",
  microsoft: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
  apple: "https://appleid.apple.com/auth/authorize",
  linkedin: "https://www.linkedin.com/oauth/v2/authorization",
};
export type Provider = keyof typeof endpoints;
export function config(name: string) {
  if (!Object.hasOwn(endpoints, name) || !process.env.SIMETRY_WEB_ORIGIN)
    return;
  const provider = name as Provider;
  const authorize = endpoints[provider];
  const prefix = `OAUTH_${name.toUpperCase()}`;
  const id = process.env[`${prefix}_CLIENT_ID`];

  const callback = `${process.env.SIMETRY_WEB_ORIGIN}/oauth/${name}`;
  // LinkedIn uses the gateway's sealed ticket and must return to this web origin.
  const redirect =
    provider === "linkedin"
      ? process.env.OAUTH_LINKEDIN_GATEWAY_CALLBACK
      : callback;
  if (!id || !redirect) return;
  return { provider, id, authorize, redirect };
}
export function providers() {
  return (Object.keys(endpoints) as Provider[]).filter((name) => config(name));
}
