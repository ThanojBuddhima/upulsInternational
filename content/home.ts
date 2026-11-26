export type DiscoverLink = { label: string; href: string };

export type DiscoverPanel = {
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  links: DiscoverLink[];
};

const editorial =
  "Editorial photograph for the site. Not a picture of a client commission.";

export const discoverPanels: DiscoverPanel[] = [
  {
    eyebrow: "01",
    title: "Consultation and understanding",
    summary:
      "The occasion, the preferences, and what the garment has to do are settled before cloth is chosen.",
    image: "/images/consultation.jpg",
    alt: editorial,
    links: [
      { label: "The craft", href: "/craft#consultation" },
      { label: "Book a consultation", href: "/contact" },
    ],
  },
  {
    eyebrow: "02",
    title: "Fabric and design",
    summary:
      "Materials, colour, and detail are chosen from what can be sourced well, for this person and this day.",
    image: "/images/founder-fabric.jpg",
    alt: editorial,
    links: [
      { label: "How cloth is chosen", href: "/craft#fabric" },
      { label: "Our story", href: "/story#materials" },
    ],
  },
  {
    eyebrow: "03",
    title: "Measurements and construction",
    summary:
      "The measure is taken for one body. The design is then built with attention to proportion.",
    image: "/images/construction.jpg",
    alt: editorial,
    links: [{ label: "The making", href: "/craft#measurements" }],
  },
  {
    eyebrow: "04",
    title: "Fitting and refinement",
    summary:
      "The garment is seen on the body. Adjustments are made for appearance and for how it will be worn.",
    image: "/images/fitting-room.jpg",
    alt: editorial,
    links: [
      { label: "The fitting", href: "/craft#fitting" },
      { label: "Book a consultation", href: "/contact" },
    ],
  },
  {
    eyebrow: "05",
    title: "Finishing and presentation",
    summary:
      "The last details and the overall appearance are checked before the garment is presented.",
    image: "/images/finishing.jpg",
    alt: editorial,
    links: [{ label: "The last stage", href: "/craft#finishing" }],
  },
];

export const philosophy = [
  {
    title: "Timelessness",
    text: "A suit should still look considered when the season that suggested it has passed.",
    image: "/images/finishing.jpg",
    alt: editorial,
  },
  {
    title: "Proportion",
    text: "Balance, shoulder, and length are decided for the person, not taken from a passing silhouette.",
    image: "/images/suit-detail.jpg",
    alt: editorial,
  },
  {
    title: "The individual",
    text: "The occasion and the wearer come first. The design follows from that conversation.",
    image: "/images/founder-portrait.jpg",
    alt: "Editorial portrait used until a photograph of the founder is supplied.",
  },
] as const;

export const experiences = [
  {
    eyebrow: "By appointment",
    title: "A private consultation",
    text: "Tell the house the occasion and what you hope the garment will do. The conversation starts there.",
    href: "/contact",
    cta: "Book a consultation",
    image: "/images/consultation.jpg",
    alt: editorial,
  },
  {
    eyebrow: "The wedding",
    title: "Clothes for the day",
    text: "A wedding suit is given its own time. The earlier the first conversation, the calmer the last week.",
    href: "/collections/wedding-attire",
    cta: "Wedding attire",
    image: "/images/wedding-attire.jpg",
    alt: editorial,
  },
] as const;

export const looks = [
  { src: "/images/wedding-attire.jpg", alt: `${editorial} A navy wedding suit.` },
  { src: "/images/formalwear.jpg", alt: `${editorial} A charcoal formal suit.` },
  { src: "/images/eveningwear.jpg", alt: `${editorial} A black evening suit.` },
  { src: "/images/suit-detail.jpg", alt: `${editorial} A lapel and buttonhole.` },
  { src: "/images/tailored.jpg", alt: `${editorial} A brown wool jacket.` },
  { src: "/images/founder-measure.jpg", alt: `${editorial} A measuring appointment.` },
] as const;
