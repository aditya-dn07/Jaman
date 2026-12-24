import { films } from "./media";

export const restaurant = {
  name: "Jaman",
  site: "https://jaman.in/",
  title: "Jaman | Family Dining & Live Music in Udaipur",
  description: "Visit Jaman in Shobhagpura for home-style food, a varied menu, leafy dining spaces and live music on selected dates. Reserve your table.",
  address: "Plot No. 1, Shobhagpura Road, near Panchayat Bhawan, Pulla Bhuwana, Udaipur, Rajasthan 313001",
  hours: "Open daily, 12:30 pm to 11:30 pm",
  phones: [
    { label: "+91 89557 29556", href: "tel:+918955729556" },
    { label: "+91 73001 29556", href: "tel:+917300129556" },
  ],
  booking: "https://reservations.petpooja.com/form/d0a3b31a7b0a6ee0c3fbc038e310cce68f48a5641f0573313147170c30c6bbeded1dffdfb7a27bb06aaee520bc93809c824e4ae19bf8849e150ce0758aafeda5205b20e1cb95f00a6b92cfb3b4bc3a380becc5d4248b1ba79952f29f9e0ea9c2",
  menu: "https://order.dinotify.com/jaman/home",
  instagram: "https://www.instagram.com/jaman.udaipur/",
  facebook: "https://www.facebook.com/Jaman.udp/",
  zomato: "https://zomato.onelink.me/xqzv/l3cqtwuk",
  swiggy: "https://www.swiggy.com/menu/563504?source=sharing",
  // Dates are announced on Instagram until there is a schedule page.
  musicSchedule: "https://www.instagram.com/jaman.udaipur/" as string | null,
  eventsSchedule: "https://www.instagram.com/jaman.udaipur/" as string | null,
};

export const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Jaman, ${restaurant.address}`)}`;

export const navigation = [
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "The Space", href: "#around-the-table" },
  { label: "Live Music", href: "#music" },
  { label: "Visit", href: "#visit" },
];

export const hero = {
  title: "Family Restaurant in Udaipur",
  line: "Where Every Meal",
  emphasis: "Feels Like Home",
  copy: "Enjoy home-style food, share dishes with loved ones and find a little calm beneath the trees at Jaman.",
};

export const sections = {
  welcome: { label: "Meet Jaman", title: "A Welcoming Restaurant in Shobhagpura, Udaipur", copy: "If your idea of the best restaurant in Udaipur includes familiar flavours and a leafy dining space, Jaman offers a welcome break from the city’s bustle. There is always a place for you at our table." },
  occasions: { label: "Moments of Togetherness", titleLines: ["Family Dining,", "Friendly Gatherings", "and Special Occasions"] },
  cooking: { label: "Home-Style Cooking", title: "The Flavours We Grew Up With", copy: "When you crave home-like food in Udaipur, our family-inspired recipes and carefully balanced spices bring familiar, comforting flavours back to the table." },
  menu: { label: "On the Menu", title: "A Table Full of Flavours", copy: "As a multi-cuisine restaurant in Udaipur, Jaman serves North Indian favourites, Italian and Chinese dishes, regional specialities and specialty coffee. Choose from vegetarian and non-vegetarian options, with gluten-free breads also available." },
  dishes: { label: "Kitchen Favourites", title: "The Dishes We Love Serving" },
  story: { label: "Our Story", title: "From Our Family Kitchen", emphasis: "to Your Table" },
  space: { label: "Around the Table", title: "Come for the Food, Stay for the Greenery" },
  music: { label: "Live Music", title: "Evenings Filled with Food and Music", copy: "Spend an evening at Jaman, a live music cafe in Udaipur where good food and coffee meet indie, Bollywood and other performances on selected dates. Looking for a live music restaurant in Udaipur? Check our upcoming performances before visiting." },
  events: { label: "Food and Events", title: "Bringing People Together", emphasis: "Through Food and Music", copy: "Discover regional food festivals and music gatherings at Jaman. Check our latest event schedule before visiting." },
  visit: { label: "Plan Your Visit", title: "Find Your Way to Jaman", copy: "Visit our restaurant in Shobhagpura, Udaipur, near Panchayat Bhawan. Reserve in advance for group meals or special events." },
  faq: { label: "FAQs", title: "Frequently Asked Questions" },
  close: { label: "Your Next Meal", title: "There Is Always Room", emphasis: "at Our Table", copy: "Join us beneath the trees for lunch, coffee or dinner with your loved ones. We look forward to welcoming you to our family restaurant in Udaipur." },
};

