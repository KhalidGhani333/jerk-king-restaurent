export interface JourneyChapter {
  index: string;
  title: string;
  year: string;
  copy: string;
}

/**
 * Demo narrative content — placeholder copy standing in for the real,
 * client-approved founder story and growth timeline. Replace every entry
 * here once the client signs off on the actual history, dates and quotes.
 */
export const journeyChapters: JourneyChapter[] = [
  {
    index: "01",
    title: "The Beginning",
    year: "2011",
    copy: "Jerk King started with a family recipe and a homesick craving. Growing up in Kingston, our founder learned to build a fire and season a chicken before learning much else — and never found that same flavour after moving to Toronto. Jerk King began as an attempt to fix that, one Sunday grill at a time.",
  },
  {
    index: "02",
    title: "First Restaurant",
    year: "2012",
    copy: "The first Jerk King opened on Eglinton Avenue West with a single charcoal drum, six items on a hand-written menu, and a marinade recipe carried over from home. Regulars started lining up before the doors opened, drawn by the smell of pimento wood smoke long before they saw a menu.",
  },
  {
    index: "03",
    title: "Building A Following",
    year: "2014",
    copy: "Word of mouth did what no marketing budget could. Neighbours brought coworkers, coworkers brought their families, and the small Eglinton kitchen started running out of oxtail by early afternoon. What kept people coming back wasn't a promotion — it was consistency, plate after plate.",
  },
  {
    index: "04",
    title: "Expansion Across Canada",
    year: "2015 — 2021",
    copy: "Scarborough opened first, then Brampton, Mississauga, Ajax and Montréal — each one built around the same charcoal line and the same marinade batches as the original. Six Canadian restaurants later, Jerk King had grown from one neighbourhood favourite into a name people recognized across the GTA and beyond.",
  },
  {
    index: "05",
    title: "Entering The USA",
    year: "2022 — 2023",
    copy: "Miami was the natural first stop south of the border — a city with its own deep Caribbean roots and an audience that knew real jerk on sight. Brooklyn followed a year later, bringing Jerk King to one of the largest Caribbean communities in North America.",
  },
  {
    index: "06",
    title: "Jerk King Today",
    year: "2024",
    copy: "Eight restaurants across Canada and the United States, still built on the same charcoal grill and the same recipes the very first location opened with.",
  },
  {
    index: "07",
    title: "The Next Chapter",
    year: "What's Next",
    copy: "The plan is more of the same, in more communities — new Jerk King locations across North America and franchise partners who share the same standard for fire, flavour and hospitality that started this on Eglinton Avenue.",
  },
];
