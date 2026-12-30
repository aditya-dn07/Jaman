import { escape as escapeCopy, hero as heroCopy } from "./text-serenity";

export { events, faq, farewell, kitchen, menu, moments, music, navigation, story, tradition, visit, welcome } from "./text-serenity";

export const hero = {
  ...heroCopy,
  // Version 3 sets the title in two blocks around the platter.
  lines: ["Serenity Beneath", "the\u00a0Tree, Flavours That\u00a0Feel Like\u00a0Home"],
};

export const escape = { ...escapeCopy, label: "Around the Table" };
