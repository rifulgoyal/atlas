import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTrail, trails } from "@/lib/trails";
import MapBoxLoader from "@/components/MapBoxLoader";

export function generateStaticParams() {
  return trails.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const trail = getTrail(params.slug);

  if (!trail) {
    return { title: "Trail not found" };
  }

  return {
    title: trail.name,
    openGraph: {
      title: trail.name,
    },
  };
}

export default function TrailPage({ params }: { params: { slug: string } }) {
  const trail = getTrail(params.slug);

  if (!trail) {
    notFound();
  }

  return (
    <div>
      <h1>{trail.name}</h1>
      <p className="meta">{trail.region} · {trail.difficulty} · {trail.lengthKm} km</p>
      <p>{trail.summary}</p>
      <MapBoxLoader region={trail.region} />
    </div>
  );
}
