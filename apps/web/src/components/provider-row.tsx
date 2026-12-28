"use client";

import { useState } from "react";
import type { Words } from "@/lib/client";
import type { Provider } from "@/lib/providers";
import { GoogleLogin } from "./google-login";
import { ProviderMark, round } from "./provider-mark";

const order = [
  ["apple", "loginApple"],
  ["google", "loginGoogle"],
  ["microsoft", "loginMicrosoft"],
  ["linkedin", "loginLinkedIn"],
] as const;

/** The other ways to sign in: one row of logos, as in the mobile app. */
export function ProviderRow({ offered, t }: { offered: Provider[]; t: Words }) {
  const [failed, fail] = useState(false);
  return (
    <div className="mt-5 space-y-3">
      <p className="text-center text-foreground-muted text-sm">
        {t.loginOtherWays}
      </p>
      <div className="flex justify-center gap-4">
        {order
          .filter(([name]) => offered.includes(name))
          .map(([name, label]) =>
            name === "google" ? (
              <GoogleLogin
                key={name}
                label={t[label]}
                fail={() => fail(true)}
              />
            ) : (
              <a
                key={name}
                href={`/oauth/${name}?start=1`}
                aria-label={t[label]}
                title={t[label]}
                className={round}
              >
                <ProviderMark name={name} />
              </a>
            ),
          )}
      </div>
      {failed && (
        <p role="alert" className="text-center text-sm">
          {t.signInProviderRefused}
        </p>
      )}
    </div>
  );
}
