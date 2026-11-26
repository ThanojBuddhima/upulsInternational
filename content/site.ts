export const site = {
  name: "Upul's International",
  shortName: "Upul's",
  descriptor: "The house of bespoke tailoring",
  description:
    "Wedding and formalwear for clients in Sri Lanka, guided by British tailoring principles and cut for the person and the occasion.",
  seoDescription:
    "Discover Upul's International, offering thoughtfully designed wedding and formalwear guided by traditional British tailoring principles, individual craftsmanship and timeless elegance.",
  visit:
    "Consultations are by appointment. A studio address is not published here until one is supplied.",
  closing: "Timeless elegance. Always.",
} as const;

/**
 * Leave a value empty until the real detail is known.
 * Empty values are not shown. Do not invent a number, an email, or an address.
 * Email delivery for the enquiry form is not connected. See app/actions/fitting.ts.
 */
export const contactDetails = {
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  hours: "",
  instagram: "",
  facebook: "",
  youtube: "",
} as const;

export const whatsappMessage =
  "Hello Upul's International, I would like to enquire about your tailoring services.";

export const occasions = ["Wedding", "Formalwear", "Evening wear", "Other"] as const;

export type NavChild = { label: string; href: string };

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const menu: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/story" },
  { label: "The Craft", href: "/craft" },
  {
    label: "Collections",
    href: "/collections",
    children: [
      { label: "Wedding attire", href: "/collections/wedding-attire" },
      { label: "Bespoke formalwear", href: "/collections/formalwear" },
      { label: "Evening and occasion wear", href: "/collections/evening-wear" },
      { label: "Individually tailored garments", href: "/collections/tailored-garments" },
    ],
  },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns: { title: string; links: NavChild[] }[] = [
  {
    title: "Visit",
    links: [
      { label: "Home", href: "/" },
      { label: "Our Story", href: "/story" },
      { label: "The Craft", href: "/craft" },
      { label: "Collections", href: "/collections" },
      { label: "Journal", href: "/journal" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Collections",
    links: [
      { label: "Wedding attire", href: "/collections/wedding-attire" },
      { label: "Bespoke formalwear", href: "/collections/formalwear" },
      { label: "Evening and occasion wear", href: "/collections/evening-wear" },
      { label: "Individually tailored garments", href: "/collections/tailored-garments" },
    ],
  },
  {
    title: "Journal",
    links: [
      { label: "All notes", href: "/journal" },
      { label: "Fashion and elegance", href: "/journal/fashion-and-elegance" },
      { label: "Suit proportion", href: "/journal/suit-proportion" },
      { label: "A wedding suit", href: "/journal/wedding-suit" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Conduct", href: "/conduct" },
    ],
  },
];
