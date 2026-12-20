"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import data from "../data.json";
import Card, { type Item } from "./Card";

export function useBookmarks() {
  const { data: session } = useSession();
  const key = `bookmarks:${session?.user?.email}`;
  const [saved, setSaved] = useState(() =>
    data.filter((i) => i.isBookmarked).map((i) => i.title),
  );

  useEffect(() => {
    const stored = localStorage.getItem(key);
    if (stored) setSaved(JSON.parse(stored));
  }, [key]);

  function toggle(title: string) {
    const next = saved.includes(title)
      ? saved.filter((t) => t !== title)
      : [...saved, title];
    setSaved(next);
    localStorage.setItem(key, JSON.stringify(next));
  }
  return { saved, toggle };
}

type Props = { title: string; items: Item[] } & ReturnType<typeof useBookmarks>;

export default function Grid({ title, items, saved, toggle }: Props) {
  return (
    <section>
      <h2 className="mb-6 text-2xl font-light md:text-3xl">{title}</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-7 xl:grid-cols-4">
        {items.map((item) => (
          <Card
            key={item.title}
            item={item}
            saved={saved.includes(item.title)}
            onToggle={() => toggle(item.title)}
          />
        ))}
      </div>
    </section>
  );
}
