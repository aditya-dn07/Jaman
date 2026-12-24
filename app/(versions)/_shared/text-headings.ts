// The first content set under “Homepage Heading Options, Option 2 – Simple & SEO-Focused”. Used by /v3.
import * as serenity from "./text-serenity";

export { meta, moments, welcome } from "./text-serenity";

export const hero = {
  ...serenity.hero,
  h1: "Family Restaurant in Udaipur",
  // The joined words keep the second half to four short lines beside the platter.
  lines: ["Home-Style Food,", "Served in\u00a0the Heart\u00a0of Udaipur"],
};
export const tradition = { ...serenity.tradition, label: "Home-Style Cooking", title: "Home-Style Cooking Made with Care" };
export const story = { ...serenity.story, title: "How Jaman Came to Life" };
export const menu = { ...serenity.menu, label: "On the Menu", title: "Explore Our Multi-Cuisine Menu" };
export const kitchen = { ...serenity.kitchen, label: "Kitchen Favourites", title: "Discover Jaman’s Signature Dishes" };
export const escape = { ...serenity.escape, label: "Around the Table", title: "Dine Among the Trees in Shobhagpura" };
export const music = { ...serenity.music, label: "Live Music", title: "Enjoy Live Music at Jaman" };
export const events = { ...serenity.events, label: "Food and Events", title: "Discover Food Festivals and Events at Jaman" };
export const visit = { ...serenity.visit, label: "Plan Your Visit", title: "Visit Our Restaurant in Shobhagpura" };
export const faq = { ...serenity.faq, title: "Things to Know Before Visiting Jaman" };
export const farewell = { ...serenity.farewell, label: "Your Next Meal", title: "Book Your Next Meal at Jaman" };

export const navigation = [
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Live Music", href: "#music" },
  { label: "Food and Events", href: "#events" },
  { label: "Plan Your Visit", href: "#visit" },
];
