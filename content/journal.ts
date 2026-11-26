export type JournalArticle = {
  slug: string;
  title: string;
  date: string;
  eyebrow: string;
  excerpt: string;
  image: string;
  alt: string;
  draft: true;
  paragraphs: string[];
};

const note = "Editorial photograph. Not a picture of a client commission.";

export const articles: JournalArticle[] = [
  {
    slug: "fashion-and-elegance",
    title: "The difference between fashion and timeless elegance",
    date: "Draft",
    eyebrow: "For review",
    excerpt: "A fashion can be borrowed for a season. Elegance has to survive the occasion it was made for.",
    image: "/images/formalwear.jpg",
    alt: note,
    draft: true,
    paragraphs: [
      "This note is a draft for later review. It is not a finished statement of the house.",
      "Fashion is a change of preference, often shared, and often short. A lapel width or a trouser shape can look correct for a year and dated the year after. That is not a fault in fashion. It is what fashion is for.",
      "Elegance, as this house uses the word, is quieter. It is whether the garment still belongs to the person when that shared preference has moved on. Proportion, cloth, and a design that came from the wearer do more of that work than a detail copied from a current picture.",
      "The practical test is simple. If the suit is for one evening only, fashion can be indulged with less risk. If it is for a wedding that will be looked at for years, or for the working week, the house will argue for the longer choice.",
    ],
  },
  {
    slug: "suit-proportion",
    title: "Understanding the art of suit proportion",
    date: "Draft",
    eyebrow: "For review",
    excerpt: "A suit looks right when the parts agree with the body, not when they agree with a diagram.",
    image: "/images/suit-detail.jpg",
    alt: note,
    draft: true,
    paragraphs: [
      "This note is a draft for later review. It is not a finished statement of the house.",
      "Proportion is the relationship of jacket length, shoulder, lapel, and trouser to the person inside them. A measurement can be accurate and the suit can still look wrong if those relationships were copied from someone else.",
      "The useful questions are ordinary ones. Where does the shoulder want to sit on this body? How long can the jacket be before it breaks the leg? Does the lapel width belong to the chest, or only to a picture?",
      "None of this requires a secret formula. It requires the measure, a fitting, and the willingness to change a detail that looked good on paper and does not look good on the person.",
    ],
  },
  {
    slug: "wedding-suit",
    title: "Choosing the right wedding suit for your occasion",
    date: "Draft",
    eyebrow: "For review",
    excerpt: "The date, the place, and the hours you will wear it matter more than a single photograph.",
    image: "/images/wedding-attire.jpg",
    alt: note,
    draft: true,
    paragraphs: [
      "This note is a draft for later review. It is not a finished statement of the house.",
      "A wedding suit is chosen for a particular day. Heat, the length of the ceremony, whether you will sit, stand, and be photographed outdoors, and what you hope to wear again afterwards should all be in the first conversation.",
      "A colour that flatters the person is more reliable than a colour that is merely current. The same is true of weight. A cloth that is handsome and too heavy will be remembered for the wrong reason.",
      "Start when the date is known. Fittings need room. A late booking can still be discussed, but the house will not pretend that time can be compressed without a cost.",
    ],
  },
  {
    slug: "fabric-selection",
    title: "The importance of fabric selection",
    date: "Draft",
    eyebrow: "For review",
    excerpt: "Cloth is chosen for what it has to do, not only for how it looks on the table.",
    image: "/images/founder-fabric.jpg",
    alt: note,
    draft: true,
    paragraphs: [
      "This note is a draft for later review. It is not a finished statement of the house.",
      "The first facts are weight, season, and use. A cloth for a long Sri Lankan day is not asked to behave like a cloth for a cold evening. Colour and pattern come after that, or with it, but not instead of it.",
      "The house selects from materials it can source and can speak for. It does not keep a private European mill list, and it will not invent one to make a cloth sound rarer than it is.",
      "If a cloth is beautiful and unsuitable, it should stay uncut. That refusal is part of the service.",
    ],
  },
  {
    slug: "lapels-and-silhouette",
    title: "Understanding lapels and suit silhouettes",
    date: "Draft",
    eyebrow: "For review",
    excerpt: "Notch, peak, and shawl are choices of character. The silhouette still has to fit the body.",
    image: "/images/eveningwear.jpg",
    alt: note,
    draft: true,
    paragraphs: [
      "This note is a draft for later review. It is not a finished statement of the house.",
      "A notch lapel is the usual choice for a day suit. A peak lapel is more formal and draws the eye upward. A shawl lapel belongs most naturally to evening clothes. These are conventions, not laws, and they can be set aside when the person and the occasion ask for it.",
      "The silhouette — how close the jacket is, how the waist is shaped, how the skirt of the jacket hangs — should follow the body and the use. A very close cut that cannot be worn through the day is not a success.",
      "The house will explain the choice. It will not treat a lapel as a logo of a particular year.",
    ],
  },
  {
    slug: "measurements",
    title: "The role of measurements in a well-fitted suit",
    date: "Draft",
    eyebrow: "For review",
    excerpt: "A size is a guess shared by many people. A measure belongs to one.",
    image: "/images/founder-measure.jpg",
    alt: note,
    draft: true,
    paragraphs: [
      "This note is a draft for later review. It is not a finished statement of the house.",
      "Measurements record a body in a posture, on a day. They are the start of the pattern, not the whole of the fit. Posture, shoulder slope, and where a person actually carries a jacket are confirmed when the garment is tried.",
      "That is why a fitting is not a courtesy added at the end. It is where a careful measure is proved or corrected.",
      "Bring the shoes you expect to wear, if you can. A small change in height changes the trouser, and the trouser changes the balance of the suit.",
    ],
  },
  {
    slug: "wedding-look",
    title: "Creating a wedding look that endures",
    date: "Draft",
    eyebrow: "For review",
    excerpt: "The clothes of the day should still make sense in the photograph ten years later.",
    image: "/images/tailored.jpg",
    alt: note,
    draft: true,
    paragraphs: [
      "This note is a draft for later review. It is not a finished statement of the house.",
      "A wedding look that endures is usually a restrained one: a cloth and a cut that belong to the person, and details that do not depend on one year's idea of a groom.",
      "That does not mean every wedding suit should look the same. Identity is the point. It means the identity should be the client's, not the season's.",
      "Decide the suit with the same seriousness as the rest of the day, and decide it early enough that the fittings can be unhurried.",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((item) => item.slug === slug);
}
