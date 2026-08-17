export type SpiceLevel = 0 | 1 | 2 | 3;

export type DietaryTag = "Vegetarian" | "Vegan" | "Gluten-Free" | "Dairy-Free";

export type MenuCategoryId =
  | "signature"
  | "chicken"
  | "oxtail-goat"
  | "roti-wraps"
  | "vegetarian"
  | "sides"
  | "desserts"
  | "drinks"
  | "catering-trays";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description: string;
}

export interface MenuItem {
  id: string;
  categoryId: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  spiceLevel: SpiceLevel;
  dietary: DietaryTag[];
  available: boolean;
  featured?: boolean;
}

export const menuCategories: MenuCategory[] = [
  {
    id: "signature",
    label: "Signature Meals",
    description: "The plates Jerk King is built on.",
  },
  {
    id: "chicken",
    label: "Chicken",
    description: "Slow-charred over an open flame, always.",
  },
  {
    id: "oxtail-goat",
    label: "Oxtail & Goat",
    description: "Braised low and slow, island-style.",
  },
  {
    id: "roti-wraps",
    label: "Roti & Wraps",
    description: "Hand-folded, made fresh daily.",
  },
  {
    id: "vegetarian",
    label: "Vegetarian",
    description: "Full flavour, plant-based.",
  },
  {
    id: "sides",
    label: "Sides & Snacks",
    description: "The essentials on every table.",
  },
  {
    id: "desserts",
    label: "Desserts",
    description: "A sweet finish, Caribbean style.",
  },
  {
    id: "drinks",
    label: "Drinks",
    description: "Cold, bold and island-brewed.",
  },
  {
    id: "catering-trays",
    label: "Catering Trays",
    description: "Feed the whole table, made to order.",
  },
];

