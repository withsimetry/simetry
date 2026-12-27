"use client";
import Image from "next/image";
import { createContext, useContext, useEffect } from "react";
import type { Words } from "@/lib/client";
import { Button, pill } from "./ui";

type Said = Pick<
  Words,
  | "crashTitle"
  | "crashBody"
  | "loadFailedTitle"
  | "waitNotice"
  | "serverError"
  | "notFoundTitle"
  | "notFoundBody"
  | "goHome"
  | "tryAgain"
>;
/** Sent with every page, since nothing can be loaded once one has broken. */
const Texts = createContext<Said>({} as Said);
export const BrokenWords = Texts.Provider;

/** A whole page that could not open, or does not exist. */
export function Broken({
  missing,
  reason,
  again,
}: {
  missing?: boolean;
  /** The server could not be asked who this is. */
  reason?: "down" | "busy";
  again?: () => void;
}) {
  const t = useContext(Texts);
  useEffect(() => {
    if (reason !== "busy") return;
    const timer = setTimeout(() => location.reload(), 20000);
    return () => clearTimeout(timer);
  }, [reason]);
  const [title, body] = missing
    ? [t.notFoundTitle, t.notFoundBody]
    : reason
      ? [t.loadFailedTitle, reason === "busy" ? t.waitNotice : t.serverError]
      : [t.crashTitle, t.crashBody];
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col items-center justify-center gap-2 px-5 text-center">
      <Image
        src={missing ? "/magnifier_still.png" : "/warning_still.png"}
        width={112}
        height={112}
        alt=""
      />
      <h1 className="mt-2 text-[28px] leading-tight tracking-[-.03em]">
        {title}
      </h1>
      <p className="mb-4 text-foreground-muted">{body}</p>
      {missing ? (
        <a href="/" className={pill()}>
          {t.goHome}
        </a>
      ) : (
        <Button className="" onClick={again ?? (() => location.reload())}>
          {t.tryAgain}
        </Button>
      )}
    </main>
  );
}
