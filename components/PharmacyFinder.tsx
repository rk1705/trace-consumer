"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { PHARMACIES } from "@/lib/pharmacies";
import { sortByDistance, formatDistance, type Coords } from "@/lib/geo";
import { BERLIN_CENTER, plzToCoords, isBerlinPlz } from "@/lib/berlin-plz";
import { useFunnel } from "@/lib/store";
import { track } from "@/lib/track";
import { Button } from "./Button";

const PharmacyMap = dynamic(() => import("./PharmacyMap"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center bg-cream-200 text-sm text-muted">
      Karte wird geladen…
    </div>
  ),
});

export function PharmacyFinder() {
  const router = useRouter();
  const { pharmacy, setPharmacy } = useFunnel();
  const [origin, setOrigin] = useState<Coords>(BERLIN_CENTER);
  const [originLabel, setOriginLabel] = useState<string>("Berlin (Zentrum)");
  const [plz, setPlz] = useState("");
  const [plzError, setPlzError] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);

  const selectedId = pharmacy?.id ?? null;
  const sorted = useMemo(() => sortByDistance(PHARMACIES, origin), [origin]);

  function handleUseLocation() {
    setPlzError(null);
    if (!navigator.geolocation) {
      setPlzError("Standort wird vom Browser nicht unterstützt — bitte PLZ eingeben.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setOriginLabel("Dein Standort");
        setLocating(false);
      },
      () => {
        setLocating(false);
        setPlzError("Standort nicht verfügbar — bitte PLZ eingeben.");
      },
      { enableHighAccuracy: true, timeout: 8000 },
    );
  }

  function handlePlzSubmit(e: React.FormEvent) {
    e.preventDefault();
    const coords = plzToCoords(plz);
    if (!coords || !isBerlinPlz(plz)) {
      setPlzError("Bitte eine gültige Berliner PLZ eingeben (z. B. 10247).");
      return;
    }
    setPlzError(null);
    setOrigin(coords);
    setOriginLabel(`PLZ ${plz}`);
  }

  function handleSelect(id: string) {
    const p = PHARMACIES.find((x) => x.id === id);
    if (!p) return;
    setPharmacy(p);
    track("PHARMACY_SELECTED", { pharmacyId: p.id, pharmacyName: p.name, district: p.district });
  }

  function handleContinue() {
    if (!pharmacy) return;
    router.push("/test");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      {/* Linke Spalte: Suche + Liste */}
      <div className="order-2 flex flex-col gap-4 lg:order-1">
        <form
          onSubmit={handlePlzSubmit}
          className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-4 shadow-sm sm:flex-row sm:items-center"
        >
          <button
            type="button"
            onClick={handleUseLocation}
            disabled={locating}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-soft px-4 py-2.5 text-sm font-medium text-accent-dark hover:bg-mint disabled:opacity-60"
          >
            <LocationIcon />
            {locating ? "Suche Standort…" : "Standort nutzen"}
          </button>
          <div className="flex flex-1 items-center gap-2">
            <input
              inputMode="numeric"
              value={plz}
              onChange={(e) => setPlz(e.target.value.replace(/\D/g, "").slice(0, 5))}
              placeholder="PLZ eingeben"
              className="w-full rounded-full border border-line bg-cream px-4 py-2.5 text-sm outline-none focus:border-accent"
              aria-label="Postleitzahl"
            />
            <Button type="submit" size="md">
              Suchen
            </Button>
          </div>
        </form>

        {plzError && <p className="-mt-1 px-1 text-sm text-warn">{plzError}</p>}

        <div className="flex items-center justify-between px-1">
          <p className="text-sm text-muted">
            Apotheken nahe <span className="font-medium text-ink">{originLabel}</span>
          </p>
          <p className="text-sm text-muted">{sorted.length} verfügbar</p>
        </div>

        <ul className="flex max-h-[28rem] flex-col gap-2 overflow-y-auto pr-1">
          {sorted.map((p) => {
            const active = p.id === selectedId;
            return (
              <li key={p.id}>
                <button
                  onClick={() => handleSelect(p.id)}
                  className={[
                    "flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-colors",
                    active
                      ? "border-accent bg-accent-soft"
                      : "border-line bg-card hover:border-accent/50 hover:bg-cream-200",
                  ].join(" ")}
                >
                  <span>
                    <span className="block font-medium text-ink">{p.name}</span>
                    <span className="block text-sm text-muted">
                      {p.street}, {p.plz} Berlin · {p.district}
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-1">
                    <span className="rounded-full bg-cream-200 px-2.5 py-1 text-xs font-medium text-ink">
                      {formatDistance(p.distanceKm)}
                    </span>
                    {active && (
                      <span className="text-xs font-semibold text-accent">Ausgewählt ✓</span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Rechte Spalte: Karte + Continue */}
      <div className="order-1 flex flex-col gap-4 lg:order-2">
        <div className="h-[20rem] overflow-hidden rounded-2xl border border-line shadow-sm lg:h-[30rem]">
          <PharmacyMap
            pharmacies={sorted}
            origin={origin}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
        </div>
        <div className="sticky bottom-4 rounded-2xl border border-line bg-card p-4 shadow-sm">
          {pharmacy ? (
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <p className="text-sm">
                Gewählt: <span className="font-medium">{pharmacy.name}</span>
                <span className="text-muted"> · {pharmacy.district}</span>
              </p>
              <Button size="lg" onClick={handleContinue}>
                Weiter zum Test →
              </Button>
            </div>
          ) : (
            <p className="text-center text-sm text-muted">
              Wähle eine Apotheke in deiner Nähe, um fortzufahren.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function LocationIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
