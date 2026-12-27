"use client";

import Script from "next/script";
import { useRef, useState } from "react";

type Identity = {
  initialize(settings: {
    client_id: string;
    nonce: string;
    callback: (result: { credential: string }) => void;
  }): void;
  renderButton(node: HTMLElement, options: Record<string, string>): void;
};

export function GoogleLogin({ error }: { error: string }) {
  const button = useRef<HTMLDivElement>(null);
  const [failed, fail] = useState(false);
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
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "continue_with",
      });
    } catch {
      fail(true);
    }
  }
  return (
    <>
      <Script
        src="https://accounts.google.com/gsi/client"
        onReady={() => void render()}
        onError={() => fail(true)}
      />
      <div className="flex justify-center" ref={button} />
      {failed && (
        <p role="alert" className="text-center text-sm">
          {error}
        </p>
      )}
    </>
  );
}
