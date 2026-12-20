"use client";
import { useState } from "react";
import data from "../../data.json";
import Grid, { useBookmarks } from "../../components/Grid";
import Search from "../../components/Search";
import Card from "../../components/Card";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const bookmarks = useBookmarks();
  const q = query.trim().toLowerCase();
  const found = data.filter((i) => i.title.toLowerCase().includes(q));

  return (
    <>
      <Search value={query} onChange={setQuery} placeholder="Search for movies or TV series" />
      {q ? (
        <Grid title={`Found ${found.length} results for ‘${query.trim()}’`} items={found} {...bookmarks} />
      ) : (
        <>
          <section>
            <h2 className="mb-6 text-2xl font-light md:text-3xl">Trending</h2>
            <div className="flex gap-4 overflow-x-auto pb-2 md:gap-10">
              {data.filter((i) => i.isTrending).map((item) => (
                <Card key={item.title} item={item} trending saved={bookmarks.saved.includes(item.title)} onToggle={() => bookmarks.toggle(item.title)} />
              ))}
            </div>
          </section>
          <Grid title="Recommended for you" items={data.filter((i) => !i.isTrending)} {...bookmarks} />
        </>
      )}
    </>
  );
}
