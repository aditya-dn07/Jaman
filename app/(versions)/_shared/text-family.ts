// “Jaman – Homepage Content (1).docx”, Family Dining Option, word for word. Used by /v1.
import type { PhotoName } from "./content";
import type { VisitDetail } from "./site";

export const meta = {
  title: "Family Restaurant in Udaipur | Jaman",
  description: "Bring the family to Jaman in Shobhagpura, Udaipur, for a varied menu, relaxed dining around its signature tree and live music. Book a table.",
};

export const hero = {
  h1: "Family Restaurant in Udaipur",
  lines: ["Good Food, Great Company", "and a Table for Every Generation"],
  copy: "Bring the family together over regional favourites and international flavours in a relaxed dining space built around a beautiful tree.",
};

export const welcome = {
  label: "Meet Jaman",
  title: "A Place for Families to Come Together",
  copy: [
    "At our restaurant in Shobhagpura, Udaipur, enjoy good food and quality time with family in a peaceful setting within the city.",
    "From familiar Indian favourites to international dishes, our menu lets everyone choose something they enjoy while sharing a meal together.",
  ],
  cta: "Plan Your Visit",
};

export const moments = {
  label: "Every Generation, Every Occasion",
  title: "From Weekend Lunches to Special Celebrations",
  copy: "Our family restaurant in Udaipur offers a varied menu and an inviting setting for the moments you want to share.",
  items: [
    { name: "Weekend family lunches", copy: "Get everyone together over dishes made for sharing." },
    { name: "Birthdays and anniversaries", copy: "Celebrate milestones with the people closest to you." },
    { name: "Meals with children and grandparents", copy: "Choose from familiar favourites and new flavours." },
    { name: "Visitors and reunions", copy: "Introduce your loved ones to regional specialities in a relaxed setting." },
  ],
  cta: "Reserve a Table",
};

export const menu = {
  label: "Explore Our Menu",
  title: "Something for Everyone Around the Table",
  copy: "As a multi-cuisine restaurant in Udaipur, we serve North Indian, regional, Italian and Chinese favourites, with vegetarian and non-vegetarian options, gluten-free breads and speciality coffee.",
};

export const kitchen = {
  label: "From Our Kitchen",
  title: "Discover the Signature Dishes of Jaman",
  dishes: [
    { name: "Salumbri Dhungaar Paneer", copy: "Smoky paneer inspired by Chef Gautam’s village recipe.", photos: ["paneer"] },
    { name: "Dal Makhani", copy: "Rich, creamy lentils to enjoy with breads or rice.", photos: ["dal"] },
    { name: "Avocado Galouti Kebabs and Seekh Kebabs", copy: "Distinct flavours to share as starters.", photos: ["galouti", "seekh"] },
    { name: "Bhuna Chicken and Biryani", copy: "Hearty choices for those who enjoy aromatic spices.", photos: ["bhuna", "biryani"] },
    { name: "Jhol Momos and Keema Pao Sliders", copy: "Something different for the table to try.", photos: ["momos", "keema"] },
  ] as { name: string; copy: string; photos: PhotoName[] }[],
  copy: "Prefer home-like food in Udaipur? Explore familiar flavours alongside restaurant specialities, and ask our team about milder dishes.",
  cta: "Explore Our Menu",
};

export const ambience = {
  label: "Our Ambience",
  title: "A Little Serenity in the Heart of the City",
  copy: "If your idea of the best restaurant in Udaipur includes peaceful surroundings, enjoy our indoor and outdoor dining spaces, with a tree at the heart of Jaman.",
  cta: "View Our Gallery",
};

export const story = {
  label: "Our Story",
  title: "A Family Dream That Became Everyone’s Table",
  chapters: [
    "Jaman began with Rashida and her love of preparing meals for others. Her daughter Fatema and co-founder Dhruva started a cloud kitchen in 2022, sharing family recipes with guests across Udaipur. When customers asked to enjoy the food fresh at the kitchen itself, the idea grew into a restaurant.",
    "The founders chose to build the restaurant around an existing tree rather than cut it down. Today, that tree stands inside Jaman, a reminder of the original vision: a place where food, nature and people come together.",
  ],
  cta: "Discover Our Story",
};

export const music = {
  label: "Live Music",
  title: "Make Your Evening Special with Food and Music",
  copy: "Enjoy indie and Bollywood performances at our live music restaurant in Udaipur. For the relaxed charm of a live music cafe in Udaipur, visit on selected dates.",
  cta: "Explore Live Music",
};

export const events = {
  label: "Events at Jaman",
  title: "Discover Something New Together",
  copy: "Discover regional food experiences and musical gatherings with family and friends. Check our upcoming events.",
  items: [
    { name: "Silbatta", copy: "Regional food experiences curated by home cooks." },
    { name: "Sufi Baithak", copy: "A gathering celebrating Sufi music." },
    { name: "Numaish", copy: "Explore performances across different musical styles." },
  ],
  cta: "Explore Events",
};

export const visit = {
  label: "Plan Your Visit",
  title: "Find Your Way to Jaman in Shobhagpura",
  copy: "Visit our restaurant in Shobhagpura, Udaipur, near Panchayat Bhawan. Book ahead for family gatherings.",
  details: [
    { label: "Address", show: "address" },
    { label: "Opening hours", text: "Daily, 12:30 pm to 11:30 pm." },
    { label: "Call", show: "phones" },
  ] satisfies VisitDetail[],
};

export const faq = {
  label: "FAQs",
  title: "Everything You Need to Know Before Visiting",
  items: [
    { q: "What makes Jaman a good choice when looking for the best restaurant in Udaipur for families?", a: "Our varied menu and comfortable indoor and outdoor seating suit family meals across generations." },
    { q: "Does Jaman offer different cuisines and vegetarian options?", a: "Yes. Our multi-cuisine restaurant in Udaipur serves vegetarian and non-vegetarian dishes. Ask about gluten-free breads and dietary requests." },
    { q: "Can I find home-like food in Udaipur at Jaman?", a: "Yes. Enjoy familiar flavours alongside our restaurant specialities. Ask about milder dishes." },
    { q: "Is Jaman a live music restaurant in Udaipur?", a: "Yes, on selected dates. Check our Live Music page for upcoming performances at our live music cafe in Udaipur." },
    { q: "How can I book a table for a family gathering?", a: "Book online or call us with your preferred date, group size and seating preferences." },
  ],
};

export const farewell = {
  label: "Gather at Jaman",
  title: "Make More Memories Around the Table",
  copy: "Bring the people you love, discover a few new favourites and enjoy the simple pleasure of a meal together.",
};

export const navigation = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Live Music", href: "#music" },
  { label: "Events at Jaman", href: "#events" },
  { label: "Plan Your Visit", href: "#visit" },
];
