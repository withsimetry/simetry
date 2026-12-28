import { type ComponentProps, type ReactNode, useState } from "react";
import type { Language, Words } from "@/lib/client";
import { fill } from "@/lib/format";
import { Check, ChevronDown, Eye, EyeOff, Globe, Loader } from "./icons";

export const field =
  "w-full min-w-0 rounded-2xl border border-divider bg-surface px-4 h-12 text-base transition-colors hover:border-foreground-muted/60 focus:border-accent focus:outline-1 focus:outline-offset-0 focus:outline-accent aria-invalid:border-destructive placeholder:text-foreground-muted disabled:bg-surface-muted disabled:text-foreground-muted";
export const prominent =
  "w-full min-w-0 rounded-full bg-surface border border-foreground/12 px-6 h-[60px] text-lg tracking-[-.015em] transition-colors hover:border-foreground-muted/60 placeholder:text-foreground-muted focus:outline-1 focus:outline-offset-0 focus:outline-accent focus:border-accent";
export const link =
  "inline-flex min-h-6 items-center text-accent hover:underline underline-offset-4 disabled:text-foreground-muted disabled:no-underline text-[15px]";
export const subtle =
  "text-foreground-muted text-lg leading-[1.5] tracking-[-.015em]";
export function Title({
  children,
  desc,
}: {
  children: ReactNode;
  desc?: ReactNode;
}) {
  return (
    <header className="mb-7 space-y-3">
      <h1
        tabIndex={-1}
        className="text-[32px] leading-[1.12] tracking-[-.03em] font-medium text-balance outline-none"
      >
        {children}
      </h1>
      {desc && (
        <p className="text-foreground-secondary text-lg leading-[1.5] tracking-[-.015em]">
          {desc}
        </p>
      )}
    </header>
  );
}
const looks = {
  primary: "bg-accent text-white enabled:hover:bg-[#1c3be0]",
  secondary:
    "bg-surface text-foreground border border-divider enabled:hover:bg-canvas",
  charcoal: "bg-foreground text-white enabled:hover:bg-[#2b3140]",
  danger: "bg-[#fdecea] text-destructive enabled:hover:bg-[#fbdcd8]",
};
/** Also for links that act as buttons. Unavailable is grey, never a pale blue. */
export const pill = (look: keyof typeof looks = "primary", small = false) =>
  `inline-flex items-center justify-center gap-2 rounded-full font-medium text-center transition active:scale-[.98] disabled:active:scale-100 disabled:border-transparent disabled:bg-surface-muted disabled:text-foreground-muted ${small ? "min-h-10 px-4 text-[15px]" : "min-h-[52px] px-6 text-base"} ${looks[look]}`;
export function Button({
  busy,
  secondary,
  charcoal,
  danger,
  small,
  className,
  children,
  ...props
}: ComponentProps<"button"> & {
  busy?: boolean;
  secondary?: boolean;
  charcoal?: boolean;
  danger?: boolean;
  small?: boolean;
}) {
  const look = danger
    ? "danger"
    : secondary
      ? "secondary"
      : charcoal
        ? "charcoal"
        : "primary";
  return (
    <button
      type={props.onClick ? "button" : "submit"}
      {...props}
      disabled={busy || props.disabled}
      aria-busy={busy}
      className={`${pill(look, small)} ${className ?? (small ? "" : "w-full")}`}
    >
      {busy && <Loader size={20} className="motion-safe:animate-spin" />}
      {children}
    </button>
  );
}
export function Label({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: Children contain the labeled form control.
    <label className="block space-y-2">
      <span className="block text-[15px]">{title}</span>
      {children}
    </label>
  );
}
export const passwordLength = { min: 12, max: 128 };
export function Password({ t, login = false }: { t: Words; login?: boolean }) {
  const [shown, set] = useState(false);
  const [length, count] = useState(0);
  const Icon = shown ? EyeOff : Eye;
  const enough = length >= passwordLength.min;
  return (
    <div className="text-[15px]">
      <div className="relative">
        <input
          name="password"
          aria-label={t.passwordLabel}
          aria-describedby={login ? undefined : "password-rule"}
          data-focus={login ? undefined : true}
          type={shown ? "text" : "password"}
          placeholder={t.passwordLabel}
          className={`${prominent} pr-14`}
          autoComplete={login ? "current-password" : "new-password"}
          required
          minLength={login ? 1 : passwordLength.min}
          maxLength={256}
          onChange={(e) => count(Array.from(e.target.value).length)}
        />
        <button
          type="button"
          aria-label={shown ? t.passwordHide : t.passwordShow}
          className="absolute inset-y-0 right-0 px-4 text-foreground-muted"
          onClick={() => set(!shown)}
        >
          <Icon size={20} />
        </button>
      </div>
      {!login && (
        <p
          id="password-rule"
          className={`mt-3 flex items-center gap-2 ${enough ? "text-accent-deep" : "text-foreground-muted"}`}
        >
          <Check size={18} className={enough ? "" : "opacity-40"} />
          <span className="mr-auto">
            {fill(t.passwordMinimum, { minimum: passwordLength.min })}
          </span>
          <span aria-hidden="true">
            {fill(t.characterCount, {
              length: Math.min(length, passwordLength.min),
              max: passwordLength.min,
            })}
          </span>
        </p>
      )}
    </div>
  );
}
export function Chip({
  selected,
  disabled,
  onClick,
  children,
}: {
  selected: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
      className={
        "inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-4 h-10 border text-[15px] transition disabled:bg-surface-muted disabled:border-transparent disabled:text-foreground-muted " +
        (selected
          ? "bg-accent-soft text-accent-deep border-accent"
          : "bg-surface border-divider enabled:hover:bg-canvas")
      }
    >
      {selected && <Check size={15} />}
      {children}
    </button>
  );
}
export function Locale({
  lang,
  change,
  t,
}: {
  lang: Language;
  change: (value: Language) => void;
  t: Words;
}) {
  return (
    <label className="relative flex items-center gap-2 text-sm rounded-full px-3 h-10 bg-canvas hover:bg-surface-muted focus-within:ring-2 ring-accent">
      <Globe size={18} />
      <span className="max-sm:hidden">
        {{ en: "English", id: "Indonesia", ms: "Melayu" }[lang]}
      </span>
      <span className="uppercase sm:hidden">{lang}</span>
      <ChevronDown size={15} />
      <select
        className="absolute inset-0 opacity-0 w-full"
        aria-label={t.language}
        value={lang}
        onChange={(e) => change(e.target.value as Language)}
      >
        <option value="en">English</option>
        <option value="id">Bahasa Indonesia</option>
        <option value="ms">Bahasa Melayu</option>
      </select>
    </label>
  );
}
const choices = {
  row: "min-h-16 w-full gap-4 rounded-[20px] border-[1.5px] border-foreground/12 bg-surface px-5 py-3 text-left hover:border-foreground-muted/60 has-checked:border-accent has-checked:bg-accent-soft",
  chip: "min-h-10 gap-1.5 rounded-full border-[1.5px] border-transparent bg-surface-muted px-4 py-1.5 text-[15px] hover:bg-divider/70 has-checked:border-accent has-checked:bg-accent-soft has-checked:text-accent-deep",
  card: "w-full gap-5 rounded-[32px] border-[1.5px] border-foreground/12 bg-surface p-5 text-left hover:border-foreground-muted/60 has-checked:border-accent has-checked:bg-accent-soft",
};
/** One answer out of several. It is a real radio button or checkbox, so the
 * arrow keys, Space and a screen reader treat it as one. */
