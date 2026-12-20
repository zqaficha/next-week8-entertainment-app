"use client";
import { useState } from "react";
import data from "../../../data.json";
import Grid, { useBookmarks } from "../../../components/Grid";
import Search from "../../../components/Search";

export default function BookmarkedPage() {
  const [query, setQuery] = useState("");
  const bookmarks = useBookmarks();
  const items = data.filter((i) => bookmarks.saved.includes(i.title));
  const q = query.trim().toLowerCase();
  const found = items.filter((i) => i.title.toLowerCase().includes(q));

  return (
    <>
      <Search
        value={query}
        onChange={setQuery}
        placeholder="Search for bookmarked shows"
      />
      {q ? (
        <Grid
          title={`Found ${found.length} results for ‘${query.trim()}’`}
          items={found}
          {...bookmarks}
        />
      ) : (
        <>
          <Grid
            title="Bookmarked Movies"
            items={items.filter((i) => i.category === "Movie")}
            {...bookmarks}
          />
          <Grid
            title="Bookmarked TV Series"
            items={items.filter((i) => i.category === "TV Series")}
            {...bookmarks}
          />
        </>
      )}
    </>
  );
}