export type Photo = { file: string; alt: string; position?: string };

export const photos = {
  entrance: { file: "garden-entrance", alt: "Stone entrance to Jaman framed by leafy trees" },
  arches: { file: "arches-and-cane", alt: "Sunlit dining room at Jaman with arched windows and cane chairs" },
  diningRoom: { file: "dining-room", alt: "The dining room at Jaman with cane chairs, wood beams and garden-facing arches" },
  garden: { file: "garden-table", alt: "A shaded cane seat and green table in Jaman’s garden" },
  cooking: { file: "plating-in-the-garden", alt: "A hand serving a Jaman dish in the garden" },
  lunch: { file: "lunch-spread", alt: "Flatbread, small bowls and tall glasses on a table in the garden" },
  underTree: { file: "table-beneath-the-tree", alt: "A table set for tea in the shade of mature trees at Jaman" },
  dusk: { file: "dining-room-at-dusk", alt: "Warm lights over cane chairs and set tables at Jaman" },
  night: { file: "garden-at-night", alt: "The warmly lit path through Jaman’s garden after dark" },
  performance: { file: "numaish-courtyard-performance", alt: "Two musicians performing at Numaish beneath Jaman’s string-lit trees" },
} satisfies Record<string, Photo>;

export const occasions = [
  { key: "family", title: "Family meals", copy: "Share your favourites at our family restaurant in Udaipur." },
  { key: "friends", title: "Friends and coffee", copy: "Catch up over a meal or a cup of coffee." },
  { key: "two", title: "Time for two", copy: "Enjoy a relaxed lunch or dinner together." },
  { key: "explore", title: "Exploring Udaipur", copy: "Discover regional flavours and house specialities." },
] as const;

type Dish = { title: string; copy: string; photo: Photo };

export const dishes: Dish[] = [
  { title: "Salumbri Dhungaar Paneer & Dal Makhani", copy: "Smoky paneer inspired by Salumbar and rich, creamy lentils.", photo: { file: "salumbri-dhungaar-paneer", alt: "Salumbri Dhungaar Paneer in Jaman’s blue patterned crockery", position: "50% 56%" } },
  { title: "Avocado Galouti Kebabs & Seekh Kebabs", copy: "Two distinct kebab favourites for sharing.", photo: { file: "seekh-kebabs", alt: "Jaman’s Seekh Kebabs served on a dark plate with chutney", position: "50% 59%" } },
  { title: "Bhuna Chicken & Biryani", copy: "Spiced chicken and aromatic rice dishes for a hearty meal.", photo: { file: "biryani", alt: "Jaman’s biryani in a patterned serving bowl" } },
  { title: "Jhol Momos & Keema Pao Sliders", copy: "Dumplings served with jhol and spiced mince in soft pao.", photo: { file: "jhol-momos", alt: "Jaman’s Jhol Momos in a yellow broth", position: "50% 57%" } },
];

type StoryChapter = {
  label: string;
  copy: string;
  image: string;
  alt: string;
  caption: string;
  position: string;
  detail: string;
  detailAlt: string;
};

