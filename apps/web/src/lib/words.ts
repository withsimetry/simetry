import type { Language, Words } from "./client";
import en from "./en.json";
import id from "./id.json";
import ms from "./ms.json";

/** Every text, for the server only: a page sends the browser the language it
 * is read in, not all three. */
export const words: Record<Language, Words> = { en, id, ms };
