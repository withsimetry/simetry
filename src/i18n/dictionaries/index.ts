import type { Locale } from "../config";
import { type Dictionary, en } from "./en";
import { id } from "./id";
import { ms } from "./ms";

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { en, id, ms };
