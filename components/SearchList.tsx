"use client";
import { useState } from "react";
import TrailCard from "@/components/TrailCard";
import { Trail } from "@/lib/trails";

export default function SearchList({ trails }: { trails: Trail[] }) {
  const [query, setQuery] = useState("");

  const normalizedQuery = query.toLowerCase();
  const visible = trails.filter((trail) =>
    trail.name.toLowerCase().includes(normalizedQuery)
  );

  return (
    <div>
      <input
        className="search"
        placeholder="Search by trail name"
        onChange={(e) => setQuery(e.target.value)}
        value={query}
      />
      {visible.length > 0 ? (
        <div className="grid">
          {visible.map((trail) => (
            <TrailCard key={trail.slug} trail={trail} />
          ))}
        </div>
      ) : (
        <p className="empty">No trails found</p>
      )}
    </div>
  );
}