export const story: StoryChapter[] = [
  { label: "The family recipes", copy: "The restaurant began with Rashida, whose family recipes were the foundation of Jaman’s early menu. Her daughter Fatema and co-founder Dhruva started a cloud kitchen in 2022, bringing those recipes to people beyond the family table.", image: "/media/family-film-portrait.webp", alt: "A speaker in Jaman’s film about making Lagan Seekh", caption: "From Jaman’s Lagan Seekh film", position: "50% 37%", detail: "/media/family-film-recipe.webp", detailAlt: "A gloved hand working the spiced mixture for Lagan Seekh" },
  { label: "A place to gather", copy: "Guests began asking to eat the food fresh at the kitchen itself. That simple request helped turn Jaman into a dining space, with the tradition of sharing meals at its heart.", image: `/media/${photos.underTree.file}.webp`, alt: photos.underTree.alt, caption: "Tea beneath the trees", position: "50% 64%", detail: "/media/table-for-two.webp", detailAlt: "Cane chairs pulled up to a table beside a window" },
  { label: "Built around the trees", copy: "There was one important rule when creating the restaurant: the trees already growing there would remain. The space was built around them, and the tree in its centre is still a reminder of that decision.", image: films.welcome.poster, alt: "Sunlight coming through the canopy beside Jaman’s courtyard", caption: "The courtyard canopy", position: "36% 48%", detail: "/media/garden-table.webp", detailAlt: photos.garden.alt },
];

export const space = [
  "Family recipes and regional flavours, prepared with care.",
  "A varied menu for different tastes and dietary preferences.",
  "Indoor and outdoor dining among established trees.",
  "Live music performances and food-focused events on selected dates.",
];

export type GalleryPhoto = Photo & { caption: string; width: number; height: number };

export const gallery: GalleryPhoto[] = [
  { file: "archway", alt: "A plaster arch looking into the Jaman dining room", caption: "Through the archway", width: 700, height: 467 },
  { file: "sharing-thali", alt: "A round serving platter with breads and small dishes", caption: "A thali to share", width: 700, height: 700 },
  { file: "radio-detail", alt: "A hand turning the dial of a vintage radio in a Jaman reel", caption: "The radio dial", width: 720, height: 1280, position: "50% 54%" },
  { file: "table-for-two", alt: "A quiet table for two beside a tall window", caption: "A table for two", width: 700, height: 1050 },
  { ...photos.arches, caption: "Inside the dining room", width: 1920, height: 1280 },
  { file: "window-seat", alt: "Cane chairs beside an arch at Jaman", caption: "A window seat", width: 700, height: 1050 },
  { file: "cane-chair", alt: "Cane chair against a shaded garden window", caption: "Cane by the window", width: 700, height: 1050 },
  { file: "tea-service", alt: "Jaman’s tea tray with cups and snacks", caption: "Tea at the table", width: 700, height: 1050 },
];

export const events = [
  { title: "Silbatta food festival", copy: "Regional cooking and menus curated by home cooks." },
  { title: "Sufi Baithak", copy: "A seasonal Sufi music gathering." },
  { title: "Numaish", copy: "Performances across different music styles." },
];

export const faqs = [
  { question: "Where can I enjoy home-like food in Udaipur?", answer: "Jaman serves dishes inspired by family recipes, with an emphasis on home-style preparation and a setting suitable for relaxed dining." },
  { question: "Are there options for vegetarian and non-vegetarian guests?", answer: "Yes. As a multi-cuisine restaurant in Udaipur, we offer both vegetarian and non-vegetarian choices. Ask our team about gluten-free breads or Jain options." },
  { question: "What makes Jaman a good choice when looking for the best restaurant in Udaipur?", answer: "Jaman offers home-style flavours, a varied menu and peaceful indoor and outdoor dining spaces. Contact our team if you have a seating preference." },
  { question: "Is Jaman a live music restaurant in Udaipur?", answer: "We host performances on selected dates. Guests looking for a live music cafe in Udaipur can check our Live Music page for details before visiting." },
  { question: "How do I reserve a table?", answer: "Use our Book a Table option or call us directly. Tell us the size of your group, preferred date and any specific requests when reserving." },
];
