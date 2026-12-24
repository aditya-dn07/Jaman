// “Jaman – Homepage Content (1).docx”, the first content set, word for word. Used by /v5, and by /v3 with other headings.
import type { PhotoName } from "./content";
import type { VisitDetail } from "./site";

export const meta = {
  title: "Jaman | Family Dining & Live Music in Udaipur",
  description: "Visit Jaman in Shobhagpura for home-style food, a varied menu, leafy dining spaces and live music on selected dates. Reserve your table.",
};

export const hero = {
  h1: "Restaurant in Shobhagpura Udaipur",
  lines: ["Serenity", "Beneath the Tree,", "Flavours That", "Feel Like Home"],
  copy: "Enjoy home-style food, share dishes with loved ones and find a little calm beneath the trees at Jaman.",
};

export const welcome = {
  label: "Meet Jaman",
  title: "A Welcoming Restaurant in Shobhagpura, Udaipur",
  copy: "If your idea of the best restaurant in Udaipur includes familiar flavours and a leafy dining space, Jaman offers a welcome break from the city’s bustle. There is always a place for you at our table.",
  cta: "Plan Your Visit",
};

export const moments = {
  label: "Moments of Togetherness",
  title: "Family Dining, Friendly Gatherings and Special Occasions",
  items: [
    { name: "Family meals", copy: "Share your favourites at our family restaurant in Udaipur." },
    { name: "Friends and coffee", copy: "Catch up over a meal or a cup of coffee." },
    { name: "Time for two", copy: "Enjoy a relaxed lunch or dinner together." },
    { name: "Exploring Udaipur", copy: "Discover regional flavours and house specialities." },
  ],
  cta: "Reserve a Table",
};

export const tradition = {
  label: "Rooted in Tradition",
  title: "The Art of Home-Style Cooking",
  copy: "When you crave home-like food in Udaipur, our family-inspired recipes and carefully balanced spices bring familiar, comforting flavours back to the table.",
};

export const menu = {
  label: "Explore Our Menu",
  title: "Something Good for Everyone at the Table",
  copy: "As a multi-cuisine restaurant in Udaipur, Jaman serves North Indian favourites, Italian and Chinese dishes, regional specialities and specialty coffee. Choose from vegetarian and non-vegetarian options, with gluten-free breads also available.",
};

export const kitchen = {
  label: "From Our Kitchen",
  title: "Jaman’s Signature Dishes",
  pairs: [
    { names: ["Salumbri Dhungaar Paneer", "Dal Makhani"], copy: "Smoky paneer inspired by Salumbar and rich, creamy lentils.", photos: ["paneer", "dal"] },
    { names: ["Avocado Galouti Kebabs", "Seekh Kebabs"], copy: "Two distinct kebab favourites for sharing.", photos: ["seekh", "galouti"] },
    { names: ["Bhuna Chicken", "Biryani"], copy: "Spiced chicken and aromatic rice dishes for a hearty meal.", photos: ["bhuna", "biryani"] },
    { names: ["Jhol Momos", "Keema Pao Sliders"], copy: "Dumplings served with jhol and spiced mince in soft pao.", photos: ["momos", "keema"] },
  ] as { names: [string, string]; copy: string; photos: [PhotoName, PhotoName] }[],
  cta: "Explore the Menu",
};

export const story = {
  label: "Our Story",
  title: "How Jaman Became a Place to Gather",
  chapters: [
    "The restaurant began with Rashida, whose family recipes were the foundation of Jaman’s early menu. Her daughter Fatema and co-founder Dhruva started a cloud kitchen in 2022, bringing those recipes to people beyond the family table.",
    "Guests began asking to eat the food fresh at the kitchen itself. That simple request helped turn Jaman into a dining space, with the tradition of sharing meals at its heart.",
    "There was one important rule when creating the restaurant: the trees already growing there would remain. The space was built around them, and the tree in its centre is still a reminder of that decision.",
  ],
  cta: "Discover Our Story",
};

export const escape = {
  title: "A Peaceful Escape from the City’s Bustle",
  items: [
    "Family recipes and regional flavours, prepared with care.",
    "A varied menu for different tastes and dietary preferences.",
    "Indoor and outdoor dining among established trees.",
    "Live music performances and food-focused events on selected dates.",
  ],
  cta: "View Our Gallery",
};

export const music = {
  label: "Music Evenings",
  title: "Intimate Evenings of Live Music and Conversation",
  copy: "Spend an evening at Jaman, a live music cafe in Udaipur where good food and coffee meet indie, Bollywood and other performances on selected dates. Looking for a live music restaurant in Udaipur? Check our upcoming performances before visiting.",
  cta: "See Live Music",
};

export const events = {
  label: "What’s On",
  title: "Gatherings That Celebrate Food, Music and Culture",
  copy: "Discover regional food festivals and music gatherings at Jaman. Check our latest event schedule before visiting.",
  items: [
    { name: "Silbatta food festival", copy: "Regional cooking and menus curated by home cooks." },
    { name: "Sufi Baithak", copy: "A seasonal Sufi music gathering." },
    { name: "Numaish", copy: "Performances across different music styles." },
  ],
  cta: "Explore Events",
};

export const visit = {
  label: "Make Your Plans",
  title: "Plan Your Visit to Jaman in Udaipur",
  copy: "Visit our restaurant in Shobhagpura, Udaipur, near Panchayat Bhawan. Reserve in advance for group meals or special events.",
  details: [
    { label: "Location", show: "address" },
    { label: "Hours", text: "Open daily, 12:30 pm to 11:30 pm." },
    { label: "Dining for two", text: "Approximately ₹1,800 depending on your order." },
    { label: "Telephone", show: "phones" },
    { label: "Delivery", show: "delivery" },
  ] satisfies VisitDetail[],
};

export const faq = {
  label: "FAQs",
  title: "Questions we can help you with",
  items: [
    { q: "Where can I enjoy home-like food in Udaipur?", a: "Jaman serves dishes inspired by family recipes, with an emphasis on home-style preparation and a setting suitable for relaxed dining." },
    { q: "Are there options for vegetarian and non-vegetarian guests?", a: "Yes. As a multi-cuisine restaurant in Udaipur, we offer both vegetarian and non-vegetarian choices. Ask our team about gluten-free breads or Jain options." },
    { q: "What makes Jaman a good choice when looking for the best restaurant in Udaipur?", a: "Jaman offers home-style flavours, a varied menu and peaceful indoor and outdoor dining spaces. Contact our team if you have a seating preference." },
    { q: "Is Jaman a live music restaurant in Udaipur?", a: "We host performances on selected dates. Guests looking for a live music cafe in Udaipur can check our Live Music page for details before visiting." },
    { q: "How do I reserve a table?", a: "Use our Book a Table option or call us directly. Tell us the size of your group, preferred date and any specific requests when reserving." },
  ],
};

export const farewell = {
  label: "See You Soon",
  title: "We Look Forward to Welcoming You",
  copy: "Join us beneath the trees for lunch, coffee or dinner with your loved ones. We look forward to welcoming you to our family restaurant in Udaipur.",
};

export const navigation = [
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Music Evenings", href: "#music" },
  { label: "What’s On", href: "#events" },
  { label: "Plan Your Visit", href: "#visit" },
];
