const screens = "friends|likes|date|chats|profile|settings";
/** Only a screen of this app: never another site or an API address. */
export function safeNext(value: unknown) {
  return typeof value === "string" &&
    new RegExp(
      `^/(${screens})(/[a-zA-Z0-9_-]{1,90}){0,3}(\\?[^#\\\\]*)?$`,
    ).test(value)
    ? value
    : undefined;
}
/** Where the app's first version kept its screens: `/#chats/matches/<id>`. */
export function fromHash(hash: string) {
  const path = hash
    .replace(/^#/, "/")
    .replace(/^\/profile\/(settings|membership)$/, "/$1")
    .replace(/^\/profile\/blocked$/, "/settings/blocked")
    .replace(/^\/membership$/, "/profile/membership");
  return hash ? safeNext(path) : undefined;
}
export const home = (visible?: boolean) => (visible ? "/date" : "/friends");
