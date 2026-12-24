// What every version shares: links, the address and the photographs. The words live in the text files beside this one.
import { directions, restaurant } from "../../../content/homepage";

export const links = {
  book: restaurant.booking,
  menu: restaurant.menu,
  directions,
  call: restaurant.phones[0],
  callSecond: restaurant.phones[1],
  story: "https://jaman.in/about",
  gallery: "https://jaman.in/gallery",
  // Dates are announced on Instagram; there is no schedule page yet.
  programme: restaurant.instagram,
  instagram: restaurant.instagram,
  facebook: restaurant.facebook,
  zomato: restaurant.zomato,
  swiggy: restaurant.swiggy,
};

export const address = "Plot No. 1, Shobhagpura Road, near Panchayat Bhawan, Pulla Bhuwana, Udaipur, Rajasthan 313001.";

const alt = {
  newspaper: "A guest in a hat reading the newspaper in the afternoon sun outside Jaman",
  friends: "Friends laughing around a garden table at Jaman, seen through the leaves",
  tray: "A server carrying a tray of tea through Jaman’s garden",
  table: "Four plates on a wooden table, patterned with the shadows of leaves",
  kebab: "Kebabs with lime beside a notebook on a garden table",
  room: "Jaman’s sunlit dining room, with a tree growing in a glass court at its centre",
  evening: "The dining room at Jaman in the evening, with cane chairs and candlelit tables",
  bench: "A shaded stone bench and green marble table in the garden",
  two: "A table for two beside a tall window",
  cane: "Cane chairs in the light of a garden window",
  thali: "A round platter of breads, curries and small dishes to share",
  naan: "Naan, curries and pickles on a brass plate, with spices alongside",
  plating: "Biryani being served in the garden",
  under: "Tea and snacks set out on a stone ledge beneath the trees",
  baithak: "Guests gathered on patterned rugs by lantern light at a Jaman music evening",
  paneer: "Salumbri Dhungaar Paneer in a patterned bowl",
  dal: "Dal Makhani finished with cream",
  seekh: "Seekh Kebabs with onions and chutney",
  galouti: "Avocado Galouti Kebabs on a blue plate",
  bhuna: "Bhuna Chicken in a patterned bowl",
  biryani: "Biryani on a brass stand",
  momos: "Jhol Momos in a golden broth",
  keema: "Keema Pao Sliders with a dip",
  samosa: "Samosas in a basket, with chutneys alongside",
};
export type PhotoName = keyof typeof alt;
export const photo = (name: PhotoName) => ({ src: `/media/versions/${name}.webp`, alt: alt[name] });