export function Choice({
  look,
  many,
  mark,
  note,
  art,
  children,
  ...input
}: Omit<ComponentProps<"input">, "type" | "className"> & {
  look: keyof typeof choices;
  many?: boolean;
  mark?: string;
  note?: string;
  art?: ReactNode;
}) {
  return (
    <label
      className={`relative flex cursor-pointer items-center transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent has-disabled:cursor-default has-disabled:border-transparent has-disabled:bg-surface-muted has-disabled:text-foreground-muted ${choices[look]}`}
    >
      <input
        {...input}
        type={many ? "checkbox" : "radio"}
        className="peer absolute inset-0 size-full cursor-[inherit] scroll-mt-6 scroll-mb-32 opacity-0"
      />
      {art}
      {look === "chip" && (
        <Check size={16} className="hidden peer-checked:block" />
      )}
      {mark && (
        <span
          className="text-[26px] leading-none transition-transform duration-200 peer-checked:scale-115"
          aria-hidden="true"
        >
          {mark}
        </span>
      )}
      <span className="min-w-0 [overflow-wrap:anywhere]">
        <span className={look === "card" ? "block text-xl" : ""}>
          {children}
        </span>
        {note && (
          <span className="mt-1 block text-[15px] leading-[1.45] text-foreground-secondary">
            {note}
          </span>
        )}
      </span>
      {look === "row" && (
        <Check className="invisible ml-auto shrink-0 text-accent peer-checked:visible" />
      )}
    </label>
  );
}
export function Otp({ label }: { label: string }) {
  const [digits, set] = useState("");
  return (
    <div className="group relative">
      <input
        aria-label={label}
        className="absolute inset-0 z-10 w-full opacity-0"
        autoComplete="one-time-code"
        inputMode="numeric"
        pattern="[0-9]{6}"
        maxLength={6}
        required
        data-focus
        name="code"
        value={digits}
        onChange={(e) => {
          const next = e.currentTarget.value.replace(/[^0-9]/g, "");
          set(next);
          // The last digit sends it, as in the mobile app.
          const { form } = e.currentTarget;
          if (next.length === 6 && digits.length < 6)
            setTimeout(() => form?.requestSubmit());
        }}
      />
      <div aria-hidden="true" className="flex gap-2.5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={`flex h-[66px] min-w-0 flex-1 flex-col items-center text-[40px] leading-none tracking-[-.04em] ${i === 3 ? "ml-3" : ""}`}
          >
            <span className="grid flex-1 place-items-center">
              {digits[i] ??
                (i === digits.length && (
                  <span className="h-8 w-0.5 rounded-full group-focus-within:bg-accent" />
                ))}
            </span>
            <span
              className={`h-1 w-full rounded-full transition-colors ${digits[i] ? "bg-foreground" : i === digits.length ? "bg-divider group-focus-within:bg-accent" : "bg-divider"}`}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
