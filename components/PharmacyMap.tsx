"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, useMap, CircleMarker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { PharmacyWithDistance } from "@/lib/geo";
import type { Coords } from "@/lib/geo";

function pinIcon(selected: boolean): L.DivIcon {
  const fill = selected ? "#0a4f3a" : "#0e6b4f";
  const scale = selected ? 1.15 : 1;
  return L.divIcon({
    className: "trace-pin",
    html: `<div style="transform:translate(-50%,-100%) scale(${scale});transform-origin:bottom center">
      <svg width="30" height="38" viewBox="0 0 30 38" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 0C6.7 0 0 6.7 0 15c0 10.5 13 22 14 22.8.6.4 1.4.4 2 0C17 37 30 25.5 30 15 30 6.7 23.3 0 15 0Z" fill="${fill}"/>
        <circle cx="15" cy="15" r="6.5" fill="#ffffff"/>
      </svg>
    </div>`,
    iconSize: [30, 38],
    iconAnchor: [0, 0],
  });
}

function Recenter({ center, zoom }: { center: Coords; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([center.lat, center.lng], zoom, { duration: 0.6 });
  }, [center.lat, center.lng, zoom, map]);
  return null;
}

export default function PharmacyMap({
  pharmacies,
  origin,
  selectedId,
  onSelect,
}: {
  pharmacies: PharmacyWithDistance[];
  origin: Coords;
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const center = useMemo<Coords>(() => {
    const sel = pharmacies.find((p) => p.id === selectedId);
    return sel ? { lat: sel.lat, lng: sel.lng } : origin;
  }, [pharmacies, selectedId, origin]);

  return (
    <MapContainer
      center={[origin.lat, origin.lng]}
      zoom={12}
      scrollWheelZoom={false}
      className="h-full w-full"
      style={{ minHeight: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      <Recenter center={center} zoom={selectedId ? 14 : 12} />

      {/* Standort des Nutzers */}
      <CircleMarker
        center={[origin.lat, origin.lng]}
        radius={7}
        pathOptions={{ color: "#10221a", fillColor: "#10221a", fillOpacity: 0.9, weight: 2 }}
      />

      {pharmacies.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={pinIcon(p.id === selectedId)}
          eventHandlers={{ click: () => onSelect(p.id) }}
          zIndexOffset={p.id === selectedId ? 1000 : 0}
        />
      ))}
    </MapContainer>
  );
}
