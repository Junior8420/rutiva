"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type * as LeafletNS from "leaflet";
import { type MapPlace } from "@/lib/mapData";

type PlacesMapProps = {
  places: MapPlace[];
  /** Paradas ordenadas de una ruta: se marcan numeradas y unidas por línea. */
  route?: MapPlace[];
  height?: string;
  title?: string;
};

/**
 * Mapa real de OpenStreetMap con Leaflet (gratuito, sin llave ni tarjeta):
 * marcadores de todos los lugares turísticos de Piura (geocodificados) y,
 * si se pasa `route`, la ruta del cliente con paradas numeradas unidas
 * por línea.
 */
export function PlacesMap({
  places,
  route,
  height = "480px",
  title,
}: PlacesMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletNS.Map | null>(null);
  const layerRef = useRef<LeafletNS.LayerGroup | null>(null);
  const LeafletRef = useRef<typeof LeafletNS | null>(null);
  const [ready, setReady] = useState(false);

  const points = useMemo(() => route ?? places, [route, places]);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      // Leaflet se importa dinamicamente: en SSR no existe window.
      const Leaflet = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = Leaflet.map(containerRef.current, {
        center: [-4.9, -80.7],
        zoom: 8,
        scrollWheelZoom: true,
      });
      Leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap",
      }).addTo(map);
      layerRef.current = Leaflet.layerGroup().addTo(map);
      mapRef.current = map;
      LeafletRef.current = Leaflet;
      setReady(true);
    }

    init().catch(() => setReady(false));

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready || !mapRef.current || !layerRef.current || !LeafletRef.current) return;
    const Leaflet = LeafletRef.current;
    const layer = layerRef.current;
    layer.clearLayers();

    const bounds: [number, number][] = [];

    // ruta: linea entre paradas en orden
    if (route && route.length >= 2) {
      Leaflet.polyline(
        route.map((p) => [p.lat, p.lng] as [number, number]),
        { color: "#1B7A5E", weight: 4, opacity: 0.9 },
      ).addTo(layer);
    }

    points.forEach((place, index) => {
      const isRoute = route != null && points === route;
      const icon = Leaflet.divIcon({
        className: "",
        html: isRoute
          ? `<span style="display:flex;width:30px;height:30px;align-items:center;justify-content:center;border-radius:9999px;background:${place.color};color:#fff;font-weight:700;font-size:13px;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)">${index + 1}</span>`
          : `<span style="display:block;width:16px;height:16px;border-radius:9999px;background:${place.color};border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)"></span>`,
        iconSize: isRoute ? [30, 30] : [16, 16],
        iconAnchor: isRoute ? [15, 15] : [8, 8],
      });

      const marker = Leaflet.marker([place.lat, place.lng], { icon }).addTo(layer);
      const linkHtml = place.href
        ? `<br/><a href="${place.href}" style="color:#1B7A5E;font-weight:600">Ver destino →</a>`
        : "";
      marker.bindPopup(
        `<strong>${place.name}</strong>${
          place.subtitle ? `<br/><span style="font-size:12px;color:#555">${place.subtitle}</span>` : ""
        }${linkHtml}`,
      );
      bounds.push([place.lat, place.lng]);
    });

    if (bounds.length > 0) {
      mapRef.current.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
    }
  }, [ready, points, route]);

  return (
    <div>
      {title ? (
        <p className="mb-2 text-label-sm font-semibold text-on-surface-variant">
          {title}
        </p>
      ) : null}
      <div
        ref={containerRef}
        style={{ height }}
        className="w-full overflow-hidden rounded-2xl border border-outline-variant/70 bg-surface-cream"
        role="application"
        aria-label="Mapa de OpenStreetMap con lugares turísticos de Piura"
      />
      {!ready ? (
        <p className="mt-2 text-body-sm text-on-surface-variant">
          Cargando el mapa…
        </p>
      ) : null}
      {points.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {points.slice(0, 8).map((place) => (
            <span
              key={place.key}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-outline-variant bg-white px-3 text-label-sm text-on-surface"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: place.color }}
              />
              {place.href ? (
                <a href={place.href} className="font-medium hover:underline">
                  {place.name}
                </a>
              ) : (
                place.name
              )}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
