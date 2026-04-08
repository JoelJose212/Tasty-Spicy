export type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_veg: boolean;
  is_spicy: boolean;
  is_bestseller: boolean;
  is_available: boolean;
  category_id: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  subtitle: string | null;
  items: MenuItem[];
};

const fallbackCategories = [
  {
    id: "starters",
    name: "Starters",
    subtitle: "Open with bold flavors and quick bites",
  },
  {
    id: "mains",
    name: "Mains",
    subtitle: "Signature curries and comfort plates",
  },
  {
    id: "breads-rice",
    name: "Breads & Rice",
    subtitle: "Freshly baked breads and fragrant classics",
  },
  {
    id: "desserts",
    name: "Desserts",
    subtitle: "Traditional sweets to finish strong",
  },
  {
    id: "drinks",
    name: "Drinks",
    subtitle: "Coolers and house favorites",
  },
] as const;

const fallbackItems: MenuItem[] = [
  {
    id: "starter-1",
    category_id: "starters",
    name: "Paneer Tikka",
    description: "Chargrilled cottage cheese with spices, onion, and mint chutney.",
    price: 320,
    image_url: null,
    is_veg: true,
    is_spicy: true,
    is_bestseller: true,
    is_available: true,
  },
  {
    id: "starter-2",
    category_id: "starters",
    name: "Chicken Malai Kebab",
    description: "Creamy tandoori chicken kebabs with a gentle smokiness.",
    price: 380,
    image_url: null,
    is_veg: false,
    is_spicy: false,
    is_bestseller: true,
    is_available: true,
  },
  {
    id: "starter-3",
    category_id: "starters",
    name: "Dahi Ke Sholay",
    description: "Crisp yogurt parcels stuffed with herbs and mild spices.",
    price: 260,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: false,
    is_available: true,
  },
  {
    id: "main-1",
    category_id: "mains",
    name: "Butter Chicken",
    description: "Tandoori chicken simmered in a silky tomato-butter gravy.",
    price: 420,
    image_url: null,
    is_veg: false,
    is_spicy: false,
    is_bestseller: true,
    is_available: true,
  },
  {
    id: "main-2",
    category_id: "mains",
    name: "Dal Makhani",
    description: "Slow-cooked black lentils finished with butter and cream.",
    price: 300,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: true,
    is_available: true,
  },
  {
    id: "main-3",
    category_id: "mains",
    name: "Palak Paneer",
    description: "Paneer cubes folded into a rich spinach and garlic gravy.",
    price: 340,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: false,
    is_available: true,
  },
  {
    id: "main-4",
    category_id: "mains",
    name: "Lamb Rogan Josh",
    description: "Kashmiri-style lamb curry with warming whole spices.",
    price: 460,
    image_url: null,
    is_veg: false,
    is_spicy: true,
    is_bestseller: false,
    is_available: true,
  },
  {
    id: "bread-1",
    category_id: "breads-rice",
    name: "Butter Naan",
    description: "Soft tandoor-baked naan brushed with butter.",
    price: 70,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: true,
    is_available: true,
  },
  {
    id: "bread-2",
    category_id: "breads-rice",
    name: "Garlic Naan",
    description: "Classic naan topped with garlic, coriander, and butter.",
    price: 90,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: false,
    is_available: true,
  },
  {
    id: "bread-3",
    category_id: "breads-rice",
    name: "Chicken Biryani",
    description: "Layered basmati rice with marinated chicken and aromatic spices.",
    price: 390,
    image_url: null,
    is_veg: false,
    is_spicy: true,
    is_bestseller: true,
    is_available: true,
  },
  {
    id: "dessert-1",
    category_id: "desserts",
    name: "Gulab Jamun",
    description: "Warm khoya dumplings soaked in rose-cardamom syrup.",
    price: 160,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: true,
    is_available: true,
  },
  {
    id: "dessert-2",
    category_id: "desserts",
    name: "Rasmalai",
    description: "Soft cottage cheese discs in chilled saffron milk.",
    price: 180,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: false,
    is_available: true,
  },
  {
    id: "dessert-3",
    category_id: "desserts",
    name: "Kulfi Falooda",
    description: "Creamy kulfi with falooda sev and a floral finish.",
    price: 210,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: false,
    is_available: true,
  },
  {
    id: "drink-1",
    category_id: "drinks",
    name: "Mango Lassi",
    description: "Chilled yogurt drink blended with ripe mango pulp.",
    price: 150,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: true,
    is_available: true,
  },
  {
    id: "drink-2",
    category_id: "drinks",
    name: "Fresh Lime Soda",
    description: "Sweet-salty sparkling lime cooler for a clean finish.",
    price: 110,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: false,
    is_available: true,
  },
  {
    id: "drink-3",
    category_id: "drinks",
    name: "Masala Chai",
    description: "House-brewed tea with cardamom, ginger, and milk.",
    price: 80,
    image_url: null,
    is_veg: true,
    is_spicy: false,
    is_bestseller: false,
    is_available: true,
  },
];

export const fallbackMenuData: MenuCategory[] = fallbackCategories.map((category) => ({
  ...category,
  items: fallbackItems.filter((item) => item.category_id === category.id),
}));
