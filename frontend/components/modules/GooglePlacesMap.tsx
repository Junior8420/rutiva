"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

export type MapPlace = {
  key: string;
  name: string;
  lat: number;
  lng: number;
  color: string;
  href?: string;
  subtitle?: string;
};

const CATEGORY_COLORS: Record<string, string> = {
  cultura: "#B8860B",
  gastronomia: "#C2410C",
  playas: "#0E7490",
  naturaleza: "#15803D",
  negocio: "#7C3AED",
};

export function colorForCategory(category: string): string {
  return CATEGORY_COLORS[category] ?? "#1B7A5E";
}

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    google?: any;
    __rutivaGmapsPromise?: Promise<void>;
  }
}

function loadGoogleMaps(apiKey: string): Promise<void> {
  if (window.google?.maps) return Promise.resolve();
  if (window.__rutivaGmapsPromise) return window.__rutivaGmapsPromise;

  window.__rutivaGmapsPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&language=es&region=PE`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () =>
      reject(new Error("No se pudo cargar el mapa de Google"));
    document.head.appendChild(script);
  });
  return window.__rutivaGmapsPromise;
}

type GooglePlacesMapProps = {
  places: MapPlace[];
  /** Paradas ordenadas de una ruta: se marcan numeradas y unidas por línea. */
  route?: MapPlace[];
  height?: string;
  apiKey?: string;
  title?: string;
};

/**
 * Mapa real de Google Maps con marcadores de todos los lugares turísticos
 * de Piura (geocodificados con OpenStreetMap) y, si se pasa `route`, la
 * ruta del cliente marcada con paradas numeradas unidas por línea.
 */
export function GooglePlacesMap({
  places,
  route,
  height = "480px",
  apiKey,
  title,
}: GooglePlacesMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const overlaysRef = useRef<any[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">(
    apiKey ? "loading" : "idle",
  );

  const points = useMemo(() => route ?? places, [route, places]);

  useEffect(() => {
    if (!apiKey) return;
    let cancelled = false;

    loadGoogleMaps(apiKey)
      .then(() => {
        if (cancelled || !containerRef.current || !window.google) return;
        if (!mapRef.current) {
          mapRef.current = new window.google.maps.Map(containerRef.current, {
            center: { lat: -4.9, lng: -80.7 },
            zoom: 9,
            mapTypeControl: false,
            streetViewControl: false,
          });
        }
        setStatus("ready");

        // limpiar marcadores/lineas anteriores
        for (const overlay of overlaysRef.current) overlay.setMap(null);
        overlaysRef.current = [];

        const map = mapRef.current;
        const bounds = new window.google.maps.LatLngBounds();

        // ruta: linea entre paradas en orden
        if (route && route.length >= 2) {
          const line = new window.google.maps.Polyline({
            path: route.map((p) => ({ lat: p.lat, lng: p.lng })),
            strokeColor: "#1B7A5E",
            strokeOpacity: 0.9,
            strokeWeight: 4,
            map,
          });
          overlaysRef.current.push(line);
        }

        for (const place of points) {
          const position = { lat: place.lat, lng: place.lng };
          const marker = new window.google.maps.Marker({
            position,
            map,
            title: place.name,
            label:
              route && points === route
                ? { text: String(points.indexOf(place) + 1), color: "#fff", fontWeight: "700" }
                : undefined,
            icon: route && points === route
              ? {
                  path: window.google.maps.SymbolPath.CIRCLE,
                  scale: 12,
                  fillColor: place.color,
                  fillOpacity: 1,
                  strokeColor: "#ffffff",
                  strokeWeight: 2,
                }
              : {
                  path: window.google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
                  scale: 7,
                  fillColor: place.color,
                  fillOpacity: 1,
                  strokeColor: "#ffffff",
                  strokeWeight: 1.5,
                },
          });
          const info = new window.google.maps.InfoWindow({
            content: `<div style="font-family:inherit;max-width:220px"><strong>${place.name}</strong>${
              place.subtitle ? `<br/><span style="font-size:12px;color:#555">${place.subtitle}</span>` : ""
            }${
              place.href
                ? `<br/><a href="${place.href}" style="color:#1B7A5E;font-weight:600">Ver destino →</a>`
                : ""
            }</div>`,
          });
          marker.addListener("click", () => info.open({ map, anchor: marker }));
          overlaysRef.current.push(marker);
          bounds.extend(position);
        }

        if (!bounds.isEmpty()) {
          map.fitBounds(bounds);
          // no acercar demasiado cuando hay pocos puntos
          const listener = window.google.maps.event.addListenerOnce(
            map,
            "zoom_changed",
            () => {
              if (map.getZoom() > 15) map.setZoom(15);
            },
          );
          void listener;
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey, points, route]);

  if (!apiKey) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-outline-variant bg-surface-cream p-8 text-center"
        style={{ minHeight: height }}
      >
        <p className="text-body-md font-semibold text-on-surface">
          El mapa de Google se activará pronto
        </p>
        <p className="max-w-md text-body-sm text-on-surface-variant">
          Estamos configurando la llave de Google Maps. Mientras tanto puedes
          ver la ubicación de cada lugar con el botón «Ver en Google Maps» en
          su ficha.
        </p>
      </div>
    );
  }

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
        className="w-full overflow-hidden rounded-2xl border border-outline-variant/70"
        role="application"
        aria-label="Mapa de Google con lugares turísticos de Piura"
      />
      {status === "loading" ? (
        <p className="mt-2 text-body-sm text-on-surface-variant">
          Cargando el mapa…
        </p>
      ) : null}
      {status === "error" ? (
        <p className="mt-2 text-body-sm text-error">
          El mapa no se pudo cargar. Revisa la llave de Google Maps.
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
                <Link href={place.href} className="font-medium hover:underline">
                  {place.name}
                </Link>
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
