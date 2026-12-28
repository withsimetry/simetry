"use client";
import { useEffect, useId, useRef, useState } from "react";
import { api } from "@/lib/client";
import { fill } from "@/lib/format";
import { prepare } from "@/lib/image";
import { social } from "@/lib/social";
import { Confirm, caption, heading, useAction, useApp } from "../app/kit";
import { Back, Loader, Next, Plus, Trash } from "../icons";
import { Photo } from "../photo";

const tool =
  "grid size-9 place-items-center rounded-full bg-surface/95 text-foreground hover:bg-surface disabled:hidden";
/** Six places. Each photo can be dragged, or moved with its own buttons.
 * While a profile is being set up the last photo can still be taken away. */
export function PhotoEditor({
  setup = false,
  working,
}: {
  setup?: boolean;
  working?: (busy: boolean) => void;
}) {
  const { me, t, update } = useApp();
  const a = useAction();
  const ids = me.photo_ids ?? [];
  const picker = useId();
  useEffect(() => working?.(a.busy), [working, a.busy]);
  const [removing, remove] = useState("");
  const [adding, add] = useState(0);
  const dragged = useRef("");
  const [over, hover] = useState("");
  const latest = useRef(ids);
  latest.current = ids;
  const size = "aspect-[4/5]";
  const place = (id: string, to: number) => {
    const next = ids.filter((v) => v !== id);
    next.splice(to, 0, id);
    if (next.join() === ids.join()) return;
    void a.run(async () => {
      update({ photo_ids: next });
      try {
        await social("profile/photo-order", "PUT", { photo_ids: next });
      } catch (e) {
        update({ photo_ids: ids });
        throw e;
      }
    });
  };
  const upload = (files: File[]) =>
    a.run(async () => {
      const list = files.slice(0, 6 - ids.length);
      add(list.length);
      try {
        for (const file of list) {
          const { photo_id } = await api("upload", await prepare(file));
          if (photo_id) {
            latest.current = [...latest.current, photo_id];
            update({ photo_ids: latest.current });
          }
          add((n) => n - 1);
        }
      } finally {
        add(0);
      }
    });
  return (
    <section>
      {!setup && (
        <>
          <h2 className={heading}>{t.photosTitle}</h2>
          <p className={`${caption} mt-1 mb-4`}>
            {ids.length ? `${t.photoOrder} ${t.photoChanges}` : t.photoTipsBody}
          </p>
        </>
      )}
      <ul
        className={`grid gap-3 ${setup ? "grid-cols-3" : "grid-cols-2 min-[420px]:grid-cols-3"}`}
      >
        {ids.map((id, i) => (
          <li
            key={id}
            draggable={!a.busy}
            onDragStart={(e) => {
              dragged.current = id;
              e.dataTransfer.effectAllowed = "move";
            }}
            onDragOver={(e) => {
              if (!dragged.current) return;
              e.preventDefault();
              hover(id);
            }}
            onDragEnd={() => {
              dragged.current = "";
              hover("");
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragged.current) place(dragged.current, i);
              dragged.current = "";
              hover("");
            }}
            className={`relative ${size} overflow-hidden rounded-2xl bg-surface-muted md:cursor-grab ${over === id ? "ring-3 ring-accent" : ""}`}
          >
            <Photo id={id} alt={fill(t.insightPhoto, { number: i + 1 })} />
            {i === 0 && (
              <span className="absolute top-2 left-2 rounded-full bg-surface px-3 py-1 text-sm">
                {t.photoMain}
              </span>
            )}
            <span className="absolute inset-x-2 bottom-2 flex justify-between gap-1">
              <button
                type="button"
                className={tool}
                aria-label={`${t.photoEarlier}: ${i + 1}`}
                title={t.photoEarlier}
                disabled={!i || a.busy}
                onClick={() => place(id, i - 1)}
              >
                <Back size={18} />
              </button>
              {/* The small places have room for one arrow. */}
              {(!setup || !i) && (
                <button
                  type="button"
                  className={tool}
                  aria-label={`${t.photoLater}: ${i + 1}`}
                  title={t.photoLater}
                  disabled={i === ids.length - 1 || a.busy}
                  onClick={() => place(id, i + 1)}
                >
                  <Next size={18} />
                </button>
              )}
              <button
                type="button"
                className={`${tool} ml-auto`}
                aria-label={`${t.remove}: ${i + 1}`}
                title={t.remove}
                disabled={a.busy || (!setup && ids.length < 2)}
                onClick={() => remove(id)}
              >
                <Trash size={18} />
              </button>
            </span>
          </li>
        ))}
        {ids.length < 6 && (
          <li className={size}>
            <label
              className="relative grid size-full cursor-pointer place-items-center content-center gap-2 rounded-2xl border-2 border-dashed border-divider p-2 text-center text-[15px] text-accent transition hover:border-accent hover:bg-accent-soft focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent"
              aria-busy={!!adding}
            >
              {adding ? (
                <Loader className="motion-safe:animate-spin" />
              ) : (
                <Plus />
              )}
              {t.photoAdd}
              <input
                id={picker}
                data-focus={setup || undefined}
                type="file"
                multiple
                className="absolute inset-0 w-full cursor-pointer opacity-0"
                disabled={a.busy}
                aria-label={t.photoAdd}
                accept="image/jpeg,image/png"
                onChange={(e) => {
                  const files = [...(e.currentTarget.files ?? [])];
                  e.currentTarget.value = "";
                  if (files.length) void upload(files);
                }}
              />
            </label>
          </li>
        )}
        {setup &&
          [1, 2, 3, 4, 5].slice(ids.length).map((i) => (
            <li key={i} aria-hidden="true" className={size}>
              <label
                htmlFor={picker}
                className="grid size-full cursor-pointer place-items-center rounded-2xl bg-surface-muted text-foreground-muted transition-colors hover:bg-divider/70"
              >
                <Plus size={20} />
              </label>
            </li>
          ))}
      </ul>
      {setup && ids.length > 1 && (
        <p className={`${caption} mt-3`}>{t.photoOrder}</p>
      )}
      {!setup && ids.length === 1 && (
        <p className={`${caption} mt-3`}>{t.photoLast}</p>
      )}
      {a.error && <div className="mt-3">{a.error}</div>}
      {removing && (
        <Confirm
          title={t.photoRemoveTitle}
          action={t.remove}
          keep={t.cancel}
          close={() => remove("")}
          run={async () => {
            await api("remove", { id: removing });
            update({ photo_ids: ids.filter((v) => v !== removing) });
            remove("");
          }}
        />
      )}
    </section>
  );
}
