"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import type { PlacePicker as PlacePickerType } from "@googlemaps/extended-component-library/place_picker.js";
import type { AddressParts } from "@/lib/google";

/**
 * Address picker built on Google's Web Components via the official React
 * wrapper from `@googlemaps/extended-component-library/react`.
 *
 * The <APILoader> mounts the Maps JS API with the correct `loading=async`
 * pattern that the new <gmp-map> / <gmp-advanced-marker> require. The
 * <PlacePicker> fires `onPlaceChange` and exposes its selection via
 * `ref.current.value`, which is a `google.maps.places.Place`.
 *
 * Falls back to a plain text input when no API key is configured so the
 * form still works in dev / before the key is wired up.
 */

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const MAP_ID = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID || "DEMO_MAP_ID";

// gmpx components are Lit-based and touch DOM at module load.
// next/dynamic with ssr:false keeps them off the server render.
const APILoader = dynamic(
  () =>
    import("@googlemaps/extended-component-library/react").then(
      (m) => m.APILoader
    ),
  { ssr: false }
);
const PlacePicker = dynamic(
  () =>
    import("@googlemaps/extended-component-library/react").then(
      (m) => m.PlacePicker
    ),
  { ssr: false }
);

type Variant = "hero" | "compact";

export default function AddressForm({
  variant = "hero",
  onSelected,
}: {
  variant?: Variant;
  /** If provided, the parent handles next steps. Otherwise we route to /find-my-path. */
  onSelected?: (address: AddressParts) => void;
}) {
  // PlacePicker exposes `value` via ref (a google.maps.places.Place)
  // gmp-map exposes `innerMap`, `center`, `zoom` properties.
  // gmp-advanced-marker exposes `position`.
  const pickerRef = useRef<PlacePickerType | null>(null);
  const mapRef = useRef<GmpMap | null>(null);
  const markerRef = useRef<GmpMarker | null>(null);

  const [address, setAddress] = useState<AddressParts | null>(null);
  const [fallbackText, setFallbackText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const isHero = variant === "hero";
  const hasKey = Boolean(API_KEY);

  function handlePlaceChange() {
    const place = pickerRef.current?.value;
    if (!place || !place.location) {
      setAddress(null);
      return;
    }
    const parsed = parseGmpxPlace(place);
    if (!parsed) return;
    setAddress(parsed);

    // Reposition map + marker
    const map = mapRef.current;
    const marker = markerRef.current;
    if (map) {
      if (place.viewport && map.innerMap) {
        map.innerMap.fitBounds(place.viewport);
      } else {
        map.center = place.location;
        map.zoom = 17;
      }
    }
    if (marker) marker.position = place.location;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    if (address) {
      if (onSelected) {
        onSelected(address);
        setSubmitting(false);
        return;
      }
      const params = new URLSearchParams({
        addr: address.formatted,
        street: address.street,
        city: address.city,
        state: address.state,
        zip: address.postalCode,
        lat: String(address.lat),
        lng: String(address.lng),
      });
      router.push(`/find-my-path?${params.toString()}`);
      return;
    }

    // No API key: route the typed text directly
    const typed = fallbackText.trim();
    if (typed) {
      const params = new URLSearchParams({ addr: typed });
      router.push(`/find-my-path?${params.toString()}`);
      return;
    }

    setSubmitting(false);
  }

  const formClass = isHero
    ? "bracket-frame bg-ink-800/40 backdrop-blur border border-sand-50/10 p-6 md:p-8 rounded-sm"
    : "bg-ink-800/40 border border-sand-50/10 rounded-sm p-5";

  return (
    <form onSubmit={handleSubmit} className={formClass}>
      {/* Loads the Maps JS API once on mount, in the right way for Web Components */}
      {hasKey && (
        <APILoader
          apiKey={API_KEY!}
          solutionChannel="GMP_lightkeeper_v1"
          version="beta"
        />
      )}

      <label htmlFor="lk-address" className="eyebrow flex items-center gap-2">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-beam-300 animate-glint" />
        Enter your home address
      </label>

      <div className="mt-3 flex flex-col md:flex-row gap-3 items-stretch">
        {hasKey ? (
          <PlacePicker
            ref={pickerRef}
            id="lk-address"
            placeholder="123 Main St, San Antonio, TX 78205"
            country={["us"]}
            type="address"
            onPlaceChange={handlePlaceChange}
            className="lk-place-picker flex-1"
          />
        ) : (
          <input
            id="lk-address"
            type="text"
            inputMode="search"
            autoComplete="off"
            placeholder="123 Main St, San Antonio, TX 78205"
            value={fallbackText}
            onChange={(e) => setFallbackText(e.target.value)}
            className="flex-1 bg-transparent border-0 border-b border-sand-50/30 focus:border-beam-300 focus:outline-none px-1 py-3 text-lg md:text-xl text-sand-50 placeholder:text-sand-300/50 font-display italic"
          />
        )}

        <button
          type="submit"
          disabled={
            submitting ||
            (hasKey ? !address : !fallbackText.trim())
          }
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {submitting ? "Charting…" : "Continue →"}
        </button>
      </div>

      {/* Trust strip */}
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-wider2 uppercase text-sand-200/70">
        <li className="flex items-center gap-2">
          <Check /> No obligation
        </li>
        <li className="flex items-center gap-2">
          <Check /> Free local move
        </li>
        <li className="flex items-center gap-2">
          <Check /> Cash or MLS
        </li>
      </ul>

      {/* Map preview, only after a place is selected */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          address ? "max-h-[320px] opacity-100 mt-6" : "max-h-0 opacity-0"
        }`}
      >
        <div className="relative">
          {hasKey && (
            <gmp-map
              ref={mapRef as React.Ref<HTMLElement>}
              center="29.4241,-98.4936"
              zoom="13"
              map-id={MAP_ID}
              className="block h-[260px] w-full rounded-sm border border-beam-300/30 lk-map"
              style={{ height: 260 }}
            >
              <gmp-advanced-marker ref={markerRef as React.Ref<HTMLElement>} />
            </gmp-map>
          )}
          {address && (
            <div className="absolute top-3 left-3 bg-ink-900/85 backdrop-blur px-3 py-2 rounded-sm border border-beam-300/30 z-10 pointer-events-none">
              <div className="font-mono text-[10px] tracking-widest2 uppercase text-beam-300">
                Bearing locked
              </div>
              <div className="font-display text-sm text-sand-50">
                {address.street || address.formatted}
              </div>
              <div className="font-mono text-[10px] text-sand-300/70 mt-0.5">
                {address.lat.toFixed(4)}° N ·{" "}
                {Math.abs(address.lng).toFixed(4)}° W
              </div>
            </div>
          )}
        </div>
      </div>

      {!hasKey && process.env.NODE_ENV === "development" && (
        <p className="mt-4 text-[11px] font-mono uppercase tracking-wider2 text-beam-200/80">
          DEV NOTE: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is not set. The form
          still works as plain text entry; add the key to enable autocomplete
          + map preview.
        </p>
      )}
    </form>
  );
}

/* ----------------------------- helpers ------------------------------ */

function Check() {
  return (
    <svg
      viewBox="0 0 12 12"
      className="w-3 h-3 text-beam-300"
      aria-hidden="true"
    >
      <path
        d="M2 6.5 L5 9 L10 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* --------- Loose typings for the gmpx custom elements --------- */

type LatLngLike = {
  lat: number | (() => number);
  lng: number | (() => number);
};

type GmpxAddressComponent = {
  longText?: string | null;
  shortText?: string | null;
  types: string[];
};

type GmpxPlace = {
  location?: LatLngLike | google.maps.LatLng | null;
  viewport?: google.maps.LatLngBounds | null;
  formattedAddress?: string | null;
  displayName?: string | null;
  addressComponents?: GmpxAddressComponent[] | null;
};

type GmpxPlacePicker = HTMLElement & {
  value?: GmpxPlace | null;
};

type GmpMap = HTMLElement & {
  innerMap?: google.maps.Map;
  center?: LatLngLike | google.maps.LatLng;
  zoom?: number;
};

type GmpMarker = HTMLElement & {
  position?: LatLngLike | google.maps.LatLng;
};

function readLatLng(loc: LatLngLike | google.maps.LatLng): {
  lat: number;
  lng: number;
} | null {
  const latVal = (loc as LatLngLike).lat;
  const lngVal = (loc as LatLngLike).lng;
  const lat = typeof latVal === "function" ? latVal() : latVal;
  const lng = typeof lngVal === "function" ? lngVal() : lngVal;
  if (typeof lat !== "number" || typeof lng !== "number") return null;
  return { lat, lng };
}

function parseGmpxPlace(place: GmpxPlace): AddressParts | null {
  if (!place.location) return null;
  const ll = readLatLng(place.location);
  if (!ll) return null;

  const components = place.addressComponents || [];
  let streetNumber = "";
  let route = "";
  let city = "";
  let state = "";
  let postalCode = "";

  for (const c of components) {
    if (c.types.includes("street_number")) {
      streetNumber = c.shortText || c.longText || "";
    } else if (c.types.includes("route")) {
      route = c.longText || c.shortText || "";
    } else if (c.types.includes("locality")) {
      city = c.longText || c.shortText || "";
    } else if (c.types.includes("administrative_area_level_1")) {
      state = c.shortText || c.longText || "";
    } else if (c.types.includes("postal_code")) {
      postalCode = c.longText || c.shortText || "";
    }
  }

  return {
    street: streetNumber ? `${streetNumber} ${route}` : route,
    city,
    state,
    postalCode,
    formatted: place.formattedAddress || "",
    lat: ll.lat,
    lng: ll.lng,
  };
}
