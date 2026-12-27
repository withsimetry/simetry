import { type ComponentProps, type ReactNode, useState } from "react";
import type { Language, Words } from "@/lib/client";
import { Check, ChevronDown, Eye, EyeOff, Globe, Loader, Next } from "./icons";

export const field =
  "w-full min-w-0 rounded-2xl border border-divider bg-surface px-4 h-12 text-base transition-colors hover:border-foreground-muted/60 focus:border-accent focus:outline-1 focus:outline-offset-0 focus:outline-accent aria-invalid:border-destructive placeholder:text-foreground-muted disabled:bg-surface-muted disabled:text-foreground-muted";
export const prominent =
  "w-full min-w-0 rounded-2xl bg-surface border border-divider px-5 h-14 text-lg tracking-[-.015em] transition-colors hover:border-foreground-muted/60 placeholder:text-foreground-muted focus:outline-1 focus:outline-offset-0 focus:outline-accent focus:border-accent";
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
    <header className="mb-6 space-y-2">
      <h1 className="text-[32px] md:text-[36px] leading-[1.12] tracking-[-.03em] font-medium">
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
export function Password({
  t,
  repeat = false,
  login = false,
}: {
  t: Words;
  repeat?: boolean;
  login?: boolean;
}) {
  const [shown, set] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  const id = repeat ? "confirm" : "password";
  return (
    <div className="text-[15px]">
      <label className="sr-only" htmlFor={id}>
        {repeat ? t.repeat : t.passwordLabel}
      </label>
      <div className="relative">
        <input
          name={id}
          id={id}
          type={shown ? "text" : "password"}
          placeholder={repeat ? t.repeat : t.passwordLabel}
          className={`${prominent} pr-14`}
          autoComplete={login ? "current-password" : "new-password"}
          required
          minLength={login ? 1 : 12}
          maxLength={256}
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
      {{ en: "English", id: "Indonesia", ms: "Melayu" }[lang]}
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
export function NextButton({
  label,
  busy,
  disabled,
}: {
  label: string;
  busy: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      aria-label={label}
      title={label}
      aria-busy={busy}
      disabled={disabled || busy}
      className="size-14 ml-auto bg-accent text-white rounded-full grid place-items-center transition enabled:hover:bg-[#1c3be0] enabled:active:scale-95 disabled:bg-surface-muted disabled:text-foreground-muted"
    >
      {busy ? (
        <Loader size={26} className="motion-safe:animate-spin" />
      ) : (
        <Next size={28} />
      )}
    </button>
  );
}
export function OptionRow({
  selected,
  emoji,
  children,
  onClick,
  disabled,
}: {
  selected: boolean;
  emoji?: string;
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      onClick={onClick}
      className="min-h-16 w-full px-5 py-2 flex items-center text-left gap-4 rounded-[20px] border border-divider bg-surface transition enabled:active:scale-[.98] enabled:hover:border-accent/50 aria-pressed:bg-accent-soft aria-pressed:border-accent disabled:bg-surface-muted disabled:border-transparent disabled:text-foreground-muted"
    >
      {emoji && (
        <span className="text-[26px]" aria-hidden="true">
          {emoji}
        </span>
      )}
      {children}
      {selected && <Check className="ml-auto text-accent shrink-0" />}
    </button>
  );
}
export function Otp({ label }: { label: string }) {
  const [digits, set] = useState("");
  return (
    <div className="relative group">
      <input
        aria-label={label}
        className="absolute inset-0 z-10 w-full opacity-0"
        autoComplete="one-time-code"
        inputMode="numeric"
        pattern="[0-9]{6}"
        maxLength={6}
        required
        name="code"
        value={digits}
        onChange={(e) => set(e.currentTarget.value.replace(/[^0-9]/g, ""))}
      />
      <div aria-hidden="true" className="flex gap-2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={`h-[66px] flex-1 text-[40px] grid place-items-center border-b-4 ${digits[i] ? "border-accent" : i === digits.length ? "border-divider group-focus-within:border-accent" : "border-divider"}`}
          >
            {digits[i]}
          </span>
        ))}
      </div>
    </div>
  );
}
