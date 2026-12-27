"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Page, panel, round, useApp } from "../app/kit";
import { ChevronRight, Edit, EyeOff, Settings } from "../icons";
import { Facts, Name, Photos } from "../people/profile-card";
import { pill } from "../ui";
import { usePlan } from "./membership";

export function ProfilePage() {
  const { me, t } = useApp();
  const { tier } = usePlan();
  const [index, select] = useState(0);
  return (
    <Page
      title={t.myProfile}
      width="reading"
      actions={
        <>
          <Link href="/profile/edit" className={pill("secondary", true)}>
            <Edit size={18} />
            {t.profileEdit}
          </Link>
          <Link
            href="/settings"
            aria-label={t.settings}
            title={t.settings}
            className={`${round} md:hidden`}
          >
            <Settings />
          </Link>
        </>
      }
    >
      {!me.visible && (
        <Link
          href="/settings"
          className="mb-5 flex items-center gap-3 rounded-2xl bg-accent-soft px-4 py-3 text-accent-deep"
        >
          <EyeOff />
          <span className="mr-auto">{t.profileHidden}</span>
          <ChevronRight size={20} />
        </Link>
      )}
      <div
        className={`grid overflow-hidden lg:min-h-[600px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] ${panel} ring-1 ring-divider/60`}
      >
        <Photos
          person={me}
          index={index}
          select={select}
          className="aspect-[4/5] max-h-[70dvh] w-full lg:aspect-auto lg:h-full lg:max-h-none"
        />
        <div className="space-y-6 p-5 sm:p-8">
          <Name person={me} />
          <Facts person={me} />
          <Link
            href="/profile/membership"
            className="flex items-center gap-3 rounded-2xl bg-accent-soft px-4 py-3 text-accent-deep hover:brightness-[.98]"
          >
            <Image
              src="/perk_unlimitedLikes_still.png"
              width={44}
              height={44}
              alt=""
            />
            <span className="mr-auto">
              {t.membership}
              {tier && (
                <span className="block text-sm">
                  {tier === "free"
                    ? t.freeTier
                    : tier === "prime"
                      ? "Prime"
                      : "Plus"}
                </span>
              )}
            </span>
            <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </Page>
  );
}
