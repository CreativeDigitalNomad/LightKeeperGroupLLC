import { Loader } from "@googlemaps/js-api-loader";

/**
 * Singleton loader for the Google Maps JS API.
 * The same `Loader` instance is reused across components so the script
 * is only injected once.
 */
let loaderInstance: Loader | null = null;

export function getGoogleMapsLoader() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    // Don't crash; the components that use it handle the missing-key case.
    return null;
  }

  if (!loaderInstance) {
    loaderInstance = new Loader({
      apiKey,
      version: "weekly",
      libraries: ["places", "marker"],
    });
  }

  return loaderInstance;
}

export type AddressParts = {
  street: string;        // "123 Main St"
  city: string;
  state: string;         // 2-letter
  postalCode: string;
  formatted: string;
  lat: number;
  lng: number;
};

/**
 * Convert a Google Place into our normalized AddressParts.
 */
export function placeToAddress(
  place: google.maps.places.PlaceResult
): AddressParts | null {
  if (!place.geometry?.location || !place.address_components) return null;

  const get = (type: string, short = false) => {
    const c = place.address_components!.find((c) => c.types.includes(type));
    return c ? (short ? c.short_name : c.long_name) : "";
  };

  const streetNumber = get("street_number");
  const route = get("route");
  const street = [streetNumber, route].filter(Boolean).join(" ");

  return {
    street,
    city: get("locality") || get("sublocality") || get("postal_town"),
    state: get("administrative_area_level_1", true),
    postalCode: get("postal_code"),
    formatted: place.formatted_address || "",
    lat: place.geometry.location.lat(),
    lng: place.geometry.location.lng(),
  };
}
