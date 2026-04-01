"use client";

import { useEffect, useRef, useState } from "react";
import type { MapBounds, MarketCode, RecommendationOption } from "@/lib/domain/types";

interface FoodMapProps {
  marketCode: MarketCode;
  recommendations: RecommendationOption[];
  selectedSlug?: string;
  isUpdating?: boolean;
  onSelect: (slug: string) => void;
  onBoundsChange: (bounds: MapBounds) => void;
}

declare global {
  interface Window {
    L?: any;
  }
}

const leafletAssets = {
  cssId: "leaflet-css",
  scriptId: "leaflet-script",
  cssUrl: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  scriptUrl: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
};

const marketMapDefaults: Record<
  string,
  {
    center: [number, number];
    zoom: number;
    minZoom: number;
  }
> = {
  sg: {
    center: [1.3003, 103.8419],
    zoom: 12,
    minZoom: 11
  },
  jp: {
    center: [35.3606, 137.188],
    zoom: 5,
    minZoom: 4
  }
};

const loadLeaflet = async () => {
  if (typeof window === "undefined") {
    return null;
  }

  if (!document.getElementById(leafletAssets.cssId)) {
    const link = document.createElement("link");
    link.id = leafletAssets.cssId;
    link.rel = "stylesheet";
    link.href = leafletAssets.cssUrl;
    document.head.appendChild(link);
  }

  if (window.L) {
    return window.L;
  }

  if (document.getElementById(leafletAssets.scriptId)) {
    await new Promise<void>((resolve) => {
      const interval = window.setInterval(() => {
        if (window.L) {
          window.clearInterval(interval);
          resolve();
        }
      }, 50);
    });

    return window.L ?? null;
  }

  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.id = leafletAssets.scriptId;
    script.src = leafletAssets.scriptUrl;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Unable to load Leaflet."));
    document.body.appendChild(script);
  });

  return window.L ?? null;
};

const formatBounds = (bounds: any): MapBounds => ({
  north: bounds.getNorth(),
  south: bounds.getSouth(),
  east: bounds.getEast(),
  west: bounds.getWest()
});

export function FoodMap({
  marketCode,
  recommendations,
  selectedSlug,
  isUpdating = false,
  onSelect,
  onBoundsChange
}: FoodMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const markersRef = useRef<Map<string, any>>(new Map());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const setupMap = async () => {
      try {
        const L = await loadLeaflet();

        if (!active || !L || !containerRef.current || mapRef.current) {
          return;
        }

        const defaults = marketMapDefaults[marketCode] ?? marketMapDefaults.sg;
        const map = L.map(containerRef.current, {
          zoomControl: true,
          minZoom: defaults.minZoom
        }).setView(defaults.center, defaults.zoom);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);

        map.on("moveend", () => {
          onBoundsChange(formatBounds(map.getBounds()));
        });

        mapRef.current = map;
        onBoundsChange(formatBounds(map.getBounds()));
      } catch (caughtError) {
        setError(
          caughtError instanceof Error ? caughtError.message : "Unable to load map experience."
        );
      }
    };

    setupMap();

    return () => {
      active = false;

      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }

      markersRef.current.clear();
    };
  }, [marketCode, onBoundsChange]);

  useEffect(() => {
    const map = mapRef.current;
    const L = typeof window !== "undefined" ? window.L : null;

    if (!map || !L) {
      return;
    }

    const activeSlugs = new Set(recommendations.map((option) => option.profile.sampleSlug));

    for (const [slug, marker] of markersRef.current.entries()) {
      if (!activeSlugs.has(slug)) {
        map.removeLayer(marker);
        markersRef.current.delete(slug);
      }
    }

    for (const option of recommendations) {
      const slug = option.profile.sampleSlug;
      const isActive = slug === selectedSlug;
      const html = `
        <div style="
          background:${isActive ? "#101828" : "#f5f1e8"};
          color:${isActive ? "#ffffff" : "#101828"};
          border:1px solid rgba(16,24,40,0.12);
          border-radius:999px;
          padding:8px 12px;
          box-shadow:0 10px 30px rgba(16,24,40,0.22);
          font-weight:700;
          font-size:14px;
          line-height:1;
          white-space:nowrap;
        ">
          ${option.analysis.trueScore}
        </div>
      `;
      const icon = L.divIcon({
        html,
        className: "food-finder-map-pin",
        iconAnchor: [22, 20]
      });
      const existingMarker = markersRef.current.get(slug);

      if (existingMarker) {
        existingMarker.setLatLng([
          option.profile.coordinates.lat,
          option.profile.coordinates.lng
        ]);
        existingMarker.setIcon(icon);
        existingMarker.bindPopup(
          `<strong>${option.profile.restaurantName}</strong><br/>${option.profile.neighborhood} · ${option.profile.priceBand}`
        );
        continue;
      }

      const marker = L.marker(
        [option.profile.coordinates.lat, option.profile.coordinates.lng],
        {
          icon
        }
      );

      marker.on("click", () => onSelect(slug));
      marker.bindPopup(
        `<strong>${option.profile.restaurantName}</strong><br/>${option.profile.neighborhood} · ${option.profile.priceBand}`
      );
      marker.addTo(map);
      markersRef.current.set(slug, marker);
    }
  }, [recommendations, selectedSlug, onSelect]);

  const selected = recommendations.find((option) => option.profile.sampleSlug === selectedSlug);

  return (
    <div className="overflow-hidden rounded-[36px] border border-white/80 bg-white shadow-panel">
      <div className="border-b border-mist/70 px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-umber/70">Map Browse</p>
            <h2 className="mt-2 font-display text-3xl text-ink">
              Pan the map, then let the strongest food options rise into view.
            </h2>
          </div>
          <div className="rounded-full bg-parchment px-4 py-2 text-sm text-ink/80">
            {recommendations.length} places in view
          </div>
        </div>
      </div>
      <div className="relative">
        <div ref={containerRef} className="h-[34rem] w-full" />
        {isUpdating ? (
          <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink px-4 py-2 text-sm text-white shadow-panel">
            Updating this area...
          </div>
        ) : null}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4">
          <div className="rounded-[24px] border border-white/70 bg-white/88 px-4 py-3 text-ink shadow-panel backdrop-blur">
            <p className="text-xs uppercase tracking-[0.18em] text-umber/70">Focused Place</p>
            <p className="mt-2 font-display text-2xl">
              {selected?.profile.restaurantName ?? "Move the map to explore"}
            </p>
            <p className="mt-1 text-sm text-ink/75">
              {selected
                ? `${selected.profile.neighborhood} · Food Score ${selected.analysis.trueScore}`
                : "Results update when you pan or zoom."}
            </p>
          </div>
        </div>
      </div>
      {error ? <p className="px-6 py-4 text-sm text-blush">{error}</p> : null}
    </div>
  );
}
