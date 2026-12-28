"use client";

import Script from "next/script";
import { useRef, useState } from "react";
import { ProviderMark, round } from "./provider-mark";

type Identity = {
  initialize(settings: {
    client_id: string;
    nonce: string;
    callback: (result: { credential: string }) => void;
  }): void;
  renderButton(node: HTMLElement, options: Record<string, string>): void;
};

/**
 * Google only signs people in through a button it draws itself, and ignores
 * clicks when that button is hidden. So this shows Google's own round logo
 * button at the size of ours. Until it arrives, a faded logo holds the place.
 */
export function GoogleLogin({
  label,
  fail,
}: {
  label: string;
  fail: () => void;
}) {
  const button = useRef<HTMLDivElement>(null);
  const [ready, show] = useState(false);
  async function render() {
    const node = button.current;
    try {
      const response = await fetch("/oauth/google?start=1", { method: "POST" });
      if (!response.ok || response.redirected) throw Error();
      const { client_id, nonce, state } = await response.json();
      if (!node || node !== button.current) return;
      const id = (
        window as unknown as Window & { google: { accounts: { id: Identity } } }
      ).google.accounts.id;
      id.initialize({
        client_id,
        nonce,
        callback: ({ credential }) => {
          const form = document.createElement("form");
          form.method = "POST";
          form.action = "/oauth/google";
          for (const [name, value] of Object.entries({
            state,
            id_token: credential,
          })) {
            const field = document.createElement("input");
            field.type = "hidden";
            field.name = name;
            field.value = value;
            form.append(field);
          }
          document.body.append(form);
          form.submit();
        },
      });
      id.renderButton(node, {
        type: "icon",
        size: "large",
        shape: "circle",
      });
      show(true);
    } catch {
      fail();
    }
  }
  return (
    <>
      <Script
        src="https://accounts.google.com/gsi/client"
        onReady={() => void render()}
        onError={fail}
      />
      <div
        title={label}
        className={`relative rounded-full focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${ready ? "size-14 overflow-hidden" : round}`}
      >
        {!ready && (
          <span className="opacity-40">
            <ProviderMark name="google" />
          </span>
        )}
        {/* Google's circle is 40px wide and ours is 56px. */}
        <div
          ref={button}
          className="absolute inset-0 grid scale-140 place-items-center [&_svg]:size-full"
        />
      </div>
    </>
  );
}
