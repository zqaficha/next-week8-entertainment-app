"use client";
import { useState } from "react";
import data from "../../../data.json";
import Grid, { useBookmarks } from "../../../components/Grid";
import Search from "../../../components/Search";

export default function MoviesPage() {
  const [query, setQuery] = useState("");
  const bookmarks = useBookmarks();
  const items = data.filter((i) => i.category === "Movie");
  const q = query.trim().toLowerCase();
  const found = items.filter((i) => i.title.toLowerCase().includes(q));

  return (
    <>
      <Search
        value={query}
        onChange={setQuery}
        placeholder="Search for movies"
      />
      {q ? (
        <Grid
          title={`Found ${found.length} results for ‘${query.trim()}’`}
          items={found}
          {...bookmarks}
        />
      ) : (
        <Grid title="Movies" items={items} {...bookmarks} />
      )}
    </>
  );
}
