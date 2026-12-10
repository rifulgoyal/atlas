"use client";

import dynamic from "next/dynamic";

const MapBox = dynamic(() => import("@/components/MapBox"), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

export default function MapBoxLoader({ region }: { region: string }) {
  return <MapBox region={region} />;
}
