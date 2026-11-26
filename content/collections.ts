export type Collection = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  image: string;
  alt: string;
  made: string[];
  cut: string[];
  time: string;
};

const editorial = "Editorial photograph. Not a picture of a client commission.";

export const collections: Collection[] = [
  {
    slug: "wedding-attire",
    title: "Wedding attire",
    eyebrow: "The day",
    summary:
      "Wedding suits, three-piece suits, and groom's clothes considered for one person and one date.",
    image: "/images/wedding-attire.jpg",
    alt: editorial,
    made: [
      "Classic wedding suits and three-piece suits for the person at the centre of the day.",
      "Clothes for others in the wedding party, each cut to his own measure when the house is making them.",
      "A design that can still be worn after the photographs have been put away.",
    ],
    cut: [
      "The date is the constraint. The house would rather begin early than compress the fittings.",
      "Cloth is chosen for the climate of the day and for the hours it will be worn.",
      "The silhouette follows the wearer. A shared colour does not mean a shared block.",
    ],
    time: "Begin when the date is known. The first conversation should not be left to the final month.",
  },
  {
    slug: "formalwear",
    title: "Bespoke formalwear",
    eyebrow: "The working suit",
    summary:
      "Suits for professional and formal occasions, cut with the same attention as a wedding garment.",
    image: "/images/formalwear.jpg",
    alt: editorial,
    made: [
      "Single and double-breasted suits for work and for formal days.",
      "Jackets that have to travel and still look considered at the end of the day.",
      "A second garment from a pattern that has already been proved, when the client wants one.",
    ],
    cut: [
      "The brief is how the suit will actually be worn, not a picture from a season.",
      "Proportion is set at the measure and checked at the fitting.",
      "Cloth that looks well and wears badly is not recommended.",
    ],
    time: "Allow time for a consultation, the making, and at least one fitting before the suit is needed.",
  },
  {
    slug: "evening-wear",
    title: "Evening and occasion wear",
    eyebrow: "After dark",
    summary: "Evening suits and occasion clothes for dinners, celebrations, and formal nights.",
    image: "/images/eveningwear.jpg",
    alt: editorial,
    made: [
      "Dinner suits and dark evening clothes when the invitation asks for them.",
      "Occasion suits that are formal without being costume.",
      "Details — lapel, shirt, and the degree of shine — chosen for the room, not for a trend.",
    ],
    cut: [
      "Evening cloth is chosen for how it reads in low light and for how long the evening lasts.",
      "The fit is still a day fit in the sense that the person has to be able to wear it.",
      "If the house is not the right maker for a particular evening garment, it will say so.",
    ],
    time: "A dated evening needs the same lead as a wedding. Tell the house the invitation, not only the colour.",
  },
  {
    slug: "tailored-garments",
    title: "Individually tailored garments",
    eyebrow: "One requirement",
    summary:
      "Garments made from an individual brief, when the occasion does not sit neatly in the other ranges.",
    image: "/images/tailored.jpg",
    alt: editorial,
    made: [
      "Suits and jackets specified around a particular preference or requirement.",
      "A garment that has to sit beside other clothes the client already owns.",
      "Work the house can honestly undertake. Anything outside that is declined.",
    ],
    cut: [
      "The brief is written down before cloth is cut.",
      "Measurement and fitting follow the same order as a wedding or a formal suit.",
      "There is no catalogue size and no ready-to-wear rail behind this page.",
    ],
    time: "The time depends on the garment. It is quoted after the consultation, not before the house has understood the brief.",
  },
];

export function getCollection(slug: string) {
  return collections.find((item) => item.slug === slug);
}
