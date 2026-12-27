import {
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Globe2,
  LoaderCircle,
} from "lucide-react";

import { type ComponentProps, type ReactNode, useState } from "react";
import type { Language, Words } from "@/lib/client";

export const field =
  "w-full min-w-0 rounded-2xl border border-transparent bg-surface-muted px-4 h-12 text-base transition focus:border-accent focus:outline-1 focus:outline-accent placeholder:text-foreground-muted disabled:opacity-60";
export const prominent =
  "w-full min-w-0 rounded-full bg-white border border-black/12 px-5 h-[60px] text-lg tracking-[-.015em] placeholder:text-foreground-muted focus:outline-1 focus:outline-accent focus:border-accent";
export const link =
  "text-accent hover:underline underline-offset-4 disabled:text-foreground-muted text-[15px]";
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
export function Button({
  busy,
  secondary,
  charcoal,
  children,
  ...props
}: ComponentProps<"button"> & {
  busy?: boolean;
  secondary?: boolean;
  charcoal?: boolean;
}) {
  return (
    <button
      type="submit"
      {...props}
      disabled={busy || props.disabled}
      aria-busy={busy}
      className={
        "flex items-center justify-center gap-2 w-full min-h-[52px] rounded-full px-6 text-base font-medium transition enabled:active:scale-[.98] disabled:opacity-50 " +
        (secondary
          ? "bg-white border border-black/12 hover:bg-canvas"
          : charcoal
            ? "bg-foreground hover:brightness-125 text-white"
            : "bg-accent hover:brightness-95 text-white")
      }
    >
      {busy && <LoaderCircle size={20} className="motion-safe:animate-spin" />}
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
        "inline-flex items-center gap-1.5 rounded-full px-4 h-10 border text-[15px] transition disabled:opacity-50 " +
        (selected
          ? "bg-accent-soft text-accent-deep border-accent"
          : "bg-surface-muted border-transparent hover:brightness-95")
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
      <Globe2 size={17} strokeWidth={1.5} />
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
      className="size-[60px] ml-auto bg-accent text-white rounded-full grid place-items-center transition enabled:hover:brightness-95 enabled:active:scale-95 disabled:opacity-40"
    >
      {busy ? (
        <LoaderCircle className="motion-safe:animate-spin" />
      ) : (
        <ArrowRight size={32} strokeWidth={1.5} />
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
      className="min-h-16 w-full px-5 py-2 flex items-center text-left gap-4 rounded-[20px] border-[1.5px] border-black/12 transition enabled:active:scale-[.98] enabled:hover:border-accent/50 aria-pressed:bg-accent-soft aria-pressed:border-accent disabled:opacity-50"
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
