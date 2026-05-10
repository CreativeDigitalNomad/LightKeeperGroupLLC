/**
 * JSX intrinsic-element declarations for the Google Maps Web Components
 * used by AddressForm. The @googlemaps/extended-component-library package
 * registers these custom elements at runtime; this file lets TypeScript
 * (and React) recognize them in JSX.
 */
import type { DetailedHTMLProps, HTMLAttributes } from "react";

type CustomElement<P = {}> = DetailedHTMLProps<
  HTMLAttributes<HTMLElement> & P,
  HTMLElement
>;

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "gmp-map": CustomElement<{
        center?: string;
        zoom?: string | number;
        "map-id"?: string;
      }>;
      "gmp-advanced-marker": CustomElement<{
        position?: string;
      }>;
      "gmpx-place-picker": CustomElement<{
        placeholder?: string;
        country?: string;
        type?: string;
        "for-map"?: string;
        "strict-bounds"?: boolean;
      }>;
    }
  }
}

export {};
