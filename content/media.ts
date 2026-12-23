export type Film = {
  label: string;
  video: string;
  poster: string;
  description: string;
};

export const openingFilms = {
  landscape: {
    label: "Inside Jaman",
    video: "/media/reels/courtyard-overture.mp4",
    poster: "/media/reels/courtyard-overture.webp",
    description: "A meal beside the terracotta arch, afternoon light in the courtyard and musicians beneath the trees.",
  },
  portrait: {
    label: "Inside Jaman",
    video: "/media/reels/tea-overture.mp4",
    poster: "/media/reels/tea-overture.webp",
    description: "Tea at a sunlit table and hands preparing a family recipe in Jaman’s kitchen.",
  },
} satisfies Record<"landscape" | "portrait", Film>;

export const doorway = {
  entrance: "/media/entry-panorama.webp",
  mobileEntrance: "/media/entry-panorama-small.webp",
  courtyard: "/media/garden-table.webp",
};

export const films = {
  welcome: {
    label: "Courtyard video",
    video: "/media/reels/courtyard-light.mp4",
    poster: "/media/reels/courtyard-light.webp",
    description: "Sunlight in Jaman’s courtyard and a glimpse of the arched dining room.",
  },
  kitchen: {
    label: "Family kitchen video",
    video: "/media/reels/family-kitchen.mp4",
    poster: "/media/reels/family-kitchen.webp",
    description: "Preparing Jaman’s family recipe for Lagan Seekh.",
  },
  tea: {
    label: "Tea service video",
    video: "/media/reels/garden-tea.mp4",
    poster: "/media/reels/garden-tea.webp",
    description: "Tea being served at a shaded garden table.",
  },
  music: {
    label: "Numaish performance video",
    video: "/media/reels/music-under-the-trees.mp4",
    poster: "/media/reels/music-under-the-trees.webp",
    description: "A Numaish performance in the courtyard by lantern light.",
  },
} satisfies Record<string, Film>;
