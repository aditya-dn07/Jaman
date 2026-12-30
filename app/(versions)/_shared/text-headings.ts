import { escape as escapeCopy, hero as heroCopy } from "./text-serenity";

export { events, faq, farewell, kitchen, menu, moments, music, navigation, story, tradition, visit, welcome } from "./text-serenity";

export const hero = {
  ...heroCopy,
  lines: ["Serenity Beneath", "the Tree, Flavours", "That Feel Like Home"],
};

export const escape = { ...escapeCopy, label: "Around the Table" };
