/**
 * Sample house story for the template.
 * Replace the names, years, and figures with the real history of Upul's International.
 */

export const founderQuote = {
  text: "A suit is a record of a conversation. If the house listened properly, the cloth will say so.",
  name: "Upul",
  role: "Founder of the house",
};

export const chapters = [
  {
    id: "journey",
    label: "The journey",
    title: "A bench, and a way of working",
    paragraphs: [
      "Upul's International began as a single bench and a short promise. A garment should be cut for the person who will wear it, in cloth that can last, and finished without hurry.",
      "The house still works that way. Clients come for a first suit, return for the shirts that sit with it, and later for the clothes of a wedding or a public day. The measure book has grown. The standard has not moved.",
      "People find the house by introduction. Some live nearby and keep a standing appointment. Others arrive between journeys and leave with a pattern the house can cut from again, wherever they are next.",
    ],
  },
  {
    id: "founder",
    label: "The founder",
    title: "Upul",
    paragraphs: [
      "Upul learned the trade at the bench, not from a catalogue. He opened the house so that a client at home, or one passing through, could be dressed with the same care.",
      "He still takes the first measure of a new client when he can. The instruction he leaves with the cutting room is short: respect the cloth, and respect the person inside it.",
      "The name on the door is his. The work is the house's. Cutters, shirtmakers, and the people who keep the wedding calendar all answer to the same standard he set on the first day.",
    ],
  },
  {
    id: "cut",
    label: "The cut",
    title: "Nothing is taken from a size",
    paragraphs: [
      "Every commission starts with cloth. The house works with mills it trusts, and it will not cut a cloth that cannot do the job asked of it. A travelling jacket and a wedding coat are not asked to be the same thing.",
      "The pattern is drafted from the measure. The first fitting is for balance: how the garment hangs, where the shoulder sits, whether the client can live in it. The second fitting is for the details a person actually notices. The pocket. The collar. The ease through the back.",
      "A third fitting is kept for cloth that needs it, and for days that cannot be repeated. The garment leaves only when those points are quiet.",
    ],
  },
  {
    id: "words",
    label: "In his words",
    title: "Notes from the bench",
    paragraphs: [
      "“Do not flatter the client with cloth. Tell them what it will and will not do.”",
      "“The first measure is a conversation. If you rush it, you will be correcting it for years.”",
      "“A wedding is a date on someone else's calendar. Start early enough that the house is never the reason for a worry.”",
      "“Keep the pattern. The person will change, and the next garment should begin from what you already learned.”",
    ],
  },
  {
    id: "philosophy",
    label: "Philosophy",
    title: "What the house stands on",
    paragraphs: [
      "Cloth with a provenance the house can explain. Handwork where a machine would show. A fitting that is private, and long enough to be useful.",
      "The house does not keep a rail of sizes. It does not promise a suit in a weekend. It does not treat national dress as a costume beside the “real” tailoring. If it is on the bench, it is the work.",
      "Clients are told the truth about time, cloth, and what an alteration can honestly achieve. That candour is part of the fit.",
    ],
  },
  {
    id: "promise",
    label: "The promise",
    title: "What is written on the ticket",
    paragraphs: [
      "The house will tell you if a cloth is wrong for the use. It will not rush a wedding that needs another week. It will alter what it made, for as long as the cloth allows.",
      "Your pattern stays with the house. When you return, the next garment begins from that record, not from a stranger's guess.",
      "If the house cannot do the work properly, it will say so before the cloth is cut.",
    ],
  },
] as const;

export const stats = [
  { value: "40", label: "Years of the house", note: "From the first bench to this record." },
  { value: "8,000", label: "Garments cut", note: "Coats, shirts, and ceremonial clothes." },
  { value: "24", label: "Cities dressed", note: "Clients who return to the same pattern." },
  { value: "18", label: "Cloth houses", note: "Mills the bench is willing to cut." },
] as const;

export const people = [
  {
    name: "Upul",
    role: "Founder",
    bio: "Sets the standard and still takes the first measure of a new client when the diary allows.",
  },
  {
    name: "Head cutter",
    role: "The bench",
    bio: "Drafts the pattern, keeps the balance of the coat, and decides when a cloth should not be cut.",
  },
  {
    name: "Head of ceremony",
    role: "Wedding and dress",
    bio: "Keeps the wedding calendar, and cuts national and ceremonial dress to the same standard as a lounge suit.",
  },
] as const;

export const decades = [
  {
    id: "1980s",
    label: "1980s",
    entries: [
      {
        year: "1985",
        title: "The house takes its name",
        body: "The first bench is set and the first book of measures is opened. The promise is already the one the house still uses.",
      },
      {
        year: "1988",
        title: "The first wedding coat",
        body: "Ceremonial work stops being an exception. A wedding is given the same care as a suit for the working week, and a little more time.",
      },
    ],
  },
  {
    id: "1990s",
    label: "1990s",
    entries: [
      {
        year: "1992",
        title: "Shirts join the coat",
        body: "Shirtings are cut in the same room, so the collar and the lapel are considered together rather than bought apart.",
      },
      {
        year: "1996",
        title: "Clients from other cities",
        body: "People who live abroad begin to return for a fitting on each visit. The diary starts to travel with them.",
      },
    ],
  },
  {
    id: "2000s",
    label: "2000s",
    entries: [
      {
        year: "2003",
        title: "A shorter cloth book",
        body: "The house narrows the mills it will cut. Provenance is written on the order, not left to memory.",
      },
      {
        year: "2008",
        title: "Equal time on the bench",
        body: "National dress and formal Western tailoring are scheduled as one craft. Neither waits on the other.",
      },
    ],
  },
  {
    id: "2010s",
    label: "2010s",
    entries: [
      {
        year: "2012",
        title: "A second fitting, as standard",
        body: "Every suit is seen twice. A third fitting is reserved for cloth or occasions that ask for it.",
      },
      {
        year: "2016",
        title: "A calendar for weddings",
        body: "The wedding season is given its own book, so a coat is never finished in a rush the week before the day.",
      },
    ],
  },
  {
    id: "2020s",
    label: "2020s",
    entries: [
      {
        year: "2021",
        title: "Fewer clients in a day",
        body: "Appointments lengthen. The house would rather measure properly than fill the room.",
      },
      {
        year: "2026",
        title: "The standard, written down",
        body: "The house publishes this record of how it works, and keeps the fitting book by appointment.",
      },
    ],
  },
] as const;