export const menuItems: MenuItem[] = [
  // Signature Meals
  {
    id: "jerk-chicken-half",
    categoryId: "signature",
    name: "Half Jerk Chicken Plate",
    description:
      "Charcoal-grilled jerk chicken, rice & peas, festival and steamed cabbage.",
    price: 15.99,
    spiceLevel: 2,
    dietary: ["Gluten-Free"],
    available: true,
    featured: true,
  },
  {
    id: "jerk-chicken-full",
    categoryId: "signature",
    name: "Full Jerk Chicken Plate",
    description:
      "A full portion of our signature jerk chicken with rice & peas, festival and slaw.",
    price: 19.99,
    spiceLevel: 2,
    dietary: ["Gluten-Free"],
    available: true,
  },
  {
    id: "oxtail",
    categoryId: "signature",
    name: "Braised Oxtail",
    description:
      "Fall-off-the-bone oxtail braised in a rich butter-bean gravy, served with rice & peas.",
    price: 21.99,
    spiceLevel: 1,
    dietary: ["Gluten-Free"],
    available: true,
    featured: true,
  },
  {
    id: "curry-goat",
    categoryId: "signature",
    name: "Curry Goat",
    description:
      "Bone-in goat simmered in island curry, served with rice & peas and fried plantain.",
    price: 20.99,
    spiceLevel: 2,
    dietary: ["Gluten-Free"],
    available: true,
  },
  // Chicken
  {
    id: "jerk-chicken-quarter",
    categoryId: "chicken",
    name: "Quarter Jerk Chicken",
    description: "A smaller portion of our slow-charred jerk chicken.",
    price: 11.99,
    spiceLevel: 2,
    dietary: ["Gluten-Free"],
    available: true,
  },
  {
    id: "jerk-wings",
    categoryId: "chicken",
    name: "Jerk Wings (8pc)",
    description: "Charred jerk wings tossed in house pepper glaze.",
    price: 13.99,
    spiceLevel: 3,
    dietary: ["Gluten-Free", "Dairy-Free"],
    available: true,
  },
  {
    id: "brown-stew-chicken",
    categoryId: "chicken",
    name: "Brown Stew Chicken",
    description: "Chicken simmered in a dark, savoury Caribbean brown stew.",
    price: 16.99,
    spiceLevel: 1,
    dietary: ["Gluten-Free"],
    available: false,
  },
  // Oxtail & Goat
  {
    id: "oxtail-large",
    categoryId: "oxtail-goat",
    name: "Oxtail - Large",
    description: "Extra portion of our signature braised oxtail.",
    price: 26.99,
    spiceLevel: 1,
    dietary: ["Gluten-Free"],
    available: true,
  },
  {
    id: "curry-goat-large",
    categoryId: "oxtail-goat",
    name: "Curry Goat - Large",
    description: "Extra portion of bone-in curry goat.",
    price: 25.99,
    spiceLevel: 2,
    dietary: ["Gluten-Free"],
    available: true,
  },
  {
    id: "combo-oxtail-goat",
    categoryId: "oxtail-goat",
    name: "Oxtail & Curry Goat Combo",
    description: "Half portions of both, side by side, with rice & peas.",
    price: 23.99,
    spiceLevel: 2,
    dietary: ["Gluten-Free"],
    available: true,
  },
  // Roti & Wraps
  {
    id: "roti-chicken",
    categoryId: "roti-wraps",
    name: "Chicken Roti",
    description: "Curried chicken and potato folded into fresh-made roti skin.",
    price: 14.99,
    spiceLevel: 2,
    dietary: [],
    available: true,
    featured: true,
  },
  {
    id: "roti-veg",
    categoryId: "roti-wraps",
    name: "Vegetable Roti",
    description: "Curried chickpea and potato roti, plant-based.",
    price: 12.99,
    spiceLevel: 1,
    dietary: ["Vegetarian", "Vegan"],
    available: true,
  },
  {
    id: "jerk-chicken-wrap",
    categoryId: "roti-wraps",
    name: "Jerk Chicken Wrap",
    description: "Sliced jerk chicken, slaw and pepper mayo in a soft flour wrap.",
    price: 12.99,
    spiceLevel: 2,
    dietary: [],
    available: true,
  },
  // Vegetarian
  {
    id: "curry-chickpea",
    categoryId: "vegetarian",
    name: "Curry Chickpea Bowl",
    description: "Island curry chickpeas over rice & peas with steamed callaloo.",
    price: 13.99,
    spiceLevel: 1,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
  },
  {
    id: "jerk-tofu",
    categoryId: "vegetarian",
    name: "Jerk Tofu Plate",
    description: "Grilled jerk-marinated tofu, rice & peas and slaw.",
    price: 14.99,
    spiceLevel: 2,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
  },
  // Sides & Snacks
  {
    id: "rice-and-peas",
    categoryId: "sides",
    name: "Rice & Peas",
    description: "Coconut rice with kidney beans, thyme and scotch bonnet.",
    price: 4.49,
    spiceLevel: 0,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
  },
  {
    id: "festival",
    categoryId: "sides",
    name: "Festival (3pc)",
    description: "Slightly sweet fried cornmeal dumplings.",
    price: 4.99,
    spiceLevel: 0,
    dietary: ["Vegetarian"],
    available: true,
  },
  {
    id: "sweet-plantain",
    categoryId: "sides",
    name: "Sweet Plantain",
    description: "Pan-fried ripe plantain, caramelized.",
    price: 4.99,
    spiceLevel: 0,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
  },
  {
    id: "steamed-cabbage",
    categoryId: "sides",
    name: "Steamed Cabbage & Carrot",
    description: "Lightly spiced steamed cabbage and carrot.",
    price: 3.99,
    spiceLevel: 0,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
  },
  {
    id: "patty-beef",
    categoryId: "sides",
    name: "Jamaican Beef Patty",
    description: "Flaky turmeric pastry filled with spiced ground beef, baked to order.",
    price: 4.99,
    spiceLevel: 1,
    dietary: [],
    available: true,
    featured: true,
  },
  {
    id: "patty-veg",
    categoryId: "sides",
    name: "Jamaican Vegetable Patty",
    description: "Flaky turmeric pastry filled with spiced callaloo and vegetables.",
    price: 4.99,
    spiceLevel: 1,
    dietary: ["Vegetarian", "Vegan"],
    available: true,
  },
  // Desserts
  {
    id: "rum-cake",
    categoryId: "desserts",
    name: "Caribbean Rum Cake",
    description: "Dense spiced cake soaked in a rum glaze.",
    price: 6.49,
    spiceLevel: 0,
    dietary: ["Vegetarian"],
    available: true,
  },
  {
    id: "coconut-drops",
    categoryId: "desserts",
    name: "Coconut Drops",
    description: "Chewy spiced coconut candy, an island classic.",
    price: 4.49,
    spiceLevel: 0,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
  },
  // Drinks
  {
    id: "sorrel",
    categoryId: "drinks",
    name: "Sorrel",
    description: "House-brewed hibiscus and warm spice cooler.",
    price: 3.99,
    spiceLevel: 0,
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
  },
  {
    id: "ginger-beer",
    categoryId: "drinks",
    name: "Island Ginger Beer",
    description: "Bold, house-made and unapologetically spicy.",
    price: 3.99,
    spiceLevel: 0,
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
  },
  {
    id: "tropical-punch",
    categoryId: "drinks",
    name: "Tropical Fruit Punch",
    description: "Passionfruit, guava and pineapple blend.",
    price: 3.99,
    spiceLevel: 0,
    dietary: ["Vegan", "Gluten-Free"],
    available: true,
  },
  // Catering Trays
  {
    id: "tray-jerk-chicken",
    categoryId: "catering-trays",
    name: "Jerk Chicken Tray (serves 10–12)",
    description: "Whole tray of our signature jerk chicken with rice & peas.",
    price: 129.99,
    spiceLevel: 2,
    dietary: ["Gluten-Free"],
    available: true,
  },
  {
    id: "tray-mixed",
    categoryId: "catering-trays",
    name: "Mixed Grill Tray (serves 10–12)",
    description: "Jerk chicken, oxtail and curry goat with two sides.",
    price: 179.99,
    spiceLevel: 2,
    dietary: ["Gluten-Free"],
    available: true,
    featured: true,
  },
  {
    id: "tray-vegetarian",
    categoryId: "catering-trays",
    name: "Vegetarian Tray (serves 10–12)",
    description: "Curry chickpea, jerk tofu, rice & peas and plantain.",
    price: 119.99,
    spiceLevel: 1,
    dietary: ["Vegetarian", "Vegan", "Gluten-Free"],
    available: true,
  },
];

export function itemsByCategory(categoryId: MenuCategoryId) {
  return menuItems.filter((i) => i.categoryId === categoryId);
}

export function getMenuItemById(id: string) {
  return menuItems.find((i) => i.id === id);
}
