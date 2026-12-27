"use client";
import { Empty, useApp } from "@/components/app/kit";
import { Button } from "@/components/ui";

/** One screen broke: the menu stays, so there is always a way out. */
export default function ErrorScreen({ reset }: { reset: () => void }) {
  const { t } = useApp();
  return (
    <Empty art="warning" title={t.crashTitle} body={t.crashBody}>
      <Button small secondary onClick={reset}>
        {t.tryAgain}
      </Button>
    </Empty>
  );
}
