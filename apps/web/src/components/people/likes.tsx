"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSWRConfig } from "swr";
import { fill } from "@/lib/format";
import { campus, type Match, type Person, social } from "@/lib/social";
import { usePerson } from "../app/data";
import {
  Bones,
  Empty,
  Failed,
  NotHere,
  Page,
  Stale,
  useAction,
  useApp,
  Waiting,
} from "../app/kit";
import { useLikes } from "../app/shell";
import { Photo } from "../photo";
import { pill } from "../ui";
import { Matched, Stage } from "./date";

const grid =
  "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:gap-5";
export function LikesPage() {
  const { t } = useApp();
  const { data, error, mutate } = useLikes();
  const total = data?.total ?? 0;
  return (
    <Page
      title={t.navLikedYou}
      lead={
        total > 0 && (
          <p className="mt-1 text-foreground-muted">
            {fill(t.likesWaiting, { count: total })}
          </p>
        )
      }
    >
      {!!data && <Stale error={error} retry={() => mutate()} />}
      {!data ? (
        error ? (
          <Failed error={error} retry={() => mutate()} />
        ) : (
          <Waiting>
            <div className={grid}>
              {[0, 1, 2, 3].map((i) => (
                <Bones key={i} className="aspect-[4/5] rounded-3xl" />
              ))}
            </div>
          </Waiting>
        )
      ) : !total ? (
        <Empty
          art="match_heart"
          title={t.likesEmptyTitle}
          body={t.likesEmptyBody}
        >
          <Link href="/date" className={pill("primary", true)}>
            {t.navDiscover}
          </Link>
        </Empty>
      ) : !data.revealed ? (
        <div className="relative">
          <div aria-hidden="true" className={grid}>
            {(data.previews?.length
              ? data.previews
              : Array(Math.min(8, total)).fill("")
            )
              .slice(0, 8)
              .map((preview, i) => (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: blurred pictures have no name and keep their order.
                  key={i}
                  className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface-muted"
                >
                  {preview && (
                    <Image
                      unoptimized
                      src={`data:image/jpeg;base64,${preview}`}
                      fill
                      alt=""
                      className="scale-125 object-cover blur-xl"
                    />
                  )}
                </div>
              ))}
          </div>
          <div className="sticky bottom-24 z-10 mx-auto mt-[-8rem] max-w-md rounded-3xl bg-surface p-6 text-center shadow-[0_12px_40px_rgb(24_28_37/16%)] md:bottom-8">
            <Image
              src="/perk_likedYou_still.png"
              alt=""
              width={72}
              height={72}
              className="mx-auto"
            />
            <h2 className="mt-2 text-2xl tracking-[-.02em]">
              {t.likesUnlockTitle}
            </h2>
            <p className="mt-1 mb-4 text-foreground-muted">{t.appManage}</p>
            <Link href="/profile/membership" className={pill("primary", true)}>
              {t.membership}
            </Link>
          </div>
        </div>
      ) : (
        <ul className={grid}>
          {data.profiles?.map((p) => (
            <li key={p.account_id}>
              <Link
                href={`/likes/${p.account_id}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl"
              >
                <Photo id={p.photo_ids?.[0]} />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-surface-dark/85 to-transparent px-4 pt-14 pb-4 text-white">
                  <span className="block truncate text-xl tracking-[-.02em]">
                    {p.display_name}
                  </span>
                  <span className="block truncate text-sm text-white/90">
                    {campus(p.campus_id)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
/** Someone who liked you, with the same two answers as in Date. */
export function LikePage({ id }: { id: string }) {
  const { t, go, back } = useApp();
  const { data: likes, mutate } = useLikes();
  const listed = likes?.profiles?.find((p) => p.account_id === id);
  const other = usePerson(likes && !listed ? id : undefined);
  const { mutate: any } = useSWRConfig();
  const a = useAction();
  const [match, meet] = useState<{ match: Match; person: Person }>();
  const person = listed ?? other.data;
  function decide(like: boolean) {
    if (!person) return;
    void a.run(async () => {
      const r = await social(like ? "likes" : "passes", "POST", {
        account_id: person.account_id,
      });
      if (r.match?.id) {
        meet({ match: r.match, person });
        void any("rooms");
      } else back("likes");
      void mutate();
    });
  }
  return (
    <Page
      title={
        match ? (match.person.display_name ?? t.navLikedYou) : t.navLikedYou
      }
      back="likes"
      width="reading"
    >
      {a.error && <div className="mb-4">{a.error}</div>}
      {person === null ? (
        <NotHere title={t.profileGone} body={t.profileGoneBody} />
      ) : person ? (
        <div className="lg:flex lg:h-[min(720px,calc(100dvh-150px))]">
          <Stage person={person} decide={decide} busy={a.busy || !!match} />
        </div>
      ) : other.error ? (
        <Failed error={other.error} retry={() => other.mutate()} />
      ) : (
        <Bones className="h-[60dvh] rounded-[28px]" />
      )}
      {match && (
        <Matched
          {...match}
          close={() => go("likes")}
          talk={() => go(`chats/matches/${match.match.id}`)}
        />
      )}
    </Page>
  );
}
