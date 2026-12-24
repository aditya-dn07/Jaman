// “Jaman – Homepage Content (1).docx”, Nature & Togetherness, word for word. Used by /v2 and /v4.
import type { PhotoName } from "./content";
import type { VisitDetail } from "./site";

export const meta = {
  title: "Restaurant in Shobhagpura, Udaipur | Jaman",
  description: "Discover Jaman in Shobhagpura, Udaipur. Enjoy fresh multi-cuisine food, leafy surroundings, family dining and live music. Book a table.",
};

export const hero = {
  h1: "Restaurant in Shobhagpura, Udaipur",
  lines: ["An Oasis of", "Good Food,", "Greenery and", "Togetherness"],
  copy: "Step away from the city’s bustle and enjoy freshly prepared food, warm hospitality and meaningful moments beneath the trees at Jaman.",
};

export const welcome = {
  label: "Welcome to Jaman",
  title: "More Than a Meal, an Experience That Stays With You",
  copy: "Freshly prepared food, leafy surroundings, familiar music, comfortable seating and warm hospitality come together at Jaman to create a lasting dining experience. A place to pause, reconnect and enjoy being present.",
  cta: "Discover Jaman",
};

export const nature = {
  label: "Close to Nature",
  title: "A Tree at the Heart of Our Dining Experience",
  copy: "If your idea of the best restaurant in Udaipur includes a peaceful setting, Jaman offers a distinctive experience built around the trees that were here long before us.",
  items: ["Dine outdoors amid natural greenery.", "Relax in comfortable indoor seating.", "Enjoy conversations without feeling rushed."],
  cta: "View Our Gallery",
};

export const moments = {
  label: "Together at the Table",
  title: "For Families, Friends and the Moments In Between",
  copy: "At our family restaurant in Udaipur, there is room for different generations and occasions. Share a few favourites or order something new together.",
  items: [
    { name: "Family meals", copy: "Bring everyone around one table." },
    { name: "Special occasions", copy: "Celebrate birthdays and milestones with loved ones." },
    { name: "Couples and friends", copy: "Enjoy a relaxed lunch or dinner." },
  ],
  cta: "Reserve a Table",
};

export const kitchen = {
  label: "From Our Kitchen",
  title: "Freshly Prepared, Rich in Flavour",
  copy: "As a multi-cuisine restaurant in Udaipur, we prepare North Indian, regional, Chinese and Italian dishes with balanced spices. Those seeking home-like food in Udaipur can enjoy familiar tastes alongside distinctive restaurant specialities.",
  cta: "Explore Our Menu",
};

export const signature = {
  label: "Signature Specialities",
  title: "Every Favourite Has a Story",
  dishes: [
    { name: "Salumbri Dhungaar Paneer and Salumbri Smoked Chicken", copy: "Inspired by Chef Gautam’s original recipe from Salumber.", photo: "paneer" },
    { name: "Biryani", copy: "Discover two versions inspired by the recipes of Rashida and Chef Gautam.", photo: "biryani" },
    { name: "Avocado Galouti Kebabs", copy: "A distinctive vegetarian starter.", photo: "galouti" },
    { name: "Mutton Patti Samosas and Mutton Nihari", copy: "Rich, aromatic favourites for meat lovers.", photo: "samosa" },
    { name: "Dal Makhani", copy: "A creamy lentil classic to share with breads or rice.", photo: "dal" },
  ] as { name: string; copy: string; photo: PhotoName }[],
  cta: "View Full Menu",
};

export const coffee = {
  label: "Coffee & Conversations",
  title: "Find a Little Space for Yourself",
  copy: "Meet a friend over speciality coffee, settle in with your thoughts or find a peaceful spot to brainstorm. For those seeking a live music cafe in Udaipur, Jaman also hosts performances on selected evenings.",
  cta: "Plan Your Visit",
};

export const story = {
  label: "Our Story",
  title: "From a Small Kitchen to a Place People Call Their Own",
  chapters: [
    "The journey began with Rashida, whose love of sharing her recipes inspired Fatema and Dhruva to open a cloud kitchen in 2022. Guests wanted to sit down and enjoy the food freshly prepared, prompting the launch of Jaman’s dining space in July 2024.",
    "One decision shaped the entire restaurant: not a single existing tree was to be cut down during construction. The dining space grew around nature, including the tree that now stands at its centre. As guests kept returning, seating grew from 40 to 100 in 2025.",
    // The document reads “remains simple that make our guests”; only that slip is mended.
    "Today, our purpose remains simple: make our guests feel at home and create long-lasting memories that go beyond the meal.",
  ],
  cta: "Discover Our Story",
};

export const music = {
  label: "Live Music",
  title: "Music That Makes an Evening More Memorable",
  copy: "Discover emerging talent, indie, Bollywood and pop at our live music restaurant in Udaipur. Our Numaish series brings artists and audiences together through weekend performances. Check the schedule before visiting.",
  cta: "Explore Live Music",
};

export const events = {
  label: "Events at Jaman",
  title: "Celebrating Food, Music and Different Cultures",
  copy: "Our events are an invitation to discover new experiences, meet talented artists and enjoy recipes with a story.",
  items: [
    { name: "Silbatta", copy: "A food festival celebrating menus curated by home cooks, with regional and international editions." },
    { name: "Sufi Baithak", copy: "An annual winter celebration of Sufi music." },
  ],
  cta: "See Upcoming Events",
};

export const visit = {
  label: "Find Us",
  title: "Your Escape Is Closer Than You Think",
  copy: "Visit our restaurant in Shobhagpura, Udaipur, near Panchayat Bhawan. Reserve your table and share any dietary requests or special instructions in advance.",
  details: [
    { label: "Address", show: "address" },
    { label: "Hours", text: "Daily, 12:30 pm to 11:30 pm." },
    { label: "Phone", show: "phones" },
  ] satisfies VisitDetail[],
};

export const faq = {
  label: "FAQs",
  title: "Before You Come Over",
  items: [
    { q: "What makes Jaman a good choice when looking for the best restaurant in Udaipur?", a: "Freshly prepared food, tree-lined surroundings and comfortable seating make Jaman a welcoming place for a relaxed meal." },
    { q: "What cuisines are available at Jaman?", a: "Our multi-cuisine restaurant in Udaipur offers North Indian, regional, Italian and Chinese dishes, with vegetarian and non-vegetarian choices." },
    { q: "Where can I find home-like food in Udaipur?", a: "Jaman offers familiar, family-inspired flavours alongside restaurant specialities. Ask our team about milder dishes, gluten-free breads or dietary requests." },
    { q: "Is Jaman a live music cafe in Udaipur?", a: "Yes. Our live music restaurant in Udaipur hosts performances on selected dates. Visit the Live Music page for details." },
    { q: "Can I reserve a table at Jaman for my family?", a: "Yes. Book a table through our website or call our family restaurant in Udaipur with your group size and seating preferences." },
  ],
};

export const farewell = {
  label: "See You at Jaman",
  title: "Come for the Food, Stay for the Company",
  copy: "Whether it is a family lunch or coffee with a friend, enjoy the food, the company and the setting that make time together unforgettable.",
};

export const navigation = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Live Music", href: "#music" },
  { label: "Events at Jaman", href: "#events" },
  { label: "Find Us", href: "#visit" },
];
