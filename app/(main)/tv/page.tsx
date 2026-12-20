"use client";
import { useState } from "react";
import data from "../../../data.json";
import Grid, { useBookmarks } from "../../../components/Grid";
import Search from "../../../components/Search";

export default function TvPage() {
  const [query, setQuery] = useState("");
  const bookmarks = useBookmarks();
  const items = data.filter((i) => i.category === "TV Series");
  const q = query.trim().toLowerCase();
  const found = items.filter((i) => i.title.toLowerCase().includes(q));

  return (
    <>
      <Search
        value={query}
        onChange={setQuery}
        placeholder="Search for TV series"
      />
      {q ? (
        <Grid
          title={`Found ${found.length} results for ‘${query.trim()}’`}
          items={found}
          {...bookmarks}
        />
      ) : (
        <Grid title="TV Series" items={items} {...bookmarks} />
      )}
    </>
  );
}
