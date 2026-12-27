import { useState } from "react";
import directory from "@/lib/campuses.json";
import { useApp } from "./app/kit";
import { field } from "./ui";

export function CampusPicker({
  picked,
  toggle,
}: {
  picked: string[];
  toggle: (id: string) => void;
}) {
  const { t } = useApp();
  const [query, find] = useState("");
  const words = query.trim().toLowerCase();
  const list = Object.entries(directory).filter(([, name]) =>
    name.toLowerCase().includes(words),
  );
  return (
    <div>
      <input
        type="search"
        className={field}
        placeholder={t.planOffSearch}
        aria-label={t.planOffSearch}
        value={query}
        onChange={(e) => find(e.target.value)}
      />
      <div className="mt-2 max-h-56 overflow-y-auto rounded-2xl border border-divider p-1">
        {list.map(([id, name]) => (
          <label
            key={id}
            className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 hover:bg-canvas"
          >
            <input
              type="checkbox"
              className="size-5 shrink-0 accent-accent"
              checked={picked.includes(id)}
              onChange={() => toggle(id)}
            />
            {name}
          </label>
        ))}
        {!list.length && (
          <p className="p-3 text-foreground-muted">{t.noResults}</p>
        )}
      </div>
    </div>
  );
}
