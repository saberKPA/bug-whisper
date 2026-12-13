// Client logos, shared by the SEDA "Trusted by" row and the testimonials.
// Each file is the logo cropped tight and made light-on-transparent, so it
// renders crisp on the dark site with no CSS filters. `scale` balances them
// optically: a wide wordmark (Kicos) sits lower than a compact mark (Ventura).
export const clients: { src: string; alt: string; width: number; height: number; scale: number; named?: boolean }[] = [
  { src: "/clients/tthb.png", alt: "The Health Bag", width: 408, height: 240, scale: 1 },
  { src: "/clients/kicos.png", alt: "Kicos", width: 762, height: 240, scale: 0.6 },
  // Icon only: the source's "Ventura Fitness Club" lettering is too low-res to
  // show. Where the name isn't already written beside it, `named` asks for it
  // as live text next to the icon.
  { src: "/clients/vfit-mark.png", alt: "Ventura Fitness", width: 86, height: 83, scale: 0.85, named: true },
];

export type Client = (typeof clients)[number];

export const clientLogo = (name: string) => clients.find((c) => c.alt === name);

/** Rendered height in px for a logo, given the row's base height. */
export const logoHeight = (c: Client, base: number) => Math.round(base * c.scale);
