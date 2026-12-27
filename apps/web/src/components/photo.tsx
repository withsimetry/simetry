import Image from "next/image";
import {
  createContext,
  type RefObject,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { request } from "@/lib/client";
import { passing, picture } from "@/lib/photos";
import { call } from "@/lib/social";
import { Alert, Refresh, User } from "./icons";

/** The photo that came with the page, which is shown by its address. */
export const FirstPhoto = createContext<string | undefined>(undefined);

/** True once the element has been close to the screen. */
export function useNear(ref: RefObject<Element | null>, off = false) {
  const [near, set] = useState(off);
  useEffect(() => {
    const el = ref.current;
    if (near || !el) return;
    const watch = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && set(true),
      { rootMargin: "240px" },
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, [near, ref]);
  return near;
}

export function usePicture(
  key: string,
  load: () => Promise<Response>,
  on = true,
) {
  const [state, set] = useState<{
    key?: string;
    url?: string;
    failed?: boolean;
  }>({});
  const [attempt, again] = useState(0);
  const source = useRef(load);
  source.current = load;
  useEffect(() => {
    if (!on || !key) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    picture(key, () => source.current())
      .then((url) => active && set({ key, url }))
      .catch((e) => {
        if (!active) return;
        set({ key, failed: true });
        if (passing(e) && attempt < 3)
          timer = setTimeout(() => again(attempt + 1), 12000 * (attempt + 1));
      });
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [key, on, attempt]);
  const now = state.key === key ? state : {};
  return { url: now.url, failed: now.failed, retry: () => again(attempt + 1) };
}

/** A member's photo, filling its parent. `retry` is the label of a button to
 * load it again; leave it out inside another button. */
export function Photo({
  id,
  alt = "",
  eager = false,
  small = false,
  retry,
  className = "object-cover",
}: {
  id?: string;
  alt?: string;
  eager?: boolean;
  small?: boolean;
  retry?: string;
  className?: string;
}) {
  const box = useRef<HTMLSpanElement>(null);
  const near = useNear(box, eager);
  const image = useRef<HTMLImageElement>(null);
  const [broken, drop] = useState(false);
  const given = useContext(FirstPhoto) === id && !broken && !small;
  // It may have failed before React was listening.
  useEffect(() => {
    if (image.current?.complete && !image.current.naturalWidth) drop(true);
  }, []);
  const {
    url,
    failed,
    retry: again,
  } = usePicture(
    id ? `photo/${id}` : "",
    () => request("photo", { id }),
    near && !given,
  );
  return (
    <span
      ref={box}
      className="absolute inset-0 grid place-items-center bg-surface-muted text-foreground-muted"
    >
      {!id ? (
        <User size={small ? 20 : 48} strokeWidth={1.3} />
      ) : given ? (
        <Image
          ref={image}
          unoptimized
          src={`/api/photo/${id}`}
          alt={alt}
          fill
          loading="eager"
          fetchPriority="high"
          draggable={false}
          className={className}
          onError={() => drop(true)}
        />
      ) : url ? (
        <Image
          unoptimized
          src={url}
          alt={alt}
          fill
          draggable={false}
          className={`${className} motion-safe:animate-in motion-safe:fade-in duration-200`}
        />
      ) : failed ? (
        retry ? (
          <button
            type="button"
            className="grid justify-items-center gap-2 p-4 text-sm"
            onClick={again}
          >
            <Refresh />
            {retry}
          </button>
        ) : (
          <Alert size={small ? 18 : 28} />
        )
      ) : (
        <span className="absolute inset-0 motion-safe:animate-pulse bg-surface-muted" />
      )}
    </span>
  );
}

/** A picture that belongs to a plan or a chat, by its address. */
export function Attached({
  path,
  alt = "",
  className = "object-cover",
}: {
  path: string;
  alt?: string;
  className?: string;
}) {
  const box = useRef<HTMLSpanElement>(null);
  const near = useNear(box);
  const { url, failed } = usePicture(path, () => call(path), near);
  return (
    <span
      ref={box}
      className="absolute inset-0 grid place-items-center bg-surface-muted text-foreground-muted"
    >
      {url ? (
        <Image unoptimized src={url} alt={alt} fill className={className} />
      ) : failed ? (
        <Alert size={24} />
      ) : (
        <span className="absolute inset-0 motion-safe:animate-pulse bg-surface-muted" />
      )}
    </span>
  );
}
